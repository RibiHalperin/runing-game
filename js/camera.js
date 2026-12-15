// CAMERA: viewfinder, AR search, object recognition, WebXR AR on Android.
// Lines 2241-2316 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== CAMERA, AR SEARCH, OBJECT RECOGNITION =====================
const Detect={model:null,loading:null,
 load(){if(this.model)return Promise.resolve(this.model);if(this.loading)return this.loading;
  const add=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.append(s)});
  this.loading=(async()=>{try{if(!window.tf)await add('https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.20.0/dist/tf.min.js');if(!window.cocoSsd)await add('https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js');
   this.model=await Promise.race([cocoSsd.load({base:'lite_mobilenet_v2'}),new Promise((_,r)=>setTimeout(()=>r('timeout'),15000))]);return this.model}catch(e){console.warn('detect',e);this.loading=null;return null}})();return this.loading},
 async classes(cv){const m=await this.load();if(!m)return null;try{const p=await m.detect(cv);return p.filter(q=>q.score>.4).map(q=>q.class)}catch(e){return null}}};

const Cam={stream:null,mode:'free',st:null,
 async open(mode,st){this.mode=mode;this.st=st||null;const c=$('#cam');c.classList.add('on');c.classList.remove('live');$('#arItem').classList.remove('on');$('#arDir').textContent='';$('#ret').classList.remove('on');$('#xrBtn').style.display='none';
  const lens=st&&st.lens||'none';$('#vid').style.filter=lens==='hidden'?'hue-rotate(245deg) saturate(1.7) contrast(1.15)':lens==='echo'?'sepia(.85) contrast(1.05) brightness(1.06)':(S.lens.night&&new Date().getHours()>=18||new Date().getHours()<6)?'brightness(1.5)':'';
  $('#camLens').textContent=lens==='hidden'?'HIDDEN LENS':lens==='echo'?'ECHO LENS':'';$('#camLens').style.display=lens==='none'?'none':'';
  const hint=$('#camHint');const bk=`<div class="pf" style="width:38px;height:38px">${npcSVG('bokeh')}</div>`;
  if(mode==='find'){const cl=CLUES[st.clue]||{};$('#arItem').innerHTML=cl.echo?`<div class="echoGhost">${echoArtSVG(cl.echo)}</div>`:clueSVG(cl.icon||'lantern');hint.innerHTML=`${bk}<span>${lens==='echo'?'Something here remembers... ':''}Turn around slowly to find it.</span>`;
   Head.attach();this.target=null;this.found=false;this.track();if(window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported){navigator.xr.isSessionSupported('immersive-ar').then(ok=>{if(ok)$('#xrBtn').style.display=''}).catch(()=>{})}}
  else if(mode==='task'){const T=TASKS[st.task];$('#ret').classList.add('on');hint.innerHTML=`${bk}<span>${T.p}</span>`;Detect.load()}
  else hint.innerHTML=`${bk}<span>Snap anything you like. Bokeh will comment.</span>`;
  $('#camFbTxt').textContent=mode==='find'?'Open the phone camera and point it around you.':mode==='task'?TASKS[st.task].p:'Your photo goes into the album.';
  try{if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw 0;this.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:1280}},audio:false});
   const v=$('#vid');v.srcObject=this.stream;await v.play();c.classList.add('live');Sens.cam='ok'}catch(e){Sens.cam='sys';c.classList.remove('live')}},
 track(){cancelAnimationFrame(this.raf);const el=$('#arItem'),dir=$('#arDir');const t0=performance.now();
  const loop=()=>{if(!$('#cam').classList.contains('on')||this.mode!=='find')return;this.raf=requestAnimationFrame(loop);const W=innerWidth,H=innerHeight;let dx,dy=0;
   if(Head.v!=null){if(this.target==null)this.target=(Head.v+120+Math.random()*120)%360;let d=((this.target-Head.v+540)%360)-180;dx=d/32*W*.5;if(Head.beta!=null)dy=clamp((80-Head.beta)*6,-H*.4,H*.4);
    const vis=Math.abs(d)<34;el.classList.toggle('on',vis);el.style.transform=`translate(${dx}px,${dy}px) scale(${vis?1-Math.abs(d)/80:1})`;dir.textContent=vis?(Math.abs(d)<10?'Got it! Snap it!':''):d>0?'Turn right →':'← Turn left';this.found=Math.abs(d)<12;
    if(!vis&&performance.now()-(this.lb||0)>Math.max(250,Math.abs(d)*12)){this.lb=performance.now();snd('tap')}}
   else{const el2=performance.now()-t0;const show=el2>1800;el.classList.toggle('on',show);el.style.transform='';dir.textContent=show?'There it is! Snap it!':'Looking...';this.found=show}};loop()},
 close(){cancelAnimationFrame(this.raf);$('#cam').classList.remove('on');try{this.stream&&this.stream.getTracks().forEach(t=>t.stop())}catch(e){}this.stream=null},
 shoot(){const v=$('#vid');if(!v.videoWidth)return;if(this.mode==='find'&&!this.found){snd('no');toast("Not yet. Find it first: turn until it's in the middle.");return}
  snd('shut');haptic();const f=$('#flash');f.classList.remove('go');void f.offsetWidth;f.classList.add('go');
  const cw=Math.min(1080,v.videoWidth),chh=Math.round(cw*1.25);const cv=document.createElement('canvas');cv.width=cw;cv.height=chh;const x=cv.getContext('2d');
  const lens=this.st&&this.st.lens;x.filter=lens==='hidden'?'hue-rotate(245deg) saturate(1.7) contrast(1.15)':lens==='echo'?'sepia(.85)':'none';
  const r=Math.max(cw/v.videoWidth,chh/v.videoHeight);x.drawImage(v,(cw-v.videoWidth*r)/2,(chh-v.videoHeight*r)/2,v.videoWidth*r,v.videoHeight*r);x.filter='none';this.process(cv)},
 fromFile(file){if(!file)return;const img=new Image();const url=URL.createObjectURL(file);img.onload=()=>{const sc=Math.min(1,1080/Math.max(img.width,img.height));const cv=document.createElement('canvas');cv.width=Math.round(img.width*sc);cv.height=Math.round(img.height*sc);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);snd('shut');this.process(cv)};img.onerror=()=>toast("Couldn't open that photo");img.src=url},
 async process(cv){const mode=this.mode,st=this.st;this.close();
  if(mode==='find'){const cl=CLUES[st.clue]||{name:'Clue',desc:''};await overlayClue(cv,st);const th=thumbOf(cv);addPhoto(th,cl.name);Walk.stationDone({photo:th,title:cl.name,text:cl.desc,clue:st.clue});return}
  if(mode==='task'){const T=TASKS[st.task];const thumb=thumbOf(cv);modal(`<div class="panel pop"><div class="polaroid"><img src="${thumb}"><p>Checking...</p></div><p style="text-align:center">Bokeh is looking closely...</p></div>`,true);
   const cls=await Detect.classes(cv);if(cls){const ok=cls.some(c=>T.cls.includes(c));if(ok){addPhoto(thumb,T.fb);Walk.stationDone({photo:thumb,title:'Yes! '+cap(T.fb)+'!',text:PHOTO_LINES_BY_CLASS[cls.find(c=>T.cls.includes(c))]||'Bokeh approves.'});return}
     snd('no');modal(`<div class="panel pop"><div class="polaroid"><img src="${thumb}"><p>Hmm...</p></div><p style="text-align:center">${cls.length?`Bokeh sees ${cls.slice(0,2).map(c=>'a '+c).join(' and ')}, not ${T.fb}.`:`Bokeh can't see ${T.fb} here.`} Try again?</p><div class="row"><button class="btn ghost sm" id="tSure">It IS ${T.fb}!</button><button class="btn sm" id="tAgain">${ic('cam')} Again</button></div></div>`,true);speak('bokeh',`Hmm. I don't see ${T.fb}. Try again?`);
     $('#tAgain').onclick=()=>{closeModal();Cam.open('task',st)};$('#tSure').onclick=()=>{addPhoto(thumb,T.fb);Walk.stationDone({photo:thumb,title:'Okay, I trust you!',text:"Bokeh squints... and nods."})};return}
   modal(`<div class="panel pop"><div class="polaroid"><img src="${thumb}"><p>${cap(T.fb)}?</p></div><p style="text-align:center">Bokeh's eyes aren't working here. Is this ${T.fb}?</p><div class="row"><button class="btn ghost sm" id="tAgain">${ic('cam')} Retake</button><button class="btn sm" id="tYes">Yes!</button></div></div>`,true);
   $('#tAgain').onclick=()=>{closeModal();Cam.open('task',st)};$('#tYes').onclick=()=>{addPhoto(thumb,T.fb);Walk.stationDone({photo:thumb,title:'Got it!',text:'Into the album it goes.'})};return}
  const thumb=thumbOf(cv);addPhoto(thumb,'');snd('ok');let line=pick(PHOTO_LINES);const cls=Detect.model?await Detect.classes(cv):null;if(cls&&cls.length){const c=cls.find(k=>PHOTO_LINES_BY_CLASS[k]);if(c)line=PHOTO_LINES_BY_CLASS[c]}
  modal(`<div class="panel pop"><div class="polaroid"><img src="${thumb}"><p>${new Date().toLocaleDateString('en-GB')}</p></div><div class="bubble2" style="box-shadow:none;background:#f6ecd2"><div class="pf">${npcSVG('bokeh')}</div><p>${line}</p></div><button class="btn" id="rOk">Save to album</button></div>`,true);speak('bokeh',line);$('#rOk').onclick=()=>{stopSpeak();closeModal()}}
};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const PHOTO_LINES=['This photo has seven-in-the-morning light.','Grandma Hanna would have stuck this on the fridge.','Something in this photo looks like it is about to move.','Saved! I named it. I will not tell you the name.'];
function thumbOf(cv){const w=480,h=Math.round(w*cv.height/cv.width);const t=document.createElement('canvas');t.width=w;t.height=h;const x=t.getContext('2d');x.drawImage(cv,0,0,w,h);const g=x.createRadialGradient(w/2,h/2,h*.3,w/2,h/2,h*.75);g.addColorStop(0,'rgba(255,240,200,0)');g.addColorStop(1,'rgba(90,60,20,.28)');x.fillStyle=g;x.fillRect(0,0,w,h);try{return t.toDataURL('image/jpeg',.74)}catch(e){return''}}
function svgImg(svg){return new Promise(res=>{const img=new Image();img.onload=()=>res(img);img.onerror=()=>res(null);img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)})}
async function overlayClue(cv,st){const cl=CLUES[st.clue]||{};const x=cv.getContext('2d');
 if(cl.echo){const img=await svgImg(echoArtSVG(cl.echo));if(img){x.globalCompositeOperation='multiply';x.drawImage(img,0,cv.height*.18,cv.width,cv.width*.75);x.globalCompositeOperation='source-over'}x.fillStyle='rgba(120,90,40,.18)';x.fillRect(0,0,cv.width,cv.height);return}
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 64 64"><defs>${DEFS}</defs>${clueSVG(cl.icon||'lantern').replace(/<\/?svg[^>]*>/g,'')}</svg>`;const img=await svgImg(svg);const s=cv.width*.45;
 const g=x.createRadialGradient(cv.width/2,cv.height*.46,0,cv.width/2,cv.height*.46,s);g.addColorStop(0,'rgba(255,246,196,.8)');g.addColorStop(1,'rgba(255,246,196,0)');x.fillStyle=g;x.fillRect(0,0,cv.width,cv.height);if(img)x.drawImage(img,cv.width/2-s/2,cv.height*.46-s/2,s,s)}
function addPhoto(src,label){if(!src)return;S.album.unshift({src,label,d:Date.now(),ch:S.ch});S.album=S.album.slice(0,40);save()}

// ---------- real AR on Android (WebXR immersive-ar + hit-test) ----------
const XR={async start(){const st=Cam.st;if(!navigator.xr)return;let session;try{session=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['hit-test'],optionalFeatures:['dom-overlay'],domOverlay:{root:$('#xrDom')}})}catch(e){toast('Real AR is not available here.');return}
  Cam.close();$('#xrDom').classList.add('on');$('#xrMsg').textContent='Move the phone slowly to scan the ground...';
  const cv=document.createElement('canvas');const gl=cv.getContext('webgl',{xrCompatible:true,alpha:true});const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};const pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,World.VS));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,World.FS));gl.linkProgram(pg);gl.useProgram(pg);
  const u={};['uVP','uM','uT','uWave','uSun','uCam','uFog','uEm','uA','uTint'].forEach(k=>u[k]=gl.getUniformLocation(pg,k));const aP=gl.getAttribLocation(pg,'aP'),aN=gl.getAttribLocation(pg,'aN'),aC=gl.getAttribLocation(pg,'aC');
  const mk=g=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.a),gl.STATIC_DRAW);return{b,n:g.a.length/9}};
  const og=new Geo();og.add(sphP(14,10),M4.S(.12),hx('#ffe08a'));for(let k=0;k<8;k++){const a=k/8*Math.PI*2;og.add(sphP(6,4),M4.ch(M4.T(Math.cos(a)*.2,0,Math.sin(a)*.2),M4.S(.03)),hx('#fff6c8'))}og.add(cylP(.16,.16,.02,20),M4.T(0,-.14,0),hx('#f2bf4f'));const orb=mk(og);
  const rg=new Geo();rg.add(ringP(.08,.11,28),M4.id(),hx('#ffffff'));const ret=mk(rg);
  const draw=(m,M,VP,cam,em,a)=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.enableVertexAttribArray(aP);gl.vertexAttribPointer(aP,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(aN);gl.vertexAttribPointer(aN,3,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(aC);gl.vertexAttribPointer(aC,3,gl.FLOAT,false,36,24);
   gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uM,false,M);gl.uniform3fv(u.uCam,cam);gl.uniform3fv(u.uSun,[.4,.8,.3]);gl.uniform3fv(u.uFog,[1,1,1]);gl.uniform1f(u.uEm,em);gl.uniform1f(u.uA,a);gl.uniform3fv(u.uTint,[1,1,1]);gl.uniform1f(u.uWave,0);gl.drawArrays(gl.TRIANGLES,0,m.n)};
  await gl.makeXRCompatible();session.updateRenderState({baseLayer:new XRWebGLLayer(session,gl)});const ref=await session.requestReferenceSpace('local');const viewer=await session.requestReferenceSpace('viewer');const hts=await session.requestHitTestSource({space:viewer});
  let hit=null,placed=null,done=false,t=0;
  session.addEventListener('select',()=>{if(!placed&&hit){placed=[hit[0],hit[1]+.35,hit[2]];$('#xrMsg').textContent='There it is! Walk up to it and tap again to collect.';snd('magic');return}if(placed&&!done){done=true;snd('ok');session.end()}});
  session.addEventListener('end',()=>{$('#xrDom').classList.remove('on');if(done){const cl=CLUES[st.clue]||{name:'Clue',desc:''};Walk.stationDone({photo:'',title:cl.name,text:cl.desc+' (found in real AR!)',clue:st.clue})}});
  $('#xrClose').onclick=()=>session.end();
  const frame=(ts,f)=>{session.requestAnimationFrame(frame);t=ts/1000;const pose=f.getViewerPose(ref);const L=session.renderState.baseLayer;gl.bindFramebuffer(gl.FRAMEBUFFER,L.framebuffer);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);if(!pose)return;
   const hr=f.getHitTestResults(hts);if(hr.length){const p=hr[0].getPose(ref);if(p){const m=p.transform.position;hit=[m.x,m.y,m.z];if(!placed)$('#xrMsg').textContent='Tap to reveal the clue here.'}}
   for(const view of pose.views){const vp=L.getViewport(view);gl.viewport(vp.x,vp.y,vp.width,vp.height);const VP=M4.mul(new Float32Array(view.projectionMatrix),new Float32Array(view.transform.inverse.matrix));const cp=view.transform.position,cam=[cp.x,cp.y,cp.z];
    if(hit&&!placed)draw(ret,M4.T(hit[0],hit[1]+.01,hit[2]),VP,cam,1,1);
    if(placed){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);draw(orb,M4.ch(M4.T(placed[0],placed[1]+Math.sin(t*2)*.05,placed[2]),M4.RY(t)),VP,cam,.85,1);gl.disable(gl.BLEND)}}};
  session.requestAnimationFrame(frame)}};

