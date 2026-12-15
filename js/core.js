// CORE: state & saving, helpers, sensors, screens, town, quests, walk engine, end of walk, map, journal, settings, boot.
// Lines 2385-2860 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== STATE =====================
const KEY='mylittlelens_v6';
function fresh(){return{name:'',av:null,onb:0,coins:20,film:5,lens:{hidden:0,echo:0,night:0},ch:0,wi:0,done:{},clues:[],mementos:[],unlocks:{},districts:{},repairs:{},sideDone:{},house:{},own:{},wear:{},hist:[],album:[],rumour:{},board:{day:'',done:{}},end:0,finSeen:0,totalSteps:0,talks:0,
 set:{stride:.7,sens:1,sound:1,voice:1,voiceFiles:0,music:1,demo:0,walkmove:0}}}
let S=fresh();
try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o){const f=fresh();S=Object.assign(f,o);S.set=Object.assign(f.set,o.set||{});S.lens=Object.assign(f.lens,o.lens||{});S.board=Object.assign(f.board,o.board||{})}}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(S.album.length>3){S.album.splice(-4);save()}}}
const nm=()=>S.name||'friend';
function curWalk(){if(S.end)return null;const c=CHAPTERS[S.ch];return c?c.walks[S.wi]:null}

// ===================== HELPERS =====================
function toast(t,ms=2800){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),ms)}
function modal(html,center){const m=$('#modal');m.className='modal on'+(center?' center':'');$('#mIn').innerHTML=html;return $('#mIn')}
function closeModal(){$('#modal').className='modal'}
const modalOpen=()=>$('#modal').classList.contains('on');
function confetti(color,n=70){const c=$('#confetti');const cols=[color,'#ffe08a','#fff','#f6a6c1','#8fd068'];for(let i=0;i<n;i++){const e=document.createElement('i');e.style.left=Math.random()*100+'%';e.style.background=pick(cols);e.style.animationDuration=(1.6+Math.random()*1.6)+'s';e.style.animationDelay=(Math.random()*.4)+'s';c.append(e);setTimeout(()=>e.remove(),3800)}}
const fmtT=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;
const fmtD=m=>m>=1000?(m/1000).toFixed(2)+' km':Math.round(m)+' m';
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
const coinTxt=n=>`${n} ${sparkle()}`;
function spend(n,what){if(S.coins<n){snd('no');toast(`You need ${n-S.coins} more sparkles${what?' for '+what:''}. Go for a walk!`);return false}S.coins-=n;save();snd('coin');refreshHUD();return true}
function earn(n){S.coins+=n;save();refreshHUD()}
function refreshHUD(){const c=$('#wCoins');if(c)c.innerHTML=`${sparkle()} ${S.coins}`;const f=$('#wFilm');if(f)f.innerHTML=`🎞️ ${S.film}`}

// ---- sound effects ----
let AC=null;
function unlockAudio(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}}
function snd(t){if(!S.set.sound)return;try{unlockAudio();if(!AC)return;const n=AC.currentTime;const N={coin:[[1568,0,.09],[2093,.05,.16]],ok:[[784,0,.18],[988,.09,.18],[1175,.18,.32]],tap:[[880,0,.05]],magic:[[523,0,.35],[659,.1,.35],[784,.2,.35],[1047,.3,.6],[1319,.42,.7]],shut:[[2400,0,.03],[1200,.03,.05]],no:[[392,0,.18],[330,.12,.25]],ring:[[1046,0,.12],[1318,.15,.12],[1046,.5,.12],[1318,.65,.12]],near:[[1760,0,.06]]}[t]||[];
 N.forEach(([f,d,l])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=t==='shut'?'square':'sine';o.frequency.value=f;g.gain.setValueAtTime(0,n+d);g.gain.linearRampToValueAtTime(t==='shut'?.04:.11,n+d+.012);g.gain.exponentialRampToValueAtTime(.0008,n+d+l);o.connect(g);g.connect(AC.destination);o.start(n+d);o.stop(n+d+l+.05)})}catch(e){}}
function haptic(p=30){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}

// ---- voices: built-in speech, or your own MP3s (voices/<key>.mp3) ----
let VOICES=[];const hasTTS='speechSynthesis' in window;
function loadVoices(){try{VOICES=speechSynthesis.getVoices()}catch(e){}}
if(hasTTS){loadVoices();try{speechSynthesis.onvoiceschanged=loadVoices}catch(e){}}
function pickVoice(){const en=VOICES.filter(v=>/^en/i.test(v.lang));return en.find(v=>/Samantha|Karen|Moira|Tessa|Serena|Google US English/i.test(v.name))||en.find(v=>/en-US/i.test(v.lang))||en[0]||null}
function cleanTxt(t){return t.replace(/\*[^*]*\*/g,'').replace(/…|\.\.\./g,', ').replace(/\p{Extended_Pictographic}/gu,'')}
function vkey(who,t){let h=5381;for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return who+'_'+(h>>>0).toString(36)}
let curAudio=null;
function speak(who,text){if(!S.set.voice||!text)return;stopSpeak();Voice.say(who,text)}
function tts(who,text){if(!hasTTS)return;try{speechSynthesis.cancel();const v=pickVoice();
 const parts=who==='twins'?text.split(/(?=Tal:|Gal:|Both:)/).map(p=>[p.startsWith('Gal')?[1.75,1.25]:p.startsWith('Both')?[1.6,1.2]:[1.4,1.2],p.replace(/^(Tal|Gal|Both):/,'')]):[[VOICE[who]||[1,1],text]];
 parts.forEach(([pr,t])=>{const u=new SpeechSynthesisUtterance(cleanTxt(t));if(v)u.voice=v;u.lang=v?v.lang:'en-US';u.pitch=clamp(pr[0],0,2);u.rate=pr[1];speechSynthesis.speak(u)})}catch(e){}}
function stopSpeak(){try{Voice.stop()}catch(e){}try{hasTTS&&speechSynthesis.cancel()}catch(e){}try{curAudio&&curAudio.pause()}catch(e){}curAudio=null}
function firstTouch(){unlockAudio();if(Voice.engine()==='kokoro')Voice.startKokoro();try{if(hasTTS){const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}}catch(e){}if(curScr==='sWorld')Music.start('town')}
document.addEventListener('touchstart',firstTouch,{once:true,passive:true});document.addEventListener('click',firstTouch,{once:true});

// ===================== SENSORS =====================
const Sens={motion:'?',geo:'?',cam:'?',motionSeen:false,mf:9.8,mb:9.8,armed:false,last:0,attached:false};
function onMotion(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;Sens.motionSeen=true;Sens.motion='ok';
 const m=Math.hypot(a.x,a.y,a.z);Sens.mf+=(m-Sens.mf)*.3;Sens.mb+=(Sens.mf-Sens.mb)*.025;const d=Sens.mf-Sens.mb;const th=[1.5,1.05,.72][S.set.sens];const now=performance.now();
 if(!Sens.armed&&d>th&&now-Sens.last>290){Sens.armed=true;Sens.last=now;Walk.onStep();World.stepMove()}else if(Sens.armed&&d<th*.2)Sens.armed=false}
function attachMotion(){if(Sens.attached)return;Sens.attached=true;window.addEventListener('devicemotion',onMotion)}
async function askMotion(){try{if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'){const r=await DeviceMotionEvent.requestPermission();if(r!=='granted'){Sens.motion='no';return}}
 try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function')await DeviceOrientationEvent.requestPermission()}catch(e){}
 attachMotion();Head.attach();await new Promise(r=>setTimeout(r,1200));Sens.motion=Sens.motionSeen?'ok':'none'}catch(e){Sens.motion='no'}}
function askGeo(){return new Promise(res=>{if(!navigator.geolocation){Sens.geo='none';return res()}navigator.geolocation.getCurrentPosition(()=>{Sens.geo='ok';res()},err=>{Sens.geo=err&&err.code===1?'no':'none';res()},{enableHighAccuracy:true,timeout:12000})})}
async function askCam(){try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false});s.getTracks().forEach(t=>t.stop());Sens.cam='ok'}catch(e){Sens.cam='sys'}}
const hav=(a,b)=>{const R=6371e3,r=x=>x*Math.PI/180,dl=r(b.latitude-a.latitude),dn=r(b.longitude-a.longitude),h=Math.sin(dl/2)**2+Math.cos(r(a.latitude))*Math.cos(r(b.latitude))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};

// ===================== SCREENS =====================
let curScr=null;
function go(id,...a){if(curScr==='sWorld'&&id!=='sWorld')World.leave();stopSpeak();curScr=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));const f=R[id];f&&f(...a);addBackBtn(id)}
const BACKABLE={sIntro:()=>introStep>0,sName:1,sCreate:1,sArrive:1,sStory:()=>!$('#sBack')};
function addBackBtn(id){const el=$('#'+id);if(!el)return;const c=BACKABLE[id];if(!c||(typeof c==='function'&&!c())||el.querySelector('.backTL'))return;el.insertAdjacentHTML('beforeend',`<button class="ib backTL" aria-label="Back">${ic('back')}</button>`);el.querySelector('.backTL').onclick=()=>{snd('tap');goBack()}}
// one place that knows what "back" means on every screen (buttons + Android back gesture)
function goBack(){if($('#modal').classList.contains('on')){stopSpeak();if(!Walk.on||!$('#modal .panel #xN'))closeModal();else closeModal();return}
 if($('#cam').classList.contains('on')){Cam.close();return}
 const s=curScr;
 if(s==='sWalk'){if(Walk.on)$('#bStop').click();else go('sWorld');return}
 if(s==='sIntro'){if(introStep>0){introStep=0;go('sIntro')}return}
 if(s==='sName'){introStep=1;go('sIntro');return}
 if(s==='sCreate'){go(S.onb?'sWorld':'sName');return}
 if(s==='sPerm'){const b=$('#pBack');if(b)b.click();else go('sCreate');return}
 if(s==='sArrive'){if(arriveStep>0){arriveStep--;go('sArrive')}else go('sPerm');return}
 if(s==='sStory'){const b=$('#sBack');if(b)b.click();else go('sWorld');return}
 if(['sMap','sJournal','sInv','sQuests','sEnd','sHello'].includes(s)){go('sWorld');return}
 if(s==='sWorld')toast('You are in town. Use the buttons below to explore.')}
function setDemoChip(){const b=$('#wDemo');if(!b)return;const d=Walk.demo||0;b.textContent=['⚡ Demo','🚶 Demo: walk','🏃 Demo: run'][d];b.classList.toggle('on',d>0)}

const R={};
const wear=()=>({hat:S.wear.hat||'',scarf:!!S.wear.scarf,glasses:!!S.wear.glasses});
const sayBtn=(who,txt)=>`<button class="ib say-b" data-who="${who}" data-t="${esc(txt)}" aria-label="Play voice">${ic('sound')}</button>`;
document.addEventListener('click',e=>{const b=e.target.closest('.say-b');if(b)speak(b.dataset.who,b.dataset.t)});
function bubbleHTML(who,txt,bg){return `<div class="bubble2" style="${bg?'box-shadow:none;background:#f6ecd2':''}"><div class="pf">${npcSVG(who)}</div><div style="flex:1"><div class="nm">${NPCS[who].name}${NPCS[who].role&&who!=='bokeh'?' · '+NPCS[who].role:''}</div><p>${txt}</p></div>${sayBtn(who,txt)}</div>`}
function introScene(){const R=mulberry(9);return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${sceneBase(R,{dusk:true})}${landmark('light',300,186,.5,false)}${landmark('bakery',120,206,.45,1)}${tree(20,270,1.3,'B')}${tree(380,276,1.3,'A')}${bush(200,296,1.4)}${fireflies(14,400,200,R,0,80)}</svg>`}
function helloScene(){const R=mulberry(77);return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${sceneBase(R)}${landmark('mill',70,190,.42,1)}${landmark('light',330,186,.36,!!S.end)}${landmark('bakery',250,200,.5,1)}${tree(-6,262,1.3,'B')}${tree(30,280,1.1,'A')}${tree(380,268,1.3,'A')}${tree(410,290,1.2,'C')}${bush(90,296,1.4)}${bush(330,298,1.3,'#fff')}${fireflies(12,400,140,R,0,130)}</svg>`}

