// VOICES: phone voice, Kokoro (free on-device AI), optional cloud voices.
// Lines 2317-2384 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== NATURAL VOICES =====================
// engines: 'device' (phone voice) · 'kokoro' (free AI voice, runs on the phone) · 'openai' / 'eleven' (cloud AI, your own key) · 'files' (MP3s)
const VCAST={
 bokeh:{k:'am_puck',ks:.95,o:'ash',oi:'A lazy, sarcastic old house cat. Dry, deadpan, unimpressed, secretly loving. Speaks slowly with a yawn.',e:'TxGEqnHWrfWFTfGW9XjX'},
 pim:{k:'bm_george',ks:.95,o:'ash',oi:'Mayor Edward Crane. Polished small-town politician, smooth, a little nervous, hiding something.',e:'pNInz6obpgDQGcFmaJgB'},
 miri:{k:'bf_emma',ks:.98,o:'coral',oi:'Martha the baker. Cool and short at first, warming up slowly. Practical, no nonsense.',e:'21m00Tcm4TlvDq8ikWAM'},
 dot:{k:'af_nova',ks:1.05,o:'nova',oi:'Officer Dot, small-town police officer. Brisk, dutiful, dry humour.',e:'MF3mGyEYCl7XYWbV9V6O'},
 zalman:{k:'bm_lewis',ks:.85,o:'onyx',oi:'Old Silas, a 96-year-old gravedigger. Slow, gravelly, gloomy but kind underneath.',e:'VR6AewLTigWG4xSOukaG'},
 twins:{k:'af_jessica',ks:1.1,o:'sage',oi:'Two curious kids, Little Nora and Theo. Quick, excited, finish each other\'s sentences.',e:'AZnzlk1XvdvUeBnXmlld'},
 petunia:{k:'bf_isabella',ks:.95,o:'ballad',oi:'Agnes the librarian. Cold, precise, whispering, very strict.',e:'EXAVITQu4vr4xnSDxMaL'},
 noni:{k:'bm_daniel',ks:1,o:'verse',oi:'Simon Holt, a rich, charming family man. Warm on the surface, careful and controlled.',e:'ErXwobaYiN019PkySvjV'},
 lou:{k:'am_eric',ks:.98,o:'echo',oi:'Mr. Wren, an old antique dealer. Mysterious, soft-spoken, a little theatrical.',e:'TxGEqnHWrfWFTfGW9XjX'},
 fennel:{k:'af_bella',ks:1.08,o:'coral',oi:'Rosie Hartley who runs the general store. Chatty, warm, loves gossip, talks fast.',e:'21m00Tcm4TlvDq8ikWAM'},
 moss:{k:'am_michael',ks:1.05,o:'echo',oi:'Milo the garbage man. Super friendly and cheerful, almost too eager to help.',e:'ErXwobaYiN019PkySvjV'},
 grandma:{k:'af_heart',ks:.92,o:'sage',oi:'Grandma Nora writing a letter to her grandchild. Gentle, tender, a little nostalgic.',e:'21m00Tcm4TlvDq8ikWAM'}};
