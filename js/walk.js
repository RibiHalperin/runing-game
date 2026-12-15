// The walk: real steps + GPS, a route on the real map, story moments ("stations") along the way.
// Station types (from data/story.js): memory · task (photograph something) · find (look for a clue) · call (a character calls) · sprint
import { S, save, playerName } from './state.js';
import { $, clamp, pick, fmtT, fmtD, esc, hav } from './util.js';
import { snd, haptic, speak, stopSpeak } from './audio.js';
import { Sens, onStep, attachMotion, Head, wakeOn, wakeOff } from './sensors.js';
import { WMap, SAMPLE } from './map.js';
import { Cam } from './camera.js';
import { go, modal, closeModal, modalOpen, bubble, lineHTML, curScreen } from './ui.js';
import { TASKS, CLUES, NPCS, PLACE_LINES, NAMED_LINES, STREET_FIRST, STREET_LINES, CHAPTERS } from '../data/story.js';

const ICON = { call: '📞', find: '✨', task: '📷', memory: '💭', sprint: '🏃' };

export const Walk = {
  on: false, demo: 0,

  async start(def) {
    const W = this;
    Object.assign(W, { on: true, paused: false, def, st: def.stations.map(s => ({ ...s, icon: ICON[s.t] || '•' })), si: 0, pending: null,
      el: 0, steps: 0, gps: 0, coins: 0, stepsCoin: 0, cad: [], spm: 0, lp: null, lt: 0, lastMove: 0, lastPOI: 0, lastStreet: 0, streetName: null,
      me: null, coords: null, done: false, demoAcc: 0, mapMode: false, bubT: 0 });
    go('sWalk');
    $('#wTitle').textContent = def.title; $('#pGoal').textContent = fmtD(def.goal);
    W.marks(); W.obj(); W.setPause(false);
    attachMotion(); Head.attach(); wakeOn();

    // build the route on real streets (or a dream path)
    $('#wLoad').classList.add('on'); $('#wLoadBtns').innerHTML = '';
    let data = null;
    if (!(S.set.demo || W.demo)) {
      const say = t => { $('#wLoadTxt').textContent = t; };
      data = await WMap.prepare(def.goal, { say });
      if (!data && W.on) {
        $('#wLoadTxt').innerHTML = `<b>Bokeh couldn't draw the map.</b><br><small>${esc(WMap.err)}</small>`;
        const v = await new Promise(res => {
          $('#wLoadBtns').innerHTML = '<button class="btn" id="mTry">Try again</button><button class="btn ghost" id="mNo">Walk without the map</button><button class="link" id="mSample">Test the map in a sample town</button>';
          $('#mTry').onclick = () => res('try'); $('#mNo').onclick = () => res('no'); $('#mSample').onclick = () => res('sample');
        });
        $('#wLoadBtns').innerHTML = '';
        if (v === 'try') data = await WMap.prepare(def.goal, { say });
        if (v === 'sample') { W.demo = 1; data = await WMap.prepare(def.goal, { coords: SAMPLE, say }); }
      }
    }
    $('#wLoad').classList.remove('on'); if (!W.on) return;
    W.mapMode = !!data; if (!data) { WMap.data = null; WMap.route = WMap.fakeRoute(def.goal); }
    W.st.forEach((s, i) => { s.p = WMap.at(W.frac(i)); });

    if (navigator.geolocation && !(S.set.demo || W.demo)) {
      try { W.geo = navigator.geolocation.watchPosition(p => W.onGeo(p), e => { Sens.geo = e && e.code === 1 ? 'no' : 'none'; }, { enableHighAccuracy: true, maximumAge: 1500, timeout: 20000 }); } catch (e) {}
    }
    W.last = performance.now(); W.hudT = 0; cancelAnimationFrame(W.raf); W.raf = requestAnimationFrame(t => W.frame(t));
    const [who, line] = def.intro || ['bokeh', 'Let’s walk!'];
    setTimeout(() => { if (W.on) W.say(who, line); }, 600);
    setTimeout(() => { if (W.on) W.say('bokeh', data ? `I made us a route: ${fmtD(WMap.route.len)} around your real streets. Follow the golden path!` : 'No map this time, so we walk the dream path. Just walk anywhere!'); }, 9000);
  },

  frac(i) { return (i + 1) / (this.st.length + 1); },
  dist() { return Math.max(this.gps, this.steps * S.set.stride); },

  marks() {
    const n = this.st.length;
    $('#pMarks').innerHTML = this.st.map((s, i) => `<span class="pm${i < this.si ? ' done' : ''}" style="left:${(i + 1) / (n + 1) * 100}%">${s.icon}</span>`).join('') + '<span class="pm" style="left:100%">🏁</span>';
  },
  obj() {
    const p = this.pending; let t;
    if (p) t = p.t === 'find' ? 'Find the clue with the camera!' : (TASKS[p.task] || {}).p || 'Take a photo!';
    else if (this.si >= this.st.length) t = 'Almost done! Finish the walk.'; else t = 'Keep walking to the next moment';
    $('#wObj').textContent = t;
  },

  onGeo(p) {
    const c = p.coords; Sens.geo = 'ok'; this.coords = c; if (this.mapMode) this.me = WMap.me(c);
    if (c.accuracy > 45) return;
    if (this.lp) { const d = hav(this.lp, c), dt = (p.timestamp - this.lt) / 1000; if (d < Math.max(3, c.accuracy * .4)) return; if (dt > 0 && d / dt < 4.5 && !this.paused) this.gps += d; }
    this.lp = c; this.lt = p.timestamp;
  },

  onStep() {
    if (!this.on || this.paused) return;
    this.steps++; S.totalSteps++; const now = performance.now(); this.cad.push(now); this.lastMove = now;
    if (++this.stepsCoin >= 20) { this.stepsCoin = 0; this.coins++; snd('coin'); }
  },

  frame(t) {
    const W = this; if (!W.on) return;
    const dt = Math.min(.1, (t - W.last) / 1000); W.last = t; W.raf = requestAnimationFrame(x => W.frame(x));
    const demo = S.set.demo || W.demo;
    if (!W.paused) {
      W.el += dt;
      if (demo) { W.demoAcc += dt * (demo > 1 ? 6 : 1.9); while (W.demoAcc >= 1) { W.demoAcc--; W.onStep(); } }
      else if (!Sens.motionSeen && W.el > 4) { const est = Math.floor(W.gps / S.set.stride); let k = 0; while (W.steps < est && k++ < 40) W.onStep(); }
    }
    const now = performance.now(); W.cad = W.cad.filter(x => now - x < 3500); W.spm = W.cad.length * 60 / 3.5;
    const p = clamp(W.dist() / W.def.goal, 0, 1);
    if (!W.mapMode || !W.coords || demo) W.me = WMap.at(Math.min(.99, p));
    if (curScreen() === 'sWalk' && !$('#cam').classList.contains('on')) WMap.draw($('#wMap'), W.me, W.st, W.si, Head.v);
    W.hudT += dt; if (W.hudT > .25) { W.hudT = 0; W.hud(p); }
    if (!W.paused && !modalOpen() && !$('#cam').classList.contains('on')) W.events(p, now);
  },

  hud(p) {
    $('#hT').textContent = fmtT(this.el); $('#hD').textContent = fmtD(this.dist()); $('#hS').textContent = this.steps; $('#hC').textContent = this.coins;
    $('#pFill').style.width = (p * 100) + '%';
    const demo = S.set.demo || this.demo;
    $('#srcInfo').textContent = (demo ? 'Demo (simulated walk)' : Sens.motionSeen ? 'Steps ✓' : Sens.geo === 'ok' ? 'Steps from GPS' : 'Looking for sensors…') + (Sens.geo === 'ok' && !demo ? ' · GPS ✓' : '') + (this.mapMode ? ' · Your streets ✓' : '');
  },

  gapToNext() {
    const s = this.st[this.si];
    if (this.mapMode && this.me && s && s.p && !(S.set.demo || this.demo)) return Math.hypot(s.p[0] - this.me[0], s.p[1] - this.me[1]);
    return this.frac(this.si) * this.def.goal - this.dist();
  },

  events(p, now) {
    const W = this, n = W.st.length;
    if (W.pending) { if (now - (W.beepT || 0) > 2200) { W.beepT = now; snd('near'); haptic(20); } return; }
    if (W.si < n) {
      const g = W.gapToNext();
      if (g < 120 && now - (W.beepT || 0) > clamp(g * 28, 400, 3500)) { W.beepT = now; snd('near'); if (g < 50) haptic(15); }  // closer = faster beeps
      if (g < 28 || W.dist() >= W.frac(W.si) * W.def.goal) { W.trigger(W.st[W.si]); return; }
    } else if (W.dist() >= W.def.goal && !W.done) { W.done = true; W.complete(); return; }
    // comments about real places and streets
    if (W.mapMode && W.me && now - W.lastPOI > 70000 && now - W.bubT > 9000) {
      const poi = WMap.nearPOI(W.me);
      if (poi) { poi.used = true; W.lastPOI = now; W.say('bokeh', poi.name && NAMED_LINES[poi.type] ? pick(NAMED_LINES[poi.type]).replace(/\{name\}/g, poi.name) : pick(PLACE_LINES[poi.type] || PLACE_LINES.default)); }
    }
    if (W.mapMode && W.coords && !(S.set.demo || W.demo) && now - W.bubT > 12000 && now - W.lastStreet > 45000) {
      W.lastStreet = now;
      WMap.street(W.coords).then(s => { if (!s || !W.on || !s.road || s.road === W.streetName) return; const first = !W.streetName; W.streetName = s.road; W.say('bokeh', pick(first ? STREET_FIRST : STREET_LINES).replace(/\{street\}/g, s.road).replace(/\{city\}/g, s.city || 'this town')); });
    }
    if (W.el > 20 && W.lastMove && now - W.lastMove > 25000 && !W.idleSaid) { W.idleSaid = 1; W.say('bokeh', 'Taking a break? Great. I love looking around too.'); }
    if (now - W.lastMove < 3000) W.idleSaid = 0;
  },

  trigger(s) {
    snd('magic'); haptic([40, 60, 40]);
    if (s.t === 'call') return this.call(s);
    if (s.t === 'memory') { this.say('bokeh', s.line, 9000); this.next(); return; }
    if (s.t === 'sprint') return this.sprint(s);
    this.pending = s; $('#bCam').classList.add('glow'); this.obj(); this.say('bokeh', s.t === 'find' ? s.hint : s.line, 9000);
  },

  call(s) {
    snd('ring'); haptic([200, 100, 200]);
    const m = modal(`<div class="panel call"><div class="kicker">📞 Incoming call</div>${lineHTML(s.npc, s.line)}<div class="replies">${s.replies.map((r, i) => `<button class="btn ghost" data-i="${i}">${esc(r[0])}</button>`).join('')}</div></div>`);
    speak(s.npc, s.line);
    m.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const r = s.replies[+b.dataset.i]; snd('tap');
      modal(`<div class="panel call">${lineHTML(s.npc, r[1])}<button class="btn" id="cOk">Keep walking</button></div>`); speak(s.npc, r[1]);
      $('#cOk').onclick = () => { stopSpeak(); closeModal(); this.next(); };
    });
  },

  sprint(s) {
    const W = this, ov = $('#sprintOv'), demo = S.set.demo || W.demo; let left = demo ? Math.ceil(s.secs / 6) : s.secs;
    W.say('bokeh', s.line, 6000); ov.classList.add('on'); snd('ring');
    clearInterval(W._sp);
    const tick = () => {
      if (!W.on) { ov.classList.remove('on'); clearInterval(W._sp); return; }
      if (!W.paused) left--; ov.innerHTML = `<b>RUN!</b><span>${Math.max(0, left)}</span>`;
      if (left <= 0) { clearInterval(W._sp); ov.classList.remove('on'); snd('magic'); W.coins += 5; W.next(); }
    };
    left++; tick(); W._sp = setInterval(tick, 1000);
  },

  next() { this.si++; this.pending = null; $('#bCam').classList.remove('glow'); this.marks(); this.obj(); },

  camButton() {
    const p = this.pending;
    const title = p ? (p.t === 'find' ? 'Find the clue' : (TASKS[p.task] || {}).p) : 'Free photo';
    Cam.open(title, photo => {
      if (!p) { snd('ok'); return; }
      // TODO next: check the photo with object recognition (the old version used coco-ssd)
      const clue = p.t === 'find' ? p.clue : null, c = clue && CLUES[clue];
      if (clue && !S.clues.includes(clue)) S.clues.push(clue);
      const reward = p.t === 'find' ? 10 : 5; this.coins += reward; save(); snd('magic');
      modal(`<div class="panel">${photo ? `<div class="polaroid"><img src="${photo}"><p>${esc(c ? c.name : 'Got it!')}</p></div>` : ''}<h2>${esc(c ? c.name : 'Nice shot!')}</h2><div class="coinsBig">+${reward} ✦</div><button class="btn" id="rOk">Keep walking</button></div>`);
      $('#rOk').onclick = () => { closeModal(); this.next(); };
    });
  },

  say(who, text, ms = 7000) { this.bubT = performance.now(); bubble(who, text.replace(/\{name\}/g, playerName()), ms); },

  complete() {
    const d = this.def, [who, txt] = d.end || ['bokeh', 'We did it!']; snd('magic');
    const reward = d.reward != null ? d.reward : Math.round(d.goal / 60);
    const c = d.clue && CLUES[d.clue];
    modal(`<div class="panel"><div class="kicker">Walk complete</div>${lineHTML(who, txt)}${c ? `<b>${esc(c.name)}</b>` : ''}<div class="coinsBig">+${reward} ✦</div><button class="btn" id="kEnd">Walk summary</button></div>`);
    speak(who, txt); this.coins += reward;
    if (d.clue && !S.clues.includes(d.clue)) S.clues.push(d.clue);
    $('#kEnd').onclick = () => { stopSpeak(); closeModal(); this.finish(true); };
  },

  setPause(v) { this.paused = v; $('#bPause').textContent = v ? '▶' : '⏸'; $('#pauseOv').classList.toggle('on', v); },

  finish(success) {
    if (!this.on) return; this.on = false; stopSpeak(); cancelAnimationFrame(this.raf); clearInterval(this._sp);
    try { navigator.geolocation.clearWatch(this.geo); } catch (e) {}
    wakeOff(); $('#sprintOv').classList.remove('on');
    S.coins += this.coins; const d = this.def;
    const rec = { d: Date.now(), title: d.title, steps: this.steps, m: Math.round(this.dist()), t: Math.round(this.el), c: this.coins, ok: !!success };
    if (this.steps > 0 || this.el > 20) { S.hist.unshift(rec); S.hist = S.hist.slice(0, 60); }
    S.totalMin += this.el / 60;
    if (success && d.kind === 'story') {
      S.done[d.ch + '_' + d.wi] = 1; S.wi++;
      // chapter finished → next chapter (the full chapter-clear scene from the old version is not ported yet)
      const c = CHAPTERS[S.ch];
      if (c && S.wi >= c.walks.length) { rec.chapter = c.clear ? c.clear.title : c.title; if (c.clear && c.clear.reward) S.coins += c.clear.reward; S.ch++; S.wi = 0; }
    }
    save(); go('sEnd', rec);
  },
};

onStep(() => Walk.onStep());