// ---- 1. letter ----
let introStep=0;
R.sIntro=()=>{const el=$('#sIntro');
 if(introStep===0){el.innerHTML=`<div class="art">${introScene()}<div class="fadeB"></div></div><div class="logoW">${logoSVG()}</div>
  <div class="introBody"><p class="sub">A cozy mystery you solve by walking.<br>Every real step takes you deeper into the story.</p><button class="btn" id="iGo">Start</button></div>`;
  $('#iGo').onclick=()=>{snd('tap');introStep=1;R.sIntro()}}
 else{el.innerHTML=`<div class="art" style="height:34%">${introScene()}<div class="fadeB"></div></div>
  <div class="introBody" style="margin-top:auto"><div class="letter"><div class="stamp">Lumen<br>Falls</div><p>${esc(LETTER1)}</p></div><div class="row"><button class="btn ghost sm" id="iRead">${ic('sound')} Read it to me</button><button class="btn sm" id="iGo">Go to Lumen Falls</button></div></div>`;
  $('#iRead').onclick=()=>speak('grandma',LETTER1);$('#iGo').onclick=()=>{snd('magic');go('sName')}}};

// ---- 2. Bokeh asks your name ----
R.sName=()=>{const line="Oh. It's you. I'm Bokeh. Nora's cat. Yes, I talk. No, I won't do tricks. Nora said her grandchild would come. What do I call you?";
 $('#sName').innerHTML=`<div style="flex:1"></div><div class="bk" id="nBk">${bokehSVG()}</div><div class="say">${line.replace('*yawn*','<i>*yawn*</i>')}</div>
 <input class="txt" id="nIn" maxlength="16" placeholder="Your name" value="${esc(S.name)}" enterkeyhint="done" autocomplete="off"><div style="flex:1"></div><button class="btn" id="nGo">That's me</button>`;speak('bokeh',line);
 fairyInto($('#nBk'),'name');
 const go2=()=>{const v=$('#nIn').value.trim();if(!v){$('#nIn').focus();return}S.name=v;save();snd('ok');go('sCreate')};$('#nGo').onclick=go2;$('#nIn').onkeydown=e=>{if(e.key==='Enter')go2()}};

