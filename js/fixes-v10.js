// v10 FIXES from playtesting: joystick, rooms camera, voices, requests, inventory tidy-up, walk loading, toy map, clues.
// Lines 3408-3559 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== v10: fixes from playtesting =====================

// ---------- joystick: steady size, finger-sized, never blocked ----------
addEventListener('touchcancel',()=>{World.joy.on=false;World.joy.x=World.joy.y=0;const k=$('#joyK');if(k)k.style.transform=''});

// ---------- rooms: orbit camera like the town, real 4th wall with a door ----------
{const er=World.enterRoom;World.enterRoom=function(){if(!this.room)this._tyaw=this.yaw;const r=er.apply(this,arguments);this.yaw=0;this.rcam=null;return r}}
{const lr=World.leaveRoom;World.leaveRoom=function(){const was=!!this.room;const r=lr.apply(this,arguments);if(was&&!this.room&&this._tyaw!=null){this.yaw=this._tyaw;this.cam=null}return r}}
ROOMS.home.props=ROOMS.home.props.filter(p=>p.k!=='frontdoor');

// ---------- voices: AI from the very first second ----------
voiceOffer=()=>{};
function voiceBoot(){S.set.voice=S.set.voice==null?1:S.set.voice;if(S.set.elKey){S.set.vEngine='eleven'}else{S.set.vEngine='kokoro';Voice.startKokoro()}save()}

// ---------- title screen waits for the voices (first time only) ----------
{const ri=R.sIntro;R.sIntro=()=>{ri();if(Voice.engine()!=='kokoro'||Voice.kState==='ready')return;const b=$('#iGo');b.disabled=true;
 $('#sIntro .introBody').insertAdjacentHTML('afterbegin',`<div class="vPrep"><small id="vpT">Getting the voices ready…</small><div class="lvBar"><i id="vpB" style="width:2%"></i></div><button class="linkb" id="vpSkip" style="display:none">Start without waiting</button></div>`);
 const t0=Date.now();const iv=setInterval(()=>{if(curScr!=='sIntro'){clearInterval(iv);return}const p=Voice.kProg||0;$('#vpB').style.width=Math.max(2,p)+'%';
  if(Voice.kState==='ready'){clearInterval(iv);$('#vpT').textContent='Voices ready ✓';b.disabled=false;$('#vpSkip').style.display='none'}
  else if(Voice.kState==='error'){clearInterval(iv);$('#vpT').textContent="Couldn't load the AI voices on this phone.";b.disabled=false}
  else{$('#vpT').textContent=`Getting the voices ready… ${Math.round(p)}%`;if(Date.now()-t0>25000)$('#vpSkip').style.display=''}},400);
 $('#vpSkip').onclick=()=>{b.disabled=false;$('#vpSkip').style.display='none'}}}

// ---------- requests come from people, after they ask you ----------
const REQ_ASK={r_round:"Could you photograph two round things for my shop window? Plates, wheels, the moon, I'm not picky.",r_cup:"Tea time is sacred. Bring me a photo of a nice cup on your next walk.",r_wheels:"I'm making a collage of things with wheels. Snap me two? For science. And for the collage.",r_plant:"The reading garden needs ideas. Photograph a plant for me. Quietly.",r_animal:"Biscuit is lonely. Photograph an animal, any animal, and I'll show him."};
const REP_ASK={flowers:"My street used to have tulips. If someone paid for flower beds, I'd tell the whole town who did it.",stalls:"I want to sell bread outside, like the old days. The market stalls need fixing.",lamps:"The square is too dark at night. Street lamps would help. Biscuit agrees.",bridge:"The old bridge to the woods. My father built the first one. Somebody should fix it.",stage:"The town needs a pedestal. For the museum. I mean, for the town."};
function pendingAsk(id){S.asked=S.asked||{};const r=todayReqs().find(r=>REQ_WHO[r.id]===id&&!S.asked[r.id]&&!S.board.done[r.id]);if(r)return{k:r.id,line:REQ_ASK[r.id]||r.title,title:r.title};
 const rp=Object.entries(REPAIRS).find(([k,v])=>REP_WHO[k]===id&&!S.repairs[k]&&!S.asked['rep_'+k]&&(!v.after||S.ch>=v.after));if(rp)return{k:'rep_'+rp[0],line:REP_ASK[rp[0]],title:rp[1].name};return null}
