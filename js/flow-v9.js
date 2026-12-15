// v9 FLOW: opening, Bokeh as a cat, conversations, grandma's house, town HUD, inventory (Quests/Folder/Walking/Settings), walk setup.
// Lines 3112-3407 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== v9: the flow from the wall sketches =====================
const GAME_NAME='A Very Cool Running Game';
try{document.title=GAME_NAME}catch(e){}
Object.keys(NPCS).forEach(id=>{NPCS[id].role=''});

// ---------- Bokeh is a cat now (2D) ----------
function catSVG(){return `<svg class="bokeh cat" viewBox="-50 -52 100 100" xmlns="http://www.w3.org/2000/svg">
<ellipse cx="0" cy="43" rx="30" ry="5" fill="rgba(60,40,20,.14)"/>
<path d="M20 34Q46 30 40 6Q36 -8 44 -14" stroke="#d98b47" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M40 4Q37 -6 43 -12" stroke="#b86d31" stroke-width="9" fill="none" stroke-linecap="round" stroke-dasharray="4 6"/>
<ellipse cx="0" cy="24" rx="25" ry="19" fill="#e9a05a"/><path d="M-20 14q4 -4 8 0M-22 24q4 -4 8 0M12 14q4 -4 8 0M14 24q4 -4 8 0" stroke="#c27634" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="29" rx="12" ry="12" fill="#f8e3c6"/><ellipse cx="-10" cy="41" rx="8" ry="4.5" fill="#f8e3c6"/><ellipse cx="10" cy="41" rx="8" ry="4.5" fill="#f8e3c6"/>
<path d="M-20 -18L-18 -42L-3 -29Z" fill="#eea762"/><path d="M-16 -22L-15.5 -35L-7 -28Z" fill="#f4b9a8"/><path d="M20 -18L18 -42L3 -29Z" fill="#eea762"/><path d="M16 -22L15.5 -35L7 -28Z" fill="#f4b9a8"/>
<circle cx="0" cy="-12" r="22" fill="#eea762"/><path d="M-6 -33q6 7 12 0M-3 -34v8M3 -34v8" stroke="#c27634" stroke-width="2.6" fill="none" stroke-linecap="round"/>
<ellipse cx="0" cy="-4" rx="12" ry="8.5" fill="#f8e3c6"/>
<path d="M-15 -13q5 -3.5 10 0" stroke="#3a2a22" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M5 -13q5 -3.5 10 0" stroke="#3a2a22" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M-14 -12.6q4 2.2 8 0M6 -12.6q4 2.2 8 0" stroke="#3a2a22" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M-2.6 -7h5.2l-2.6 3z" fill="#e58a8a"/><path d="M0 -4q-1.5 3.5 -5 2.5M0 -4q1.5 3.5 5 2.5" stroke="#7a4a3a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M-9 -5h-14M-9 -2.5l-13 3M9 -5h14M9 -2.5l13 3" stroke="#fff" stroke-width="1.2" opacity=".85" stroke-linecap="round"/></svg>`}
bokehSVG=catSVG;
{const _n=npcSVG;npcSVG=function(id){if(id==='bokeh')return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="50" fill="#fff0c4"/><g transform="translate(50 60) scale(.82)">${catSVG().replace(/<\/?svg[^>]*>/g,'')}</g></svg>`;return _n(id)}}
Fairy3D.init=async()=>{};Fairy3D.ready=false;
fairyInto=function(host){if(!host)return;host.classList.remove('has3d');host.innerHTML=catSVG()};

// ---------- Bokeh is a cat now (3D) ----------
function buildCatMesh(W){const q=new Geo(),C=hx,T=M4.T,S_=M4.S,ch=M4.ch,o='#e39a52',d='#b8692e',cr='#f6e2c4';
 q.add(sphP(12,8),ch(T(0,.2,0),S_(.15,.12,.22)),C(o));q.add(sphP(10,7),ch(T(0,.17,.06),S_(.1,.08,.13)),C(cr));
 [-.06,.04,.14].forEach(z=>q.add(boxP(.2,.012,.035),T(0,.318,z-.05),C(d)));
 q.add(sphP(12,8),ch(T(0,.36,.21),S_(.12,.11,.11)),C(o));q.add(sphP(8,6),ch(T(0,.33,.3),S_(.06,.045,.04)),C(cr));
 [-1,1].forEach(s=>{q.add(cylP(0,.05,.1,4),ch(T(.07*s,.43,.2),M4.RZ(-.3*s)),C(o));q.add(sphP(6,4),ch(T(.045*s,.385,.31),S_(.018,.01,.01)),C('#2e2622'))});
 q.add(sphP(5,4),ch(T(0,.345,.335),S_(.014,.01,.01)),C('#e58a8a'));
 [[-.07,.12],[.07,.12],[-.07,-.12],[.07,-.12]].forEach(([x,z])=>q.add(cylP(.03,.03,.14,6),T(x,0,z),C(cr)));
 for(let i=0;i<6;i++){const t=i/5;q.add(sphP(6,4),ch(T(0,.22+t*.26,-.22-Math.sin(t*1.6)*.14),S_(.035)),C(i%2?d:o))}
 return W.mesh(q)}
World.drawBokeh=function(P,c,VP,dt){if(!this.catM)this.catM=buildCatMesh(this);
 const sit=S.room==='home'&&!S.q.box&&this.room?[3.35,.62,-.6]:null;
 let tx,tz;if(sit){tx=sit[0];tz=sit[2]}else{tx=P.x+Math.cos(P.a+2.4)*1.05;tz=P.z-Math.sin(P.a+2.4)*1.05}
 this.bk=this.bk||[tx,0,tz];const b=this.bk;if(this._bkRoom!==!!this.room){this._bkRoom=!!this.room;b[0]=tx;b[2]=tz}
 const dx=tx-b[0],dz=tz-b[2],dd=Math.hypot(dx,dz),k=Math.min(1,dt*3.2);if(dd>.04){b[0]+=dx*k;b[2]+=dz*k}const mv=dd>.12;
 const gy=sit?sit[1]:this.room?0:this.groundY(b[0],b[2]);b[1]+=(gy-b[1])*Math.min(1,dt*10);
 let ta=mv?Math.atan2(dx,dz):sit?-Math.PI/2:Math.atan2(P.x-b[0],P.z-b[2]);this.bkA=this.bkA==null?ta:this.bkA;let da=Math.atan2(Math.sin(ta-this.bkA),Math.cos(ta-this.bkA));this.bkA+=da*Math.min(1,dt*6);
 const bob=mv?Math.abs(Math.sin(this.t*11))*.035:Math.sin(this.t*1.6)*.006;
 this.draw(this.catM,M4.ch(M4.T(b[0],b[1]+bob,b[2]),M4.RY(this.bkA),M4.S(1.55)),{})};

// ---------- conversations: replies, typing your name, permissions ----------
convo=function(lines,cb){let i=0;const step=()=>{let L=lines[i];if(Array.isArray(L))L={who:L[0],t:L[1],r:L[2]};const who=L.who,t=typeof L.t==='function'?L.t():L.t,last=i===lines.length-1;if(who!=='bokeh'&&who!=='grandma'){S.met=S.met||{};S.met[who]=1}
  const me=esc(S.name||'You');let foot;
  if(L.input)foot=`<input class="txt" id="cvIn" maxlength="16" placeholder="Your name" value="${esc(S.name||'')}" autocomplete="off" enterkeyhint="done"><button class="btn" id="cvGo">That's me</button>`;
  else if(L.perm)foot=`<div class="pmini"><span>👣 Steps</span><span>📍 Where you walk</span><span>📷 Camera</span></div><button class="btn green" id="cvAll">Allow</button><button class="linkb" id="cvLater">Maybe later</button>`;
  else foot=`<div class="replies">${(L.r||['…']).map((r,k)=>`<button class="reply me" data-k="${k}"><span class="meTag">${me}</span>${esc(r)}</button>`).join('')}</div>`;
  modal(`<div class="panel talk convo"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG(who)}</div><div style="flex:1"><h2>${NPCS[who].name}</h2>${who!=='bokeh'&&who!=='grandma'?heartsHTML(who):''}</div>${sayBtn(who,t)}</div><p style="font-size:18px">${t}</p>${foot}</div>`,true);speak(who,t);
  const next=()=>{snd('tap');stopSpeak();if(last){closeModal();cb&&cb()}else{i++;step()}};
  if(L.input){const go2=()=>{const v=$('#cvIn').value.trim();if(!v){$('#cvIn').focus();return}S.name=v;save();next()};$('#cvGo').onclick=go2;$('#cvIn').onkeydown=e=>{if(e.key==='Enter')go2()}}
  else if(L.perm){$('#cvAll').onclick=async()=>{$('#cvAll').disabled=true;$('#cvAll').textContent='Asking…';try{await askMotion();await askGeo();await askCam()}catch(e){}next()};$('#cvLater').onclick=next}
  else $$('.convo .reply').forEach(b=>b.onclick=next)};step()};