// ---- 3. character creator ----
function put3D(host,id,front,anim,fallback,force){if(!host)return;const ok=(force!=null?force:Player3D.use())&&Mini3D.attach(host,id,front);if(ok){const v=Mini3D.views[id];v.anim=anim||null;v.spin=!!front&&!anim;v.yaw=front?-.35:0;host.classList.add('has3d')}else{host.classList.remove('has3d');host.innerHTML=fallback}}
R.sCreate=()=>{S.av=S.av||avDefault();const av=S.av;
 const sw=(k,arr)=>`<div class="sws">${arr.map((c,i)=>`<button class="swb${av[k]===i?' on':''}" data-k="${k}" data-v="${i}" style="background:${c}"></button>`).join('')}</div>`;
 $('#sCreate').innerHTML=`<h1 class="title2">Who are you, ${esc(nm())}?</h1><div class="cPrev">${personFront(av,{})}</div>
 <div class="cOpts"><div class="cRow"><span>Body</span><div class="seg">${['girl','boy'].map(b=>`<button data-k="body" data-s="${b}" class="${av.body===b?'on':''}">${b==='girl'?'Girl':'Boy'}</button>`).join('')}</div></div>
 ${Player3D.ready&&av.body!=='boy'?'<p class="sub" style="margin:4px 0 0;font-size:13px">Your 3D look. Drag to spin. (Colours below change the Boy look.)</p>':''}<div class="cRow"${Player3D.ready&&av.body!=='boy'?' style="display:none"':''}><span>Skin</span>${sw('skin',AV.skins)}</div><div class="cRow"${Player3D.ready&&av.body!=='boy'?' style="display:none"':''}><span>Hair</span><div class="seg wrap">${AV.styles.map(s=>`<button data-k="style" data-s="${s}" class="${av.style===s?'on':''}">${cap(s)}</button>`).join('')}</div></div>
 <div class="cRow"${Player3D.ready&&av.body!=='boy'?' style="display:none"':''}><span>Hair colour</span>${sw('hair',AV.hairs)}</div><div class="cRow"${Player3D.ready&&av.body!=='boy'?' style="display:none"':''}><span>Coat</span>${sw('coat',AV.coats)}</div></div>
 <button class="btn" id="cGo">Looking good!</button>`;
 put3D($('#sCreate .cPrev'),'create',true,null,personFront(av,{}),Player3D.ready&&av.body!=='boy');
 $$('#sCreate [data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(b.dataset.s!=null){av[k]=b.dataset.s;if(k==='body'&&b.dataset.s==='boy'&&av.style==='braid')av.style='short'}else av[k]=+b.dataset.v;snd('tap');save();R.sCreate()});
 $('#cGo').onclick=()=>{snd('ok');save();if(World.ready)World.rebuildGirl();go(S.onb?'sWorld':'sPerm')}};

// ---- 4. permissions ----
R.sPerm=(fromSettings)=>{const t=v=>v==='ok'?'<span class="tag ok">Allowed ✓</span>':v==='no'?'<span class="tag no">Blocked</span>':v==='none'?'<span class="tag mid">Not available</span>':v==='sys'?'<span class="tag mid">System camera</span>':'<span class="tag">Allow</span>';
 $('#sPerm').innerHTML=`<div class="permTop"><button class="ib" id="pBack" aria-label="Back">${ic('back')}</button><span class="kicker">${fromSettings?'Settings':'Step 3 of 3'}</span><div style="width:50px"></div></div><h1 class="title2">${fromSettings?'Permissions':'Three little things'}</h1><p class="sub">So the game can really feel you walking</p>
 <button class="perm" id="pM"><div class="pi">${ic('step')}</div><div><b>Motion & compass</b><small>Counts your steps and knows which way you face (for AR)</small></div><div class="st">${t(Sens.motion)}</div></button>
 <button class="perm" id="pG"><div class="pi">${ic('pin')}</div><div><b>Location</b><small>Builds a walking route around you. Never saved or sent anywhere except to load the map</small></div><div class="st">${t(Sens.geo)}</div></button>
 <button class="perm" id="pC"><div class="pi">${ic('cam')}</div><div><b>Camera</b><small>To find clues in the real world</small></div><div class="st">${t(Sens.cam)}</div></button>
 <div class="note">${ic('phone')} <b>Best on a phone:</b> open the game link in Safari or Chrome, then “Add to Home Screen”.${window.PREVIEW?'<br><br><b>This is a preview inside Claude.</b> Claude blocks sensors and maps here, so walking is simulated.':''}</div>
 <div class="permBot"><button class="btn green" id="pAll">Allow all</button><button class="btn" id="pGo">${fromSettings?'Done':"Continue to the game"}</button>${fromSettings?'':'<button class="linkb" id="pSkip">Skip for now</button>'}</div>`;
 $('#pM').onclick=async()=>{await askMotion();R.sPerm(fromSettings)};$('#pG').onclick=async()=>{await askGeo();R.sPerm(fromSettings)};$('#pC').onclick=async()=>{await askCam();R.sPerm(fromSettings)};
 const cont=()=>{snd('tap');if(fromSettings){go('sWorld');return}go('sArrive')};$('#pGo').onclick=cont;const sk=$('#pSkip');if(sk)sk.onclick=cont;
 $('#pBack').onclick=()=>{snd('tap');go(fromSettings?'sWorld':'sCreate')};
 $('#pAll').onclick=async()=>{await askMotion();await askGeo();await askCam();R.sPerm(fromSettings)}};

// ---- 5. arrival (prologue) ----
const ARRIVE=[['moss',"Hey! Hey! You're Nora's grandkid, right? Same eyes. I'm Milo. I do the bins. Your grandma left me lemonade every Thursday. Thirty years of Thursdays."],
 ['moss',"That's her house, green roof, end of the square. Key's under the stone frog. Everybody knows about the frog. Go on in. Somebody's been waiting for you."]];
let arriveStep=0;
R.sArrive=()=>{const [who,txt]=ARRIVE[arriveStep];$('#sArrive').innerHTML=`<div class="art">${storySceneCh(0)}<div class="fadeB"></div></div><div class="helloBody" style="z-index:4">${bubbleHTML(who,txt)}<button class="btn" id="aGo">${arriveStep<ARRIVE.length-1?'Next':"Into Grandma's house"}</button></div>`;
 speak(who,txt);$('#aGo').onclick=()=>{snd('tap');if(arriveStep<ARRIVE.length-1){arriveStep++;R.sArrive()}else{S.onb=1;S.room='home';S.rumour[0]=1;save();go('sWorld')}}};

// ---- hello (returning) ----
R.sHello=()=>{const line=S.end?'The square is glowing because of you. Want to go for a walk, just for fun?':`You're back. Stage ${S.ch+1}: ${CHAPTERS[S.ch].title}. ${stageHint()||'Ready?'}`;
 $('#sHello').innerHTML=`<div class="art">${helloScene()}<div class="fadeB"></div></div><div class="helloGirl">${girlFront(wear())}</div><div class="helloBk" id="hBk">${bokehSVG()}</div>
 <div class="helloBody hello"><h1>Hey ${esc(nm())}, welcome back!</h1>${bubbleHTML('bokeh',line)}<button class="btn" id="hGo">Into Lumen Falls</button></div>`;
 put3D($('#sHello .helloGirl'),'hello',true,null,girlFront(wear()));fairyInto($('#hBk'),'hbk');
 $('#hGo').onclick=()=>{snd('tap');go('sWorld')}};

// ===================== WORLD =====================
R.sWorld=()=>{refreshHUD();refreshQuestDot();setTimeout(()=>{if(curScr==='sWorld'&&!$('#modal').classList.contains('on'))voiceOffer()},5000);World.nearKey=null;World.enter();if(S.wpos&&!World._placed){World.p.x=S.wpos[0];World.p.z=S.wpos[1];World.p.a=S.wpos[2]}World._placed=1;
 $('#wFeet').classList.toggle('on',!!S.set.walkmove);updWalkBtn();Music.start(S.end?'festival':'town');
 const c=CHAPTERS[S.ch];if(!S.end&&!S.rumour[S.ch]){S.rumour[S.ch]=1;
  if(c.start&&c.start.lens&&!S.lens[c.start.lens]){S.lens[c.start.lens]=1;save();setTimeout(()=>worldBubble('bokeh',c.start.line),900);setTimeout(()=>worldBubble('bokeh',c.rumour),9000)}
  else if(S.ch===0)setTimeout(()=>worldBubble('bokeh',"Use the stick to move. Tap the button at the bottom to look at things and talk to people."),900);save()}setTimeout(checkStage,1200)};
function updWalkBtn(){const w=curWalk();$('#wWalk').onclick=()=>{snd('tap');curWalk()?openWalkCard():go('sQuests','walks')};$('#wWalk').innerHTML=S.end?`${ic('play')}<span>Free walk</span>`:`${ic('play')}<span><small>${w?'Story walk · Stage '+(S.ch+1):'Free walk'}</small>${w?w.title:'Walk anywhere'}</span>`}
function worldBubble(who,t){const b=$('#wBub');b.innerHTML=`<div class="pf">${npcSVG(who)}</div><div><div class="bub-n">${NPCS[who].name}</div><p>${t}</p></div>`;b.classList.add('on');speak(who,t);clearTimeout(b._t);b._t=setTimeout(()=>b.classList.remove('on'),6000+t.length*45)}
function bokehSay(t){if(curScr==='sWorld')worldBubble('bokeh',t);else{modal(`<div class="panel pop">${bubbleHTML('bokeh',t,1)}<button class="btn" id="bOk">OK</button></div>`,true);speak('bokeh',t);$('#bOk').onclick=()=>{stopSpeak();closeModal()}}}
function hintText(){if(S.end)return"Everyone's at the festival square! Try a free walk from the Notice Board, or finish a district story at the Town Hall.";
 const w=curWalk();if(!w)return'Hmm, I am not sure. Try talking to people!';const req=walkBlock(w);if(req)return req;
 return `Talk to ${NPCS[w.intro[0]].name} for the latest, then press WALK to start "${w.title}".`}
function walkBlock(w){if(!w)return null;const n=w.needs||{};if(n.lens&&!S.lens[n.lens])return `This walk needs the ${n.lens==='echo'?'Echo':cap(n.lens)} Lens. Lou sells it at the Camera Shop (${SHOP_CAMERA.find(i=>i.id===n.lens).price} sparkles).`;
 if(n.repair&&!S.repairs[n.repair])return `First, repair the ${REPAIRS[n.repair].name} at the Notice Board (${REPAIRS[n.repair].cost} sparkles).`;
 const film=w.stations.filter(s=>s.t==='find'&&s.lens!=='none').length;if(film>S.film)return `This walk needs ${film} film shot${film>1?'s':''}. You have ${S.film}. Buy film at Lou's Camera Shop.`;return null}

// ---- talking to townsfolk (quick replies) ----
function firstLine(id){const w=curWalk();const intro=w&&w.intro[0]===id;let first;
 if(S.end)first=pick(["What a festival! I haven't been this happy in fifty years.","Thank you, "+nm()+". The lantern looks better than ever."]);
 else if(intro)first=w.intro[1];
 else if(id===CHAPTERS[S.ch].suspect)first=pick(["I know what everyone's saying. It's NOT what it looks like!","Are you investigating me? You are, aren't you."]);
 else first=pick(BANTER[id]||["Hello!"]);return first}
function talk(id){S.talks++;const w=curWalk();const intro=w&&w.intro[0]===id;let first=(World.pre||{})[id]||firstLine(id);if(World.pre)delete World.pre[id];
 const show=(txt,stage)=>{const replies=stage===0?[['Any news about the lantern?','news'],['How are you?','chat'],...(intro?[[`Let's start the walk!`,'walk']]:[]),['Bye!','bye']]:[['Thanks!','bye'],['Anything else?','chat']];
  modal(`<div class="panel talk"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG(id)}</div><div style="flex:1"><div class="kicker">${NPCS[id].role}</div><h2>${NPCS[id].name}</h2></div>${sayBtn(id,txt)}</div><p style="font-size:18px">${txt}</p>
  <div class="replies">${replies.map(([t,k])=>`<button class="reply" data-r="${k}">${t}</button>`).join('')}</div></div>`);speak(id,txt);
  $$('.reply').forEach(b=>b.onclick=()=>{const r=b.dataset.r;snd('tap');if(r==='bye'){stopSpeak();closeModal();return}if(r==='walk'){stopSpeak();closeModal();openWalkCard();return}
   if(r==='news')show(newsLine(id),1);else show(pick(BANTER[id]||['...']),1)})};show(first,0)}
function newsLine(id){const c=CHAPTERS[S.ch];if(S.end)return'No news! Just happy news.';if(c.suspect===id)return"Fine. You'll find out on your walk. Just... be nice about it.";
 if(c.suspect)return `Have you heard? Everyone's whispering about ${NPCS[c.suspect].name}. ${pick(["I don't believe it.","I totally believe it.","I have no opinion. (I have many opinions.)"])}`;return c.rumour}

// ---- places: shops, town hall, board, home ----
function openPlace(kind){snd('tap');({camera:shopCamera,fennel:shopFennel,hall:townHall,board:noticeBoard,home:openHome})[kind]()}
function shopCamera(){const L=`Welcome! Film, lenses, and a little magic. That camera of yours is something special.`;
 const m=modal(`<div class="panel shop"><div class="mh"><div class="pf" style="width:60px;height:60px">${npcSVG('lou')}</div><div style="flex:1"><div class="kicker">Lou's Camera Shop</div><h2>Hello, ${esc(nm())}!</h2></div><div class="chip">${coinTxt(S.coins)}</div></div><p>${L}</p>
 ${SHOP_CAMERA.map(it=>{const owned=it.lens&&S.lens[it.id];const locked=it.after&&S.ch<it.after;return `<div class="acc"><span class="em">${it.id==='film'?'🎞️':it.id==='echo'?'🟤':'🌙'}</span><div style="flex:1"><b>${it.name}</b><small style="display:block;color:var(--ink2)">${it.desc}${it.id==='film'?` You have ${S.film}.`:''}</small></div>${owned?'<span class="tag ok">Owned</span>':locked?`<span class="tag">Ch. ${it.after}</span>`:`<button class="btn sm" data-buy="${it.id}">${coinTxt(it.price)}</button>`}</div>`}).join('')}
 <button class="btn ghost" id="sX">Leave</button></div>`);speak('lou',L);
 $$('[data-buy]',m).forEach(b=>b.onclick=()=>{const it=SHOP_CAMERA.find(i=>i.id===b.dataset.buy);if(!spend(it.price,it.name))return;if(it.id==='film')S.film+=5;else S.lens[it.id]=1;save();refreshHUD();confetti('#ffe08a',30);if(it.id==='echo')speak('lou','The Echo Lens! Point it where people once stood.');shopCamera()});$('#sX').onclick=()=>{stopSpeak();closeModal()}}
function shopFennel(tab='clothes'){const items=tab==='clothes'?SHOP_CLOTHES:SHOP_HOME;
 const m=modal(`<div class="panel shop"><div class="mh"><div class="pf" style="width:60px;height:60px">${npcSVG('fennel')}</div><div style="flex:1"><div class="kicker">Fennel's Threads & Things</div><h2>My scissors say hi.</h2></div><div class="chip">${coinTxt(S.coins)}</div></div>
 <div class="seg" style="align-self:center"><button data-t="clothes" class="${tab==='clothes'?'on':''}">Clothes</button><button data-t="home" class="${tab==='home'?'on':''}">For your home</button></div>
 ${tab==='clothes'?`<div class="cPrev sm">${personFront(S.av,wear())}</div>`:''}
 ${items.map(it=>{const own=S.own[it.id];const on=tab==='clothes'&&(S.wear[it.slot]===it.id||(it.slot==='scarf'&&S.wear.scarf)||(it.slot==='glasses'&&S.wear.glasses));return `<div class="acc"><div style="flex:1"><b>${it.name}</b></div>${own?(tab==='clothes'?`<button class="btn sm ${on?'green':'ghost'}" data-w="${it.id}">${on?'Wearing ✓':'Wear'}</button>`:(S.unlocks.house?'<span class="tag ok">At home ✓</span>':'<span class="tag">Owned</span>')):`<button class="btn sm" data-buy="${it.id}">${coinTxt(it.price)}</button>`}</div>`}).join('')}
 <button class="btn ghost" id="sX">Leave</button></div>`);
 $$('[data-t]',m).forEach(b=>b.onclick=()=>shopFennel(b.dataset.t));
 $$('[data-buy]',m).forEach(b=>b.onclick=()=>{const it=items.find(i=>i.id===b.dataset.buy);if(!spend(it.price,it.name))return;S.own[it.id]=1;if(tab==='clothes')equip(it);else S.house[it.id]=1;save();confetti('#f6a6c1',30);shopFennel(tab)});
 $$('[data-w]',m).forEach(b=>b.onclick=()=>{const it=SHOP_CLOTHES.find(i=>i.id===b.dataset.w);equip(it,true);shopFennel('clothes')});$('#sX').onclick=closeModal}
function equip(it,toggle){if(it.slot==='scarf'||it.slot==='glasses'){S.wear[it.slot]=toggle?!S.wear[it.slot]:true}else{S.wear[it.slot]=toggle&&S.wear[it.slot]===it.id?'':it.id}save();World.rebuildGirl()}
function townHall(){const L=S.end?"Best festival EVER. I've cut forty ribbons today.":"Welcome to the Town Hall! New districts, new friends. Everything costs a little, I'm afraid. Ribbons aren't free.";
 const m=modal(`<div class="panel shop"><div class="mh"><div class="pf" style="width:60px;height:60px">${npcSVG('pim')}</div><div style="flex:1"><div class="kicker">Town Hall</div><h2>Districts of Little Bramble</h2></div><div class="chip">${coinTxt(S.coins)}</div></div><p>${L}</p>
 ${Object.entries(DISTRICTS).filter(([k,d])=>!d.repairOnly).map(([k,d])=>{const open=S.districts[k],avail=S.ch>=d.after||S.end,sd=S.sideDone[k];return `<div class="acc"><div style="flex:1"><b>${d.name}</b><small style="display:block;color:var(--ink2)">${open?(sd?'Story done ✓ '+d.side.memento:'Side story: "'+d.side.title+'" with '+NPCS[d.side.npc].name):avail?'Opens a new area and a side story':'Available from chapter '+d.after}</small></div>${open?(sd?'<span class="tag ok">✓</span>':`<button class="btn sm green" data-side="${k}">Walk</button>`):avail?`<button class="btn sm" data-d="${k}">${coinTxt(d.cost)}</button>`:'<span class="tag">🔒</span>'}</div>`}).join('')}
 <button class="btn ghost" id="sX">Leave</button></div>`);speak('pim',L);
 $$('[data-d]',m).forEach(b=>b.onclick=()=>{const d=DISTRICTS[b.dataset.d];if(!spend(d.cost,d.name))return;S.districts[b.dataset.d]=1;save();World.labels();confetti('#ffe08a',50);speak('pim','*snip* I declare '+d.name+' open!');townHall()});
 $$('[data-side]',m).forEach(b=>b.onclick=()=>{stopSpeak();closeModal();openSideCard(b.dataset.side)});$('#sX').onclick=()=>{stopSpeak();closeModal()}}
function todayReqs(){const day=new Date().toISOString().slice(0,10);if(S.board.day!==day){S.board.day=day;S.board.done={};save()}const R=mulberry(+day.replace(/-/g,''));const a=BOARD_REQUESTS.slice().sort(()=>R()-.5);return a.slice(0,3)}
function noticeBoard(){const reqs=todayReqs();
 const m=modal(`<div class="panel shop"><div class="mh"><div class="ib" style="box-shadow:none;background:#f6ecd2">📌</div><div style="flex:1"><div class="kicker">Notice Board</div><h2>Help the town</h2></div><div class="chip">${coinTxt(S.coins)}</div></div>
 <div class="kicker">Today's requests (free walks)</div>${reqs.map(r=>`<div class="acc"><div style="flex:1"><b>${r.title}</b><small style="display:block;color:var(--ink2)">Reward ${r.reward} sparkles</small></div>${S.board.done[r.id]?'<span class="tag ok">Done ✓</span>':`<button class="btn sm green" data-req="${r.id}">Walk</button>`}</div>`).join('')}
 <div class="kicker">Town repairs</div>${Object.entries(REPAIRS).map(([k,r])=>{const done=S.repairs[k],avail=!r.after||S.ch>=r.after||S.end;return `<div class="acc"><div style="flex:1"><b>${r.name}</b><small style="display:block;color:var(--ink2)">${r.desc}</small></div>${done?'<span class="tag ok">Built ✓</span>':avail?`<button class="btn sm" data-rep="${k}">${coinTxt(r.cost)}</button>`:`<span class="tag">Ch. ${r.after}</span>`}</div>`}).join('')}
 <button class="btn ghost" id="sX">Close</button></div>`);
 $$('[data-rep]',m).forEach(b=>b.onclick=()=>{const r=REPAIRS[b.dataset.rep];if(!spend(r.cost,r.name))return;S.repairs[b.dataset.rep]=1;save();World.labels();confetti('#8fd068',50);bokehSay(`The ${r.name.toLowerCase()} ${b.dataset.rep==='bridge'?'is fixed! The Old Woods are open.':'look wonderful!'}`)});
 $$('[data-req]',m).forEach(b=>b.onclick=()=>{closeModal();const r=BOARD_REQUESTS.find(x=>x.id===b.dataset.req);startFreeWalk(r)});$('#sX').onclick=closeModal}
function openHome(){const m=modal(`<div class="panel shop"><div class="mh"><div class="ib" style="box-shadow:none;background:#f6ecd2">🏠</div><div style="flex:1"><div class="kicker">Your house</div><h2>Home, sweet home</h2></div></div>
 <div class="room">${houseSVG(S.house)}</div><p class="sub">${Object.keys(S.house).length?'Buy more furniture at Fennel\'s shop.':'It\'s empty! Fennel sells furniture (from chapter 3).'}</p>
 ${S.mementos.length?`<div class="kicker">Mementos</div>${S.mementos.map(x=>`<div class="hist"><span>🖼️</span><div>${x}</div></div>`).join('')}`:''}<button class="btn ghost" id="sX">Leave</button></div>`);$('#sX').onclick=closeModal}

// ===================== QUESTS · ACHIEVEMENTS · WALKS =====================
const ACH=[
 {id:'first',t:'First steps',d:'Finish your first walk',r:10,ok:()=>S.hist.length>=1},
 {id:'s1k',t:'Warming up',d:'1,000 steps in total',r:10,ok:()=>S.totalSteps>=1000},
 {id:'s10k',t:'Ten thousand',d:'10,000 steps in total',r:30,ok:()=>S.totalSteps>=10000},
 {id:'s50k',t:'Long legs',d:'50,000 steps in total',r:80,ok:()=>S.totalSteps>=50000},
 {id:'k5',t:'5 km club',d:'Walk 5 km in total',r:25,ok:()=>totM()>=5000},
 {id:'k25',t:'Marathon (slowly)',d:'Walk 42 km in total',r:120,ok:()=>totM()>=42195},
 {id:'w10',t:'Regular',d:'Finish 10 walks',r:40,ok:()=>S.hist.filter(h=>h.ok).length>=10},
 {id:'long',t:'The long way',d:'One walk of 30 minutes or more',r:30,ok:()=>S.hist.some(h=>h.t>=1800)},
 {id:'ph10',t:'Shutterbug',d:'Take 10 photos',r:20,ok:()=>S.album.length>=10},
 {id:'cl3',t:'Detective',d:'Find 3 clues',r:20,ok:()=>S.clues.length>=3},
 {id:'clAll',t:'Case closed',d:'Find every clue',r:100,ok:()=>S.clues.length>=Object.keys(CLUES).length},
 {id:'chat20',t:'Small-town talk',d:'Talk with townsfolk 20 times',r:15,ok:()=>S.talks>=20},
 {id:'rep3',t:'Town helper',d:'Fix 3 things around town',r:30,ok:()=>Object.keys(S.repairs).length>=3},
 {id:'req5',t:'Good neighbour',d:'Finish 5 notice-board requests',r:30,ok:()=>(S.reqDone||0)>=5},
 {id:'ch4',t:'Halfway there',d:'Reach chapter 4',r:40,ok:()=>S.ch>=4||S.end}];
function totM(){return S.hist.reduce((a,h)=>a+(h.m||0),0)}
function achReady(){S.ach=S.ach||{};return ACH.filter(a=>!S.ach[a.id]&&a.ok()).length}
R.sQuests=(tab='quests')=>{S.ach=S.ach||{};const T=[['quests','Quests','list'],['ach','Achievements','star'],['walks','My walks','map']];let body='';
 if(tab==='quests'){const w=curWalk(),reqs=todayReqs();const sides=Object.entries(DISTRICTS).filter(([k,d])=>S.districts[k]&&d.side&&!S.sideDone[k]);
  body=`<div class="kicker">Story</div>${w&&!S.end?`<div class="acc qmain"><div style="flex:1"><b>${esc(w.title)}</b><small style="display:block;color:var(--ink2)">Chapter ${S.ch} · ${CHAPTERS[S.ch].title}</small></div><button class="btn sm" id="qMain">Walk</button></div>`:'<div class="acc"><b>The story is complete! 🎉</b></div>'}
  ${sides.map(([k,d])=>`<div class="acc"><div style="flex:1"><b>${esc(d.side.title)}</b><small style="display:block;color:var(--ink2)">Side story · ${esc(d.name)}</small></div><button class="btn sm ghost" data-side="${k}">Walk</button></div>`).join('')}
  <div class="kicker">Today's requests</div>${reqs.map(r=>`<div class="acc"><div style="flex:1"><b>${r.title}</b><small style="display:block;color:var(--ink2)">Reward ${r.reward} sparkles</small></div>${S.board.done[r.id]?'<span class="tag ok">Done ✓</span>':`<button class="btn sm green" data-req="${r.id}">Walk</button>`}</div>`).join('')}
  <div class="kicker">Town repairs</div>${Object.entries(REPAIRS).map(([k,r])=>{const done=S.repairs[k],avail=!r.after||S.ch>=r.after||S.end;return `<div class="acc"><div style="flex:1"><b>${r.name}</b><small style="display:block;color:var(--ink2)">${r.desc}</small></div>${done?'<span class="tag ok">Built ✓</span>':avail?`<button class="btn sm" data-rep="${k}">${coinTxt(r.cost)}</button>`:`<span class="tag">Ch. ${r.after}</span>`}</div>`}).join('')}`}
 if(tab==='ach'){body=ACH.map(a=>{const got=S.ach[a.id],ok=a.ok();return `<div class="acc ach${got?' got':''}"><span class="achI">${got||ok?'🏅':'🔒'}</span><div style="flex:1"><b>${a.t}</b><small style="display:block;color:var(--ink2)">${a.d}</small></div>${got?'<span class="tag ok">✓</span>':ok?`<button class="btn sm green" data-ach="${a.id}">+${a.r}✦</button>`:`<span class="tag">+${a.r}✦</span>`}</div>`}).join('')}
 if(tab==='walks'){const walks=S.hist.length,km=(totM()/1000).toFixed(1),mins=Math.round(S.hist.reduce((a,h)=>a+(h.t||0),0)/60);
  body=`<div class="stats"><div><b>${S.totalSteps.toLocaleString('en')}</b><small>steps</small></div><div><b>${km}</b><small>km</small></div><div><b>${walks}</b><small>walks</small></div><div><b>${mins}</b><small>minutes</small></div></div>
  <div class="kicker">Free walk · choose how long</div><div class="seg wrap" id="fwLen">${[10,20,30,45,60].map(m=>`<button data-m="${m}">${m} min</button>`).join('')}</div>
  <div class="kicker">History</div>${walks?S.hist.map(h=>`<div class="hist"><span class="sw" style="background:${h.ok?'#8fd068':'#e6dfcf'}"></span><div style="flex:1"><b>${esc(h.title)}</b><small>${new Date(h.d).toLocaleDateString('en-GB')} · ${fmtD(h.m)} · ${h.steps.toLocaleString('en')} steps · ${fmtT(h.t)}</small></div><div class="chip" style="box-shadow:none;background:#f6ecd2">+${h.c}</div></div>`).join(''):'<div class="empty">No walks yet. Your walks will show up here.</div>'}`}
 const n=achReady();$('#sQuests').innerHTML=`<div class="invTop"><button class="ib" id="qBack">${ic('back')}</button><h1>Quests</h1><div class="chip">${coinTxt(S.coins)}</div></div><div class="tabs">${T.map(([k,l,i])=>`<button class="tab${k===tab?' on':''}" data-t="${k}">${ic(i)}${l}${k==='ach'&&n?` <i class="dotN">${n}</i>`:''}</button>`).join('')}</div><div class="invBody">${body}</div>`;
 const m=$('#sQuests');$('#qBack').onclick=()=>{snd('tap');go('sWorld')};$$('.tab',m).forEach(b=>b.onclick=()=>{snd('tap');R.sQuests(b.dataset.t)});
 const qm=$('#qMain');if(qm)qm.onclick=()=>{snd('tap');openWalkCard()};$$('[data-side]',m).forEach(b=>b.onclick=()=>openSideCard(b.dataset.side));
 $$('[data-req]',m).forEach(b=>b.onclick=()=>{const r=BOARD_REQUESTS.find(x=>x.id===b.dataset.req);startFreeWalk(r)});
 $$('[data-rep]',m).forEach(b=>b.onclick=()=>{const r=REPAIRS[b.dataset.rep];if(!spend(r.cost,r.name))return;S.repairs[b.dataset.rep]=1;save();World.labels();confetti('#8fd068',50);R.sQuests('quests')});
 $$('[data-ach]',m).forEach(b=>b.onclick=()=>{const a=ACH.find(x=>x.id===b.dataset.ach);S.ach[a.id]=1;S.coins+=a.r;save();snd('coin');confetti('#f2bf4f',40);toast(`${a.t}! +${a.r} sparkles`);refreshHUD&&refreshHUD();R.sQuests('ach')});
 $$('#fwLen button',m).forEach(b=>b.onclick=()=>{snd('tap');startFreeWalk(null,+b.dataset.m)});refreshQuestDot()};
function refreshQuestDot(){const b=$('#wQuest');if(b)b.classList.toggle('badge',achReady()>0)}
// ===================== WALK CARDS =====================
function mainDef(){const w=curWalk();if(!w&&S.end)return null;if(!w)return null;return{kind:'main',ch:S.ch,wi:S.wi,title:w.title,goal:w.goal,intro:w.intro,stations:w.stations,end:w.end,clue:w.clue,reward:30+S.ch*5,needs:w.needs,final:w.final}}
function openWalkCard(){if(S.end){startFreeWalk(null);return}go('sStory',mainDef())}
function openSideCard(k){const d=DISTRICTS[k],s=d.side;go('sStory',{kind:'side',district:k,title:s.title,goal:s.goal,intro:[s.npc,s.intro],stations:[{t:'memory',line:'A side story! These always end up being about the main story somehow.'},{t:'task',task:s.task,line:TASKS[s.task].p+'!'},{t:'call',npc:s.npc,line:'How is it going out there?',replies:[['Great!','Wonderful. Keep going!'],['Tiring!','Walking is good tired. The best kind.']]}],end:[s.npc,s.end],reward:60,memento:s.memento})}
function startFreeWalk(req,mins){const st=[];if(req){for(let i=0;i<req.n;i++)st.push({t:'task',task:req.task,line:TASKS[req.task].p+(req.n>1?` (${i+1}/${req.n})`:'')});if(req.story)st.push({t:'memory',line:pick(BOKEH_BENCH_STORIES)})}else{const n=mins?Math.max(1,Math.round(mins/10)):1;const pool=BOKEH_BENCH_STORIES.slice().sort(()=>Math.random()-.5);const tk=Object.keys(TASKS);for(let i=0;i<n;i++){st.push({t:'memory',line:pool[i%pool.length]});if(mins&&i<n-1){const k=tk[Math.floor(Math.random()*tk.length)];st.push({t:'task',task:k,line:TASKS[k].p})}}}
 go('sStory',{kind:'free',req:req&&req.id,title:req?req.title:mins?`Free walk · ${mins} min`:'Free walk',goal:req?500:mins?mins*80:400,intro:['bokeh',req?"A request from the board! Let's help.":"Just us, walking. My favourite."],stations:st,end:['bokeh','That was lovely. Same time tomorrow?'],reward:req?req.reward:mins?Math.round(mins*1.5):15})}
R.sStory=(def)=>{if(!def){go('sWorld');return}const ch=def.kind==='main'||def.kind==='replay'?def.ch:S.ch;const block=def.kind==='main'||def.kind==='replay'?walkBlock(CHAPTERS[def.ch].walks[def.wi]):null;
 const mins=Math.max(3,Math.ceil(def.goal/75));const ev=def.stations.map(s=>s.t==='call'?'📞':s.t==='find'?(s.lens==='echo'?'🟤':s.lens==='hidden'?'🔮':'✨'):s.t==='task'?'📷':'💭').join(' ');
 $('#sStory').innerHTML=`<div class="art">${storySceneCh(ch)}<div class="fadeB"></div></div>
 <div class="stTop"><button class="ib" id="sBack" aria-label="Back">${ic('back')}</button><div class="chip">${coinTxt(S.coins)}</div></div>
 <div class="stBody"><div class="panel"><div class="kicker">${def.kind==='replay'?`Replay · ${def.ch?'Chapter '+def.ch:'Prologue'}`:def.kind==='main'?(def.ch?`Chapter ${def.ch} · ${CHAPTERS[def.ch].title} · walk ${def.wi+1}/${CHAPTERS[def.ch].walks.length}`:'Prologue'):def.kind==='side'?'Side story':'Free walk'}</div><h2 class="stName">${def.title}</h2>
  <div class="stats"><div class="stat"><b>~${mins}</b><small>minutes</small></div><div class="stat"><b>${fmtD(def.goal)}</b><small>walk</small></div><div class="stat"><b style="display:flex;align-items:center;justify-content:center;gap:4px">${def.reward}${sparkle()}</b><small>reward</small></div></div>
  <div class="colorGoal"><span style="font-size:20px;letter-spacing:4px">${ev}</span><span>${def.stations.length} moments on the way</span></div>
  ${bubbleHTML(def.intro[0],def.intro[1],1)}
  ${block?`<div class="note warn">🔒 ${block}</div>`:''}
 </div><button class="btn green" id="sGo" ${block?'disabled':''}>${ic('play')} ${block?'Not yet':'Start walking'}</button></div>`;
 speak(def.intro[0],def.intro[1]);$('#sBack').onclick=()=>{snd('tap');go('sWorld')};if(!block)$('#sGo').onclick=()=>{snd('ok');Walk.start(def)}};

// ===================== WALK ENGINE =====================
const Walk={on:false,
 async start(def){const W=this;Object.assign(W,{on:true,paused:false,def,st:def.stations.map(s=>Object.assign({},s)),si:0,pending:null,el:0,steps:0,gps:0,coins:0,stepsCoin:0,cad:[],spm:0,speed:0,lp:null,lt:0,lastMove:0,idleSaid:0,bubT:0,lastPOI:0,sparks:0,emergency:1,me:null,done:false,demoAcc:0,mapMode:false,demo:W.demo||0});setDemoChip();
  go('sWalk');$('#wStage').textContent=def.title;$('#wSw').style.background='radial-gradient(circle at 35% 35%,#fff8d0,#f2bf4f)';put3D($('#walker'),'walk',false,()=>Walk.paused?0:Walk.speed,girlBack(wear()));fairyInto($('#buddyW'),'buddy');
  $('#pGoal').textContent=fmtD(def.goal);this.marks();this.obj();this.setPause(false);Music.start(def.ch===6?'woods':def.ch===7?'festival':'walk');
  attachMotion();Head.attach();
  try{if(typeof DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'&&Sens.motion!=='ok'){DeviceMotionEvent.requestPermission().then(r=>{Sens.motion=r==='granted'?'ok':'no'}).catch(()=>{})}}catch(e){}
  this.wake();try{Voice.prefetch([def.intro,...def.stations.map(s=>s.t==='call'?[s.npc,s.line]:['bokeh',s.t==='find'?s.hint:s.line]),def.end])}catch(e){}
  // try the real map
  $('#wLoad').classList.add('on');WMap.data=null;WMap.route=null;WMap.treesD=null;let data=null;
  if(!window.PREVIEW&&!S.set.demo){let coords=null;
   const btns=(fail)=>new Promise(res=>{$('#wLoadBtns').innerHTML=(fail?'<button class="btn sm green" id="mTry">Try again</button>':'')+'<button class="btn sm ghost" id="mNo">Continue without the map</button>';
    const ex=$('#mExtra');if(ex)ex.remove();$('#wLoadBtns').insertAdjacentHTML('afterend','<div id="mExtra" style="display:flex;flex-direction:column;gap:8px;margin-top:10px"><button class="linkb" id="mDemo">⚡ Demo run (no map)</button><button class="linkb" id="mSample">🗺 Test the map in a sample town</button></div>');
    const clr=v=>{$('#wLoadBtns').innerHTML='';const x=$('#mExtra');if(x)x.remove();res(v)};
    if(fail)$('#mTry').onclick=()=>clr('try');$('#mNo').onclick=()=>clr('no');$('#mDemo').onclick=()=>clr('demo');$('#mSample').onclick=()=>clr('sample')});
   for(;;){let skip=null;const sk=btns(false).then(v=>{skip=v;return{skip:v}});const r=await Promise.race([WMap.prepare(def.goal,{coords}).then(d=>({d})),sk]);
    if(r.d){data=r.d;$('#wLoadBtns').innerHTML='';const x=$('#mExtra');if(x)x.remove();break}
    let v=r.skip;if(!v){if(!W.on)break;$('#wLoadTxt').innerHTML=`<b>Bokeh couldn't draw the map.</b><br><small>${esc(WMap.err)}</small>`;v=await btns(true)}
    if(v==='try'){coords=null;continue}if(v==='sample'){coords=WMap.SAMPLE;W.demo=1;setDemoChip();continue}if(v==='demo'){W.demo=2;setDemoChip()}data=null;break}}
  $('#wLoad').classList.remove('on');if(!W.on)return;
  W.mapMode=!!data;WMap.init();WMap.resize();WMap.trail=[];WMap.treesD=null;WMap.toyD=null;if(!data){WMap.data=null;WMap.route=WMap.fakeRoute(def.goal)}
  W.st.forEach((s,i)=>{s.p=WMap.at(W.frac(i));s.icon=s.t==='call'?'☎':s.t==='find'?'✦':s.t==='task'?'◉':'…'});
  W.setView(0);Scene.resize();Scene.reset(0)
  if(navigator.geolocation){try{W.geo=navigator.geolocation.watchPosition(p=>this.onGeo(p),e=>{Sens.geo=e&&e.code===1?'no':'none'},{enableHighAccuracy:true,maximumAge:1500,timeout:20000})}catch(e){}}
  W.last=performance.now();W.saveT=0;W.hudT=0;cancelAnimationFrame(W.raf);W.raf=requestAnimationFrame(t=>this.frame(t));
  setTimeout(()=>{if(W.on)this.say('bokeh',data?`I made us a route: ${fmtD(WMap.route.len)} around your real streets. Follow the golden path!`:(window.PREVIEW||S.set.demo)?"Demo walk! On your phone, I'll build a route on your real streets.":"I couldn't load your map here, so we'll walk the dream path. Just walk anywhere!")},800)},
 async wake(){try{this.lock=await navigator.wakeLock.request('screen')}catch(e){}},
 marks(){const n=this.st.length;$('#pMarks').innerHTML=this.st.map((s,i)=>`<span class="pm${i<this.si?' done':''}" style="left:${(i+1)/(n+1)*100}%">${s.t==='call'?'📞':s.t==='find'?'✨':s.t==='task'?'📷':'💭'}</span>`).join('')+'<span class="pm" style="left:100%">🏁</span>'},
 obj(){let t;const p=this.pending;if(p)t=p.t==='find'?'Find the clue with the camera!':TASKS[p.task].p;else if(this.si>=this.st.length)t='Almost done! Finish the walk.';else t='Keep walking to the next moment';$('#wObj').textContent=t},
 dist(){return Math.max(this.gps,this.steps*S.set.stride)},
 setView(v){this.view=v;$('#sWalk').classList.toggle('over',v>0);$('#zIn').disabled=v===0;$('#zOut').disabled=v===2;if(v>0)WMap.resize()},
 onGeo(p){const c=p.coords;Sens.geo='ok';this.coords=c;this.coordsT=Date.now();if(this.mapMode)this.me=WMap.me(c);if(c.accuracy>45)return;if(this.lp){const d=hav(this.lp,c),dt=(p.timestamp-this.lt)/1000;if(d<Math.max(3,c.accuracy*.4))return;if(dt>0&&d/dt<4.5&&!this.paused)this.gps+=d}this.lp=c;this.lt=p.timestamp},
 onStep(){if(!this.on||this.paused)return;this.steps++;S.totalSteps++;const now=performance.now();this.cad.push(now);this.lastMove=now;this.stepsCoin++;if(this.stepsCoin>=20){this.stepsCoin=0;this.coins++;if(!this.view)Scene.coinPop();snd('coin')}},
 frame(t){const W=this;if(!W.on)return;const dt=Math.min(.1,(t-W.last)/1000);W.last=t;W.raf=requestAnimationFrame(x=>W.frame(x));
  if(!W.paused){W.el+=dt;if(Walk.demo||S.set.demo||window.PREVIEW){W.demoAcc+=dt*((Walk.demo||S.set.demo)>1?6:1.9);while(W.demoAcc>=1){W.demoAcc--;W.onStep()}}else if(!Sens.motionSeen&&W.el>4){const est=Math.floor(W.gps/S.set.stride);let k=0;while(W.steps<est&&k++<40)W.onStep()}}
  const now=performance.now();W.cad=W.cad.filter(x=>now-x<3500);W.spm=W.cad.length*60/3.5;const target=W.paused?0:(W.spm>25?clamp(W.spm/110,.4,1.6)*4.2:0);W.speed+=(target-W.speed)*Math.min(1,dt*2.5);
  const p=clamp(W.dist()/W.def.goal,0,1);
  if(curScr==='sWalk'&&!$('#cam').classList.contains('on')){if(!W.mapMode||!W.coords||Walk.demo||S.set.demo||window.PREVIEW)W.me=WMap.at(Math.min(.99,p));
   if(W.view>0){const zt=W.view===1?1.6:(WMap.fitZ?Math.min(.62,WMap.fitZ()):.62);W.zf=(W.zf||zt)+(zt-(W.zf||zt))*Math.min(1,dt*2.6);WMap.drawToy(W.me,Head.v,W.st.slice(0,W.si),W.si,W.el,3+W.zf)}
   else{const wk=$('#walker');const walking=W.speed>.4;wk.classList.toggle('walk',walking);if(walking)wk.style.setProperty('--cyc',clamp(120/Math.max(W.spm,60),.7,1.6).toFixed(2)+'s');Scene.draw(dt,W.speed,p,0)}}
  W.hudT+=dt;if(W.hudT>.25){W.hudT=0;W.hud(p)}
  if(!W.paused&&!modalOpen()&&!$('#cam').classList.contains('on'))W.events(p,now)},
 hud(p){$('#hT').textContent=fmtT(this.el);$('#hD').textContent=Math.round(this.dist());$('#hS').textContent=this.steps;$('#hC').textContent=this.coins;$('#pFill').style.width=(p*100)+'%';$('#pNow').textContent=fmtD(Math.min(this.dist(),this.def.goal));
  $('#srcInfo').textContent=(Walk.demo||S.set.demo||window.PREVIEW?'Demo (simulated walk)':Sens.motionSeen?'Steps ✓':Sens.geo==='ok'?'Steps from GPS':'Looking for sensors…')+(Sens.geo==='ok'?' · GPS ✓':'')+(this.mapMode?' · Your streets ✓':'')},
 gapToNext(){const n=this.st.length,i=this.pending?this.si:this.si;if(this.mapMode&&this.me&&this.st[i]&&this.st[i].p)return Math.hypot(this.st[i].p[0]-this.me[0],this.st[i].p[1]-this.me[1]);return this.frac(i)*this.def.goal-this.dist()},
 events(p,now){const W=this,n=W.st.length;
  if(W.pending){const g=W.gapToNext();if(now-(W.beepT||0)>2200){W.beepT=now;snd('near');haptic(20)}Music.setBright(1);if(now-W.bubT>45000)W.say('bokeh',W.pending.t==='find'?'The clue is right here! Open the camera!':'Open the camera and snap it!');return}
  if(W.si<n){const g=W.gapToNext();const hit=W.mapMode&&W.me&&W.coords?g<28:false;const frac=W.late?0:W.frac(W.si);const pass=W.dist()>=frac*W.def.goal;
   Music.setBright(clamp(1-g/150,0,.8));if(g<120&&now-(W.beepT||0)>clamp(g*28,400,3500)){W.beepT=now;snd('near');if(g<50)haptic(15)}
   if(hit||pass){if(S.set.lateStops&&!W.late){W.st[W.si].saved=1;W.si++;snd('near');haptic(15);return}W.trigger(W.st[W.si]);return}}
  else if(W.dist()>=W.def.goal&&!W.done){if(S.set.lateStops&&!W.late&&W.st.some(s=>s.saved)){W.late=1;W.si=W.st.findIndex(s=>s.saved);W.say('bokeh','You made it! Now, the moments I saved for you.');return}W.done=true;W.complete();return}
  if(W.mapMode&&W.me&&now-W.lastPOI>70000&&now-W.bubT>9000){const poi=WMap.nearPOI(W.me);if(poi){poi.used=true;W.lastPOI=now;W.say('bokeh',poi.name&&NAMED_LINES[poi.type]?pick(NAMED_LINES[poi.type]).replace(/\{name\}/g,poi.name):pick(PLACE_LINES[poi.type]||PLACE_LINES.default))}}
  if(W.mapMode&&W.coords&&!W.demo&&!S.set.demo&&now-W.bubT>12000&&now-(W.lastStreet||0)>45000){W.lastStreet=now;WMap.street(W.coords).then(s=>{if(!s||!W.on)return;const nm=s.road||s.area;if(nm&&nm!==W.streetName){const first=!W.streetName;W.streetName=nm;W.say('bokeh',pick(first?STREET_FIRST:STREET_LINES).replace(/\{street\}/g,nm).replace(/\{city\}/g,s.city||'this town'))}})}
  if(!W.mapMode&&now-W.lastPOI>90000&&now-W.bubT>12000&&W.el>40){W.lastPOI=now;W.say('bokeh',pick(PLACE_LINES.default))}
  if(W.el>20&&W.lastMove&&now-W.lastMove>25000&&!W.idleSaid){W.idleSaid=1;W.say('bokeh','Taking a break? Great. I love looking around too.')}if(now-W.lastMove<3000)W.idleSaid=0},
 trigger(s){snd('magic');haptic([40,60,40]);
  if(s.t==='call')return this.call(s);
  if(s.t==='memory'){this.say('bokeh',s.line,9000);this.next();return}
  if(s.t==='sprint')return this.sprint(s);
  this.pending=s;$('#bCam').classList.add('glow');this.obj();this.say('bokeh',s.t==='find'?s.hint:s.line,9000)},
 call(s){snd('ring');haptic([200,100,200]);const m=modal(`<div class="panel pop call"><div class="kicker" style="text-align:center">📞 Incoming call</div><div class="pf big">${npcSVG(s.npc)}</div><h2 style="text-align:center">${NPCS[s.npc].name}</h2><p style="font-size:17px;text-align:center">${s.line}</p><div class="replies">${s.replies.map((r,i)=>`<button class="reply" data-i="${i}">${r[0]}</button>`).join('')}</div></div>`,true);speak(s.npc,s.line);
  $$('.reply',m).forEach(b=>b.onclick=()=>{const r=s.replies[+b.dataset.i];snd('tap');if(s.spark){this.sparks++;confetti('#fff3b0',30);snd('magic')}
   modal(`<div class="panel pop call"><div class="pf big">${npcSVG(s.npc)}</div><p style="font-size:17px;text-align:center">${r[1]}</p>${s.spark?`<div class="coinsBig">✦ ${this.sparks}/6 sparks</div>`:''}<button class="btn" id="cOk">Keep walking</button></div>`,true);speak(s.npc,r[1]);$('#cOk').onclick=()=>{stopSpeak();closeModal();this.next()}})},
 sprint(s){const W=this,ov=$('#sprintOv');const total=(Walk.demo||S.set.demo||window.PREVIEW)?Math.ceil(s.secs/6):s.secs;let left=total;W.say('bokeh',s.line,6000);ov.classList.add('on');snd('ring');haptic([100,60,100]);Music.setBright(1);
  const tick=()=>{if(!W.on){ov.classList.remove('on');clearInterval(W._sp);return}if(!W.paused)left--;ov.innerHTML=`<b>RUN!</b><span>${Math.max(0,left)}</span><small>sprint</small>`;if(left<=0){clearInterval(W._sp);ov.classList.remove('on');snd('magic');confetti('#8fd068',40);W.coins+=5;W.say('bokeh',pick(['Phew! Walk again. Breathe. I\'m breathing for both of us.','Done! Your legs are heroes. Mine are fluffy.']),5000);W.next()}};left++;tick();clearInterval(W._sp);W._sp=setInterval(tick,1000)},
 next(){this.si++;this.pending=null;$('#bCam').classList.remove('glow');this.marks();this.obj()},
 camButton(){const p=this.pending;if(p&&p.t==='find'){if(p.lens!=='none'){if(S.film<=0){if(this.emergency){this.emergency=0;S.film=1;save();bokehSay('Out of film! I found one old shot at the bottom of the bag. Buy more at Lou\'s.')}else{toast('No film left. Buy film at Lou\'s Camera Shop.');return}}}return Cam.open('find',p)}if(p&&p.t==='task')return Cam.open('task',p);Cam.open('free')},
 stationDone(r){const p=this.pending;if(p&&p.t==='find'&&p.lens!=='none'){S.film=Math.max(0,S.film-1)}if(r.clue&&!S.clues.includes(r.clue))S.clues.push(r.clue);this.coins+=p&&p.t==='find'?10:5;save();snd('magic');confetti('#ffe08a',40);
  modal(`<div class="panel pop">${r.photo?`<div class="polaroid"><img src="${r.photo}"><p>${r.title}</p></div>`:`<div class="shard">${clueSVG((CLUES[r.clue]||{}).icon||'lantern')}</div><h2 style="text-align:center">${r.title}</h2>`}<p style="text-align:center">${r.text}</p><div class="coinsBig">+${p&&p.t==='find'?10:5} ${sparkle()}</div><button class="btn" id="rOk">Keep walking</button></div>`,true);speak('bokeh',(r.clue?'Found it! ':'')+r.text);
  $('#rOk').onclick=()=>{stopSpeak();closeModal();this.next()}},
 say(who,text,ms=7000){this.bubT=performance.now();const n=NPCS[who];$('#bubF').innerHTML=npcSVG(who);$('#bubN').textContent=n.name;const b=$('#bub');b.classList.add('on');const el=$('#bubT');el.textContent='';let k=0;clearInterval(this._ty);this._ty=setInterval(()=>{el.textContent=text.slice(0,++k);if(k>=text.length)clearInterval(this._ty)},22);clearTimeout(this._bt);this._bt=setTimeout(()=>b.classList.remove('on'),ms+text.length*30);this.lastSay=[who,text];speak(who,text)},
 complete(){const d=this.def;snd('magic');confetti('#ffe08a',90);const[who,txt]=d.end;
  modal(`<div class="panel pop" style="text-align:center"><div class="kicker">Walk complete</div>${bubbleHTML(who,txt,1)}${d.clue?`<div class="shard">${clueSVG(CLUES[d.clue].icon)}</div><b>${CLUES[d.clue].name}</b>`:''}<div class="coinsBig">+${d.reward} ${sparkle()}</div><button class="btn" id="kEnd">Walk summary</button></div>`,true);speak(who,txt);
  this.coins+=d.reward;if(d.clue&&!S.clues.includes(d.clue))S.clues.push(d.clue);$('#kEnd').onclick=()=>{stopSpeak();closeModal();this.finish(true)}},
 setPause(v){this.paused=v;$('#bPause').innerHTML=ic(v?'play':'pause');$('#pauseOv').classList.toggle('on',v)},
 finish(success){if(!this.on)return;this.on=false;stopSpeak();Music.setBright(0);cancelAnimationFrame(this.raf);try{navigator.geolocation.clearWatch(this.geo)}catch(e){}try{this.lock&&this.lock.release()}catch(e){}
  S.coins+=this.coins;const d=this.def;const rec={d:Date.now(),title:d.title,steps:this.steps,m:Math.round(this.dist()),t:Math.round(this.el),c:this.coins,ok:!!success};if(this.steps>0||this.el>20){S.hist.unshift(rec);S.hist=S.hist.slice(0,60)}
  const mins=(Walk.demo||S.set.demo||window.PREVIEW)?Math.max(15,this.dist()/80):this.el/60;S.stMin=(S.stMin||0)+mins;S.totMin=(S.totMin||0)+mins;S.xp=(S.xp||0)+Math.round(mins);rec.mins=Math.round(mins);
  let after=null;if(success){if(d.kind==='main'){S.done[d.ch+'_'+d.wi]=1;S.wi++;if(d.final)after='final'}else if(d.kind==='side'){S.sideDone[d.district]=1;S.mementos.push(d.memento)}else if(d.req){S.board.done[d.req]=1;S.reqDone=(S.reqDone||0)+1}}
  save();go('sEnd',rec,after)}
};

// ===================== END OF WALK =====================
R.sEnd=(rec,after)=>{$('#sEnd').innerHTML=`<div class="endHead">${storySceneCh(S.ch)}<div class="fadeB"></div></div>
 <div class="endBody"><h1>${rec.ok?'What a walk!':'Walk paused'}</h1><div class="panel" style="display:flex;flex-direction:column;gap:12px;text-align:center"><div class="kicker">${rec.title}</div><div class="coinsBig">+${rec.c} ${sparkle()}</div>${rec.ok?'':'<p>Your progress is saved. Start it again any time.</p>'}</div>
 ${rec.mins!=null&&!S.end?`<div class="note">🚶 +${rec.mins} minutes for Stage ${S.ch+1}</div>`:''}<div class="stats"><div class="stat"><b>${fmtT(rec.t)}</b><small>time</small></div><div class="stat"><b>${fmtD(rec.m)}</b><small>distance</small></div><div class="stat"><b>${rec.steps}</b><small>steps</small></div></div>
 <button class="btn green" id="eGo">Back to Lumen Falls</button></div>`;
 $('#eGo').onclick=()=>{snd('tap');if(after==='final'){S.wi=0;playEnding();return}go('sWorld');setTimeout(()=>{const h=stageHint();if(h&&!S.end)toast(h,5200)},1600)}};
function chapterClear(){const c=CHAPTERS[S.ch];const cl=c.clear;if(!cl){S.ch++;S.wi=0;save();go('sWorld');return}
 S.coins+=cl.reward;const u=cl.unlock;let ut='';if(u==='house'){S.unlocks.house=1;ut='🏠 Your house is ready!'}else if(u&&u.startsWith('district:')){ut=`🗺️ ${DISTRICTS[u.slice(9)].name} can now be unlocked at the Town Hall.`}else if(u==='finale')ut='🎪 The finale is near. Build the festival stage on the Notice Board.';
 const finale=u==='end';if(finale){S.end=1}else{S.ch++;S.wi=0}save();if(World.ready)World._npcCh=null;
 confetti('#ffe08a',120);snd('magic');modal(`<div class="panel pop" style="text-align:center"><div class="kicker">${finale?'The End... for now':'Chapter complete'}</div><h2 style="font-size:28px">${cl.title}</h2><p>${cl.text}</p><div class="coinsBig">+${cl.reward} ${sparkle()}</div>${ut?`<div class="note">${ut}</div>`:''}<button class="btn" id="ccOk">${finale?'See the festival':'Continue'}</button></div>`,true);speak('bokeh',cl.title+'. '+cl.text);
 $('#ccOk').onclick=()=>{stopSpeak();closeModal();if(finale){finaleLetter();return}go('sWorld');if(cl.next)setTimeout(()=>worldBubble('bokeh',cl.next.replace(/^Bokeh: /,'')),1200)}}
function finaleLetter(){S.finSeen=1;save();confetti('#fff3b0',150);modal(`<div class="panel pop"><div class="kicker" style="text-align:center">The last Echo photo. Something is written on the back.</div><div class="polaroid"><div style="background:#e9d8b4;border-radius:4px">${echoArtSVG('festival').replace('<svg','<svg style="width:100%;height:auto"')}</div><p>The first festival</p></div><div class="letter" style="transform:rotate(1deg)"><p>${esc(LETTER2)}</p></div><button class="btn" id="fOk">To the festival</button></div>`,true);speak('grandma',LETTER2);$('#fOk').onclick=()=>{stopSpeak();closeModal();go('sWorld')}}


// ===================== STAGE MAP (jump to any unlocked walk) =====================
function allWalks(){const L=[];CHAPTERS.forEach((c,ch)=>c.walks.forEach((w,wi)=>L.push({ch,wi,w})));return L}
function walkState(ch,wi){if(S.done[ch+'_'+wi])return'done';if(!S.end&&ch===S.ch&&wi===S.wi)return'now';return'lock'}
function stageMapSVG(){const L=allWalks(),N=L.length,W=400,gap=150,H=gap*N+260,R=mulberry(42);const P=L.map((_,i)=>[Math.round(200+105*Math.sin(i*1.15)),H-140-i*gap]);
 let s=`<svg id="mapSvg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="url(#gMap)"/>`;
 for(let i=0;i<Math.round(N*2.2);i++){const x=R()*W,y=R()*H;s+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(50+R()*90)}" ry="${f1(24+R()*40)}" fill="${['#b2dc87','#7ab65c','#93c96c','#c3e39a'][i%4]}" opacity=".5"/>`}
 s+=`<path d="M0 0H400V120Q330 150 290 136Q250 118 200 128Q150 118 110 140Q60 160 0 128Z" fill="url(#gSea)"/>`;
 const pd=catmull([[200,H],...P]);s+=`<path d="${pd}" stroke="#b78f55" stroke-width="30" fill="none" stroke-linecap="round" opacity=".5"/><path d="${pd}" stroke="#ead19a" stroke-width="22" fill="none" stroke-linecap="round"/><path d="${pd}" stroke="#c9a467" stroke-width="3" fill="none" stroke-dasharray="1 12" stroke-linecap="round"/>`;
 const veg=[];for(let i=0;i<N*14&&veg.length<N*7;i++){const x=R()*W,y=150+R()*(H-150);if(P.some(([a,b])=>Math.hypot(x-a,y-b)<70))continue;if(Math.abs(x-200-105*Math.sin((H-140-y)/gap*1.15))<36)continue;veg.push([x,y])}veg.sort((a,b)=>a[1]-b[1]);
 const lmAt={};L.forEach((q,i)=>{if(q.wi===0)lmAt[i]=1});
 for(const[x,y]of veg){const r=R();s+=r<.3?pine(x,y,.8+R()*.4):r<.8?tree(x,y,.6+R()*.4,['A','B','C'][Math.floor(R()*3)]):bush(x,y,.9+R()*.3)}
 L.forEach((q,i)=>{if(q.wi!==0)return;const[x,y]=P[i];const side=x>200?-1:1;s+=landmark(CH_LM[q.ch]||'bakery',x+side*120,y+30,.55,q.ch===7&&S.end);
  s+=`<g transform="translate(${x+side*120} ${y+58})"><rect x="-70" y="-14" width="140" height="26" rx="13" fill="#3a3226" opacity=".82"/><text y="4" text-anchor="middle" font-family="Fredoka,Rubik" font-weight="600" font-size="12.5" fill="#fff6c8">${q.ch?'Ch. '+q.ch+' · ':''}${esc(CHAPTERS[q.ch].title)}</text></g>`});
 const curI=L.findIndex(q=>walkState(q.ch,q.wi)==='now');
 if(curI>0||curI===0){const fy=P[curI][1]-90;if(fy>0)s+=`<rect x="0" y="0" width="${W}" height="${fy}" fill="url(#gFog)"/>`}
 L.forEach((q,i)=>{const[x,y]=P[i];const st=walkState(q.ch,q.wi);s+=`<g class="node${st!=='lock'?' open':''}" data-i="${i}" transform="translate(${x} ${y})">`;
  if(st==='now')s+=`<circle r="34" fill="none" stroke="#fff3b0" stroke-width="5"><animate attributeName="r" values="28;40;28" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0;.9" dur="1.8s" repeatCount="indefinite"/></circle>`;
  s+=`<ellipse cy="8" rx="26" ry="9" fill="rgba(40,50,20,.3)"/><circle r="25" fill="${st==='done'?'#8fd068':st==='now'?'url(#gGold)':'#d8d2c2'}" stroke="#fff" stroke-width="5"/>`;
  s+=st==='lock'?`<g transform="translate(-11 -12) scale(.92)" stroke="#8d8573" stroke-width="2.6" fill="none" stroke-linecap="round">${IC.lock}</g>`:`<text y="9" text-anchor="middle" font-family="Fredoka,Rubik" font-weight="700" font-size="${st==='done'?22:24}" fill="${st==='done'?'#fff':'#5a3b0c'}">${st==='done'?'✓':i+1}</text>`;
  s+=`<g transform="translate(0 46)"><rect x="-74" y="-13" width="148" height="25" rx="12.5" fill="${st==='lock'?'#ebe5d6':'#fffaf0'}" stroke="rgba(90,70,40,.18)" stroke-width="1.5"/><text y="5" text-anchor="middle" font-family="Fredoka,Rubik" font-weight="600" font-size="12" fill="${st==='lock'?'#9a9282':'#3a3226'}">${st==='lock'&&!S.done[q.ch+'_'+q.wi]&&q.ch>S.ch?'???':esc(q.w.title)}</text></g></g>`});
 if(curI>=0){const[bx,by]=P[curI];s+=`<g transform="translate(${bx+40} ${by-38}) scale(.55)">${bokehSVG().replace(/<\/?svg[^>]*>/g,'')}</g>`}
 return s+fireflies(N*2,W,H-200,R,0,200)+'</svg>'}
R.sMap=()=>{const L=allWalks();$('#sMap').innerHTML=`<div id="mapScroll">${stageMapSVG()}</div>
 <div class="mapTop"><button class="ib" id="mBack" aria-label="Back">${ic('back')}</button><div class="who"><div class="pf">${npcSVG('bokeh')}</div>Stage map</div><div style="flex:1"></div><div class="chip">${sparkle()} ${S.coins}</div></div>
 <div class="mapBot"><button class="btn green" id="mGo">${S.end?'Free walk':'Next: '+esc((curWalk()||{}).title||'')}</button></div>`;
 const i0=Math.max(0,L.findIndex(q=>walkState(q.ch,q.wi)==='now'));requestAnimationFrame(()=>{const svg=$('#mapSvg'),sc=$('#mapScroll');const k=svg.getBoundingClientRect().width/400;const H=150*L.length+260;sc.scrollTop=Math.max(0,(H-140-i0*150)*k-sc.clientHeight*.55)});
 $$('#sMap .node').forEach(n=>n.onclick=()=>{const q=L[+n.dataset.i];const st=walkState(q.ch,q.wi);if(st==='lock'){snd('no');toast('Locked. Finish "'+((curWalk()||{}).title||'')+'" first.');return}snd('tap');
  if(st==='now'){openWalkCard();return}const w=q.w;go('sStory',{kind:'replay',ch:q.ch,wi:q.wi,title:w.title,goal:w.goal,intro:w.intro,stations:w.stations,end:w.end,clue:w.clue,reward:10,needs:w.needs})});
 $('#mGo').onclick=()=>{snd('tap');openWalkCard()};$('#mBack').onclick=()=>{snd('tap');go('sWorld')}};

// ===================== JOURNAL & BAG =====================
R.sJournal=()=>{$('#sJournal').innerHTML=`<div class="invTop"><button class="ib" id="jBack">${ic('back')}</button><h1>Case Journal</h1></div><div class="invBody">
 ${CHAPTERS.map((c,i)=>{const st=S.end||i<S.ch?'done':i===S.ch?'now':'lock';return `<div class="jc ${st}"><div class="jn">${i?i:'P'}</div><div style="flex:1"><b>${c.title}</b><small>${st==='lock'?'???':c.walks.map((w,k)=>`${S.done[i+'_'+k]?'✓':i===S.ch&&k===S.wi&&!S.end?'▶':'·'} ${w.title}`).join('<br>')}</small>${st==='done'&&c.clear?`<small class="cl">${c.clear.title}</small>`:''}</div></div>`}).join('')}
 <div class="kicker" style="margin:14px 0 8px">Clues (${S.clues.length}/${Object.keys(CLUES).length})</div><div class="grid">${Object.entries(CLUES).map(([k,c])=>{const has=S.clues.includes(k);return `<div class="slot">${clueSVG(c.icon,!has)}<b>${has?c.name:'???'}</b><small>${has?c.desc:''}</small></div>`}).join('')}</div></div>`;
 $('#jBack').onclick=()=>{snd('tap');go('sWorld')}};
R.sInv=(tab='album')=>{const T=[['album','Album','album'],['wardrobe','Wardrobe','user'],['mementos','Mementos','star'],['hist','History','list']];let body='';
 if(tab==='album')body=S.album.length?`<div class="grid">${S.album.map((a,k)=>`<button class="ph" data-k="${k}"><img src="${a.src}" alt=""></button>`).join('')}</div>`:`<div class="empty">Your album is empty.<br>During a walk, tap ${ic('cam')} to snap a photo.</div>`;
 if(tab==='wardrobe'){const own=SHOP_CLOTHES.filter(i=>S.own[i.id]);body=`<div class="charBox"><div class="cPrev c3">${personFront(S.av,wear())}</div><b style="font-family:var(--fh);font-size:20px">${esc(nm())}</b><button class="btn sm ghost" id="reCreate">Change my look</button></div>${own.length?own.map(it=>{const on=S.wear[it.slot]===it.id||(it.slot==='scarf'&&S.wear.scarf)||(it.slot==='glasses'&&S.wear.glasses);return `<div class="acc"><b style="flex:1">${it.name}</b><button class="btn sm ${on?'green':'ghost'}" data-w="${it.id}">${on?'Wearing ✓':'Wear'}</button></div>`}).join(''):'<div class="empty">No clothes yet. Visit Fennel\'s shop (chapter 3).</div>'}`}
 if(tab==='mementos')body=S.mementos.length?S.mementos.map(m=>`<div class="hist"><span style="font-size:26px">🖼️</span><div>${m}</div></div>`).join(''):'<div class="empty">Mementos come from district side stories (Town Hall).</div>';
 if(tab==='hist')body=S.hist.length?S.hist.map(h=>`<div class="hist"><span class="sw" style="background:${h.ok?'#8fd068':'#e6dfcf'}"></span><div style="flex:1"><b>${h.title}</b><small>${new Date(h.d).toLocaleDateString('en-GB')} · ${fmtD(h.m)} · ${h.steps} steps · ${fmtT(h.t)}</small></div><div class="chip" style="box-shadow:none;background:#f6ecd2">+${h.c}</div></div>`).join('')+`<p class="sub" style="margin-top:6px">All time: ${S.totalSteps.toLocaleString('en')} steps</p>`:`<div class="empty">No walks yet.</div>`;
 $('#sInv').innerHTML=`<div class="invTop"><button class="ib" id="iBack">${ic('back')}</button><h1>My Bag</h1><div class="chip">🎞️ ${S.film}</div></div><div class="tabs">${T.map(([k,l,i])=>`<button class="tab${k===tab?' on':''}" data-t="${k}">${ic(i)}${l}</button>`).join('')}</div><div class="invBody">${body}</div>`;
 $('#iBack').onclick=()=>{snd('tap');go('sWorld')};$$('.tab').forEach(b=>b.onclick=()=>{snd('tap');R.sInv(b.dataset.t)});
 $$('[data-w]').forEach(b=>b.onclick=()=>{equip(SHOP_CLOTHES.find(i=>i.id===b.dataset.w),true);R.sInv('wardrobe')});const rc=$('#reCreate');if(rc)rc.onclick=()=>go('sCreate');
 $$('.ph').forEach(b=>b.onclick=()=>{const a=S.album[+b.dataset.k];modal(`<div class="panel pop"><div class="polaroid"><img src="${a.src}"><p>${a.label||new Date(a.d).toLocaleDateString('en-GB')}</p></div><div class="row"><button class="btn ghost sm" id="phDel">Delete</button><button class="btn sm" id="phOk">Close</button></div></div>`,true);$('#phOk').onclick=closeModal;$('#phDel').onclick=()=>{S.album.splice(+b.dataset.k,1);save();closeModal();R.sInv('album')}})};

// ===================== SETTINGS =====================
function allLines(){const L=[];const add=(w,t)=>{if(t&&!L.find(x=>x[0]===w&&x[1]===t))L.push([w,t])};add('grandma',LETTER1);add('grandma',LETTER2);ARRIVE.forEach(([w,t])=>add(w,t));
 CHAPTERS.forEach(c=>{add('bokeh',c.rumour);if(c.start)add('bokeh',c.start.line);c.walks.forEach(w=>{add(w.intro[0],w.intro[1]);add(w.end[0],w.end[1]);w.stations.forEach(s=>{if(s.t==='call'){add(s.npc,s.line);s.replies.forEach(r=>add(s.npc,r[1]))}else if(s.t==='memory')add('bokeh',s.line);else if(s.t==='find')add('bokeh',s.hint);else add('bokeh',s.line)})});if(c.clear)add('bokeh',c.clear.title+'. '+c.clear.text)});
 Object.entries(BANTER).forEach(([w,a])=>a.forEach(t=>add(w,t)));Object.values(PLACE_LINES).forEach(a=>a.forEach(t=>add('bokeh',t)));Object.values(DISTRICTS).forEach(d=>{if(d.side){add(d.side.npc,d.side.intro);add(d.side.npc,d.side.end)}});BOKEH_BENCH_STORIES.forEach(t=>add('bokeh',t));
 return L}
function voiceScript(){const L=allLines();const txt=L.map(([w,t])=>`${vkey(w,t)}.mp3\t${NPCS[w].name}\t${t.replace(/\n/g,' ')}`).join('\n');
 const m=modal(`<div class="panel"><h2>Voice script</h2><p class="sub">${L.length} lines. Make each line in ElevenLabs with that character's voice, save it with the file name on the left, and put all files in a folder called <b>voices</b> next to the game file. Then turn on "Use my voice files".</p><textarea class="vs" readonly>${esc(txt)}</textarea><div class="row"><button class="btn ghost sm" id="vsC">Copy all</button><button class="btn sm" id="vsX">Close</button></div></div>`);
 $('#vsC').onclick=async()=>{try{await navigator.clipboard.writeText(txt);toast('Copied!')}catch(e){$('.vs').select();toast('Select all and copy')}};$('#vsX').onclick=openSettings}
function vInfo(){const el=$('#vInfo');if(!el)return;const s=S.set,e=s.vEngine||'device';const test='<button class="btn ghost sm" id="vTest" style="margin-top:8px">▶ Test the voices</button>';
 el.innerHTML=e==='device'?'<small>Uses the voice built into your phone. Works offline, but sounds robotic.</small>'+test
 :e==='kokoro'?`<small>A free AI voice model that runs <b>on your phone</b>. No account, no key. It downloads once (about 90 MB, use Wi-Fi), then works offline. Each character has their own voice. Status: <b id="vProg">${Voice.kState==='ready'?'ready ✓':Voice.kState==='loading'?Math.round(Voice.kProg)+'%':Voice.kState==='error'?'failed: '+esc(Voice.kErr||''):'not loaded'}</b></small>`+test
 :e==='openai'?`<small>The most acting-like voices. Needs your own OpenAI API key (pay per use, a few cents per chapter). The key stays only on this phone.</small><input class="txt vkey" id="vK" placeholder="sk-..." value="${esc(s.oaKey||'')}">`+test
 :e==='eleven'?`<small>Needs your ElevenLabs API key (Settings → API Keys on elevenlabs.io). The key stays only on this phone.</small><input class="txt vkey" id="vK" placeholder="ElevenLabs key" value="${esc(s.elKey||'')}">`+test
 :'<small>Plays MP3s from a <b>voices</b> folder next to the game file (see Voice script).</small>'+test;
 const k=$('#vK');if(k)k.onchange=()=>{if(e==='openai')s.oaKey=k.value.trim();else s.elKey=k.value.trim();save();Voice.cache.clear()};
 $('#vTest').onclick=()=>{const k2=$('#vK');if(k2)k2.onchange();S.set.voice=1;speak('bokeh',"Hi! I'm Bokeh. Do I sound like a little cat made of light?");setTimeout(()=>{if(Voice.engine()!=='device')speak('zalman',"Hmph. Nets don't untangle themselves, kid.")},5200)}}
function voiceOffer(){if(S.set.vAsked||S.set.vEngine)return;S.set.vAsked=1;save();const m=modal(`<div class="panel" style="text-align:center"><div style="width:90px;margin:0 auto">${bokehSVG()}</div><h2>Real voices?</h2><p>I can give everyone in town a natural AI voice instead of the robot one. It's free and runs on your phone. It downloads once (about 90 MB), so Wi-Fi is best.</p><div class="row"><button class="btn ghost sm" id="voN">Later</button><button class="btn sm green" id="voY">Yes please!</button></div></div>`);
 $('#voN').onclick=closeModal;$('#voY').onclick=()=>{S.set.vEngine='kokoro';save();Voice.startKokoro();closeModal();toast('Downloading voices… keep playing, they switch on by themselves.')}}
function openSettings(){const s=S.set;const seg=(k,opts)=>`<div class="seg">${opts.map(([v,l])=>`<button data-k="${k}" data-v="${v}" class="${s[k]==v?'on':''}">${l}</button>`).join('')}</div>`;const tog=(id,on)=>`<button class="tog${on?' on':''}" id="${id}"></button>`;
 const m=modal(`<div class="panel"><div class="mh"><div class="ib" style="box-shadow:none;background:#f6ecd2">${ic('gear')}</div><h2>Settings</h2></div>
 <div class="setRow"><span>Name</span><input class="txt" id="stName" value="${esc(S.name)}" style="font-size:17px;padding:8px;width:150px;border-width:2px;border-radius:14px"></div>
 <div class="setRow"><span>Step length</span>${seg('stride',[[.6,'Short'],[.7,'Normal'],[.8,'Long']])}</div>
 <div class="setRow"><span>Step sensitivity</span>${seg('sens',[[0,'Low'],[1,'Normal'],[2,'High']])}</div>
 <div class="setRow"><span>Voices</span>${tog('tV',s.voice)}</div>
 <div class="vBox"><b>Voice type</b><div class="seg wrap" id="vEng">${[['device','Phone voice'],['kokoro','AI voice (free)'],['openai','OpenAI'],['eleven','ElevenLabs'],['files','My MP3 files']].map(([v,l])=>`<button data-e="${v}" class="${(s.vEngine||'device')===v?'on':''}">${l}</button>`).join('')}</div><div id="vInfo"></div></div>
 <div class="setRow"><span>Music</span>${tog('tM',s.music)}</div><div class="setRow"><span>Sound effects</span>${tog('tS',s.sound)}</div>
 <div class="setRow"><span>Walk to move in town<br><small style="color:var(--ink2)">Your real steps move your character</small></span>${tog('tW',s.walkmove)}</div>
 <div class="setRow"><span>Demo mode<br><small style="color:var(--ink2)">Simulated walking, for testing</small></span>${tog('tD',s.demo)}</div>
 <div class="row"><button class="btn ghost sm" id="stPerm">Permissions</button><button class="btn ghost sm" id="stVS">Voice script</button></div>
 <div class="row"><button class="btn ghost sm" id="stLook">My look</button><button class="btn ghost sm" id="stReset" style="color:#a3443a">Restart</button></div><button class="btn" id="stOk">Close</button></div>`);
 $$('.seg button',m).forEach(b=>b.onclick=()=>{s[b.dataset.k]=+b.dataset.v;save();$$(`.seg button[data-k="${b.dataset.k}"]`,m).forEach(x=>x.classList.toggle('on',x===b));snd('tap')});
 [['tV','voice'],['tM','music'],['tS','sound'],['tW','walkmove'],['tD','demo']].forEach(([id,k])=>$('#'+id).onclick=async e=>{s[k]=s[k]?0:1;e.currentTarget.classList.toggle('on',!!s[k]);save();snd('tap');if(k==='voice'&&s.voice)speak('bokeh','Hi! I can talk again.');if(k==='music'){s.music?Music.start(curScr==='sWorld'?'town':'walk'):Music.stop()}if(k==='walkmove'){$('#wFeet').classList.toggle('on',!!s.walkmove);if(s.walkmove)await askMotion()}});
 vInfo();$$('#vEng button',m).forEach(b=>b.onclick=()=>{s.vEngine=b.dataset.e;save();$$('#vEng button',m).forEach(x=>x.classList.toggle('on',x===b));snd('tap');if(s.vEngine==='kokoro')Voice.startKokoro();Voice.cache.clear();vInfo()});
 $('#stName').onchange=e=>{const v=e.target.value.trim();if(v){S.name=v;save()}};$('#stOk').onclick=closeModal;$('#stPerm').onclick=()=>{closeModal();go('sPerm',true)};$('#stVS').onclick=voiceScript;$('#stLook').onclick=()=>{closeModal();go('sCreate')};
 $('#stReset').onclick=()=>{modal(`<div class="panel" style="text-align:center"><h2>Restart the game?</h2><p>All progress, clues and photos will be deleted.</p><div class="row"><button class="btn ghost sm" id="rN">No</button><button class="btn sm" id="rY" style="background:linear-gradient(#f39a86,#d8604a);color:#fff;box-shadow:0 5px 0 #9a3a2a">Yes</button></div></div>`,true);
  $('#rN').onclick=openSettings;$('#rY').onclick=()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()}}}

// ===================== BOOT =====================
function boot(){if(S.set.voiceFiles&&!S.set.vEngine)S.set.vEngine='files';
 document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${DEFS}</defs></svg>`);
 $('#bCam').innerHTML=ic('cam');$('#bStop').innerHTML=ic('stop');$('#camX').innerHTML=ic('x');$('#camFbArt').innerHTML=bokehSVG();
 $('#wSet').innerHTML=ic('gear');$('#wJournal').innerHTML=ic('list')+'Book';$('#wMapB').innerHTML=ic('map')+'Map';$('#wMapB').onclick=()=>{snd('tap');go('sMap')};$('#wBag').innerHTML=ic('bag')+'Bag';$('#wHint').innerHTML=`<span class="pf" style="width:38px;height:38px">${npcSVG('bokeh')}</span>`;$('#wFeet').innerHTML='👣';
 $('#bPause').onclick=()=>{snd('tap');Walk.setPause(!Walk.paused)};
 $('#bStop').onclick=()=>{snd('tap');modal(`<div class="panel" style="text-align:center"><h2>Stop this walk?</h2><p>You can start it again any time. Sparkles you earned are kept.</p><div class="row"><button class="btn ghost sm" id="xN">Keep walking</button><button class="btn sm" id="xY">Stop</button></div></div>`,true);$('#xN').onclick=closeModal;$('#xY').onclick=()=>{closeModal();Walk.finish(false)}};
 $('#bCam').onclick=()=>{snd('tap');Walk.camButton()};$('#bub').onclick=()=>{if(Walk.lastSay)speak(...Walk.lastSay)};
 $('#camX').onclick=()=>{snd('tap');Cam.close()};$('#shut').onclick=()=>Cam.shoot();$('#camFbBtn').onclick=()=>{if(Cam.mode==='find')Cam.found=true;$('#fileCam').click()};
 $('#fileCam').onchange=e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(f)Cam.fromFile(f)};$('#xrBtn').onclick=()=>XR.start();
 $('#wAct').onclick=()=>World.act();$('#wSet').onclick=()=>{snd('tap');openSettings()};$('#wJournal').onclick=()=>{snd('tap');go('sJournal')};$('#wBag').onclick=()=>{snd('tap');go('sInv')};$('#wQuest').innerHTML=ic('star')+'Quests';$('#wQuest').onclick=()=>{snd('tap');go('sQuests')};
 $('#wWalk').onclick=()=>{snd('tap');openWalkCard()};$('#wHint').onclick=()=>{snd('tap');if(S.coins<15&&!S.end){bokehSay("Hints cost 15 sparkles. Walk a little first!");return}if(!S.end)spend(15);bokehSay(hintText())};
 $('#wFeet').onclick=async()=>{S.set.walkmove=S.set.walkmove?0:1;save();$('#wFeet').classList.toggle('on',!!S.set.walkmove);toast(S.set.walkmove?'Walk to move: ON. Your real steps move you forward where the camera faces.':'Walk to move: OFF');if(S.set.walkmove)await askMotion()};
 $('#wBub').onclick=()=>$('#wBub').classList.remove('on');
 $('#modal').addEventListener('click',e=>{if(e.target.id==='modal'&&!Walk.on){stopSpeak();closeModal()}});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&Walk.on)Walk.wake()});
 try{const c=document.createElement('canvas');c.width=c.height=180;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,180);g.addColorStop(0,'#9fd27a');g.addColorStop(1,'#4f914a');x.fillStyle=g;x.fillRect(0,0,180,180);x.fillStyle='#3d3a40';x.beginPath();x.arc(90,90,52,0,7);x.fill();x.strokeStyle='#f2bf4f';x.lineWidth=11;x.stroke();x.fillStyle='#4f7fb0';x.beginPath();x.arc(90,90,32,0,7);x.fill();x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.arc(78,78,9,0,7);x.fill();const l=document.createElement('link');l.rel='apple-touch-icon';l.href=c.toDataURL();document.head.append(l)}catch(e){}
 Scene.init();
 $('#zOut').onclick=()=>{snd('tap');Walk.setView(Math.min(2,(Walk.view||0)+1))};$('#zIn').onclick=()=>{snd('tap');Walk.setView(Math.max(0,(Walk.view||0)-1))};
 $('#wBackW').innerHTML=ic('back');$('#wBackW').onclick=()=>{snd('tap');goBack()};
 $('#wDemo').onclick=()=>{snd('tap');Walk.demo=((Walk.demo||0)+1)%3;setDemoChip();toast(['Demo off: real steps only.','Demo: simulated walking (about 2 steps a second).','Demo: simulated running (6 steps a second).'][Walk.demo])};
 try{history.replaceState({ll:0},'');history.pushState({ll:1},'')}catch(e){}
 window.addEventListener('popstate',()=>{try{history.pushState({ll:1},'')}catch(e){}goBack()});
 Fairy3D.init().then(()=>{if(!Fairy3D.ready)return;Fairy3D.snap();$('#camFbArt').innerHTML=bokehSVG();$('#wHint').innerHTML=`<span class="pf" style="width:38px;height:38px">${npcSVG('bokeh')}</span>`;if(['sName','sHello','sIntro','sArrive','sJournal','sMap'].includes(curScr))go(curScr);if(curScr==='sWalk')fairyInto($('#buddyW'),'buddy')});
 Player3D.init().then(()=>{if(!Player3D.ready)return;if(['sCreate','sHello','sInv'].includes(curScr))go(curScr);if(curScr==='sWalk')put3D($('#walker'),'walk',false,()=>Walk.paused?0:Walk.speed,girlBack(wear()))});
 let framed=false;try{framed=window.top!==window.self}catch(e){framed=true}
 if(framed){window.PREVIEW=1;setTimeout(()=>toast('Preview inside Claude: sensors and maps are blocked here, so walks are simulated.',5200),1200)}
 if(!S.onb){introStep=0;go('sIntro')}else go('sHello');
}