function reqAvail(r){S.asked=S.asked||{};return REQ_WHO[r.id]==='bokeh'?!!S.q.box:!!S.asked[r.id]}
{const t1=talk;talk=function(id){const r=t1(id);const a=pendingAsk(id);const rp=$('#mIn .panel.talk:not(.convo) .replies');if(a&&rp){rp.insertAdjacentHTML('afterbegin',`<button class="reply askR" id="askR">📜 Can I help with anything?</button>`);
  $('#askR').onclick=()=>{snd('tap');S.asked[a.k]=1;save();modal(`<div class="panel talk"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG(id)}</div><div style="flex:1"><h2>${NPCS[id].name}</h2>${heartsHTML(id)}</div>${sayBtn(id,a.line)}</div><p style="font-size:18px">${a.line}</p><div class="askNote">📜 <b>${a.title}</b> was added to your Quests</div><div class="replies"><button class="reply me" id="askOk"><span class="meTag">${esc(S.name||'You')}</span>I'm on it!</button></div></div>`,true);speak(id,a.line);$('#askOk').onclick=()=>{stopSpeak();closeModal()}}}return r}}
{const w0=Guide.wants.bind(Guide);Guide.wants=function(id){const w=w0(id);if(w==='quest')return w;return pendingAsk(id)?'quest':w}}

// ---------- inventory tidy-up ----------
invQuests=function(){const reqs=todayReqs().filter(reqAvail);let s='';
 if(S.end)s+=`<div class="iCard"><div class="kick">Story</div><h2>Lumen Falls glows again</h2><p class="lead">To be continued...</p></div>`;
 else{const i=stageInfo(),c=i.c,w=curWalk();const lead=(c.rumour||'').split(/(?<=[.!?])\s/)[0];
  s+=`<div class="iCard"><div class="kick">Story · stage ${S.ch+1}</div><h2>${c.title}</h2><p class="lead">${lead}</p><div class="stBar big"><i style="width:${Math.round(stageProg()*100)}%"></i></div>
  <div class="checks">${curQuests().map(q=>`<div class="ck${qDone(q)?' done':''}"><span>${qDone(q)?'✓':''}</span>${q.text}</div>`).join('')}<div class="ck${i.walks?' done':''}"><span>${i.walks?'✓':''}</span>Story walk${w?': '+w.title:''}</div>${i.need?`<div class="ck${i.min>=i.need?' done':''}"><span>${i.min>=i.need?'✓':''}</span>Walk ${i.need} minutes in total <em>${i.min}/${i.need}</em></div>`:''}</div>
  ${w?'<button class="btn sm green wGo" id="qStory">▶ Walk</button>':''}</div>`}
 s+=`<div class="kick">Today · requests</div>${reqs.length?reqs.map(r=>{const who=REQ_WHO[r.id]||'bokeh',done=S.board.done[r.id];return `<div class="lrow${done?' done':''}"><span class="pf">${npcSVG(who)}</span><span class="lt"><b>${r.title}</b><small>${NPCS[who].name} · ${r.reward} ${sparkle()}</small></span>${done?'<span class="tag ok">Done</span>':`<button class="btn sm green wGo" data-req="${r.id}">▶ Walk</button>`}</div>`}).join(''):'<p class="sub">Talk to people in town. Some of them need your help.</p>'}`;
 const reps=Object.entries(REPAIRS).filter(([k])=>S.repairs[k]||(S.asked&&S.asked['rep_'+k]));
 if(reps.length)s+=`<div class="kick">Make the town better</div>${reps.map(([k,r])=>{const done=S.repairs[k],who=REP_WHO[k];return `<div class="lrow${done?' done':''}"><span class="pf">${npcSVG(who)}</span><span class="lt"><b>${r.name}</b><small>For ${NPCS[who].name}</small></span>${done?'<span class="tag ok">Built</span>':`<button class="btn sm" data-rep="${k}">${r.cost} ${sparkle()}</button>`}</div>`}).join('')}`;
 return s};
{const fs=folderSub;folderSub=function(k){if(k==='rewards')return ACH.map(a=>{const got=S.ach&&S.ach[a.id],ok=a.ok();if(!got&&!ok)return `<div class="lrow locked"><span class="fe2">🔒</span><span class="lt"><b>???</b><small>Keep walking</small></span></div>`;return `<div class="lrow${got?' done':''}"><span class="fe2">🏅</span><span class="lt"><b>${a.t}</b><small>${a.d}</small></span>${got?'<span class="tag ok">✓</span>':`<button class="btn sm green" data-ach="${a.id}">+${a.r}</button>`}</div>`}).join('');
 return fs(k).replace(/<p class="sub" style="text-align:center;margin-top:10px">\d+ more people to meet in Lumen Falls\.<\/p>/,'')}}