// tapping outside never skips a conversation
document.addEventListener('click',e=>{if(e.target&&e.target.id==='modal'&&$('#mIn .convo,#mIn .reveal'))e.stopPropagation()},true);

CONVOS.bk_meet=[
 ['bokeh',"Oh. You're here. Nora's grandkid. I'd get up, but I've been lying on her sofa for a week and I'm not stopping now.",["Hi... wait, you can talk?","You must be Bokeh."]],
 {who:'bokeh',t:"Yes, I talk. Yes, I'm Bokeh. No, I don't do tricks. And you are...?",input:1},
 ['bokeh',()=>`${S.name}. Nora said it so often I thought it was a kind of biscuit. She left you the house. And me. The will was unclear about who owns whom.`,["Nice to meet you, Bokeh"]],
 {who:'bokeh',t:"Before you go anywhere: this town only works if I can feel you walking. Your steps, where you walk, and a camera for the things people stop seeing.",perm:1},
 ['bokeh',"See the wooden box next to the cartons? Nora's diary is in there. And her old camera. Go on, open it. I'll supervise from here.",["Okay!"]]];

// ---------- one character only (for now) ----------
S.av=S.av||avDefault();S.av.body='girl';

// ---------- grandma's house, as drawn on the wall ----------
ROOMS.home.props=[{k:'rug',x:0,z:.6,c:'#b5584a'},{k:'wardrobe',x:0,z:-4.0,r:1.1,id:'wardrobe'},{k:'shelf',x:-3.3,z:-4.1,r:1.1},{k:'frame',x:-1.7,z:-4.38,id:'photo',y:1.7},
 {k:'crate',x:-4.6,z:-1.7,r:.7},{k:'crate',x:-4.55,z:-.6,r:.7},{k:'crate',x:-4.6,z:-1.2,y:.8,rot:.3},
 {k:'table',x:-3.1,z:1.3,r:.8,small:1},{k:'box',x:-3.1,z:1.3,id:'box',y:.82},
 {k:'sofa',x:3.6,z:-.6,rot:-Math.PI/2,r:1.25,id:'chair'},{k:'plant',x:4.85,z:-3.7,r:.5},{k:'ceillamp',x:0,z:-.4},
 {k:'window',x:-5.45,z:-.2,side:'l'},{k:'catbed',x:3.9,z:2.5},{k:'frontdoor',x:0,z:4.5}];
// can't leave before the box (and Bokeh)
{const lr=World.leaveRoom;World.leaveRoom=function(){if(S.room==='home'&&!S.q.box&&S.ch===0){const P=this.rp;if(P)P.z=Math.min(P.z,2.4);
  if(!S.seen.bk_meet){S.seen.bk_meet=1;save();convo(CONVOS.bk_meet,bkMeetDone)}else worldBubble('bokeh',"Not yet. The box first. Nora would want you to read it before you meet anyone.");return}return lr.apply(this,arguments)}}
// home fills your energy
{const er=World.enterRoom;World.enterRoom=function(id,at){const r=er.apply(this,arguments);if(id==='home'&&S.seen.bk_meet){energyTick();if(S.en<enMax()){S.en=enMax();save();refreshHUD();setTimeout(()=>toast('🏠 Home. Energy back to full ⚡',2600),700)}}return r}}
const _itemLabel=itemLabel;itemLabel=function(p){if(p.id==='wardrobe')return'Wardrobe';if(p.id==='box'&&S.q.box)return"Grandma's box";if(p.id==='chair')return'Rest on the sofa';return _itemLabel(p)};
{const ri=roomItem;roomItem=function(room,id){
 if(id==='wardrobe'){snd('tap');openWardrobe();return}
 if(id==='box'){if(S.q.box){snd('tap');go('sInv','folder');return}
  snd('tap');return playDiary(()=>{S.lens.none=1;S.items=S.items||{};S.items.camera=1;save();
   rewardReveal({art:cameraArt(),kick:'From the box',title:"Grandma Nora's camera",text:'It sees what people stop seeing. Now it is yours.',sub:'items'},()=>convo(CONVOS.after_diary,()=>{completeQuest('box');Guide.kick()}))})}
 return ri(room,id)}}
