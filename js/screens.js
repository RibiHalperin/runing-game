// All screens: title → name → permissions → town → walk setup → walk → end.
import { S, save, resetGame, playerName } from './state.js';
import { $, $$, esc, fmtT, fmtD, pick } from './util.js';
import { snd, stopSpeak } from './audio.js';
import { Sens, askMotion, askGeo, askCam } from './sensors.js';
import { screen, go, toast, modal, closeModal, bubble, hideBubble, lineHTML } from './ui.js';
import { World } from './world.js';
import { Walk } from './walk.js';
import { Cam } from './camera.js';
import { CHAPTERS, NPCS, BANTER } from '../data/story.js';

export const GAME_NAME = 'A Very Cool Running Game';
const M_PER_MIN = 80; // walking speed used to turn minutes into metres

// ---------- title ----------
screen('sTitle', () => {
  $('#sTitle').innerHTML = `<div class="center">
    <div class="logo">📷</div><h1>${GAME_NAME}</h1><p class="sub">A walking story in a little town</p>
    <button class="btn big" id="tGo">${S.onboarded ? 'Continue' : 'Start'}</button>
    <p class="tiny">v2 · new code base · placeholder art</p></div>`;
  $('#tGo').onclick = () => { snd('tap'); go(S.onboarded ? 'sWorld' : 'sName'); };
});

// ---------- name ----------
screen('sName', () => {
  $('#sName').innerHTML = `<div class="center">
    ${lineHTML('bokeh', "Oh. A human. Grandma Nora said you'd come. What do I call you?")}
    <input id="nIn" maxlength="18" placeholder="Your name" value="${esc(S.name)}" autocomplete="off">
    <button class="btn big" id="nGo">That's me</button></div>`;
  setTimeout(() => bubble('bokeh', "Oh. A human. Grandma Nora said you'd come. What do I call you?", 1), 300);
  $('#nGo').onclick = () => { const v = $('#nIn').value.trim(); if (!v) { toast('Bokeh needs a name. He insists.'); return; } S.name = v; save(); hideBubble(); snd('ok'); go('sPerm'); };
});

// ---------- permissions ----------
screen('sPerm', () => {
  const row = (id, ic, t, s, st) => `<button class="perm" id="${id}"><span class="pi">${ic}</span><span><b>${t}</b><small>${s}</small></span><span class="ps">${st === 'ok' ? '✓' : st === 'no' ? '✕' : st === 'none' ? '—' : 'Allow'}</span></button>`;
  const draw = () => {
    $('#sPerm').innerHTML = `<div class="center"><h1>Three little things</h1><p class="sub">So the game can really feel you walking</p>
      ${row('pM', '👣', 'Steps', 'Counts your real steps', Sens.motion)}
      ${row('pG', '📍', 'Location', 'Builds walks on your real streets', Sens.geo)}
      ${row('pC', '📷', 'Camera', 'For photos and clues on the way', Sens.cam)}
      <button class="btn big" id="pGo">Continue</button><p class="tiny">You can change these later in the phone settings.</p></div>`;
    $('#pM').onclick = async () => { await askMotion(); draw(); };
    $('#pG').onclick = async () => { await askGeo(); draw(); };
    $('#pC').onclick = async () => { await askCam(); draw(); };
    $('#pGo').onclick = () => { S.onboarded = true; save(); go('sWorld'); setTimeout(() => bubble('bokeh', `Welcome to town, ${playerName()}. Walk around. When you're ready, tap the walk button and we go outside. For real.`), 900); };
  };
  draw();
});

// ---------- town ----------
screen('sWorld', async () => {
  const host = $('#wHost');
  $('#coinsTop').textContent = `✦ ${S.coins}`; $('#nameTop').textContent = playerName();
  if (!World.ready) { $('#wLoading').classList.add('on'); try { await World.init(host); } catch (e) { console.error(e); toast('3D failed to load: ' + e.message, 6000); } $('#wLoading').classList.remove('on'); }
  World.onNear = id => { const b = $('#bTalk'); b.classList.toggle('on', !!id); b.dataset.npc = id || ''; };
  World.start();
}, () => { World.stop(); hideBubble(); });

$('#bTalk').onclick = () => {
  const id = $('#bTalk').dataset.npc; if (!id) return;
  const lines = BANTER[id] || [(NPCS[id] || {}).role || 'Hello!']; bubble(id, pick(lines));
};
$('#bWalk').onclick = () => { snd('tap'); go('sSetup'); };
$('#bSet').onclick = () => settings();