invSettings=function(){const s=S.set,tog=(id,on)=>`<button class="tog${on?' on':''}" id="${id}"></button>`;const cast=['bokeh','grandma',...Object.keys(NPCS).filter(id=>id!=='bokeh'&&id!=='grandma')];const ev=s.elVoices||{};
 return `<div class="kick">You</div><div class="setRow"><span>Name</span><input class="txt" id="stName" value="${esc(S.name)}" style="font-size:17px;padding:8px;width:150px;border-width:2px;border-radius:14px"></div>
 <div class="kick">Sound</div><div class="setRow"><span>Music</span>${tog('tM',s.music)}</div><div class="setRow"><span>Sound effects</span>${tog('tS',s.sound)}</div><div class="setRow"><span>Voices</span>${tog('tV',s.voice)}</div>
 <div class="kick">Walking</div><div class="setRow"><span>Save walk moments for the end<br><small>Calls, photos and stories wait until you finish, so nothing interrupts you</small></span>${tog('tL',s.lateStops)}</div>
 <div class="row"><button class="btn ghost sm" id="stPerm">Permissions</button><button class="btn ghost sm" id="stReset" style="color:#a3443a">Start over</button></div>
 <div class="kick cheat">Prototype</div><div class="setRow"><span>Demo mode<br><small>Walks are simulated, no GPS</small></span>${tog('tD',s.demo)}</div>
 <div class="cheats"><button class="btn ghost sm" data-c="coins">+200 ✦</button><button class="btn ghost sm" data-c="en">Full energy</button><button class="btn ghost sm" data-c="min">+30 walk min</button><button class="btn ghost sm" data-c="quests">Finish stage tasks</button><button class="btn ghost sm" data-c="walk">Skip story walk</button><button class="btn ghost sm" data-c="next">Next stage</button></div>
 <div class="kick cheat">Character voices · ElevenLabs</div><p class="sub" style="font-size:13px">Paste your ElevenLabs API key once. It stays only on this phone. Then paste a Voice ID for each character (from ElevenLabs → Voices → ⋯ → Copy voice ID). Empty = default voice.</p>
 <input class="txt vkey" id="elK" placeholder="ElevenLabs API key" value="${esc(s.elKey||'')}">
 ${cast.map(id=>`<div class="vRow"><span class="pf">${npcSVG(id)}</span><b>${NPCS[id].name}</b><input class="txt vid" data-v="${id}" placeholder="Voice ID" value="${esc(ev[id]||'')}"><button class="ib vT" data-t="${id}">▶</button></div>`).join('')}
 <p class="sub" style="font-size:12.5px">Status: <b id="vStat">${s.elKey?'ElevenLabs':'Free AI voice (on this phone)'}</b></p>`};
{const iw=invWire;invWire=function(tab,sub,m){iw(tab,sub,m);const qs=$('#qStory',m);if(qs)qs.onclick=()=>{snd('tap');openWalkCard()};
 if(tab!=='settings')return;const s=S.set;const k=$('#elK',m);
 k.onchange=()=>{s.elKey=k.value.trim();s.vEngine=s.elKey?'eleven':'kokoro';if(!s.elKey)Voice.startKokoro();Voice.cache.clear();save();$('#vStat').textContent=s.elKey?'ElevenLabs':'Free AI voice (on this phone)';toast(s.elKey?'ElevenLabs voices on':'Free AI voice on')};
 $$('.vid',m).forEach(inp=>inp.onchange=()=>{s.elVoices=s.elVoices||{};const v=inp.value.trim();if(v)s.elVoices[inp.dataset.v]=v;else delete s.elVoices[inp.dataset.v];Voice.cache.clear();save()});
 const tl={bokeh:"Hi. I'm Bokeh. This is my voice. Don't wear it out.",grandma:"My dear grandchild. Welcome home."};
 $$('.vT',m).forEach(b=>b.onclick=()=>{k.onchange&&s.elKey!==k.value.trim()&&k.onchange();S.set.voice=1;const id=b.dataset.t;speak(id,tl[id]||`Hello! I'm ${NPCS[id].name}. Nice to meet you.`)})}}