function openWardrobe(){const own=SHOP_CLOTHES.filter(i=>S.own[i.id]);
 const m=modal(`<div class="panel"><div class="mh"><h2 style="flex:1">Wardrobe</h2><button class="ib" id="wdX">${ic('x')}</button></div>
 ${own.length?own.map(it=>{const on=S.wear[it.slot]===it.id||(it.slot==='scarf'&&S.wear.scarf)||(it.slot==='glasses'&&S.wear.glasses);return `<div class="lrow"><b style="flex:1">${it.name}</b><button class="btn sm ${on?'green':'ghost'}" data-w="${it.id}">${on?'Wearing':'Wear'}</button></div>`}).join(''):`<p class="sub">Empty hangers. Rosie's store sells clothes and furniture.</p>`}</div>`,true);
 $('#wdX').onclick=closeModal;$$('[data-w]',m).forEach(b=>b.onclick=()=>{equip(SHOP_CLOTHES.find(i=>i.id===b.dataset.w),true);openWardrobe()})}

// ---------- the reward moment ----------
function cameraArt(){return `<svg viewBox="0 0 120 90"><rect x="8" y="22" width="104" height="60" rx="10" fill="#3a3a40"/><rect x="8" y="22" width="104" height="18" rx="8" fill="#c9a27a"/><rect x="18" y="12" width="26" height="14" rx="4" fill="#3a3a40"/><circle cx="62" cy="54" r="24" fill="#1d1d22"/><circle cx="62" cy="54" r="17" fill="#4f7fb0"/><circle cx="56" cy="48" r="5" fill="#fff" opacity=".8"/><circle cx="98" cy="32" r="4" fill="#f2bf4f"/></svg>`}
function rewardReveal(o,cb){snd('magic');confetti('#ffe08a',70);haptic&&haptic([30,40,30]);
 modal(`<div class="reveal"><div class="rays"></div><div class="rvArt">${o.art}</div><div class="kicker">${o.kick||'New!'}</div><h2>${o.title}</h2>${o.text?`<p>${o.text}</p>`:''}<div class="rvBtns">${o.sub?'<button class="btn ghost sm" id="rvSee">See it in my Folder</button>':''}<button class="btn" id="rvOk">${o.ok||'Nice!'}</button></div></div>`,true);
 if(o.sub)$('#rvSee').onclick=()=>{closeModal();go('sInv','folder',o.sub)};$('#rvOk').onclick=()=>{closeModal();cb&&cb()}}

// ---------- title + opening animation ----------
R.sIntro=()=>{const el=$('#sIntro');el.innerHTML=`<div class="art">${introScene()}<div class="fadeB"></div></div><div class="ttl"><h1>${GAME_NAME}</h1><p>A walking story</p></div><div class="introBody"><button class="btn" id="iGo">Start</button></div>`;
 $('#iGo').onclick=()=>{snd('tap');go('sOpening')}};
const OPENING=[
 {s:'letter',t:'My dear grandchild,'},
 {s:'funeral',t:'If you are reading this, my kettle is finally cold. Thank you for coming. I know you hate the rain.'},
 {s:'office',t:'You always sounded so tired on the phone. Life is too short for a desk that does not love you back.'},
 {s:'road',t:'The house in Lumen Falls is yours now. So is Bokeh. Feed him at seven-thirty. He will tell you the rest, whether you want him to or not.'},
 {s:'house',t:'Everything I never told you is in my old box. Look closely. This town has been waiting for you.\nAll my love, Grandma Nora'}];
function openArt(k){const W=400,H=720;const sky=(a,b)=>`<defs><linearGradient id="og${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#og${k})"/>`;
 const girl=(x,y,s=1,extra='')=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="96" rx="26" ry="6" fill="rgba(0,0,0,.18)"/><rect x="-12" y="52" width="9" height="44" rx="4" fill="#3c4a6a"/><rect x="3" y="52" width="9" height="44" rx="4" fill="#3c4a6a"/><path d="M-22 6Q0 -4 22 6L18 60H-18Z" fill="#e8b23a"/><circle cx="0" cy="-12" r="17" fill="#f1c7a3"/><path d="M-19 -12Q-18 -36 0 -34Q20 -34 19 -10Q22 14 12 24L10 -8Q0 -20 -10 -8L-12 24Q-22 12 -19 -12Z" fill="#7a4a2a"/>${extra}</g>`;
 if(k==='letter')return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${sky('#5a4a3e','#2e2620')}<ellipse cx="200" cy="300" rx="260" ry="200" fill="#f6c77a" opacity=".22"/><rect x="-20" y="460" width="440" height="300" fill="#6b4a30"/><g transform="rotate(-6 200 420)"><rect x="80" y="250" width="240" height="300" rx="6" fill="#fbf3df"/><text x="105" y="300" font-family="Caveat" font-size="30" fill="#5a3a2a">My dear grandchild,</text>${[340,372,404,436,468,500].map(y=>`<path d="M105 ${y}h${150+((y*7)%60)}" stroke="#b9a58a" stroke-width="3" stroke-linecap="round"/>`).join('')}</g><rect x="300" y="330" width="16" height="90" fill="#f3e7c8"/><path d="M308 330q-9 -16 0 -30q9 14 0 30z" fill="#ffcf5a"><animate attributeName="d" values="M308 330q-9 -16 0 -30q9 14 0 30z;M308 330q-7 -18 2 -32q7 16 -2 32z;M308 330q-9 -16 0 -30q9 14 0 30z" dur="1.2s" repeatCount="indefinite"/></path></svg>`;
 if(k==='funeral')return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${sky('#9aa3a8','#c9cdcc')}<path d="M0 470Q200 430 400 470V720H0Z" fill="#7d8a7a"/><rect x="250" y="380" width="70" height="100" rx="30" fill="#a7aaa6"/><rect x="262" y="400" width="46" height="5" fill="#8b8e8a"/>
  ${[[60,'#2b2b30'],[120,'#34343a'],[340,'#2b2b30']].map(([x,c])=>`<g transform="translate(${x} 470)"><rect x="-10" y="-60" width="20" height="70" rx="8" fill="${c}"/><circle cy="-70" r="11" fill="#d8b89a"/><path d="M-34 -84Q0 -118 34 -84Z" fill="#222"/><path d="M0 -84v30" stroke="#222" stroke-width="2"/></g>`).join('')}
  ${girl(200,420,1.05,'<path d="M-40 -40Q0 -80 40 -40Z" fill="#e8b23a"/><path d="M0 -40v34" stroke="#7a5a2a" stroke-width="2.5"/>')}
  <path d="M215 470q4 10 0 18" stroke="#fff" stroke-width="3" fill="none"/><g stroke="#e9f0f5" stroke-width="2" opacity=".7">${Array.from({length:46},(_,i)=>`<path d="M${(i*53)%400} ${(i*97)%700}l-6 22"><animate attributeName="transform" type="translate" values="0 -60;0 760" dur="${.9+(i%5)*.12}s" repeatCount="indefinite"/></path>`).join('')}</g></svg>`;
 if(k==='office')return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${sky('#c5ccd6','#e3e5e8')}<rect x="30" y="90" width="340" height="230" fill="#9aa8b8"/>${Array.from({length:14},(_,i)=>`<rect x="${40+(i%7)*48}" y="${130+Math.floor(i/7)*90+((i*13)%30)}" width="34" height="${150-((i*29)%60)}" fill="#7f8c9c"/>`).join('')}<rect x="30" y="90" width="340" height="230" fill="none" stroke="#f4f4f2" stroke-width="10"/><rect x="0" y="470" width="400" height="250" fill="#b9b2a6"/><rect x="40" y="430" width="200" height="16" fill="#8d7a64"/><rect x="70" y="360" width="90" height="62" rx="5" fill="#3a3d44"/><rect x="78" y="368" width="74" height="46" fill="#9fb4c9"/><rect x="108" y="422" width="14" height="10" fill="#3a3d44"/><rect x="180" y="410" width="34" height="22" rx="3" fill="#fff"/><text x="184" y="425" font-family="Rubik" font-size="9" fill="#555">ID</text>
  <g><animateTransform attributeName="transform" type="translate" values="0 0;150 0" dur="5s" fill="freeze"/>${girl(260,420,1,'<rect x="-26" y="20" width="52" height="34" rx="3" fill="#c9a06a"/><path d="M-14 22v-8h10v8" stroke="#6a8f4a" stroke-width="5" fill="none"/>')}</g></svg>`;
 if(k==='road')return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${sky('#f6d9a8','#f9eed6')}<circle cx="300" cy="210" r="46" fill="#ffe7a8"/><path d="M0 380Q120 320 220 360T400 340V720H0Z" fill="#a8c48a"/><path d="M0 430Q140 380 260 410T400 400V720H0Z" fill="#89b06c"/>${[[60,350],[110,330],[330,345],[360,320]].map(([x,y])=>`<g transform="translate(${x} ${y})"><rect x="-3" y="0" width="6" height="22" fill="#7a5034"/><circle cy="-6" r="16" fill="${['#e0803a','#d9a33c','#c9662f','#e9b44a'][x%4]}"/></g>`).join('')}
  ${[[300,350,'#e6d7bd','#a25a3a'],[330,352,'#d9cdb8','#6a7a9a'],[275,356,'#eadfc8','#5f8a4a']].map(([x,y,w,r])=>`<rect x="${x-10}" y="${y-14}" width="20" height="16" fill="${w}"/><path d="M${x-13} ${y-14}L${x} ${y-26}L${x+13} ${y-14}Z" fill="${r}"/>`).join('')}
  <path d="M-20 720Q160 560 300 380" stroke="#8c8476" stroke-width="70" fill="none"/><path d="M-20 720Q160 560 300 380" stroke="#f0e6c8" stroke-width="3" stroke-dasharray="14 16" fill="none"/>
  <g><animateTransform attributeName="transform" type="translate" values="-40 120;140 -120" dur="6s" fill="freeze"/><g transform="translate(120 520) rotate(-34)"><rect x="-60" y="-26" width="120" height="50" rx="12" fill="#e9b23a"/><rect x="-50" y="-18" width="22" height="18" rx="3" fill="#cfe6f2"/><rect x="-22" y="-18" width="22" height="18" rx="3" fill="#cfe6f2"/><rect x="6" y="-18" width="22" height="18" rx="3" fill="#cfe6f2"/><circle cx="-34" cy="26" r="10" fill="#333"/><circle cx="34" cy="26" r="10" fill="#333"/></g></g></svg>`;
 return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${sky('#e8d9bb','#d8c39e')}<rect x="0" y="470" width="400" height="250" fill="#a9784c"/><rect x="250" y="250" width="120" height="220" fill="#6b4428"/><rect x="258" y="260" width="50" height="200" fill="#8b5a3c"/><rect x="312" y="260" width="50" height="200" fill="#8b5a3c"/><rect x="20" y="370" width="70" height="60" fill="#a07a52"/><rect x="30" y="320" width="60" height="50" fill="#b08a62"/><rect x="40" y="200" width="70" height="90" fill="#bfe2f2" stroke="#8b5a3c" stroke-width="6"/>
  <path d="M300 430q40 -60 80 -30" stroke="#e39a52" stroke-width="10" fill="none" stroke-linecap="round"><animate attributeName="d" values="M300 430q40 -60 80 -30;M300 430q40 -40 82 -48;M300 430q40 -60 80 -30" dur="2.4s" repeatCount="indefinite"/></path>
  ${girl(180,430,1.25,'<g transform="translate(16 18) rotate(-12)"><rect x="-4" y="-6" width="34" height="42" rx="3" fill="#fbf3df"/><path d="M2 4h20M2 12h22M2 20h16" stroke="#b9a58a" stroke-width="2"/></g>')}<ellipse cx="200" cy="110" rx="200" ry="120" fill="#fff6d8" opacity=".35"/></svg>`}
R.sOpening=()=>{let i=0,tm=null;const el=$('#sOpening');
 const show=()=>{clearTimeout(tm);const o=OPENING[i];el.innerHTML=`<div class="opArt" id="opArt">${openArt(o.s)}</div><div class="opTag">Placeholder animation</div><button class="opSkip" id="opSkip">Skip ›</button><div class="opCap"><p>${esc(o.t).replace(/\n/g,'<br>')}</p><div class="opDots">${OPENING.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div></div>`;
  speak('grandma',o.t.replace(/\n/g,' '));$('#opSkip').onclick=e=>{e.stopPropagation();done()};el.onclick=()=>nx();tm=setTimeout(nx,Math.max(4800,o.t.length*68))};
 const nx=()=>{if(curScr!=='sOpening')return;i++;if(i>=OPENING.length)return done();show()};
 const done=()=>{clearTimeout(tm);stopSpeak();el.onclick=null;S.onb=1;S.room='home';S.rumour[0]=1;S.av=avDefault();save();go('sWorld')};show()};
BACKABLE.sOpening=0;

// ---------- town HUD (simplified) ----------
function stageProg(){const i=stageInfo();if(!i||S.end)return 1;const qs=curQuests();const qd=qs.length?qs.filter(qDone).length/qs.length:1;return clamp((i.need?i.min/i.need:1)*.6+qd*.25+(i.walks?.15:0),0,1)}
{const rh=refreshHUD;refreshHUD=function(){rh();const l=$('#wLvl');if(l)l.innerHTML=`<b>Level ${level()}</b><div class="lvBar"><i style="width:${Math.round(stageProg()*100)}%"></i></div>`}}
updWalkBtn=function(){const b=$('#wWalk');if(!b)return;const w=curWalk(),g=typeof guideGoal==='function'?guideGoal():null;const story=!!w&&!S.end;
 const hint=g&&!(g.tgt&&g.tgt.k==='btn')?'Next: '+g.text:story?w.title:'Walk anywhere you like';
 b.innerHTML=`${ic('play')}<span><small>${esc(hint)}</small>${story?'Story walk':'Walk'}</span>`;b.onclick=()=>{snd('tap');story?openWalkCard():openFreeSetup()}};
{const gt=Guide.tick.bind(Guide);Guide.tick=function(W,dt){gt(W,dt);if(this.lastGoal!==this._lg2){this._lg2=this.lastGoal;updWalkBtn()}}}
function bokehChat(){const lines=[["What should I do now?",()=>hintText()],["Tell me about Nora",()=>pick(BOKEH_BENCH_STORIES)],["How are you, Bokeh?",()=>pick(["Tired. I've been awake for almost an hour.","I'm fine. I'm a cat. We're always fine. Or furious. Rarely in between.","Hungry. Unrelated to the question. Always hungry."])]];
 const m=modal(`<div class="panel talk convo"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG('bokeh')}</div><div style="flex:1"><h2>Bokeh</h2></div></div><p style="font-size:18px">Mrrp. What?</p><div class="replies">${lines.map((l,k)=>`<button class="reply me" data-k="${k}"><span class="meTag">${esc(S.name||'You')}</span>${l[0]}</button>`).join('')}</div></div>`,true);
 $$('.reply',m).forEach(b=>b.onclick=()=>{snd('tap');const t=lines[+b.dataset.k][1]();modal(`<div class="panel talk convo"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG('bokeh')}</div><div style="flex:1"><h2>Bokeh</h2></div>${sayBtn('bokeh',t)}</div><p style="font-size:18px">${t}</p><div class="replies"><button class="reply me" id="bkOk"><span class="meTag">${esc(S.name||'You')}</span>Thanks, Bokeh</button></div></div>`,true);speak('bokeh',t);$('#bkOk').onclick=()=>{stopSpeak();closeModal()}})}
setInterval(()=>{if(curScr!=='sWorld'||modalOpen()||World.cine||$('#wBub').classList.contains('on')||!S.q.box)return;if(Math.random()<.5)worldBubble('bokeh',pick(BOKEH_BENCH_STORIES));else{const h=hintText();if(h)worldBubble('bokeh',h)}},80000);

// ---------- inventory: △ quests · □ folder · ○ walking · ☆ settings ----------
const REQ_WHO={r_round:'fennel',r_seat:'bokeh',r_cup:'miri',r_wheels:'moss',r_plant:'petunia',r_animal:'dot'};
const REP_WHO={flowers:'fennel',stalls:'miri',lamps:'dot',bridge:'zalman',stage:'pim'};
const REP_LINE={flowers:"Tulips! Along the whole path! People stop to look, and when people stop, they talk to me.",stalls:"Real market stalls. I can sell bread outside again. Don't tell anyone I smiled.",lamps:"Lights on the square. Biscuit can finally see the cats he's chasing. Thank you, citizen.",bridge:"The old bridge. My father built the first one. Walk over it slowly. It remembers.",stage:"A pedestal for the Stone. For the museum. I mean, for the town. For the town."};
const BIO={moss:"Collects the town's bins every morning, and most of its gossip. Was the first to welcome you. Knows about the frog.",fennel:"Runs Hartley's General Store. Sells gifts, clothes and furniture. Gossip is free.",miri:"The baker. Up at four every day. Food from her bakery gives you energy.",zalman:"The gravedigger, ninety-six years old. Was there in 1956.",dot:"The town's police officer. Biscuit the dog is technically her partner.",petunia:"The librarian. Knows where every paper in town is kept. Do not bend the pages.",twins:"Two curious kids. They notice everything adults stop noticing.",noni:"Their father. Generous, polite, and always somewhere else.",lou:"The antique dealer. Every object in his shop has a story, and a price.",pim:"The mayor. In town once a week. Collects things from 1956."};
function personMet(id){S.met=S.met||{};return S.met[id]||fr(id)>0}
{const t0=talk;talk=function(id){S.met=S.met||{};S.met[id]=1;return t0(id)}}
const FOLDER=[['letter','Letter','✉️'],['diary','Diary','📔'],['photos','Photos','📷'],['items','Items','🧺'],['crystals','Crystals','🔮'],['rewards','Rewards','🏅'],['people','People','👥']];
R.sInv=(tab='quests',sub)=>{let body='';const T=[['quests','△','Quests'],['folder','□','Folder'],['walking','○','Walking'],['settings','☆','Settings']];
 if(tab==='quests')body=invQuests();if(tab==='folder')body=sub?folderSub(sub):invFolder();if(tab==='walking')body=invWalking();if(tab==='settings')body=invSettings();
 $('#sInv').innerHTML=`<div class="invTop"><button class="ib" id="iBack" aria-label="Back">${ic('back')}</button><h1>${sub&&tab==='folder'?FOLDER.find(f=>f[0]===sub)[1]:T.find(x=>x[0]===tab)[2]}</h1><div class="chip">${sparkle()} ${S.coins}</div></div>
 <div class="tabs v9">${T.map(([k,s,l])=>`<button class="tab${k===tab?' on':''}" data-t="${k}"><span class="tsym">${s}</span>${l}</button>`).join('')}</div><div class="invBody v9">${body}</div>`;
 const m=$('#sInv');$('#iBack').onclick=()=>{snd('tap');if(sub)R.sInv('folder');else go('sWorld')};$$('.tab',m).forEach(b=>b.onclick=()=>{snd('tap');R.sInv(b.dataset.t)});
 invWire(tab,sub,m)};
function invQuests(){const reqs=todayReqs();let s='';
 if(S.end)s+=`<div class="iCard"><div class="kick">Story</div><h2>Lumen Falls glows again</h2><p class="lead">To be continued...</p></div>`;
 else{const i=stageInfo(),c=i.c,w=curWalk();const lead=(c.rumour||'').split(/(?<=[.!?])\s/)[0];
  s+=`<div class="iCard"><div class="kick">Story · stage ${S.ch+1} of 10</div><h2>${c.title}</h2><p class="lead">${lead}</p><div class="stBar big"><i style="width:${Math.round(stageProg()*100)}%"></i></div>
  <div class="checks">${curQuests().map(q=>`<div class="ck${qDone(q)?' done':''}"><span>${qDone(q)?'✓':''}</span>${q.text}</div>`).join('')}<div class="ck${i.walks?' done':''}"><span>${i.walks?'✓':''}</span>Story walk${w?': '+w.title:''}</div>${i.need?`<div class="ck${i.min>=i.need?' done':''}"><span>${i.min>=i.need?'✓':''}</span>Walk ${i.need} minutes in total <em>${i.min}/${i.need}</em></div>`:''}</div>
  <div class="row">${w?'<button class="btn sm green" id="qStory">Start story walk</button>':''}<button class="btn sm ghost" id="qMap">Map of all stages</button></div></div>`}
 s+=`<div class="kick">Today · requests</div>${reqs.map(r=>{const who=REQ_WHO[r.id]||'bokeh',done=S.board.done[r.id];return `<button class="lrow${done?' done':''}" data-req="${r.id}"><span class="pf">${npcSVG(who)}</span><span class="lt"><b>${r.title}</b><small>${NPCS[who].name} · ${r.reward} ${sparkle()}</small></span>${done?'<span class="tag ok">Done</span>':'<span class="go">›</span>'}</button>`}).join('')}`;
 s+=`<div class="kick">Make the town better</div>${Object.entries(REPAIRS).map(([k,r])=>{const done=S.repairs[k],avail=!r.after||S.ch>=r.after||S.end,who=REP_WHO[k];return `<div class="lrow${done?' done':''}"><span class="pf">${npcSVG(who)}</span><span class="lt"><b>${r.name}</b><small>${NPCS[who].name} asks: ${r.desc}</small></span>${done?'<span class="tag ok">Built</span>':avail?`<button class="btn sm" data-rep="${k}">${r.cost} ${sparkle()}</button>`:`<span class="tag">Stage ${r.after+1}</span>`}</div>`}).join('')}`;
 return s}
function invFolder(){const cnt={letter:'',diary:S.q.box?'':'🔒',photos:S.album.length||'',items:folderItems().length||'',crystals:`${S.shards.length}/5`,rewards:ACH.filter(a=>S.ach&&S.ach[a.id]).length+'/'+ACH.length,people:Object.keys(NPCS).filter(id=>id!=='bokeh'&&id!=='grandma'&&personMet(id)).length+1};const ready=achReady();
 return `<div class="fGrid">${FOLDER.map(([k,l,e])=>`<button class="fTile" data-sub="${k}"><span class="fe">${e}</span><b>${l}</b><small>${cnt[k]}</small>${k==='rewards'&&ready?`<i class="dotN">${ready}</i>`:''}</button>`).join('')}</div><p class="sub" style="text-align:center;margin-top:14px">You can also open this from Grandma's box at home.</p>`}
function folderItems(){const L=[];S.items=S.items||{};if(S.items.camera||S.q.box)L.push({k:'camera',n:"Grandma Nora's camera",d:'It sees what people stop seeing.',art:cameraArt()});
 S.clues.forEach(k=>{const c=CLUES[k];if(c)L.push({k,n:c.name,d:c.desc,art:clueSVG(c.icon)})});
 SHOP_CAMERA.filter(i=>(S.own[i.id]||S.lens[i.id])&&i.id!=='film').forEach(i=>L.push({k:i.id,n:i.name,d:i.desc,art:i.id==='compass'?'🧭':i.id==='charm'?'🍀':'🔍'}));
 S.mementos.forEach((m,i)=>L.push({k:'m'+i,n:m,d:'A memento from a side story.',art:'🖼️'}));return L}
function folderSub(k){
 if(k==='letter')return `<div class="letter v9"><p>${esc(LETTER1)}</p></div><button class="btn ghost sm" id="fRead">${ic('sound')} Read it to me</button>`;
 if(k==='diary')return S.q.box?`<div class="iCard"><h2>Grandma Nora's diary</h2><p class="lead">Sixty years of evenings. Ten pages torn out.</p><button class="btn sm" id="fDiary">Read it again</button></div>`:`<div class="empty">The diary is still in Grandma's box, at her house.</div>`;
 if(k==='photos')return S.album.length?`<div class="grid">${S.album.map((a,i)=>`<button class="ph" data-k="${i}"><img src="${a.src}" alt=""></button>`).join('')}</div>`:`<div class="empty">No photos yet.<br>Tap the camera during a walk.</div>`;
 if(k==='items'){const L=folderItems();return L.length?`<div class="iGrid">${L.map((it,i)=>`<button class="iTile" data-it="${i}"><span class="ia">${it.art}</span><b>${it.n}</b></button>`).join('')}</div>`:`<div class="empty">Nothing yet. Things you find on walks land here.</div>`}
 if(k==='crystals')return `<p class="sub">Five shards of the Lumen Stone.</p>${SHARDS.map(s=>{const has=S.shards.includes(s.id);return `<div class="lrow"><span class="sh">${shardSVG(has)}</span><span class="lt"><b>${has?s.name:'Shard '+s.id}</b><small>${has?s.where:'Not found yet'}</small></span></div>`}).join('')}`;
 if(k==='rewards')return ACH.map(a=>{const got=S.ach&&S.ach[a.id],ok=a.ok();return `<div class="lrow${got?' done':''}"><span class="fe2">${got||ok?'🏅':'🔒'}</span><span class="lt"><b>${a.t}</b><small>${a.d}</small></span>${got?'<span class="tag ok">✓</span>':ok?`<button class="btn sm green" data-ach="${a.id}">+${a.r}</button>`:`<span class="tag">+${a.r}</span>`}</div>`}).join('');
 if(k==='people'){const ids=Object.keys(NPCS).filter(id=>id!=='bokeh'&&id!=='grandma'&&personMet(id));return `<button class="lrow" data-p="bokeh"><span class="pf">${npcSVG('bokeh')}</span><span class="lt"><b>Bokeh</b><small>♥ always (he would deny it)</small></span><span class="go">›</span></button>${ids.map(id=>`<button class="lrow" data-p="${id}"><span class="pf">${npcSVG(id)}</span><span class="lt"><b>${NPCS[id].name}</b>${heartsHTML(id)}</span><span class="go">›</span></button>`).join('')}${ids.length<10?`<p class="sub" style="text-align:center;margin-top:10px">${10-ids.length} more people to meet in Lumen Falls.</p>`:''}`}
 return''}
function invWalking(){const H=S.hist,n=H.length,km=totM()/1000,mins=H.reduce((a,h)=>a+(h.t||0),0)/60,today=new Date().toDateString(),tSteps=H.filter(h=>new Date(h.d).toDateString()===today).reduce((a,h)=>a+h.steps,0),best=H.reduce((a,h)=>Math.max(a,h.m||0),0);
 const goals=[['First walk',n>=1],['5 walks',n>=5],['10,000 steps',S.totalSteps>=10000],['10 km',km>=10],['A 30-minute walk',H.some(h=>h.t>=1800)],['50,000 steps',S.totalSteps>=50000]];
 return `<div class="bigStats"><div><b>${S.totalSteps.toLocaleString('en')}</b><small>steps</small></div><div><b>${km.toFixed(1)}</b><small>km</small></div><div><b>${n}</b><small>walks</small></div></div>
 <div class="miniStats"><span>Today <b>${tSteps.toLocaleString('en')}</b> steps</span><span>Average <b>${n?(km/n).toFixed(2):0}</b> km</span><span>Average <b>${n?Math.round(mins/n):0}</b> min</span><span>Longest <b>${fmtD(best)}</b></span></div>
 <div class="kick">Goals</div><div class="goals">${goals.map(([t,ok])=>`<span class="${ok?'ok':''}">${ok?'✓ ':''}${t}</span>`).join('')}</div>
 <div class="kick">History</div>${n?H.map(h=>`<div class="hist"><span class="sw" style="background:${h.ok?'#8fd068':'#e6dfcf'}"></span><div style="flex:1"><b>${esc(h.title)}</b><small>${new Date(h.d).toLocaleDateString('en-GB')} · ${fmtD(h.m)} · ${h.steps.toLocaleString('en')} steps · ${fmtT(h.t)}</small></div><small>+${h.c}</small></div>`).join(''):'<div class="empty">No walks yet.</div>'}`}
function invSettings(){const s=S.set,tog=(id,on)=>`<button class="tog${on?' on':''}" id="${id}"></button>`,seg=(k,opts)=>`<div class="seg">${opts.map(([v,l])=>`<button data-k="${k}" data-v="${v}" class="${s[k]==v?'on':''}">${l}</button>`).join('')}</div>`;
 return `<div class="kick">You</div><div class="setRow"><span>Name</span><input class="txt" id="stName" value="${esc(S.name)}" style="font-size:17px;padding:8px;width:150px;border-width:2px;border-radius:14px"></div>
 <div class="kick">Sound</div><div class="setRow"><span>Music</span>${tog('tM',s.music)}</div><div class="setRow"><span>Sound effects</span>${tog('tS',s.sound)}</div><div class="setRow"><span>Voices</span>${tog('tV',s.voice)}</div>
 <div class="vBox"><b>Voice type</b><div class="seg wrap" id="vEng">${[['device','Phone voice'],['kokoro','AI voice (free)'],['openai','OpenAI'],['eleven','ElevenLabs'],['files','My MP3 files']].map(([v,l])=>`<button data-e="${v}" class="${(s.vEngine||'device')===v?'on':''}">${l}</button>`).join('')}</div><div id="vInfo"></div></div>
 <div class="kick">Walking</div><div class="setRow"><span>Save walk moments for the end<br><small>Calls, photos and stories wait until you finish, so nothing interrupts you</small></span>${tog('tL',s.lateStops)}</div>
 <div class="setRow"><span>Step length</span>${seg('stride',[[.6,'Short'],[.7,'Normal'],[.8,'Long']])}</div><div class="setRow"><span>Walk to move in town<br><small>Your real steps move you</small></span>${tog('tW',s.walkmove)}</div>
 <div class="row"><button class="btn ghost sm" id="stPerm">Permissions</button><button class="btn ghost sm" id="stReset" style="color:#a3443a">Start over</button></div>
 <div class="kick cheat">Cheats · for the prototype</div><div class="setRow"><span>Demo mode<br><small>Walks are simulated, no GPS</small></span>${tog('tD',s.demo)}</div>
 <div class="cheats"><button class="btn ghost sm" data-c="coins">+200 ✦</button><button class="btn ghost sm" data-c="en">Full energy</button><button class="btn ghost sm" data-c="min">+30 walk min</button><button class="btn ghost sm" data-c="quests">Finish stage tasks</button><button class="btn ghost sm" data-c="walk">Skip story walk</button><button class="btn ghost sm" data-c="next">Next stage</button></div>`}
function invWire(tab,sub,m){
 const qs=$('#qStory',m);if(qs)qs.onclick=()=>{snd('tap');openWalkCard()};const qm=$('#qMap',m);if(qm)qm.onclick=()=>{snd('tap');go('sMap')};
 $$('[data-req]',m).forEach(b=>b.onclick=()=>{if(S.board.done[b.dataset.req])return;snd('tap');openReqSetup(BOARD_REQUESTS.find(x=>x.id===b.dataset.req))});
 $$('[data-rep]',m).forEach(b=>b.onclick=()=>buildRepair(b.dataset.rep));
 $$('[data-sub]',m).forEach(b=>b.onclick=()=>{snd('tap');R.sInv('folder',b.dataset.sub)});
 const fr2=$('#fRead',m);if(fr2)fr2.onclick=()=>speak('grandma',LETTER1);const fd=$('#fDiary',m);if(fd)fd.onclick=()=>playDiary(()=>go('sInv','folder','diary'));
 $$('.ph',m).forEach(b=>b.onclick=()=>{const a=S.album[+b.dataset.k];modal(`<div class="panel pop"><div class="polaroid"><img src="${a.src}"><p>${a.label||new Date(a.d).toLocaleDateString('en-GB')}</p></div><div class="row"><button class="btn ghost sm" id="phDel">Delete</button><button class="btn sm" id="phOk">Close</button></div></div>`,true);$('#phOk').onclick=closeModal;$('#phDel').onclick=()=>{S.album.splice(+b.dataset.k,1);save();closeModal();R.sInv('folder','photos')}});
 $$('[data-it]',m).forEach(b=>b.onclick=()=>{const it=folderItems()[+b.dataset.it];modal(`<div class="reveal calm"><div class="rvArt">${it.art}</div><h2>${it.n}</h2><p>${it.d||''}</p><div class="rvBtns"><button class="btn" id="rvOk">Close</button></div></div>`,true);$('#rvOk').onclick=closeModal});
 $$('[data-ach]',m).forEach(b=>b.onclick=()=>{const a=ACH.find(x=>x.id===b.dataset.ach);S.ach[a.id]=1;S.coins+=a.r;save();refreshHUD();rewardReveal({art:'<div style="font-size:90px">🏅</div>',kick:'Reward',title:a.t,text:`+${a.r} sparkles`},()=>R.sInv('folder','rewards'))});
 $$('[data-p]',m).forEach(b=>b.onclick=()=>{const id=b.dataset.p;snd('tap');modal(`<div class="panel person"><div class="pf big">${npcSVG(id)}</div><h2>${NPCS[id].name}</h2>${id==='bokeh'?'':heartsHTML(id)}<p>${id==='bokeh'?"Grandma Nora's cat. Lazy, sarcastic, secretly loving. Walks with you everywhere, and complains about it.":BIO[id]||''}</p>${id!=='bokeh'?`<small class="sub">Talk every day and bring gifts to fill the hearts.</small>`:''}<button class="btn" id="pOk">Close</button></div>`,true);$('#pOk').onclick=closeModal});
 if(tab!=='settings')return;const s=S.set;
 $$('.seg button[data-k]',m).forEach(b=>b.onclick=()=>{s[b.dataset.k]=+b.dataset.v;save();$$(`.seg button[data-k="${b.dataset.k}"]`,m).forEach(x=>x.classList.toggle('on',x===b));snd('tap')});
 [['tV','voice'],['tM','music'],['tS','sound'],['tW','walkmove'],['tD','demo'],['tL','lateStops']].forEach(([id,k])=>{const e=$('#'+id,m);if(e)e.onclick=async()=>{s[k]=s[k]?0:1;e.classList.toggle('on',!!s[k]);save();snd('tap');if(k==='music'){s.music?Music.start('town'):Music.stop()}if(k==='walkmove'&&s.walkmove)await askMotion()}});
 vInfo();$$('#vEng button',m).forEach(b=>b.onclick=()=>{s.vEngine=b.dataset.e;save();$$('#vEng button',m).forEach(x=>x.classList.toggle('on',x===b));snd('tap');if(s.vEngine==='kokoro')Voice.startKokoro();Voice.cache.clear();vInfo()});
 $('#stName',m).onchange=e=>{const v=e.target.value.trim();if(v){S.name=v;save();toast('Name saved')}};$('#stPerm',m).onclick=()=>go('sPerm',true);
 $('#stReset',m).onclick=()=>{modal(`<div class="panel" style="text-align:center"><h2>Start over?</h2><p>All progress and photos will be deleted.</p><div class="row"><button class="btn ghost sm" id="rN">No</button><button class="btn sm" id="rY">Yes</button></div></div>`,true);$('#rN').onclick=closeModal;$('#rY').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()}};
 $$('[data-c]',m).forEach(b=>b.onclick=()=>{const c=b.dataset.c;snd('coin');if(c==='coins')S.coins+=200;if(c==='en')S.en=enMax();if(c==='min')S.stMin=(S.stMin||0)+30;if(c==='quests'){curQuests().forEach(q=>{S.q[q.id]=1});S.seen.bk_meet=1}if(c==='walk'&&!S.end){const cc=CHAPTERS[S.ch];S.wi=cc.walks.length}if(c==='next'&&!S.end){curQuests().forEach(q=>{S.q[q.id]=1});S.wi=CHAPTERS[S.ch].walks.length;S.stMin=STAGE_MIN[S.ch]||0;save();go('sWorld');setTimeout(checkStage,900);return}save();refreshHUD();toast('Done ✓')})}