// ---------- walk setup ----------
function nextStoryWalk() {
  const c = CHAPTERS[S.ch]; if (!c) return null;
  const w = c.walks[S.wi]; return w ? { ...w, kind: 'story', ch: S.ch, wi: S.wi, chTitle: c.title } : null;
}
screen('sSetup', () => {
  const sw = nextStoryWalk(), mins = 15;
  $('#sSetup').innerHTML = `<div class="center top">
    <button class="ib back" id="suBack">←</button>
    <h1>Go for a walk</h1>
    ${sw ? `<div class="card"><div class="kicker">Story · ${esc(sw.chTitle)}</div><h2>${esc(sw.title)}</h2><p>${fmtD(sw.goal)} · about ${Math.round(sw.goal / M_PER_MIN)} min · ${sw.stations.length} moments</p><button class="btn" id="suStory">Start this walk</button></div>`
      : `<div class="card"><p>No story walk left for now. The story isn't written yet. 😉</p></div>`}
    <div class="card"><div class="kicker">Free walk</div><h2><span id="suMin">${mins}</span> minutes</h2>
      <input type="range" id="suR" min="5" max="60" step="5" value="${mins}"><p class="tiny">≈ <span id="suM">${fmtD(mins * M_PER_MIN)}</span></p>
      <button class="btn ghost" id="suFree">Start free walk</button></div>
    <label class="tog"><input type="checkbox" id="suDemo" ${S.set.demo ? 'checked' : ''}> Demo mode (simulated walking, for testing on a computer)</label>
  </div>`;
  $('#suBack').onclick = () => go('sWorld');
  $('#suR').oninput = e => { $('#suMin').textContent = e.target.value; $('#suM').textContent = fmtD(e.target.value * M_PER_MIN); };
  $('#suDemo').onchange = e => { S.set.demo = e.target.checked ? 1 : 0; save(); };
  if (sw) $('#suStory').onclick = () => Walk.start(sw);
  $('#suFree').onclick = () => {
    const m = +$('#suR').value;
    Walk.start({ kind: 'free', title: `${m}-minute walk`, goal: m * M_PER_MIN, intro: ['bokeh', 'A walk just for fun. No mysteries. Probably.'], end: ['bokeh', 'Good walk. My paws approve.'], reward: Math.round(m / 2),
      stations: [{ t: 'memory', line: 'Look up. Something on this street has a story. Everything does.' }, { t: 'task', task: 'round', line: 'Photo time! Find something round.' }] });
  };
});

// ---------- walk controls ----------
$('#bPause').onclick = () => Walk.setPause(!Walk.paused);
$('#pauseOv').onclick = () => Walk.setPause(false);
$('#bStop').onclick = () => {
  const m = modal(`<div class="panel"><h2>End the walk?</h2><p>Your steps and coins are kept.</p><button class="btn" id="sY">End walk</button><button class="btn ghost" id="sN">Keep walking</button></div>`);
  $('#sY').onclick = () => { closeModal(); Walk.finish(false); }; $('#sN').onclick = closeModal;
};
$('#bCam').onclick = () => Walk.camButton();
$('#camShoot').onclick = () => Cam.shoot();
$('#camX').onclick = () => Cam.close();

// ---------- end of walk ----------
screen('sEnd', rec => {
  $('#sEnd').innerHTML = `<div class="center"><h1>${rec.ok ? 'What a walk!' : 'Walk ended'}</h1>
    <div class="card"><div class="kicker">${esc(rec.title)}</div><div class="coinsBig">+${rec.c} ✦</div></div>
    ${rec.chapter ? `<div class="card"><div class="kicker">Chapter complete</div><h2>${esc(rec.chapter)}</h2></div>` : ''}
    <div class="stats"><div><b>${fmtT(rec.t)}</b><small>time</small></div><div><b>${fmtD(rec.m)}</b><small>distance</small></div><div><b>${rec.steps}</b><small>steps</small></div></div>
    <button class="btn big" id="eGo">Back to town</button></div>`;
  $('#eGo').onclick = () => go('sWorld');
});

// ---------- settings ----------
function settings() {
  const s = S.set;
  const m = modal(`<div class="panel"><h2>Settings</h2>
    <label class="tog"><input type="checkbox" id="xS" ${s.sound ? 'checked' : ''}> Sounds</label>
    <label class="tog"><input type="checkbox" id="xV" ${s.voice ? 'checked' : ''}> Voices</label>
    <label class="tog"><input type="checkbox" id="xD" ${s.demo ? 'checked' : ''}> Demo mode</label>
    <p class="tiny">Step sensitivity</p><select id="xSens"><option value="0">Low</option><option value="1">Normal</option><option value="2">High</option></select>
    <p class="tiny">Step length: <span id="xStV">${s.stride}</span> m</p><input type="range" id="xSt" min=".5" max=".9" step=".05" value="${s.stride}">
    <button class="btn" id="xOk">Done</button><button class="link danger" id="xReset">Start over (delete progress)</button></div>`);
  $('#xSens').value = s.sens;
  $('#xS').onchange = e => { s.sound = e.target.checked ? 1 : 0; save(); };
  $('#xV').onchange = e => { s.voice = e.target.checked ? 1 : 0; if (!s.voice) stopSpeak(); save(); };
  $('#xD').onchange = e => { s.demo = e.target.checked ? 1 : 0; save(); };
  $('#xSens').onchange = e => { s.sens = +e.target.value; save(); };
  $('#xSt').oninput = e => { s.stride = +e.target.value; $('#xStV').textContent = s.stride; save(); };
  $('#xOk').onclick = closeModal;
  $('#xReset').onclick = () => { if (confirm('Delete all progress?')) resetGame(); };
}