// ---------- Bokeh's hint comes with a "let's do it" ----------
bokehChat=function(){const g=guideGoal();const lines=[["What should I do now?",'hint'],["Tell me about Nora",'nora'],["How are you, Bokeh?",'how']];
 const m=modal(`<div class="panel talk convo"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG('bokeh')}</div><div style="flex:1"><h2>Bokeh</h2></div></div><p style="font-size:18px">Mrrp. What?</p><div class="replies">${lines.map((l,k)=>`<button class="reply me" data-k="${k}"><span class="meTag">${esc(S.name||'You')}</span>${l[0]}</button>`).join('')}</div></div>`,true);
 $$('.reply',m).forEach(b=>b.onclick=()=>{snd('tap');const kind=lines[+b.dataset.k][1];const t=kind==='hint'?hintText():kind==='nora'?pick(BOKEH_BENCH_STORIES):pick(["Tired. I've been awake for almost an hour.","I'm fine. I'm a cat. We're always fine. Or furious. Rarely in between.","Hungry. Unrelated to the question. Always hungry."]);
  const act=kind==='hint'&&g?(g.tgt&&g.tgt.k==='btn'?["Let's walk!",()=>openWalkCard()]:["Let's do it!",()=>{}]):null;
  modal(`<div class="panel talk convo"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG('bokeh')}</div><div style="flex:1"><h2>Bokeh</h2></div>${sayBtn('bokeh',t)}</div><p style="font-size:18px">${t}</p>${act?`<button class="btn green" id="bkDo">${act[0]}</button>`:''}<div class="replies"><button class="reply me" id="bkOk"><span class="meTag">${esc(S.name||'You')}</span>Thanks, Bokeh</button></div></div>`,true);speak('bokeh',t);
  $('#bkOk').onclick=()=>{stopSpeak();closeModal()};if(act)$('#bkDo').onclick=()=>{stopSpeak();closeModal();snd('ok');act[1]()}})};
hintText=function(){if(S.end)return"Lumen Falls glows again! Take a walk, decorate the house, help people.";const g=guideGoal();if(g)return g.text+'.';return stageHint()||"Go for a walk. Every minute counts."};

// ---------- walk loading = one long story moment ----------
const DOOR_LINES=["Shoes on. Bokeh is stretching.","Bokeh is checking the weather. With his nose.","Asking the pigeons for directions…","Bokeh is sniffing out your streets…","Counting the trees on the way…","Finding a route that's exactly right…","Bokeh stopped to look at a leaf. Again."];
function walkLoopSVG(){return `<svg viewBox="0 0 300 380" class="doorS loop"><rect width="300" height="380" fill="#cfe9f6"/><g class="clouds"><ellipse cx="60" cy="70" rx="40" ry="14" fill="#fff"/><ellipse cx="230" cy="110" rx="50" ry="16" fill="#fff"/></g><path d="M0 250Q150 210 300 250V380H0Z" fill="#9fd27a"/><path d="M110 380L140 250H160L190 380Z" fill="#ead19a"/><g class="trees">${[30,70,240,275].map((x,i)=>`<g transform="translate(${x} ${240+(i%2)*14})"><rect x="-3" y="0" width="6" height="18" fill="#7a5034"/><circle cy="-6" r="15" fill="#6fae55"/></g>`).join('')}</g>
 <g class="lgGirl"><ellipse cx="0" cy="96" rx="22" ry="5" fill="rgba(0,0,0,.18)"/><rect class="lgL" x="-11" y="52" width="8" height="44" rx="4" fill="#3c4a6a"/><rect class="lgR" x="3" y="52" width="8" height="44" rx="4" fill="#3c4a6a"/><path d="M-20 6Q0 -4 20 6L16 60H-16Z" fill="#e8b23a"/><circle cx="0" cy="-12" r="16" fill="#7a4a2a"/></g>
 <g class="lgCat"><ellipse cx="0" cy="22" rx="16" ry="11" fill="#e39a52"/><circle cx="12" cy="10" r="10" fill="#eea762"/><path d="M6 3l2 -10l6 7zM14 2l5 -9l2 10z" fill="#eea762"/><path d="M-14 18q-14 -10 -6 -24" stroke="#d98b47" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`}