// old entry points all lead to the new inventory
R.sQuests=(t)=>R.sInv(t==='walks'?'walking':t==='ach'?'folder':'quests',t==='ach'?'rewards':undefined);R.sJournal=()=>R.sInv('folder');openSettings=()=>go('sInv','settings');
{const sm=R.sMap;R.sMap=()=>{sm();const b=$('#mBack');if(b)b.onclick=()=>{snd('tap');go('sInv','quests')}}}

// ---------- visible impact: building something for the town ----------
const REP_AT={flowers:[0,0,12],stalls:[0,-1,8],lamps:[0,0,9],bridge:[null,0,6],stage:[0,-7.5,7]};
function buildRepair(k){const r=REPAIRS[k];if(!spend(r.cost,r.name))return;closeModal();go('sWorld');setTimeout(()=>World.cinema(k),400)}
World.growM=function(r){const g=this.grow&&this.grow[r];if(g==null)return null;const e=(this.t-g)/1.8;if(e>=1){delete this.grow[r];return null}if(e<0)return M4.S(.0001);const a=REP_AT[r],cx=a[0]==null?creekX(0):a[0],cz=a[1];const s=Math.max(.0001,1-Math.exp(-6*e)*Math.cos(9*e)),drop=(1-e)*(1-e)*5;return M4.ch(M4.T(cx,drop,cz),M4.S(s),M4.T(-cx,0,-cz))};
World.cinema=function(k){const a=REP_AT[k],x=a[0]==null?creekX(0):a[0],z=a[1],r=a[2];this.cine={eye:[x+r*.45,r*.85+4,z+r*1.05],look:[x,.6,z]};$('#sWorld').classList.add('cine');this.labels&&this.labels();
 setTimeout(()=>{S.repairs[k]=1;save();this.grow=this.grow||{};this.grow[k]=this.t;snd('magic');haptic&&haptic([40,60,40]);if(k==='bridge'||k==='flowers'||k==='lamps'||k==='stalls'||k==='stage')setTimeout(()=>confetti('#fff3b0',90),900)},1500);
 setTimeout(()=>{const who=REP_WHO[k];addFr(who,4);const cap=$('#cineCap');cap.innerHTML=`<div class="pf">${npcSVG(who)}</div><div><b>${REPAIRS[k].name}</b><p>${REP_LINE[k]}</p><small>♥ +1 with ${NPCS[who].name}</small></div>`;cap.classList.add('on');speak(who,REP_LINE[k])},3600);
 setTimeout(()=>{$('#cineCap').classList.remove('on');this.cine=null;$('#sWorld').classList.remove('cine');refreshHUD();this.labels&&this.labels()},9800)};

