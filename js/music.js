// MUSIC: generative music (no files).
// Lines 2101-2123 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== generative music (no files) =====================
const Music={on:false,theme:null,bright:0,timer:null,step:0,
 themes:{town:{root:60,bpm:84,scale:[0,2,4,7,9],prog:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]],wave:'triangle'},
  walk:{root:62,bpm:96,scale:[0,2,4,7,9],prog:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],wave:'sine'},
  woods:{root:57,bpm:76,scale:[0,3,5,7,10],prog:[[0,3,7],[5,8,12],[3,7,10],[7,10,14]],wave:'sine'},
  festival:{root:65,bpm:110,scale:[0,2,4,7,9],prog:[[0,4,7],[5,9,12],[7,11,14],[0,4,7]],wave:'triangle'}},
 hz:m=>440*Math.pow(2,(m-69)/12),
 start(name){if(!S.set.music){this.stop();return}unlockAudio();if(!AC)return;if(this.on&&this.theme===name)return;this.stop();this.theme=name;this.on=true;const T=this.themes[name]||this.themes.town;
  this.master=AC.createGain();this.master.gain.value=0;this.master.gain.linearRampToValueAtTime(.055,AC.currentTime+2);
  const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=2400;this.master.connect(lp);lp.connect(AC.destination);
  const beat=60/T.bpm;this.step=0;this.next=AC.currentTime+.1;
  this.timer=setInterval(()=>{while(this.next<AC.currentTime+.3){this.tick(T,this.step,this.next,beat);this.next+=beat/2;this.step++}},100)},
 tick(T,s,t,beat){const bar=Math.floor(s/8),ch=T.prog[bar%T.prog.length];
  if(s%8===0)ch.forEach((n,i)=>this.note(T.root-12+n,t,beat*4,.18,T.wave));
  if(s%2===0&&Math.random()<.7){const n=T.scale[Math.floor(Math.random()*T.scale.length)]+12*(Math.random()<.3?1:0);this.note(T.root+n,t,beat*.9,.22,'sine',true)}
  if(this.bright>0&&s%1===0&&Math.random()<.5+this.bright*.4){const n=ch[s%3]+24;this.note(T.root+n,t,beat*.4,.12*this.bright,'sine',true)}},
 note(m,t,d,v,wave,pluck){try{const o=AC.createOscillator(),g=AC.createGain();o.type=wave;o.frequency.value=this.hz(m);g.gain.setValueAtTime(0,t);
  if(pluck){g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+d)}else{g.gain.linearRampToValueAtTime(v*.6,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d)}
  o.connect(g);g.connect(this.master);o.start(t);o.stop(t+d+.05)}catch(e){}},
 setBright(v){this.bright=clamp(v,0,1)},
 stop(){clearInterval(this.timer);this.timer=null;if(this.master){try{const m=this.master;m.gain.linearRampToValueAtTime(0,AC.currentTime+.6);setTimeout(()=>m.disconnect(),800)}catch(e){}}this.master=null;this.on=false;this.theme=null}
};