doorOpen=function(){const o=$('#doorOv');if(!o)return;if(!$('#doorArt')){o.innerHTML='<div id="doorArt"></div><p id="doorT"></p><div id="doorUI"></div>';const ui=$('#doorUI');['#wLoadTxt','#wLoadBtns'].forEach(s=>{const e=$(s);if(e)ui.appendChild(e)})}
 $('#doorArt').innerHTML=doorSVG();let li=Math.floor(Math.random()*DOOR_LINES.length);$('#doorT').textContent=DOOR_LINES[li];const ui=$('#doorUI');ui.classList.remove('late');void ui.offsetWidth;ui.classList.add('late');
 o.classList.remove('out');o.classList.add('on');clearInterval(o._iv);const t0=Date.now();let looped=false;
 o._iv=setInterval(()=>{const el=Date.now()-t0;const loading=$('#wLoad').classList.contains('on');
  if(el>3200&&!loading){clearInterval(o._iv);o.classList.add('out');setTimeout(()=>o.classList.remove('on','out'),700);return}
  if(el>3200&&!looped){looped=true;$('#doorArt').innerHTML=walkLoopSVG()}
  if(el%2400<300&&el>1500){li=(li+1)%DOOR_LINES.length;$('#doorT').textContent=DOOR_LINES[li]}},300)};
{const f=Walk.finish;Walk.finish=function(s){const o=$('#doorOv');if(o){clearInterval(o._iv);o.classList.remove('on','out')}return f.call(this,s)}}

// ---------- toy map: drag to look around, zoom-out fits the whole route ----------
WMap.fitZ=function(){const R=this.route;if(!R||!this.W)return .62;const b=R.pts.reduce((m,p)=>[Math.min(m[0],p[0]),Math.min(m[1],p[1]),Math.max(m[2],p[0]),Math.max(m[3],p[1])],[1e9,1e9,-1e9,-1e9]);this.bc=[(b[0]+b[2])/2,(b[1]+b[3])/2];return clamp(Math.min((this.W-60)/(b[2]-b[0]+1),(this.H-260)/(b[3]-b[1]+1)),.08,1.2)};
{const sv=Walk.setView;Walk.setView=function(v){WMap.pan=null;return sv.call(this,v)}}
function mapPanInit(){const cv=$('#wmap');if(!cv||cv._pan)return;cv._pan=1;let last=null;
 const down=e=>{const t=e.touches?e.touches[0]:e;last=[t.clientX,t.clientY]};const move=e=>{if(!last||!Walk.view)return;const t=e.touches?e.touches[0]:e;const z=(Walk.zf||1);WMap.pan=WMap.pan||[0,0];WMap.pan[0]-=(t.clientX-last[0])/z;WMap.pan[1]-=(t.clientY-last[1])/z;last=[t.clientX,t.clientY];e.preventDefault&&e.preventDefault()};const up=()=>{last=null};
 cv.addEventListener('touchstart',down,{passive:true});cv.addEventListener('touchmove',move,{passive:false});cv.addEventListener('touchend',up);cv.addEventListener('mousedown',down);addEventListener('mousemove',e=>{if(last)move(e)});addEventListener('mouseup',up);
 cv.addEventListener('dblclick',()=>{WMap.pan=null})}