// ---------- walks: setup screen with a slider ----------
const STAGE_GOAL=[500,900,1200,1500,1800,2000,2200,2400,2600,2000];
const M_PER_MIN=80;
function fillerStations(n){const pool=BOKEH_BENCH_STORIES.slice().sort(()=>Math.random()-.5),tk=Object.keys(TASKS),out=[];for(let i=0;i<n;i++){if(i%2){const k=tk[Math.floor(Math.random()*tk.length)];out.push({t:'task',task:k,line:TASKS[k].p})}else out.push({t:'memory',line:pool[i%pool.length]})}return out}
function withFillers(stations,goal,base){const extra=Math.max(0,Math.round((goal-base)/450));const st=stations.slice();fillerStations(extra).forEach(f=>st.splice(Math.floor(Math.random()*(st.length+1)),0,f));return st}
mainDef=function(){const w=curWalk();if(!w)return null;const g=Math.max(STAGE_GOAL[S.ch]||w.goal,S.ch===0&&S.wi===0?500:0);return{kind:'main',ch:S.ch,wi:S.wi,title:w.title,goal:S.ch===0&&S.wi===0?500:Math.max(g,w.goal*.8),intro:w.intro,stations:w.stations,end:w.end,clue:w.clue,reward:30+S.ch*5,needs:w.needs,final:w.final}};
openWalkCard=function(){if(S.end){openFreeSetup();return}go('sStory',mainDef())};
function openFreeSetup(mins){go('sStory',{kind:'free',title:'Walk',goal:(mins||20)*M_PER_MIN,intro:['bokeh',pick(["Just us, walking. My favourite.","A walk without a mystery? Fine. I'll find one anyway.","Let's go. I'll judge the pigeons."])],stations:[],end:['bokeh','That was lovely. Same time tomorrow?'],reward:15})}
function openReqSetup(r){go('sStory',{kind:'free',req:r.id,title:r.title,goal:Math.max(800,r.n*600),intro:[REQ_WHO[r.id]||'bokeh',"Could you help me with this on your next walk? It would mean a lot."],stations:[],end:[REQ_WHO[r.id]||'bokeh','You did it! Thank you!'],reward:r.reward,reqObj:r})}
R.sStory=(def)=>{if(!def){go('sWorld');return}const main=def.kind==='main'||def.kind==='replay',ch=main?def.ch:S.ch;const block=main?walkBlock(CHAPTERS[def.ch].walks[def.wi]):null;
 const baseMin=Math.max(5,Math.round(def.goal/M_PER_MIN)),minM=def.kind==='free'&&!def.req?5:baseMin,maxM=def.final?baseMin:Math.max(baseMin+30,def.kind==='free'?90:baseMin*2);let mins=def.kind==='free'&&!def.req?Math.round(def.goal/M_PER_MIN):baseMin;
 const type=def.kind==='main'?(def.final?'The final race':'Story stage '+(def.ch+1)):def.kind==='replay'?'Replay':def.kind==='side'?'Side story':def.req?'Request':'Free walk';
 const intro=def.intro;$('#sStory').innerHTML=`<div class="art short">${storySceneCh(ch)}<div class="fadeB"></div></div><button class="ib backTL2" id="sBack" aria-label="Back">${ic('back')}</button>
 <div class="setupB"><span class="typeTag ${def.kind==='main'?'story':''}">${type}</span><h1>${esc(def.title)}</h1><div class="introL"><span class="pf">${npcSVG(intro[0])}</span><p>${intro[1]}</p></div>
  ${def.final?'':`<div class="sl"><div class="slT"><span>How long?</span><b id="slV"></b></div><input type="range" id="slR" min="${minM}" max="${maxM}" step="5" value="${mins}"></div>`}
  <div class="meta" id="sMeta"></div>${block?`<div class="note warn">🔒 ${block}</div>`:''}
  <button class="btn green" id="sGo" ${block?'disabled':''}>${ic('play')} ${block?'Not yet':'Start'}</button></div>`;
 const calc=()=>{const goal=mins*M_PER_MIN,rw=def.req?def.reward+Math.round((mins-baseMin)*1):def.kind==='free'?Math.round(mins*1.5):def.reward+Math.round((mins-baseMin)*1.2),en=def.final?30:Math.max(3,Math.round(mins/2.5));return{goal,rw,en}};
 const upd=()=>{const c=calc();const v=$('#slV');if(v)v.textContent=mins+' min';$('#sMeta').innerHTML=`<span><b>${fmtD(c.goal)}</b>distance</span><span><b>${mins} min</b>time</span><span><b>${c.rw} ${sparkle()}</b>reward</span><span><b>⚡ ${c.en}</b>energy</span>`};upd();
 const sl=$('#slR');if(sl)sl.oninput=()=>{mins=+sl.value;upd()};speak(intro[0],intro[1]);
 $('#sBack').onclick=()=>{snd('tap');go('sWorld')};
 if(!block)$('#sGo').onclick=()=>{const c=calc();if(!useEnergy(c.en))return;snd('ok');let st=def.stations;
  if(def.kind==='free'&&!def.req)st=fillerStations(Math.max(2,Math.round(mins/6)));else if(def.req){const r=def.reqObj||BOARD_REQUESTS.find(x=>x.id===def.req);st=[];for(let i=0;i<r.n;i++)st.push({t:'task',task:r.task,line:TASKS[r.task].p+(r.n>1?` (${i+1}/${r.n})`:'')});st=withFillers(st,c.goal,600)}else st=withFillers(def.stations,c.goal,def.goal);
  S.lastWalk={mins};save();Walk.start(Object.assign({},def,{goal:c.goal,reward:c.rw,stations:st,mins}))}};