const Voice={cache:new Map(),worker:null,kState:'off',kProg:0,kWait:{},kId:0,cur:null,seq:0,
 engine(){return S.set.vEngine||'device'},
 key(who,t){return this.engine()+'|'+vkey(who,t)},
 async store(k,blob){try{const c=await caches.open('ll-voices');await c.put('https://voice.local/'+encodeURIComponent(k),new Response(blob))}catch(e){}},
 async load(k){try{const c=await caches.open('ll-voices');const r=await c.match('https://voice.local/'+encodeURIComponent(k));return r?await r.blob():null}catch(e){return null}},
 // ---- Kokoro (free, on-device) in a worker so the game doesn't freeze ----
 startKokoro(){if(this.worker)return;this.kState='loading';this.kProg=0;
  const code=`let tts=null;self.onmessage=async e=>{const m=e.data;try{if(m.t==='init'){const {KokoroTTS}=await import('https://cdn.jsdelivr.net/npm/kokoro-js@1.2.1/dist/kokoro.web.js');
   tts=await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX',{dtype:'q8',device:'wasm',progress_callback:p=>{if(p&&p.status==='progress'&&p.file&&/onnx/.test(p.file))self.postMessage({t:'prog',v:p.progress||0})}});self.postMessage({t:'ready'})}
   else if(m.t==='say'){const a=await tts.generate(m.text,{voice:m.voice,speed:m.speed||1});self.postMessage({t:'audio',id:m.id,pcm:a.audio,sr:a.sampling_rate},[a.audio.buffer])}}catch(err){self.postMessage({t:'err',id:m.id,msg:String(err&&err.message||err)})}}`;
  try{this.worker=new Worker(URL.createObjectURL(new Blob([code],{type:'text/javascript'})),{type:'module'})}catch(e){this.kState='error';this.kErr='This browser cannot run the AI voice.';return}
  this.worker.onmessage=e=>{const m=e.data;if(m.t==='prog'){this.kProg=m.v;const el=$('#vProg');if(el)el.textContent=Math.round(m.v)+'%'}
   else if(m.t==='ready'){this.kState='ready';const el=$('#vProg');if(el)el.textContent='ready ✓';toast('AI voices are ready!')}
   else if(m.t==='audio'){const w=this.kWait[m.id];delete this.kWait[m.id];if(w)w.res(wavBlob(m.pcm,m.sr))}
   else if(m.t==='err'){if(m.id!=null){const w=this.kWait[m.id];delete this.kWait[m.id];if(w)w.rej(new Error(m.msg))}else{this.kState='error';this.kErr=m.msg;const el=$('#vProg');if(el)el.textContent='failed';console.warn('kokoro',m.msg)}}};
  this.worker.onerror=e=>{this.kState='error';this.kErr=(e&&e.message)||'worker failed';console.warn('kokoro worker',e)};
  this.worker.postMessage({t:'init'})},
 // one job at a time; lines that must be spoken NOW jump ahead of prefetched ones
 kQ:[],kBusy:false,
 kokoro(who,text,urgent){const c=VCAST[who]||VCAST.bokeh;if(this.kState!=='ready')return Promise.reject(new Error('not ready'));const id=++this.kId;
  return new Promise((res,rej)=>{const job={id,text,voice:c.k,speed:c.ks,res,rej,u:!!urgent};if(urgent){const i=this.kQ.findIndex(j=>!j.u);if(i<0)this.kQ.push(job);else this.kQ.splice(i,0,job)}else this.kQ.push(job);this.kPump()})},
 kPump(){if(this.kBusy||!this.kQ.length)return;const j=this.kQ.shift();this.kBusy=true;
  this.kWait[j.id]={res:b=>{this.kBusy=false;j.res(b);this.kPump()},rej:e=>{this.kBusy=false;j.rej(e);this.kPump()}};this.worker.postMessage({t:'say',id:j.id,text:j.text,voice:j.voice,speed:j.speed})},
 urgent(who,text){// move an already-queued prefetch job to the front
  const i=this.kQ.findIndex(j=>j.text===text);if(i>0&&!this.kQ[i].u){const[j]=this.kQ.splice(i,1);j.u=true;const f=this.kQ.findIndex(q=>!q.u);if(f<0)this.kQ.push(j);else this.kQ.splice(f,0,j)}},
 async openai(who,text){const c=VCAST[who]||VCAST.bokeh;const r=await fetch('https://api.openai.com/v1/audio/speech',{method:'POST',headers:{'Authorization':'Bearer '+S.set.oaKey,'Content-Type':'application/json'},
  body:JSON.stringify({model:'gpt-4o-mini-tts',voice:c.o,input:text,instructions:c.oi+' This is a cozy family video game, keep it natural and expressive.',response_format:'mp3'})});if(!r.ok)throw new Error('OpenAI '+r.status);return await r.blob()},
 async eleven(who,text){const c=VCAST[who]||VCAST.bokeh;const vid=(S.set.elVoices||{})[who]||c.e;const r=await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${vid}?output_format=mp3_44100_128`,{method:'POST',headers:{'xi-api-key':S.set.elKey,'Content-Type':'application/json'},
  body:JSON.stringify({text,model_id:'eleven_flash_v2_5',voice_settings:{stability:.45,similarity_boost:.75,style:.35}})});if(!r.ok)throw new Error('ElevenLabs '+r.status);return await r.blob()},
 async get(who,text,urgent){const eng=this.engine(),k=this.key(who,text);if(this.cache.has(k)){if(urgent&&eng==='kokoro')this.urgent(who,text);return this.cache.get(k)}
  const p=(async()=>{let b=await this.load(k);if(b)return b;
   if(eng==='kokoro')b=await this.kokoro(who,text,urgent);else if(eng==='openai')b=await this.openai(who,text);else if(eng==='eleven')b=await this.eleven(who,text);else throw new Error('device');
   if(eng!=='kokoro'||b.size<4e6)this.store(k,b);return b})();this.cache.set(k,p);p.catch(()=>this.cache.delete(k));return p},
 chunks(who,text){let t=cleanTxt(text);if(who==='twins')t=t.replace(/(^|\s)(Tal|Gal|Both):\s*/g,'$1');const parts=t.match(/[^.!?…]+[.!?…]+["'”)\]]*\s*|[^.!?…]+$/g)||[t];const out=[];
  parts.forEach(p=>{p=p.trim();if(!p)return;const l=out.length?out[out.length-1]:null;if(l!=null&&(l.length<28||p.length<14)&&l.length+p.length<200)out[out.length-1]=l+' '+p;else out.push(p)});return out.length?out:[t]},
 prefetch(list){if(this.engine()==='device'||this.engine()==='files')return;list.forEach(([w,t])=>{if(t)this.chunks(w,t).forEach(c=>this.get(w,c).catch(()=>{}))})},
 async say(who,text){const eng=this.engine();const my=++this.seq;
  if(eng==='device'){tts(who,text);return}
  if(eng==='files'){try{const a=new Audio('voices/'+vkey(who,text)+'.mp3');curAudio=a;await a.play();return}catch(e){tts(who,text);return}}
  if(eng==='kokoro'&&this.kState!=='ready'){if(this.kState==='off')this.startKokoro();tts(who,text);return}
  try{const parts=this.chunks(who,text);const proms=parts.map(p=>this.get(who,p,true));if(eng==='kokoro'){this.kQ.forEach(j=>{if(!parts.includes(j.text))j.u=false});parts.forEach(p=>this.urgent(who,p))}proms.forEach(p=>p.catch(()=>{}));
   for(const pr of proms){const b=await pr;if(my!==this.seq)return;await new Promise(res=>{const a=new Audio(URL.createObjectURL(b));curAudio=a;a.onended=res;a.onerror=res;a.play().catch(res)});if(my!==this.seq)return}}
  catch(e){console.warn('voice',e);if(my===this.seq){if(!this.warned){this.warned=1;toast(eng==='kokoro'?'AI voice hiccup, using the phone voice for now.':'Voice service error ('+e.message+'). Check your key in Settings.')}tts(who,text)}}},
 stop(){this.seq++}};
function wavBlob(pcm,sr){const n=pcm.length,b=new ArrayBuffer(44+n*2),v=new DataView(b);const W=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
 W(0,'RIFF');v.setUint32(4,36+n*2,true);W(8,'WAVE');W(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);W(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){const s=Math.max(-1,Math.min(1,pcm[i]));v.setInt16(44+i*2,s<0?s*32768:s*32767,true)}return new Blob([b],{type:'audio/wav'})}

'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pick=a=>a[Math.floor(Math.random()*a.length)];