// ---------- clues look like what the story says ----------
CLUES.page.icon='page';CLUES.footprints.icon='prints';CLUES.clipping.icon='news';CLUES.echo56.icon='sparks';CLUES.list.icon='list';CLUES.pinkglow.icon='glow';CLUES.watchglow.icon='watch';CLUES.echorun.icon='run';CLUES.pages.icon='pages';
{const cs=clueSVG;clueSVG=function(icon,locked){const A={
 page:`<g transform="rotate(-8 50 50)"><path d="M24 14H76V80L70 86L64 80L58 86L52 80L46 86L40 80L34 86L24 80Z" fill="#fbf3df" stroke="#c9b48e" stroke-width="2"/>${[28,38,48,58,68].map(y=>`<path d="M32 ${y}h${30+(y%3)*4}" stroke="#7a8aa8" stroke-width="2.4" stroke-linecap="round"/>`).join('')}<path d="M30 22h28" stroke="#5a3a2a" stroke-width="3" stroke-linecap="round"/></g>`,
 prints:`<g fill="#6fe0d0" opacity=".9"><ellipse cx="38" cy="66" rx="9" ry="16" transform="rotate(-12 38 66)"/><ellipse cx="36" cy="44" rx="7" ry="6"/><ellipse cx="64" cy="40" rx="9" ry="16" transform="rotate(10 64 40)"/><ellipse cx="66" cy="18" rx="7" ry="6"/></g>`,
 news:`<g transform="rotate(5 50 50)"><rect x="16" y="18" width="68" height="62" fill="#efe9dc" stroke="#b9b09c" stroke-width="2"/><rect x="22" y="24" width="56" height="9" fill="#3a3226"/><rect x="22" y="38" width="24" height="20" fill="#9a9284"/>${[40,46,52,58,64,70].map(y=>`<path d="M${y<60?50:22} ${y}H78" stroke="#8a8274" stroke-width="2"/>`).join('')}</g>`,
 sparks:[0,1,2,3,4].map(i=>{const a=i/5*6.283-1.57;return `<circle cx="${50+Math.cos(a)*24}" cy="${52+Math.sin(a)*24}" r="7" fill="#fff3b0"/><circle cx="${50+Math.cos(a)*24}" cy="${52+Math.sin(a)*24}" r="12" fill="#ffd56a" opacity=".35"/>`}).join('')+'<circle cx="50" cy="52" r="10" fill="#bfe8ff"/>',
 list:`<rect x="22" y="12" width="56" height="76" rx="3" fill="#fffaf0" stroke="#c9b48e" stroke-width="2"/>${[26,40,54,68].map((y,i)=>`<path d="M30 ${y}l4 4l7 -8" stroke="${i<2?'#c0435a':'#bbb'}" stroke-width="3" fill="none"/><path d="M46 ${y}h24" stroke="#7a8aa8" stroke-width="2.4"/>`).join('')}`,
 glow:`<circle cx="50" cy="50" r="34" fill="#ff9ad5" opacity=".25"/><circle cx="50" cy="50" r="22" fill="#ff9ad5" opacity=".45"/><circle cx="50" cy="50" r="11" fill="#ffe3f4"/>`,
 watch:`<path d="M50 10v10" stroke="#c99a2a" stroke-width="5"/><circle cx="50" cy="12" r="6" fill="none" stroke="#c99a2a" stroke-width="3"/><circle cx="50" cy="56" r="32" fill="#e0b04a"/><circle cx="50" cy="56" r="25" fill="#fffaf0"/><path d="M50 56V38M50 56l12 6" stroke="#3a3226" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="56" r="25" fill="#ff9ad5" opacity=".18"/>`,
 run:`<g opacity=".8"><circle cx="56" cy="20" r="9" fill="#d9c4a6"/><path d="M54 30L44 56L60 66L52 90M44 56L30 76M50 38L70 48M50 38L32 42" stroke="#d9c4a6" stroke-width="7" stroke-linecap="round" fill="none"/></g>`,
 pages:`${[0,1,2].map(i=>`<rect x="${20+i*4}" y="${20-i*4}" width="56" height="66" rx="2" fill="${['#efe4c8','#f6ecd2','#fbf3df'][i]}" stroke="#c9b48e" stroke-width="1.6" transform="rotate(${-6+i*5} 50 50)"/>`).join('')}<path d="M18 52H84" stroke="#b5584a" stroke-width="4"/><circle cx="50" cy="52" r="5" fill="#b5584a"/>`};
 if(!A[icon])return cs(icon,locked);return `<svg viewBox="0 0 100 100" style="${locked?'filter:grayscale(1) opacity(.35)':''}">${A[icon]}</svg>`}}