BACKABLE.sStory=0;

// ---------- walks: stations at surprising distances, optional "save for the end" ----------
Walk.mkFr=function(n){const a=[];for(let i=0;i<n;i++){const b=(i+1)/(n+1),j=(Math.random()-.5)*.7/(n+1);a.push(clamp(b+j,.08,.94))}return a.sort((x,y)=>x-y)};
Walk.frac=function(i){return this.fr&&this.fr[i]!=null?this.fr[i]:(i+1)/(this.st.length+1)};
Walk.marks=function(){$('#pMarks').innerHTML=''};
{const st=Walk.start;Walk.start=function(def){this.fr=null;this.late=0;doorOpen();const r=st.call(this,def);this.fr=this.mkFr(def.stations.length);return r}}
function doorOpen(){const o=$('#doorOv');if(!o)return;o.innerHTML=doorSVG()+`<p id="doorT">${pick(["Shoes on. Bokeh is stretching.","Bokeh is checking the weather. With his nose.","Opening the door…"])}</p>`;o.classList.remove('out');o.classList.add('on');clearTimeout(o._t);clearTimeout(o._t2);o._t=setTimeout(()=>o.classList.add('out'),3000);o._t2=setTimeout(()=>o.classList.remove('on','out'),3700)}
function doorSVG(){return `<svg viewBox="0 0 300 380" class="doorS"><rect width="300" height="380" fill="#e8d9bb"/><rect x="0" y="330" width="300" height="50" fill="#a9784c"/><rect x="80" y="60" width="140" height="270" fill="#bfe6ff"/><path d="M80 330L150 200L220 330Z" fill="#9fd27a"/><circle cx="185" cy="110" r="18" fill="#fff3b0"/>
 <g class="dLeaf"><rect x="80" y="60" width="140" height="270" fill="#8b5a3c"/><rect x="94" y="76" width="112" height="110" rx="4" fill="#a06a46"/><rect x="94" y="200" width="112" height="110" rx="4" fill="#a06a46"/><circle cx="200" cy="200" r="7" fill="#e0b04a"/></g>
 <rect x="72" y="52" width="156" height="12" fill="#6b4428"/><rect x="72" y="52" width="10" height="282" fill="#6b4428"/><rect x="218" y="52" width="10" height="282" fill="#6b4428"/>
 <g class="dGirl"><ellipse cx="0" cy="96" rx="22" ry="5" fill="rgba(0,0,0,.18)"/><rect x="-11" y="52" width="8" height="44" rx="4" fill="#3c4a6a"/><rect x="3" y="52" width="8" height="44" rx="4" fill="#3c4a6a"/><path d="M-20 6Q0 -4 20 6L16 60H-16Z" fill="#e8b23a"/><circle cx="0" cy="-12" r="16" fill="#7a4a2a"/></g>
 <g class="dCat"><ellipse cx="0" cy="22" rx="16" ry="11" fill="#e39a52"/><circle cx="12" cy="10" r="10" fill="#eea762"/><path d="M6 3l2 -10l6 7zM14 2l5 -9l2 10z" fill="#eea762"/><path d="M-14 18q-14 -10 -6 -24" stroke="#d98b47" stroke-width="5" fill="none" stroke-linecap="round"/></g></svg>`}
// HUD: three quiet numbers, a bar, no stops shown; finishing asks first
function walkHudInit(){$('#bStop').innerHTML='🏁';$('#bStop').setAttribute('aria-label','Finish');
 $('#bStop').onclick=()=>{snd('tap');modal(`<div class="panel" style="text-align:center"><h2>Finish this walk?</h2><p>Everything you earned so far is kept.</p><div class="row"><button class="btn ghost sm" id="xN">Keep walking</button><button class="btn sm" id="xY">Finish</button></div></div>`,true);$('#xN').onclick=closeModal;$('#xY').onclick=()=>{closeModal();Walk.finish(Walk.done||Walk.dist()>=Walk.def.goal*.98)}}}
// zoom: the camera rises over the same spot
{const sv=Walk.setView;Walk.setView=function(v){const was=this.view||0;sv.call(this,v);if(was===0&&v>0)this.zf=3.4;}}
// end screen: Done!, rewards you can open, continue
{const f=Walk.finish;Walk.finish=function(s){this._ld=this.def;this._lr=this.coins;return f.call(this,s)}}
R.sEnd=(rec,after)=>{const d=Walk._ld||{};const tiles=[];tiles.push({e:sparkle(),t:`+${rec.c}`,s:'sparkles',r:{art:`<div style="font-size:84px">✨</div>`,kick:'Earned',title:`${rec.c} sparkles`,text:'Spend them in town: food, gifts, repairs.'}});
 if(rec.ok&&d.clue&&CLUES[d.clue])tiles.push({e:clueSVG(CLUES[d.clue].icon),t:CLUES[d.clue].name,s:'new clue',r:{art:clueSVG(CLUES[d.clue].icon),kick:'New clue',title:CLUES[d.clue].name,text:CLUES[d.clue].desc,sub:'items'}});
 if(rec.mins!=null&&!S.end)tiles.push({e:'🚶',t:`+${rec.mins} min`,s:`stage ${S.ch+1}`,r:{art:'<div style="font-size:84px">🚶</div>',kick:'Story progress',title:`+${rec.mins} walking minutes`,text:stageHint()||'Stage ready!'}});
 $('#sEnd').innerHTML=`<div class="endHead">${storySceneCh(S.ch)}<div class="fadeB"></div></div><div class="endBody v9"><h1 class="done">${rec.ok?'Done!':'Walk finished'}</h1><p class="endT">${esc(rec.title)}</p>
 <div class="rTiles">${tiles.map((x,i)=>`<button class="rTile" data-i="${i}" style="animation-delay:${.25+i*.18}s"><span class="re">${x.e}</span><b>${x.t}</b><small>${x.s}</small></button>`).join('')}</div>
 <div class="endStats"><span><b>${fmtT(rec.t)}</b>time</span><span><b>${fmtD(rec.m)}</b>distance</span><span><b>${rec.steps.toLocaleString('en')}</b>steps</span></div>
 <button class="linkb soft" id="eMore">Keep walking</button><button class="btn green" id="eGo">Back to town</button></div>`;
 setTimeout(()=>{snd('coin');confetti('#ffe08a',50)},400);
 $$('.rTile').forEach(b=>b.onclick=()=>{snd('tap');rewardReveal(tiles[+b.dataset.i].r)});
 $('#eMore').onclick=()=>{snd('tap');const m=(S.lastWalk&&S.lastWalk.mins)||20;const st=fillerStations(Math.max(2,Math.round(m/6)));const en=Math.max(3,Math.round(m/2.5));if(!useEnergy(en))return;Walk.start({kind:'free',title:'Walk',goal:m*M_PER_MIN,intro:['bokeh','More? Fine. My paws are made of iron.'],stations:st,end:['bokeh','Okay. Now I need a nap. A long one.'],reward:Math.round(m*1.5),mins:m})};
 $('#eGo').onclick=()=>{snd('tap');if(after==='final'){S.wi=0;playEnding();return}go('sWorld');setTimeout(()=>{const h=stageHint();if(h&&!S.end)toast(h,5200)},1600)}};