// 3D versions for real AR
function clueMesh(key){const q=new Geo(),C=hx,T=M4.T,S_=M4.S,ch=M4.ch,RX=M4.RX,RZ=M4.RZ;const ic=(CLUES[key]||{}).icon;
 const paper=(M,c)=>{q.add(boxP(.22,.004,.3),M,C(c||'#fbf3df'));for(let i=0;i<5;i++)q.add(boxP(.14-((i*3)%4)*.01,.006,.008),ch(M,T(-.01,.003,-.09+i*.045)),C('#7a8aa8'))};
 if(ic==='page')paper(ch(RX(-1.2),RZ(.15)));
 else if(ic==='pages'){for(let i=0;i<3;i++)paper(ch(T(0,i*.012,0),M4.RY(i*.12),RX(-1.1)),['#efe4c8','#f6ecd2','#fbf3df'][i]);q.add(boxP(.26,.02,.02),ch(RX(-1.1),T(0,.02,0)),C('#b5584a'))}
 else if(ic==='news'){q.add(boxP(.32,.004,.24),RX(-1.2),C('#efe9dc'));q.add(boxP(.26,.007,.04),ch(RX(-1.2),T(0,.003,-.08)),C('#3a3226'));q.add(boxP(.1,.007,.08),ch(RX(-1.2),T(-.08,.003,.02)),C('#9a9284'))}
 else if(ic==='list'){q.add(boxP(.2,.004,.28),RX(-1.2),C('#fffaf0'));for(let i=0;i<4;i++)q.add(boxP(.12,.007,.01),ch(RX(-1.2),T(.02,.003,-.09+i*.06)),C(i<2?'#c0435a':'#7a8aa8'))}
 else if(ic==='watch'){q.add(cylP(.1,.1,.03,24),RX(Math.PI/2),C('#e0b04a'));q.add(cylP(.08,.08,.035,24),RX(Math.PI/2),C('#fffaf0'));q.add(boxP(.006,.06,.04),T(0,.0,.02),C('#3a3226'));q.add(sphP(8,6),ch(T(0,.12,0),S_(.025)),C('#c99a2a'))}
 else if(ic==='prints'){[[-.08,.1],[.08,-.1]].forEach(([x,z])=>{q.add(sphP(10,6),ch(T(x,0,z),S_(.06,.006,.11)),C('#6fe0d0'));q.add(sphP(8,6),ch(T(x,0,z-.15),S_(.045,.006,.04)),C('#6fe0d0'))})}
 else if(ic==='sparks'){for(let i=0;i<5;i++){const a=i/5*6.283;q.add(sphP(8,6),ch(T(Math.cos(a)*.18,Math.sin(i*1.7)*.05,Math.sin(a)*.18),S_(.04)),C('#fff3b0'))}q.add(sphP(10,8),S_(.06),C('#bfe8ff'))}
 else if(ic==='glow'){q.add(sphP(12,8),S_(.1),C('#ff9ad5'));q.add(sphP(10,8),S_(.05),C('#ffe3f4'))}
 else if(ic==='run'){q.add(sphP(8,6),ch(T(0,.32,0),S_(.05)),C('#e8d4b4'));q.add(cylP(.03,.04,.24,6),T(0,.06,0),C('#e8d4b4'));q.add(cylP(.015,.015,.2,5),ch(T(0,.08,0),RZ(.5)),C('#e8d4b4'));q.add(cylP(.015,.015,.2,5),ch(T(0,.08,0),RZ(-.5)),C('#e8d4b4'));q.add(cylP(.015,.015,.18,5),ch(T(0,.26,0),RZ(1.2)),C('#e8d4b4'))}
 else q.add(sphP(12,8),S_(.1),C('#ffe08a'));return q}
// real AR: starts right away, the clue is already there, Bokeh tells you which way to turn
const XR2={ok:false,check(){try{if(window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported)navigator.xr.isSessionSupported('immersive-ar').then(v=>{this.ok=!!v}).catch(()=>{})}catch(e){}},
 async start(st){let session;try{session=await navigator.xr.requestSession('immersive-ar',{optionalFeatures:['dom-overlay','hit-test','local-floor'],domOverlay:{root:$('#xrDom')}})}catch(e){this.ok=false;return Cam.open('find',st)}
  $('#xrDom').classList.add('on');const msg=$('#xrMsg');msg.innerHTML='Look around…';snd('magic');
  const cv=document.createElement('canvas');const gl=cv.getContext('webgl',{xrCompatible:true,alpha:true});const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};const pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,World.VS));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,World.FS));gl.linkProgram(pg);gl.useProgram(pg);
  const u={};['uVP','uM','uT','uWave','uSun','uCam','uFog','uEm','uA','uTint','uOut','uFd','uSat'].forEach(k=>u[k]=gl.getUniformLocation(pg,k));const aP=gl.getAttribLocation(pg,'aP'),aN=gl.getAttribLocation(pg,'aN'),aC=gl.getAttribLocation(pg,'aC');
  const mk=g=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.a),gl.STATIC_DRAW);return{b,n:g.a.length/9}};
  const obj=mk(clueMesh(st.clue));const hg=new Geo();hg.add(sphP(16,10),M4.S(.2),hx('#fff3b0'));const halo=mk(hg);
  const draw=(m,M,VP,cam,em,a)=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(aN);gl.vertexAttribPointer(aN,3,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(aC);gl.vertexAttribPointer(aC,3,gl.FLOAT,false,36,24);
   gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uM,false,M);gl.uniform3fv(u.uCam,cam);gl.uniform3fv(u.uSun,[.4,.8,.3]);gl.uniform3fv(u.uFog,[1,1,1]);gl.uniform1f(u.uEm,em);gl.uniform1f(u.uA,a);gl.uniform3fv(u.uTint,[1,1,1]);gl.uniform1f(u.uWave,0);if(u.uOut)gl.uniform1f(u.uOut,0);if(u.uFd)gl.uniform1f(u.uFd,200);if(u.uSat)gl.uniform1f(u.uSat,1);gl.drawArrays(gl.TRIANGLES,0,m.n)};
  await gl.makeXRCompatible();session.updateRenderState({baseLayer:new XRWebGLLayer(session,gl)});const ref=await session.requestReferenceSpace('local');
  let pos=null,inView=false,done=false,t=0;
  session.addEventListener('select',()=>{if(inView&&!done){done=true;snd('ok');haptic([30,40,30]);session.end()}else{snd('no')}});
  session.addEventListener('end',()=>{$('#xrDom').classList.remove('on');if(done){const cl=CLUES[st.clue]||{name:'Clue',desc:''};Walk.stationDone({photo:'',title:cl.name,text:cl.desc,clue:st.clue})}});
  $('#xrClose').onclick=()=>session.end();
  const frame=(ts,f)=>{session.requestAnimationFrame(frame);t=ts/1000;const pose=f.getViewerPose(ref);const L=session.renderState.baseLayer;gl.bindFramebuffer(gl.FRAMEBUFFER,L.framebuffer);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);if(!pose)return;
   const vm=pose.transform.matrix,vp0=pose.transform.position,fx=-vm[8],fz=-vm[10];
   if(!pos){const a0=Math.atan2(fx,fz)+(Math.random()<.5?-1:1)*(1.6+Math.random()*1.2);pos=[vp0.x+Math.sin(a0)*1.5,vp0.y-.35,vp0.z+Math.cos(a0)*1.5]}
   const dx=pos[0]-vp0.x,dz=pos[2]-vp0.z,ang=Math.atan2(fx*dz-fz*dx,fx*dx+fz*dz),deg=ang*180/Math.PI;inView=Math.abs(deg)<24;
   msg.innerHTML=inView?'✨ <b>There it is!</b> Tap the screen to pick it up':deg>0?'<span class="xa">←</span> Turn left':'Turn right <span class="xa">→</span>';
   for(const view of pose.views){const vp=L.getViewport(view);gl.viewport(vp.x,vp.y,vp.width,vp.height);const VP=M4.mul(new Float32Array(view.projectionMatrix),new Float32Array(view.transform.inverse.matrix));const cp=view.transform.position,cam=[cp.x,cp.y,cp.z];
    const by=pos[1]+Math.sin(t*2)*.04;draw(obj,M4.ch(M4.T(pos[0],by,pos[2]),M4.RY(t*.8),M4.S(1.6)),VP,cam,.35,1);
    gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.depthMask(false);draw(halo,M4.ch(M4.T(pos[0],by,pos[2]),M4.S(1.4+Math.sin(t*3)*.1)),VP,cam,1,.22);gl.depthMask(true);gl.disable(gl.BLEND)}};
  session.requestAnimationFrame(frame)}};
{const co=Cam.open.bind(Cam);Cam.open=function(mode,st){if(mode==='find'&&XR2.ok&&navigator.xr){this.mode=mode;this.st=st;return XR2.start(st)}return co(mode,st)}}

// ---------- boot ----------
function v10Init(){voiceBoot();XR2.check();mapPanInit();const x=$('#xrBtn');if(x)x.style.display='none'}
{const b=boot;boot=function(){b();v10Init()}}

window.addEventListener('DOMContentLoaded',boot);