// camera: what you see in the frame is what you get
Cam.shoot=function(){const v=$('#vid');if(!v.videoWidth)return;if(this.mode==='find'&&!this.found){snd('no');toast("Not yet. Find it first: turn until it's in the middle.");return}
 snd('shut');haptic();const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');
 const fr=$('#vf').getBoundingClientRect(),vr=v.getBoundingClientRect(),sc=Math.max(vr.width/v.videoWidth,vr.height/v.videoHeight),ox=vr.left+(vr.width-v.videoWidth*sc)/2,oy=vr.top+(vr.height-v.videoHeight*sc)/2;
 const sx=(fr.left-ox)/sc,sy=(fr.top-oy)/sc,sw=fr.width/sc,sh=fr.height/sc;const cw=Math.min(1080,Math.round(sw)),chh=Math.round(cw*sh/sw);const cv=document.createElement('canvas');cv.width=cw;cv.height=chh;const x=cv.getContext('2d');
 const lens=this.st&&this.st.lens;x.filter=lens==='hidden'?'hue-rotate(245deg) saturate(1.7) contrast(1.15)':lens==='echo'?'sepia(.85)':'none';x.drawImage(v,sx,sy,sw,sh,0,0,cw,chh);x.filter='none';this.process(cv)};

// ---------- boot additions ----------
function v9Init(){
 const hud=document.querySelector('#sWorld .wHud');if(hud&&!$('#wLvl')){hud.insertAdjacentHTML('beforeend','<div id="wLvl"></div><button class="ib" id="wInvB" aria-label="Inventory">🎒</button>');}
 $('#wInvB').onclick=()=>{snd('tap');go('sInv','quests')};$('#wHint').innerHTML=`<span class="pf">${npcSVG('bokeh')}</span>`;$('#wHint').onclick=()=>{snd('tap');bokehChat()};
 if(!$('#cineCap'))$('#sWorld').insertAdjacentHTML('beforeend','<div id="cineCap"></div><div class="lbx t"></div><div class="lbx b"></div>');
 if(!$('#doorOv'))$('#sWalk').insertAdjacentHTML('beforeend','<div id="doorOv"></div>');
 if(!$('#vf'))$('#cam').insertAdjacentHTML('beforeend','<div id="vf"></div>');
 const pr=$('#sWalk .prog'),wt=$('#sWalk .wTop');if(pr&&wt&&pr.parentNode!==wt)wt.appendChild(pr);const bl=$('#bkL');if(bl)bl.innerHTML=catSVG();walkHudInit();refreshHUD()}
{const b=boot;boot=function(){b();v9Init()}}

