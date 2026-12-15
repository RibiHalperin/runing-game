// 3D WORLD: WebGL engine, town layout, buildings, interiors, GLB loader, player & Bokeh models.
// Lines 1494-2100 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== 3D OPEN WORLD (hand-written WebGL, no libraries) =====================
const hx=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
const V3={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}};
const M4={id(){const m=new Float32Array(16);m[0]=m[5]=m[10]=m[15]=1;return m},
 mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o},
 ch(...ms){return ms.reduce((a,b)=>M4.mul(a,b))},
 persp(fov,asp,n,f){const t=1/Math.tan(fov/2),m=new Float32Array(16);m[0]=t/asp;m[5]=t;m[10]=(f+n)/(n-f);m[11]=-1;m[14]=2*f*n/(n-f);return m},
 look(e,c,u){const z=V3.norm(V3.sub(e,c)),x=V3.norm(V3.cross(u,z)),y=V3.cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V3.dot(x,e),-V3.dot(y,e),-V3.dot(z,e),1])},
 T(x,y,z){const m=M4.id();m[12]=x;m[13]=y;m[14]=z;return m},S(x,y=x,z=x){const m=M4.id();m[0]=x;m[5]=y;m[10]=z;return m},
 RY(a){const m=M4.id(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[2]=-s;m[8]=s;m[10]=c;return m},
 RX(a){const m=M4.id(),c=Math.cos(a),s=Math.sin(a);m[5]=c;m[6]=s;m[9]=-s;m[10]=c;return m},
 RZ(a){const m=M4.id(),c=Math.cos(a),s=Math.sin(a);m[0]=c;m[1]=s;m[4]=-s;m[5]=c;return m}};

// ---------- primitives (unit-ish, y up) ----------
function quadP(p,n,a,b,c,d,na,nb,nc,nd){p.push(...a,...b,...c,...a,...c,...d);n.push(...na,...nb,...nc,...na,...nc,...nd)}
const PR={};
function sphP(seg=12,rings=8){const k='s'+seg+'_'+rings;if(PR[k])return PR[k];const p=[],n=[];const v=(t,f)=>[Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f)];
 for(let i=0;i<rings;i++){const t0=Math.PI*i/rings,t1=Math.PI*(i+1)/rings;for(let j=0;j<seg;j++){const f0=2*Math.PI*j/seg,f1=2*Math.PI*(j+1)/seg;const a=v(t0,f0),b=v(t0,f1),c=v(t1,f1),d=v(t1,f0);quadP(p,n,a,b,c,d,a,b,c,d)}}return PR[k]={p,n}}
function cylP(rt,rb,h,seg=12,cap=true){const p=[],n=[];const sl=(rb-rt)/h;for(let j=0;j<seg;j++){const f0=2*Math.PI*j/seg,f1=2*Math.PI*(j+1)/seg;const c0=Math.cos(f0),s0=Math.sin(f0),c1=Math.cos(f1),s1=Math.sin(f1);const n0=V3.norm([c0,sl,s0]),n1=V3.norm([c1,sl,s1]);
 quadP(p,n,[c0*rb,0,s0*rb],[c1*rb,0,s1*rb],[c1*rt,h,s1*rt],[c0*rt,h,s0*rt],n0,n1,n1,n0);if(cap){if(rt>0){p.push(0,h,0,c0*rt,h,s0*rt,c1*rt,h,s1*rt);n.push(0,1,0,0,1,0,0,1,0)}if(rb>0){p.push(0,0,0,c1*rb,0,s1*rb,c0*rb,0,s0*rb);n.push(0,-1,0,0,-1,0,0,-1,0)}}}return{p,n}}
function boxP(w,h,d){const p=[],n=[],x=w/2,z=d/2;
 quadP(p,n,[-x,0,z],[x,0,z],[x,h,z],[-x,h,z],[0,0,1],[0,0,1],[0,0,1],[0,0,1]);quadP(p,n,[x,0,-z],[-x,0,-z],[-x,h,-z],[x,h,-z],[0,0,-1],[0,0,-1],[0,0,-1],[0,0,-1]);
 quadP(p,n,[x,0,z],[x,0,-z],[x,h,-z],[x,h,z],[1,0,0],[1,0,0],[1,0,0],[1,0,0]);quadP(p,n,[-x,0,-z],[-x,0,z],[-x,h,z],[-x,h,-z],[-1,0,0],[-1,0,0],[-1,0,0],[-1,0,0]);
 quadP(p,n,[-x,h,z],[x,h,z],[x,h,-z],[-x,h,-z],[0,1,0],[0,1,0],[0,1,0],[0,1,0]);quadP(p,n,[-x,0,-z],[x,0,-z],[x,0,z],[-x,0,z],[0,-1,0],[0,-1,0],[0,-1,0],[0,-1,0]);return{p,n}}
function roofP(w,h,d){const p=[],n=[],x=w/2,z=d/2;const s1=V3.norm([0,z,h]),s2=V3.norm([0,z,-h]);
 quadP(p,n,[-x,0,z],[x,0,z],[x,h,0],[-x,h,0],s1,s1,s1,s1);quadP(p,n,[x,0,-z],[-x,0,-z],[-x,h,0],[x,h,0],s2,s2,s2,s2);
 p.push(x,0,z,x,0,-z,x,h,0,-x,0,-z,-x,0,z,-x,h,0);n.push(1,0,0,1,0,0,1,0,0,-1,0,0,-1,0,0,-1,0,0);return{p,n}}
function ringP(r0,r1,seg=32){const p=[],n=[];for(let j=0;j<seg;j++){const f0=2*Math.PI*j/seg,f1=2*Math.PI*(j+1)/seg;const a=[Math.cos(f0)*r1,0,Math.sin(f0)*r1],b=[Math.cos(f1)*r1,0,Math.sin(f1)*r1],c=[Math.cos(f1)*r0,0,Math.sin(f1)*r0],d=[Math.cos(f0)*r0,0,Math.sin(f0)*r0];const u=[0,1,0];quadP(p,n,a,b,c,d,u,u,u,u)}return{p,n}}
function discP(r,seg=16){const p=[],n=[];for(let j=0;j<seg;j++){const f0=2*Math.PI*j/seg,f1=2*Math.PI*(j+1)/seg;p.push(0,0,0,Math.cos(f0)*r,0,Math.sin(f0)*r,Math.cos(f1)*r,0,Math.sin(f1)*r);n.push(0,1,0,0,1,0,0,1,0)}return{p,n}}

function Geo(){this.a=[]}
Geo.prototype.add=function(pr,m,col){const P=pr.p,N=pr.n,a=this.a,o0=a.length,fn=typeof col==='function';for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];
 const px=m[0]*x+m[4]*y+m[8]*z+m[12],py=m[1]*x+m[5]*y+m[9]*z+m[13],pz=m[2]*x+m[6]*y+m[10]*z+m[14];let nx=m[0]*N[i]+m[4]*N[i+1]+m[8]*N[i+2],ny=m[1]*N[i]+m[5]*N[i+1]+m[9]*N[i+2],nz=m[2]*N[i]+m[6]*N[i+1]+m[10]*N[i+2];const l=Math.hypot(nx,ny,nz)||1;
 const c=fn?col(px,py,pz,x,y,z):col;a.push(px,py,pz,nx/l,ny/l,nz/l,c[0],c[1],c[2])}if(this.ol&&this.o)for(let i=o0;i<a.length;i++)this.o.push(a[i]);return this};


// ===================== WORLD LAYOUT: Little Bramble + districts =====================
const WATER=-.32;const IS=70,IR=16;
function islandD(x,z){const qx=Math.abs(x)-(IS-IR),qz=Math.abs(z)-(IS-IR);return Math.hypot(Math.max(qx,0),Math.max(qz,0))+Math.min(Math.max(qx,qz),0)-IR}
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const creekX=z=>-29+2*Math.sin(z*.09);
function th(x,z){const r=Math.hypot(x,z);let h=.3*Math.sin(x*.13)*Math.cos(z*.11)+.22*Math.sin(x*.05+z*.07);
 h*=smooth(6,16,r);
 h+=1.6*(1-smooth(4,16,Math.hypot(x,z+46)));                 // windmill hill
 h+=2.6*(1-smooth(3,9,Math.hypot(x-60,z+8)));                  // lighthouse cliff
 h+=smooth(52,66,r)*1.4*(.5+.5*Math.sin(Math.atan2(z,x)*4));   // rolling edge hills
 if(x>50&&Math.abs(z)<30)h-=(x-50)*.55*(1-smooth(20,30,Math.abs(z)))*(Math.hypot(x-60,z+8)<7?0:1); // harbor bay
 const dc=Math.abs(x-creekX(z));h-=1.4*(1-smooth(1.6,3.6,dc));  // creek
 h-=1.5*(1-smooth(3.6,6.4,Math.hypot(x+46,z-16)));              // woods pond
 return h}
// buildings: id, x, z, kind, roof, label, npc, door action
const BLD=[
 {id:'bakery',x:10,z:-11,kind:'bakery',label:"Martha's Bakery",act:'room'},
 {id:'post',x:-11,z:-10,kind:'house',roof:'#2fb3b0',label:'Library',sign:'BOOKS',act:'room',opens:'library'},
 {id:'hall',x:0,z:-18,kind:'hall',roof:'#7d4cc0',label:'Town Hall',act:'room'},
 {id:'camera',x:13,z:7,kind:'house',roof:'#f08a2c',label:"Wren's Antiques",act:'room',opens:'wren'},
 {id:'fennel',x:-13,z:7,kind:'house',roof:'#e2508f',label:"Hartley's General Store",act:'room'},
 {id:'clockshop',x:18,z:-3,kind:'house',roof:'#d9423a',label:'The Holt House',sm:.8,act:'room',opens:'holt'},
 {id:'petunia',x:-18,z:-3,kind:'house',roof:'#c2459a',label:"Silas's Lodge",sm:.8,act:'room',opens:'silas'},
 {id:'home',x:0,z:18,kind:'house',roof:'#5aa13a',label:"Grandma Nora's House",act:'room'},
 {id:'board',x:5,z:5,kind:'board',label:'Notice Board',act:'board'}
];
const GATES={woods:[-26,0],harbor:[34,0],hill:[0,-30],opera:[26,-28],clock:[0,30]};
const LMK={mill:[0,-46],light:[60,-8],green:[38,-38],clock:[0,46],pond:[-46,16],hut:[-48,-8],pier:[52,6]};
function districtAt(x,z){if(x<-27)return'woods';if(x>34)return'harbor';if(z<-30)return x>24?'opera':'hill';if(z>30)return'clock';return'town'}
function districtOpen(d){if(d==='town')return true;if(d==='woods')return!!S.repairs.bridge;return!!S.districts[d]}
function doorPos(b){const d=Math.hypot(b.x,b.z)||1;const k=b.kind==='hall'?3.6:b.kind==='board'?1.6:b.kind==='bakery'?3.2:2.9*(b.sm||1);return[b.x-b.x/d*k,b.z-b.z/d*k]}
function pathSegs(){const s=[];BLD.forEach(b=>{const[px,pz]=doorPos(b);s.push([0,0,px,pz])});Object.values(GATES).forEach(([x,z])=>s.push([0,0,x,z]));
 s.push([-26,0,-36,-2],[-36,-2,LMK.hut[0]+3,LMK.hut[1]],[-36,-2,LMK.pond[0]+5,LMK.pond[1]-4],[34,0,LMK.pier[0]-2,LMK.pier[1]],[34,0,LMK.light[0]-4,LMK.light[1]],[0,-30,0,LMK.mill[1]+4],[26,-28,LMK.green[0]-3,LMK.green[1]+3],[0,30,0,LMK.clock[1]-3]);return s}
function segD(x,z,s){const[ax,az,bx,bz]=s,dx=bx-ax,dz=bz-az,t=clamp(((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz),0,1);return Math.hypot(x-ax-dx*t,z-az-dz*t)}
// who stands where, and from which chapter
const NPC_AT=[
 {id:'moss',at:[3.2,12.5],from:0},{id:'dot',at:[-3.5,4.5],from:1},{id:'twins',at:[6.5,1.5],from:2},{id:'pim',bld:'hall',side:1.8,from:4}];
const NPC_LOOK={
 pim:{coat:'#4a4a7a',coat2:'#36365e',hair:'#bdbdbd',skin:'#f1c19a',hat:'top',sash:1,legs:'#36365e',boots:'#2e2e3a'},
 miri:{coat:'#fbf6ec',coat2:'#e9e1d2',hair:'#3a2a22',skin:'#f1c19a',hat:'chef',apron:'#e0533f',legs:'#6b5a4a',boots:'#7a4b32'},
 dot:{coat:'#2f4f86',coat2:'#203a66',hair:'#2e2622',skin:'#eab48f',hat:'police',scale:.82,legs:'#203a66',boots:'#2e2622'},
 zalman:{coat:'#46699f',coat2:'#2f5486',hair:'#e8e4dc',skin:'#e9b48f',hat:'cap',beard:1,legs:'#5b4a3f',boots:'#3a3a40'},
 twins:{coat:'#f2bf2f',coat2:'#e9ac3c',hair:'#c4743a',skin:'#f3c9a5',hat:'cap2',scale:.72,legs:'#4f6fa5',boots:'#7a4b32'},
 petunia:{coat:'#6a6f8a',coat2:'#565a72',hair:'#cfcfcf',skin:'#f3c9a5',hat:'bun',glasses:1,legs:'#565a72',boots:'#4a3a2c',dress:1},
 noni:{coat:'#2f4a6a',coat2:'#243a54',hair:'#6a4a2c',skin:'#f1c19a',hat:'',legs:'#4a4a52',boots:'#d8463a'},
 lou:{coat:'#7a5a3c',coat2:'#5e4430',hair:'#2e2622',skin:'#c98e62',hat:'cap',glasses:1,camera:1,legs:'#3a3226',boots:'#2e2622'},
 fennel:{coat:'#6fae55',coat2:'#4f8f45',hair:'#d86a9a',skin:'#f7d7bd',hat:'bun',dress:1,legs:'#4f8f45',boots:'#7a4b32'},
 moss:{coat:'#f08a2c',coat2:'#d8742a',hair:'#3a2a22',skin:'#c98e62',hat:'cap',legs:'#3f5a3a',boots:'#3a3226'}};

// ===================== Meshy diorama town (replaces the procedural layout when present) =====================
const TOWN=(()=>{if(typeof TOWN_BIN==='undefined')return null;try{const bs=atob(TOWN_BIN);const u8=new Uint8Array(bs.length);for(let i=0;i<bs.length;i++)u8[i]=bs.charCodeAt(i);const ab=u8.buffer,dv=new DataView(ab);const jl=dv.getUint32(0,true);
  const meta=JSON.parse(new TextDecoder().decode(u8.subarray(4,4+jl)));const base=4+jl+((4-jl%4)%4);const mn=meta.mn,mx=meta.mx;
  const chunks=meta.chunks.map(c=>{let o=base+c.off;const q=new Uint16Array(ab,o,c.nv*3);o+=c.nv*6;const nrm=new Int8Array(ab,o,c.nv*3);o+=c.nv*3;o+=(4-o%4)%4;const col=new Uint8Array(ab,o,c.nv*3);o+=c.nv*3;o+=(4-o%4)%4;const idx=new Uint16Array(ab,o,c.ni);
   const pos=new Float32Array(c.nv*3);for(let i=0;i<c.nv*3;i++){const k=i%3;pos[i]=mn[k]+q[i]/65535*(mx[k]-mn[k])}return{pos,nrm,col,idx}});
  const gr=meta.grid,R=gr.R;const g=new Float32Array(ab,base+meta.goff,R*R),blk=new Uint8Array(ab,base+meta.boff,R*R);
  return{chunks,R,x0:gr.x0,z0:gr.z0,cell:gr.cell,g,blk,fountainTop:3.75}}catch(e){console.warn('town',e);return null}})();
function townCell(x,z){const T=TOWN;return[(x-T.x0)/T.cell,(z-T.z0)/T.cell]}
function townFree(x,z){const T=TOWN,[fx,fz]=townCell(x,z),i=Math.floor(fx),j=Math.floor(fz);if(i<1||j<1||i>=T.R-1||j>=T.R-1)return false;return!T.blk[i*T.R+j]}
function freeNear(x,z){if(townFree(x,z))return[x,z];for(let r=.5;r<8;r+=.5)for(let a=0;a<6.28;a+=.4){const px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;if(townFree(px,pz))return[px,pz]}return[x,z]}
if(TOWN){
 const W=(mx,mz)=>[(mx+.167)*24,(mz-.073)*24];
 const POS={bakery:W(-.357,-.266),hall:W(-.036,-.258),camera:W(.203,.021),post:W(-.552,.359),home:W(-.401,.536),fennel:W(.120,.458),clockshop:W(.615,.42),petunia:W(.64,-.62),board:[-6.2,2.2]};
 BLD.forEach(b=>{const p=POS[b.id];if(p){b.x=p[0];b.z=p[1]}if(b.kind!=='board')b.kind=b.kind==='hall'?'hall':'house'});
 th=function(x,z){const T=TOWN,[fx,fz]=townCell(x,z);const i=clamp(Math.floor(fx-.5),0,T.R-2),j=clamp(Math.floor(fz-.5),0,T.R-2),a=clamp(fx-.5-i,0,1),b=clamp(fz-.5-j,0,1),R=T.R,g=T.g;
  return g[i*R+j]*(1-a)*(1-b)+g[(i+1)*R+j]*a*(1-b)+g[i*R+j+1]*(1-a)*b+g[(i+1)*R+j+1]*a*b};
 // doors: walk from the building toward the plaza until the ground is free
 doorPos=function(b){if(b._door)return b._door;const d=Math.hypot(b.x,b.z)||1,ux=-b.x/d,uz=-b.z/d;let k=1;while(k<12&&!townFree(b.x+ux*k,b.z+uz*k))k+=.25;return b._door=[b.x+ux*(k+.5),b.z+uz*(k+.5)]};
 for(const k of Object.keys(GATES))delete GATES[k];GATES.woods=[-5.4,-12];
 districtAt=function(x,z){return z<-12&&x<-1.5?'woods':'town'};
 Object.assign(LMK,{hut:freeNear(-8,-15.5),mill:POS.petunia,clock:POS.clockshop,light:POS.clockshop,green:[0,0],pond:[0,0],pier:[0,0]});
 NPC_AT.forEach(n=>{if(n.id==='zalman')n.at=freeNear(-11.8,-5.2);if(n.id==='moss')n.at=freeNear(-6.5,-14.5);if(n.id==='dot')n.at=[-3.2,3.4]});
}
const World={on:false,ready:false,p:{x:0,z:6,y:0,a:Math.PI,vx:0,vz:0,ph:0,spd:0},yaw:Math.PI*.04,camD:8.6,camH:6.6,zoom:6,ZMIN:2.8,ZMAX:230,joy:{x:0,y:0,on:false},keys:{},t:0,near:null,
 init(){const cv=$('#wgl');let gl=null;try{gl=cv.getContext('webgl',{antialias:true,alpha:true,premultipliedAlpha:false})||cv.getContext('experimental-webgl')}catch(e){}
  if(!gl){$('#wNo').style.display='flex';return}this.gl=gl;
  const vs=`attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform mat4 uVP;uniform mat4 uM;uniform float uT;uniform float uWave;uniform float uOut;varying vec3 vN;varying vec3 vC;varying vec3 vW;
  void main(){vec4 w=uM*vec4(aP,1.);if(uOut>0.)w.xyz+=normalize(mat3(uM)*aN)*uOut;if(uWave>0.){w.y+=sin(w.x*.55+uT*1.4)*.05+cos(w.z*.45+uT*1.1)*.05;}vW=w.xyz;vN=normalize(mat3(uM)*aN);vC=aC;gl_Position=uVP*w;}`;
  const fs=`precision mediump float;varying vec3 vN;varying vec3 vC;varying vec3 vW;uniform vec3 uSun;uniform vec3 uCam;uniform vec3 uFog;uniform float uEm;uniform float uA;uniform vec3 uTint;uniform highp float uWave;uniform highp float uT;uniform highp float uOut;uniform float uFd;uniform float uSat;
  void main(){if(uOut>0.){gl_FragColor=vec4(.24,.17,.12,1.);return;}vec3 n=normalize(vN);vec3 v=normalize(uCam-vW);float d=max(dot(n,uSun),0.);d=smoothstep(.05,.2,d)*.55+smoothstep(.45,.6,d)*.45;vec3 hemi=mix(vec3(.5,.48,.4),vec3(.86,.9,.95),n.y*.5+.5);float rim=pow(1.-max(dot(n,v),0.),3.);
  vec3 c=vC*uTint;vec3 col=c*(hemi*.68+vec3(1.,.95,.84)*d*.5)+rim*vec3(1.,.97,.9)*.1;
  if(uWave>0.){float sp=pow(max(dot(reflect(-uSun,n),v),0.),40.);col+=sp*.6;col+=.06*sin(vW.x*2.+uT*2.)*sin(vW.z*2.-uT);}
  float lum=dot(col,vec3(.3,.59,.11));col=mix(vec3(lum)*vec3(.93,.96,1.04)+.02,col,uSat);col=mix(col,c*1.15+.12,uEm);float f=smoothstep(26.+uFd,80.+uFd*1.6,length(uCam-vW));col=mix(col,uFog,f*.85);gl_FragColor=vec4(col,uA);}`;
  this.VS=vs;this.FS=fs;const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
  const pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))console.error('link',gl.getProgramInfoLog(pg));gl.useProgram(pg);this.pg=pg;
  this.aP=gl.getAttribLocation(pg,'aP');this.aN=gl.getAttribLocation(pg,'aN');this.aC=gl.getAttribLocation(pg,'aC');
  this.u={};['uVP','uM','uT','uWave','uSun','uCam','uFog','uEm','uA','uTint','uOut','uFd','uSat'].forEach(k=>this.u[k]=gl.getUniformLocation(pg,k));
  gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  this.build();this.bindInput();this.ready=true;addEventListener('resize',()=>this.resize())},
 mesh(g){const gl=this.gl,b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(g.a),gl.STATIC_DRAW);return{b,n:g.a.length/9}},
 draw(m,M,o={}){if(!m||!m.n)return;const gl=this.gl,u=this.u;gl.bindBuffer(gl.ARRAY_BUFFER,m.b);
  gl.enableVertexAttribArray(this.aP);gl.vertexAttribPointer(this.aP,3,gl.FLOAT,false,36,0);gl.enableVertexAttribArray(this.aN);gl.vertexAttribPointer(this.aN,3,gl.FLOAT,false,36,12);gl.enableVertexAttribArray(this.aC);gl.vertexAttribPointer(this.aC,3,gl.FLOAT,false,36,24);
  gl.uniformMatrix4fv(u.uM,false,M||this.I);gl.uniform1f(u.uEm,o.em||0);gl.uniform1f(u.uA,o.a==null?1:o.a);gl.uniform3fv(u.uTint,o.tint||[1,1,1]);gl.uniform1f(u.uWave,o.wave?1:0);gl.uniform1f(u.uOut,o.out||0);gl.drawArrays(gl.TRIANGLES,0,m.n)},

 // ---------- world building ----------,
 // ---------- world building ----------
 build(){const R=mulberry(31),g=new Geo(),og=[],sh=new Geo(),glass=new Geo(),glow=new Geo();this.I=M4.id();const T=M4.T,S_=M4.S,RY=M4.RY,ch=M4.ch,C=hx;
  const segs=pathSegs();this.segs=segs;this.cols=[];
  g.o=og;const CC={grass1:C('#7cc24a'),grass2:C('#63ad3c'),grass3:C('#95d25a'),wood1:C('#4f9a3e'),wood2:C('#3f8634'),path:C('#dbb679'),sand:C('#e8d29a'),cob:C('#b8b2a6')};
  const H=(x,z)=>th(x,z),blob=(x,z,r)=>sh.add(discP(r,14),T(x,th(x,z)+.04,z),[0,0,0]),face=(x,z)=>Math.atan2(-x,-z),place=(x,z,rot)=>ch(T(x,H(x,z),z),RY(rot));
  if(TOWN){this.buildTown();this.lanternY=TOWN.fountainTop;this.cols=[];BLD.forEach(b=>{if(b.kind!=='board')this.big0=(this.big0||[]).concat([[b.x,b.z,3.2]])});
   {const b=BLD.find(q=>q.kind==='board');const M=place(b.x,b.z,face(b.x,b.z));g.add(cylP(.08,.08,2,6),ch(M,T(-.9,0,0)),C('#7a4b32'));g.add(cylP(.08,.08,2,6),ch(M,T(.9,0,0)),C('#7a4b32'));g.add(boxP(2.1,1.3,.12),ch(M,T(0,.9,0)),C('#b5804f'));[[-.5,1.5,'#fffaf0'],[.35,1.6,'#f6e5b8'],[-.1,1.15,'#fde2e2'],[.6,1.1,'#fffaf0']].forEach(([x,y,c])=>g.add(boxP(.5,.4,.02),ch(M,T(x,y,.08)),C(c)));g.add(roofP(2.4,.4,.5),ch(M,T(0,2.2,0)),C('#8b5a45'))}
   this.static=this.mesh(g);this.shadow=this.mesh(sh)}
  else{
  const N=150,L=80,st=2*L/N,tg=new Geo();
  const colAt=(x,z,h)=>{const r=Math.hypot(x,z);let pd=1e9;for(const s of segs)pd=Math.min(pd,segD(x,z,s));const nz=Math.sin(x*.7)*Math.cos(z*.6)*.5+Math.sin(x*.23+z*.31)*.5;const woods=x<-27;
   let c=woods?(nz>.2?CC.wood1:CC.wood2):nz>.25?CC.grass3:nz<-.3?CC.grass2:CC.grass1;if(h<WATER+.12)c=CC.sand;if(r<8)c=CC.cob;else if(r<8.8)c=c.map((v,i)=>v*.4+CC.cob[i]*.6);else if(pd<1.4)c=CC.path;else if(pd<1.9)c=c.map((v,i)=>v*.5+CC.path[i]*.5);return c};
  const pts=[],nms=[],out=[];const proj=(x,z)=>{for(let it=0;it<3;it++){const d=islandD(x,z);if(d<=0)break;const e=.05,gx=(islandD(x+e,z)-islandD(x-e,z))/(2*e),gz=(islandD(x,z+e)-islandD(x,z-e))/(2*e);x-=gx*d;z-=gz*d}return[x,z]};
  for(let i=0;i<=N;i++){pts[i]=[];out[i]=[];for(let j=0;j<=N;j++){let x=-L+i*st,z=-L+j*st;out[i][j]=islandD(x,z)>st*1.5;if(islandD(x,z)>0)[x,z]=proj(x,z);pts[i][j]=[x,th(x,z),z]}}
  for(let i=0;i<=N;i++)for(let j=0;j<=N;j++){const x=-L+i*st,z=-L+j*st,e=.3;nms[i*(N+1)+j]=V3.norm([th(x-e,z)-th(x+e,z),2*e,th(x,z-e)-th(x,z+e)])}
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const a=pts[i][j],b=pts[i+1][j],c=pts[i+1][j+1],d=pts[i][j+1];const na=nms[i*(N+1)+j],nb=nms[(i+1)*(N+1)+j],nc=nms[(i+1)*(N+1)+j+1],nd=nms[i*(N+1)+j+1];
   if(out[i][j]&&out[i+1][j]&&out[i+1][j+1]&&out[i][j+1])continue;if(a[1]<-3&&b[1]<-3&&c[1]<-3&&d[1]<-3)continue;
   for(const[v,nn]of[[a,na],[b,nb],[c,nc],[a,na],[c,nc],[d,nd]]){const cc=colAt(v[0],v[2],v[1]);tg.a.push(v[0],v[1],v[2],nn[0],nn[1],nn[2],cc[0],cc[1],cc[2])}}
  {const bp=[];const K=4*(IS-IR)*2/1.2|0;const corner=(cx,cz,a0)=>{for(let k=0;k<12;k++){const a=a0+k/12*Math.PI/2;bp.push([cx+Math.cos(a)*IR,cz+Math.sin(a)*IR])}};const E=IS-IR,stp=1.2;
   for(let z=-E;z<E;z+=stp)bp.push([IS,z]);corner(E,E,0);for(let x=E;x>-E;x-=stp)bp.push([x,IS]);corner(-E,E,Math.PI/2);for(let z=E;z>-E;z-=stp)bp.push([-IS,z]);corner(-E,-E,Math.PI);for(let x=-E;x<E;x+=stp)bp.push([x,-IS]);corner(E,-E,Math.PI*1.5);
   const BR=mulberry(5),bot=bp.map((p,i)=>-20-2.4*Math.sin(i*.21)-BR()*1.2),dirt=[C('#8d5d38'),C('#7a4c2d'),C('#694025'),C('#5a361f')];
   const push=(p,nn,c)=>tg.a.push(p[0],p[1],p[2],nn[0],nn[1],nn[2],c[0],c[1],c[2]);
   for(let i=0;i<bp.length;i++){const p=bp[i],q=bp[(i+1)%bp.length];const nx=(q[1]-p[1]),nz=-(q[0]-p[0]),nl=Math.hypot(nx,nz)||1,nn=[nx/nl,0,nz/nl];
    const tp=Math.max(th(p[0],p[1]),WATER),tq=Math.max(th(q[0],q[1]),WATER),wet=th(p[0],p[1])<WATER||th(q[0],q[1])<WATER;
    const lv=[tp,tq],levels=[0,.55,3,7.5,12,17,24];for(let L2=0;L2<levels.length-1;L2++){const a0=levels[L2],a1=levels[L2+1];const c=L2===0?(wet?C('#4cc0d6'):CC.grass2):dirt[(L2-1+(i>>3)%2)%4];
     const y=(t,lvl,bb)=>Math.max(t-lvl+(lvl>0.4?Math.sin(i*.7+L2)*.25:0),bb);const pa=[p[0],y(tp,a0,bot[i]),p[1]],pb=[q[0],y(tq,a0,bot[(i+1)%bp.length]),q[1]],pc=[q[0],y(tq,a1,bot[(i+1)%bp.length]),q[1]],pd=[p[0],y(tp,a1,bot[i]),p[1]];
     push(pa,nn,c);push(pd,nn,c);push(pc,nn,c);push(pa,nn,c);push(pc,nn,c);push(pb,nn,c)}}
   // underside
   const cy=-24;for(let i=0;i<bp.length;i++){const p=bp[i],q=bp[(i+1)%bp.length];push([p[0],bot[i],p[1]],[0,-1,0],dirt[3]);push([q[0],bot[(i+1)%bp.length],q[1]],[0,-1,0],dirt[3]);push([0,cy-3,0],[0,-1,0],dirt[3])}}
  this.terrain=this.mesh(tg);
  const wq=new Geo();for(let i=0;i<36;i++)for(let j=0;j<36;j++){const x=-IS+i*IS*2/36,z=-IS+j*IS*2/36,s=IS*2/36;if(islandD(x+s/2,z+s/2)>-1)continue;wq.add({p:[-s/2,0,s/2,s/2,0,s/2,s/2,0,-s/2,-s/2,0,s/2,s/2,0,-s/2,-s/2,0,-s/2],n:[0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0]},T(x+s/2,WATER,z+s/2),C('#62d2e8'))}this.water=this.mesh(wq);
  const H=(x,z)=>th(x,z);const blob=(x,z,r)=>sh.add(discP(r,14),T(x,th(x,z)+.04,z),[0,0,0]);const face=(x,z)=>Math.atan2(-x,-z);
  const place=(x,z,rot)=>ch(T(x,H(x,z),z),RY(rot));
  // plaza + lantern stand
  g.add(cylP(1.4,1.7,.5,20),T(0,H(0,0)-.05,0),C('#d9cdb2'));g.add(cylP(.35,.45,1.3,12),T(0,H(0,0)+.45,0),C('#e9dfc8'));g.add(cylP(.75,.5,.25,14),T(0,H(0,0)+1.7,0),C('#c9b796'));this.cols.push([0,0,1.9]);
  this.lanternY=H(0,0)+1.95;
  g.ol=1;g.add(cylP(3,3.1,.55,28),T(0,H(0,0)-.1,0),C('#a9a398'));g.ol=0;g.add(discP(2.72,28),T(0,H(0,0)+.47,0),C('#6fd0e4'));g.add(ringP(2.72,3.12,28),T(0,H(0,0)+.46,0),C('#c4beb2'));
  {const CR=mulberry(12);for(let k=0;k<520;k++){const a=CR()*Math.PI*2,r=3.4+Math.sqrt(CR())*4.4,x=Math.cos(a)*r,z=Math.sin(a)*r;g.add(cylP(.22,.24,.05,6),ch(T(x,H(x,z)-.01,z),RY(CR()*3),S_(.8+CR()*.5,1,.8+CR()*.5)),C(['#c4beb3','#b2ac a1'.replace(' ',''),'#bcb6aa','#a8a296'][Math.floor(CR()*4)]))}}
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2;g.add(cylP(.2,.25,.45,8),T(Math.cos(a)*5.3,H(0,0),Math.sin(a)*5.3),C('#c9b796'))}
  // buildings
  const shing=rc=>(x,y,z,lx,ly)=>{const b=C(rc);const k=Math.floor(ly*3.2)%2?1:.86;return b.map(v=>Math.min(1,v*k))};
  const timber=(MM,w,h,d)=>{const TB=C('#6b4428'),x=w/2,z=d/2;g.add(boxP(w+.1,.45,d+.1),MM,C('#a39b8e'));[[-x,z],[x,z],[-x,-z],[x,-z]].forEach(([a,b])=>g.add(boxP(.18,h,.18),ch(MM,T(a,0,b)),TB));
   [1.3,h-.08].forEach(y=>{g.add(boxP(w+.06,.16,.12),ch(MM,T(0,y,z+.02)),TB);g.add(boxP(w+.06,.16,.12),ch(MM,T(0,y,-z-.02)),TB);g.add(boxP(.12,.16,d+.06),ch(MM,T(x+.02,y,0)),TB);g.add(boxP(.12,.16,d+.06),ch(MM,T(-x-.02,y,0)),TB)});
   [-w/4,w/4].forEach(a=>{g.add(boxP(.12,h-1.3,.1),ch(MM,T(a,1.3,z+.03)),TB);g.add(boxP(.12,h-1.3,.1),ch(MM,T(a,1.3,-z-.03)),TB)});
   [-1,1].forEach(sd=>g.add(boxP(.11,1.5,.09),ch(MM,T(sd*(w/2-.45),1.4,z+.04),M4.RZ(sd*.6)),TB))};
  const awn=(MM,x,y,z,w,cols)=>{for(let k=0;k<6;k++)g.add(boxP(w/6+.01,.07,.85),ch(MM,T(x-w/2+w/12+k*w/6,y,z+.38),M4.RX(.5)),C(cols[k%2]))};
  const house=(M,s,rc,sign)=>{const MM=ch(M,S_(s));g.ol=1;g.add(boxP(3.6,2.7,3.2),MM,C('#f3e4c4'));timber(MM,3.6,2.7,3.2);g.add(roofP(4.4,2.5,4.2),ch(MM,T(0,2.62,0),RY(Math.PI/2)),shing(rc));g.add(boxP(.22,.22,4.5),ch(MM,T(0,5.1,0),RY(Math.PI/2)),C(rc).map(v=>v*.72));
   g.add(boxP(.7,1.6,.7),ch(MM,T(-1,3.2,-.4)),C('#9e978c'));g.ol=0;awn(MM,-.85,1.9,1.62,1.5,[C(rc),C('#fbf6ea')]);
   g.add(boxP(.9,1.5,.1),ch(MM,T(.7,0,1.62)),C('#7a4b32'));g.add(boxP(.8,.7,.1),ch(MM,T(-.9,1.1,1.62)),C('#ffe6a6'));g.add(boxP(.5,1.3,.5),ch(MM,T(-1,3.1,-.3)),C('#9a6a52'));
   for(let k=0;k<5;k++)g.add(sphP(7,5),ch(MM,T(-1.6+k*.8,.2,1.9),S_(.32)),C('#5f9e4f'));for(let k=0;k<5;k++)g.add(sphP(5,4),ch(MM,T(-1.6+k*.8,.45,2.05),S_(.09)),C(['#f6a6c1','#fff','#ffd65a'][k%3]));
   if(sign)g.add(boxP(1.6,.45,.08),ch(MM,T(0,2.05,1.66)),C('#fffaf0'))};
  BLD.forEach(b=>{const M=place(b.x,b.z,face(b.x,b.z));g.ol=1;
   if(b.kind==='bakery'){g.add(boxP(5,3.2,4),M,C('#f6ead0'));g.add(roofP(5.8,2.4,4.8),ch(M,T(0,3.2,0),RY(Math.PI/2)),(x,y,z,lx,ly)=>C(ly>1.6?'#d86048':'#c24f3c'));g.add(boxP(.8,1.8,.8),ch(M,T(1.3,3.6,-.6)),C('#9a6a52'));g.add(boxP(1,1.8,.12),ch(M,T(0,0,2.02)),C('#8a5a3c'));[-1.6,1.6].forEach(x=>g.add(boxP(1,.9,.1),ch(M,T(x,1.1,2.02)),C('#ffe6a6')));for(let k=0;k<8;k++)g.add(boxP(.65,.08,.9),ch(M,T(-2.28+k*.65,2.3,2.35),M4.RX(.45)),C(k%2?'#fff4e6':'#d8463a'));timber(M,5,3.2,4);this.cols.push([b.x,b.z,3.4]);blob(b.x,b.z,3.6)}
   else if(b.kind==='hall'){g.add(boxP(7,4.2,5),M,C('#f1e6cf'));timber(M,7,4.2,5);g.add(roofP(7.8,2.6,5.8),ch(M,T(0,4.2,0),RY(Math.PI/2)),C(b.roof));g.add(boxP(1.6,2.3,.12),ch(M,T(0,0,2.52)),C('#7a4b32'));[-2.4,2.4].forEach(x=>{g.add(boxP(1.1,1.2,.1),ch(M,T(x,1.6,2.52)),C('#ffe6a6'));g.add(cylP(.22,.22,4.2,10),ch(M,T(x*.62,0,2.8)),C('#fffaf0'))});g.add(cylP(.05,.05,2.2,4),ch(M,T(0,6.8,0)),C('#6d4433'));g.add(boxP(1,.6,.04),ch(M,T(.5,8.4,0)),C('#e0533f'));this.cols.push([b.x,b.z,4]);blob(b.x,b.z,4.2)}
   else if(b.kind==='board'){g.add(cylP(.08,.08,2,6),ch(M,T(-.9,0,0)),C('#7a4b32'));g.add(cylP(.08,.08,2,6),ch(M,T(.9,0,0)),C('#7a4b32'));g.add(boxP(2.1,1.3,.12),ch(M,T(0,.9,0)),C('#b5804f'));[[-.5,1.5,'#fffaf0'],[.35,1.6,'#f6e5b8'],[-.1,1.15,'#fde2e2'],[.6,1.1,'#fffaf0']].forEach(([x,y,c])=>g.add(boxP(.5,.4,.02),ch(M,T(x,y,.08)),C(c)));g.add(roofP(2.4,.4,.5),ch(M,T(0,2.2,0)),C('#8b5a45'));this.cols.push([b.x,b.z,.9])}
   else{g.ol=0;house(M,b.sm||1,b.roof,b.sign);this.cols.push([b.x,b.z,2.6*(b.sm||1)]);blob(b.x,b.z,2.7*(b.sm||1))}});
  g.ol=0;
  // closed shop boards (dynamic)
  const pl=new Geo();for(let k=0;k<3;k++)pl.add(boxP(1.3,.18,.06),ch(T(0,.4+k*.45,0),M4.RZ((k%2?.25:-.25))),C('#8b5a45'));this.planks=this.mesh(pl);
  // districts: windmill hill
  {const[x,z]=LMK.mill;const M=place(x,z,face(x,z));g.ol=1;g.add(cylP(1.05,1.65,6,14),M,(px,py,pz,lx,ly)=>C(ly>3?'#efe4cc':'#e2d4b6'));g.add(cylP(0,1.45,1.6,14),ch(M,T(0,6,0)),C('#8b5a45'));g.add(boxP(.8,1.4,.1),ch(M,T(0,0,1.62)),C('#7a4b32'));
   g.ol=0;const R2=mulberry(4);for(let k=0;k<200;k++){const a=R2()*Math.PI*2,r=3+R2()*6;const px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;g.add(cylP(0,.07,.6+R2()*.3,4,false),T(px,H(px,pz)-.1,pz),C(R2()<.5?'#f2c54a':'#e0a93a'))}
   this.millM=ch(M,T(0,5.5,1.75));this.cols.push([x,z,2.2]);blob(x,z,2.3)}
  const bl=new Geo();for(let k=0;k<4;k++){const M=M4.RZ(k*Math.PI/2);bl.add(boxP(.22,3.6,.12),M,C('#7c5236'));bl.add(boxP(.95,2.9,.05),ch(M,T(.6,.65,0)),C('#f6ead0'));for(let q=0;q<4;q++)bl.add(boxP(.95,.05,.07),ch(M,T(.6,.9+q*.7,0)),C('#8b5a45'))}bl.add(sphP(8,6),S_(.35),C('#6d4433'));this.blades=this.mesh(bl);
  // lighthouse + pier (harbor)
  {const[x,z]=LMK.light;const M=place(x,z,0);g.ol=1;g.add(cylP(.95,1.45,7.2,16),M,(px,py,pz,lx,ly)=>C((ly>1.6&&ly<2.6)||(ly>4.2&&ly<5.2)?'#e0533f':'#fbf7ee'));g.add(cylP(1.35,1.35,.22,16),ch(M,T(0,7.2,0)),C('#4a4540'));glass.add(cylP(.75,.75,1.1,14),ch(M,T(0,7.42,0)),C('#fff3b0'));g.add(cylP(0,.95,.9,14),ch(M,T(0,8.52,0)),C('#4a4540'));g.ol=0;this.cols.push([x,z,1.8])}
  {const[x,z]=LMK.pier;for(let k=0;k<10;k++){g.add(boxP(2.2,.15,.9),T(x+k*.95,WATER+.55,z),C(k%2?'#b98a5c':'#a87a4e'));if(k%2===0)[-1,1].forEach(s=>g.add(cylP(.1,.1,1.4,6),T(x+k*.95,WATER-.6,z+s*1.05),C('#7c5236')))}
   [[x+5,z+5,'#e0533f'],[x+10,z-4,'#4a7fc1']].forEach(([bx,bz,c])=>{g.add(sphP(10,6),ch(T(bx,WATER+.15,bz),S_(1.6,.45,.7)),C(c));g.add(cylP(.05,.05,2.2,4),T(bx,WATER+.3,bz),C('#7c5236'));g.add(roofP(.05,1.6,1.2),ch(T(bx+.1,WATER+.6,bz),RY(Math.PI/2)),C('#fffaf0'))})}
  // opera garden gazebo
  {const[x,z]=LMK.green;const M=place(x,z,face(x,z));g.add(cylP(3.2,3.3,.4,24),M,C('#d9cdb2'));for(let k=0;k<8;k++){const a=k/8*Math.PI*2;g.add(cylP(.1,.1,2.8,6),ch(M,T(Math.cos(a)*2.8,.4,Math.sin(a)*2.8)),C('#fbf6ea'))}g.add(cylP(0,3.4,1.8,16),ch(M,T(0,3.2,0)),C('#e27aa0'));
   const R2=mulberry(8);for(let k=0;k<50;k++){const a=R2()*Math.PI*2,r=4+R2()*3;const px=x+Math.cos(a)*r,pz=z+Math.sin(a)*r;g.add(sphP(6,5),ch(T(px,H(px,pz)+.3,pz),S_(.25+R2()*.15)),C(['#f08bb3','#f6b6cf','#d95b8e','#fff','#c4b2f2'][Math.floor(R2()*5)]))}this.cols.push([x,z,3.4])}
  // clock tower
  {const[x,z]=LMK.clock;const M=place(x,z,face(x,z));g.ol=1;g.add(boxP(2.6,8,2.6),M,(px,py,pz,lx,ly)=>C(ly>4?'#efe5cf':'#e2d6bc'));g.add(cylP(0,2.1,3.6,4),ch(M,T(0,8,0),RY(Math.PI/4)),shing('#8a4fc4'));g.add(cylP(.9,.9,.1,20),ch(M,T(0,6.2,1.3),M4.RX(Math.PI/2)),C('#fffaf0'));g.add(boxP(.08,.6,.06),ch(M,T(0,6.2,1.42)),C('#3a3226'));g.add(boxP(1,1.9,.12),ch(M,T(0,0,1.32)),C('#7a4b32'));g.ol=0;this.cols.push([x,z,2]);blob(x,z,2.2)}
  // woods: Moss's hut + pond with stone heads
  {const[x,z]=LMK.hut;const M=place(x,z,Math.PI/2);g.add(cylP(1.8,2,2.2,10),M,C('#9a7a52'));g.add(cylP(0,2.6,2,10),ch(M,T(0,2.2,0)),C('#6aa04f'));g.add(boxP(.8,1.4,.1),ch(M,T(0,0,1.95)),C('#5a3b28'));g.add(sphP(8,6),ch(M,T(1.2,2.9,.6),S_(.5,.2,.5)),C('#8fd068'));this.cols.push([x,z,2.2]);blob(x,z,2.3)}
  {const[x,z]=LMK.pond;for(let k=0;k<3;k++){const a=Math.PI*.75+k*.5,px=x+Math.cos(a)*3.2,pz=z+Math.sin(a)*3.2;const MM=ch(T(px,WATER-.2,pz),RY(-a-Math.PI/2),S_(k===1?1.1:.85));g.add(cylP(.62,.66,1.8,12),MM,C('#bcb6a5'));g.add(sphP(12,8),ch(MM,T(0,1.8,0),S_(.62)),C('#c6c0b0'));g.add(sphP(12,6),ch(MM,T(0,2.15,0),S_(.68,.3,.68)),C('#7cc05a'))}
   for(let k=0;k<8;k++){const a=k*.8,r=1+k*.35;g.add(cylP(.45,.45,.02,10),T(x+Math.cos(a)*r,WATER+.03,z+Math.sin(a)*r),C('#5fa055'))}}
  // lamp posts along paths (static) — warm glow
  segs.slice(0,BLD.length+5).forEach(s=>{const[ax,az,bx,bz]=s;const len=Math.hypot(bx-ax,bz-az);for(let d=8;d<len-2;d+=8){const t=d/len,x=ax+(bx-ax)*t,z=az+(bz-az)*t,nx=-(bz-az)/len*1.7,nz=(bx-ax)/len*1.7;const lx=x+nx,lz=z+nz;if(Math.hypot(lx,lz)<7)continue;
   g.add(cylP(.07,.09,2.4,6),T(lx,H(lx,lz),lz),C('#4a3a2c'));g.add(boxP(.36,.42,.36),T(lx,H(lx,lz)+2.4,lz),C('#fff0b0'));g.add(cylP(0,.3,.3,4),ch(T(lx,H(lx,lz)+2.82,lz),RY(Math.PI/4)),C('#4a3a2c'));glow.add(sphP(8,6),ch(T(lx,H(lx,lz)+2.6,lz),S_(.5)),C('#fff0b0'))}});
  // low dry-stone walls along the roads out of town (like the reference dioramas)
  {const WR=mulberry(21);Object.values(GATES).forEach(([gx,gz])=>{const len=Math.hypot(gx,gz),ux=gx/len,uz=gz/len;[-1,1].forEach(sd=>{if(WR()<.25)return;const ox=-uz*2.6*sd,oz=ux*2.6*sd;g.ol=1;for(let d=10;d<len-3;d+=.62){if(Math.floor(d/5)%3===2)continue;const x=ux*d+ox+(WR()-.5)*.1,z=uz*d+oz;g.add(sphP(7,5),ch(T(x,H(x,z)+.18,z),RY(WR()*3),S_(.42,.3+WR()*.08,.34)),C(['#b3ada2','#a29c90','#c2bcb1'][Math.floor(WR()*3)]))}g.ol=0})})}
  // vegetation
  const avoid=[[0,0,8],...BLD.map(b=>[b.x,b.z,b.kind==='hall'?5.5:b.kind==='bakery'?5:4]),...Object.values(LMK).map(([x,z])=>[x,z,6]),...Object.values(GATES).map(([x,z])=>[x,z,3])];
  const free=(x,z,pad=1.6)=>{if(islandD(x,z)>-2.5)return false;if(th(x,z)<WATER+.4)return false;for(const s of segs)if(segD(x,z,s)<pad)return false;for(const[a,b,r]of avoid)if(Math.hypot(x-a,z-b)<r)return false;return true};
  const pal=[['#3b7340','#5c9a4e','#7fbf5f','#b7e08a'],['#2a5c42','#3f8058','#5fa070','#a6d99a'],['#557f33','#7ca043','#9cbf52','#dfe58e']];
  const WL=[['#5f9a2e','#79b63a','#94cd4c','#b5e070'],['#548f2c','#6ea836','#8cc548','#aad864'],['#679f34','#84bb40','#a0d356','#c2e67c']];
  const tree=(x,z,s,p)=>{const y=H(x,z),P=WL[p];g.ol=1;g.add(cylP(.18,.3,2.4,7),ch(T(x,y,z),S_(s)),C('#7a5434'));g.add(cylP(.07,.1,1,5),ch(T(x,y+1.6*s,z),M4.RZ(.7),S_(s)),C('#7a5434'));
   g.add(sphP(10,7),ch(T(x,y+3.1*s,z),S_(1.45*s,.95*s,1.45*s)),(px,py,pz,lx,ly)=>C(P[clamp(Math.floor((ly*.5+.5)*3.4),0,3)]));
   const n=13;for(let k=0;k<n;k++){const a=k/n*Math.PI*2+p,rr=1.15+((k*37)%5)*.06,hh=1.5+((k*53)%7)*.12;g.add(cylP(.36,.12,hh,6),ch(T(x+Math.cos(a)*rr*s,y+(3.05-hh)*s,z+Math.sin(a)*rr*s),M4.RZ(Math.cos(a)*.12),M4.RX(-Math.sin(a)*.12),S_(s)),(px,py,pz,lx,ly)=>C(P[clamp(Math.floor(ly/hh*3.2+(k%2)*.5),0,3)]))}
   g.ol=0;blob(x,z,1.3*s);this.cols.push([x,z,.5*s])};
  const pine=(x,z,s)=>{const y=H(x,z);g.ol=1;g.add(cylP(.14,.18,.8,6),ch(T(x,y,z),S_(s)),C('#6b4a2c'));[[.5,1.45,1.9],[1.4,1.2,1.7],[2.25,.95,1.5],[3,.68,1.3],[3.7,.4,1]].forEach(([b,r,h])=>g.add(cylP(0,r,h,9,true),ch(T(x,y+b*s*1.1,z),S_(s,s*1.15,s)),(px,py,pz,lx,ly)=>C(['#184a32','#1f5a3a','#2a6e45','#3b8550'][clamp(Math.floor(ly/h*2.4+(lx>0?0:1)),0,3)])));g.ol=0;blob(x,z,.9*s);this.cols.push([x,z,.4*s])};
  let placed=0;for(let k=0;k<2200&&placed<300;k++){const x=(R()*2-1)*64,z=(R()*2-1)*64;if(!free(x,z,2.2))continue;placed++;const woods=x<-27;if(woods||Math.hypot(x,z)>48?R()<.8:R()<.15)pine(x,z,.85+R()*.6);else tree(x,z,.65+R()*.45,Math.floor(R()*3))}
  for(let k=0;k<700;k++){const x=(R()*2-1)*60,z=(R()*2-1)*60;if(!free(x,z,1.4))continue;const y=H(x,z);if(R()<.5){g.add(sphP(7,5),ch(T(x,y,z),S_(.45+R()*.3,.35+R()*.2,.45+R()*.3)),C(pal[Math.floor(R()*3)][1]));if(R()<.7)for(let q=0;q<3;q++)g.add(sphP(5,4),ch(T(x+(R()-.5)*.6,y+.35,z+(R()-.5)*.6),S_(.08)),C(['#f6a6c1','#fff','#ffd65a','#c4b2f2'][Math.floor(R()*4)]))}
   else{for(let q=0;q<4;q++){const a=x+(R()-.5)*.9,b=z+(R()-.5)*.9;g.add(cylP(.012,.012,.32,3,false),T(a,H(a,b),b),C('#4f8f45'));g.add(sphP(5,4),ch(T(a,H(a,b)+.34,b),S_(.07)),C(['#f6a6c1','#fff','#ffd65a','#c4b2f2','#f48c7a'][Math.floor(R()*5)]))}}}
  for(let k=0;k<60;k++){const x=(R()*2-1)*60,z=(R()*2-1)*60;if(!free(x,z,1.5))continue;g.add(sphP(7,5),ch(T(x,H(x,z)-.1,z),S_(.5+R()*.6,.35+R()*.3,.5+R()*.5)),C('#a9a393'))}
  // clouds
  const cg=new Geo();for(let k=0;k<14;k++){const a=k/14*Math.PI*2+R(),r=70+R()*35,x=Math.cos(a)*r,z=Math.sin(a)*r,y=22+R()*8;for(let q=0;q<5;q++)cg.add(sphP(10,7),ch(T(x+(q-2)*2.6,y+(q%2)*.8,z+(R()-.5)*2),S_(2.6+R()*1.6,1.3+R()*.6,2+R())),[1,1,1])}this.clouds=this.mesh(cg);
  this.static=this.mesh(g);{const o=og;for(let i=0;i<o.length;i+=27){const ax=o[i],ay=o[i+1],az=o[i+2],bx=o[i+9]-ax,by=o[i+10]-ay,bz=o[i+11]-az,cx=o[i+18]-ax,cy=o[i+19]-ay,cz=o[i+20]-az;const nx=by*cz-bz*cy,ny=bz*cx-bx*cz,nz=bx*cy-by*cx;
   const sx=o[i+3]+o[i+12]+o[i+21],sy=o[i+4]+o[i+13]+o[i+22],sz=o[i+5]+o[i+14]+o[i+23];if(nx*sx+ny*sy+nz*sz<0)for(let k=0;k<9;k++){const t=o[i+9+k];o[i+9+k]=o[i+18+k];o[i+18+k]=t}}}
  this.outline=this.mesh({a:og});this.shadow=this.mesh(sh);this.glass=this.mesh(glass);this.glow=this.mesh(glow);}
  // ----- dynamic: repairs, gates, bridge, lantern, goat -----
  const mk=fn=>{const q=new Geo();fn(q);return this.mesh(q)};
  this.rep={
   stalls:mk(q=>{const SK=TOWN?.85:1.35;[[-4,-5,'#e0533f'],[4,-5,'#4a7fc1'],[-5,3,'#f2bf2f'],[3,-1.5,'#6fae55']].forEach(([x,z,c])=>{const M=ch(T(x*SK,H(x*SK,z*SK),z*SK),RY(face(x,z)));q.add(boxP(1.6,.8,.8),M,C('#b98a5c'));[-.7,.7].forEach(s=>q.add(cylP(.05,.05,1.9,4),ch(M,T(s,0,.35)),C('#7c5236')));q.add(roofP(1.9,.5,1.1),ch(M,T(0,1.9,0)),C(c));[-.4,0,.4].forEach((s,i)=>q.add(sphP(6,4),ch(M,T(s,.9,.1),S_(.15)),C(['#e0533f','#f2bf2f','#6fae55'][i])))})}),
   flowers:mk(q=>{const RR=mulberry(77);segs.slice(0,BLD.length).forEach(s=>{const[ax,az,bx,bz]=s;const len=Math.hypot(bx-ax,bz-az);for(let d=7;d<len-1;d+=1.2){const t=d/len;for(const sd of[-1,1]){const x=ax+(bx-ax)*t-(bz-az)/len*1.6*sd,z=az+(bz-az)*t+(bx-ax)/len*1.6*sd;q.add(sphP(5,4),ch(T(x,H(x,z)+.2,z),S_(.16)),C(['#f6a6c1','#fff','#ffd65a','#c4b2f2','#e0533f'][Math.floor(RR()*5)]))}}})}),
   lamps:mk(q=>{for(let k=0;k<8;k++){const a=k/8*Math.PI*2+.2,x=Math.cos(a)*(TOWN?5.9:7.4),z=Math.sin(a)*(TOWN?5.9:7.4);q.add(cylP(.06,.08,2.2,6),T(x,H(x,z),z),C('#3a3226'));q.add(sphP(8,6),ch(T(x,H(x,z)+2.35,z),S_(.28)),C('#fff0b0'))}}),
   stage:mk(q=>{const x=TOWN?-1.5:0,z=TOWN?6.2:-7.5,M=place(x,z,TOWN?Math.PI:0);q.add(boxP(6,.5,2.6),M,C('#b98a5c'));q.add(boxP(6.2,.12,.12),ch(M,T(0,3.2,-1.2)),C('#7c5236'));[-3,3].forEach(s=>q.add(cylP(.1,.1,3.2,6),ch(M,T(s,0,-1.2)),C('#7c5236')));for(let k=0;k<12;k++)q.add(roofP(.3,.5,.05),ch(M,T(-2.75+k*.5,2.7,-1.2),M4.RX(Math.PI)),C(['#e0533f','#f2bf2f','#4a7fc1','#6fae55'][k%4]))}),
   bridge:mk(q=>{const x=creekX(0),z=0;for(let k=-6;k<=6;k++){const xx=x+k*.5,y=WATER+.3+.6*Math.cos(k/6*Math.PI/2);q.add(boxP(.52,.16,2.4),T(xx,y,z),C(k%2?'#b98a5c':'#a87a4e'));if(k%2===0)[-1.1,1.1].forEach(s=>q.add(cylP(.07,.07,.8,6),T(xx,y,z+s),C('#7c5236')))}}),
   broken:mk(q=>{const x=creekX(0);[-6,-5,-4,4,5,6].forEach(k=>q.add(boxP(.52,.16,2.4),T(x+k*.5,WATER+.3+.6*Math.cos(k/6*Math.PI/2),0),C('#8a6a4e')));q.add(boxP(.8,1,.1),T(x-3.4,th(x-3.6,0),1.4),C('#e0533f'))})};
  this.gateM=mk(q=>{for(let k=-3;k<=3;k++){q.add(cylP(.08,.09,1.1,5),T(0,0,k*.7),C('#9a6a42'))}q.add(boxP(.08,.12,4.4),T(0,.75,0),C('#b5804f'));q.add(boxP(.08,.12,4.4),T(0,.4,0),C('#b5804f'));q.add(boxP(.06,.7,1.2),T(.06,1.4,0),C('#fffaf0'))});
  const ln=mk(q=>{q.add(boxP(.7,.14,.7),T(0,0,0),C('#8b5a45'));q.add(cylP(.3,.36,.75,8),T(0,.14,0),C('#f2c54a'));q.add(cylP(0,.42,.35,8),T(0,.89,0),C('#8b5a45'));q.add(cylP(.03,.03,.3,4),T(0,1.2,0),C('#8b5a45'))});this.lantern=ln;
  const hl=new Geo();hl.add(sphP(12,8),M4.id(),[1,.95,.7]);this.halo=this.mesh(hl);
  const sd=new Geo();sd.add(discP(.55,16),M4.id(),[0,0,0]);this.blobM=this.mesh(sd);
  this.goat=mk(q=>{q.add(sphP(10,7),S_(.55,.35,.3),C('#f3efe6'));q.add(sphP(8,6),ch(T(.55,.25,0),S_(.22,.2,.18)),C('#f3efe6'));[[.25,.1],[-.25,.1],[.25,-.1],[-.25,-.1]].forEach(([x,z])=>q.add(cylP(.05,.05,.45,5),T(x,-.6,z),C('#a88a5a')));[-.07,.07].forEach(z=>q.add(cylP(0,.04,.22,4),ch(T(.6,.42,z),M4.RZ(-.5)),C('#a88a5a')))});
  const pr=new Geo();pr.add(ringP(.9,1.2,40),M4.id(),[1,.86,.4]);this.ring=this.mesh(pr);
  const bk=new Geo();bk.add(sphP(12,8),S_(.2),C('#fff8e8'));[-1,1].forEach(s=>{bk.add(cylP(0,.07,.18,6),ch(T(.09*s,.13,0),M4.RZ(-.35*s)),C('#fdf1d6'))});[-1,1].forEach(s=>bk.add(sphP(6,4),ch(T(.07*s,.03,.17),S_(.035,.045,.02)),C('#2e2622')));bk.add(sphP(8,6),ch(T(.22,-.06,-.12),S_(.07)),C('#fff6c8'));this.bokeh=this.mesh(bk);
  this.rebuildGirl();this.placeNPCs();this.resize()},
 buildTown(){const gl=this.gl,T=TOWN;this.townM=T.chunks.map(c=>{const mk=(arr,tgt)=>{const b=gl.createBuffer();gl.bindBuffer(tgt||gl.ARRAY_BUFFER,b);gl.bufferData(tgt||gl.ARRAY_BUFFER,arr,gl.STATIC_DRAW);return b};
   return{P:mk(c.pos),N:mk(c.nrm),C:mk(c.col),I:mk(c.idx,gl.ELEMENT_ARRAY_BUFFER),n:c.idx.length}});T.chunks=null},
 drawTown(){const gl=this.gl,u=this.u;gl.uniformMatrix4fv(u.uM,false,this.I);gl.uniform1f(u.uEm,0);gl.uniform1f(u.uA,1);gl.uniform3fv(u.uTint,[1,1,1]);gl.uniform1f(u.uWave,0);gl.uniform1f(u.uOut,0);
  this.townM.forEach(m=>{gl.bindBuffer(gl.ARRAY_BUFFER,m.P);gl.enableVertexAttribArray(this.aP);gl.vertexAttribPointer(this.aP,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.N);gl.enableVertexAttribArray(this.aN);gl.vertexAttribPointer(this.aN,3,gl.BYTE,true,0,0);
   gl.bindBuffer(gl.ARRAY_BUFFER,m.C);gl.enableVertexAttribArray(this.aC);gl.vertexAttribPointer(this.aC,3,gl.UNSIGNED_BYTE,true,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.I);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_SHORT,0)})},
 placeNPCs(){const H=th;this.npcs=NPC_AT.filter(n=>S.ch>=n.from||S.end).map(n=>{let x,z;if(S.end){const i=NPC_AT.indexOf(n);const a=i/NPC_AT.length*Math.PI*2;x=Math.cos(a)*4.2;z=Math.sin(a)*4.2}else if(n.at){[x,z]=n.at}else{const b=BLD.find(q=>q.id===n.bld);const[dx,dz]=doorPos(b);const d=Math.hypot(dx,dz)||1;x=dx+(-dz/d)*n.side;z=dz+(dx/d)*n.side}
  const o=NPC_LOOK[n.id];const m=this.buildPerson(o);const r={id:n.id,x,z,y:H(x,z),a:Math.atan2(-x,-z),m};if(n.id==='twins')r.m2=this.buildPerson(Object.assign({},o,{coat:'#e9ac3c',coat2:'#d2902a'}));return r});this.big=null;this.labels()},
 buildPerson(o){const s=o.scale||1,C=hx;const P=(fn)=>{const q=new Geo();fn(q);return this.mesh(q)};const T=M4.T,S_=M4.S,ch=M4.ch;
  const body=P(q=>{
   if(o.dress)q.add(cylP(.22,.55,.95,14),T(0,.38,0),(x,y,z,lx,ly)=>C(ly<.3?o.coat2:o.coat));else q.add(cylP(.24,.42,.74,14),T(0,.52,0),(x,y,z,lx,ly)=>C(ly<.15?o.coat2:o.coat));
   if(o.apron)q.add(boxP(.42,.55,.05),T(0,.6,.36),C(o.apron));if(o.sash){q.add(boxP(.06,.8,.04),ch(T(0,.9,.33),M4.RZ(.7)),C('#e0533f'));q.add(boxP(.06,.8,.04),ch(T(0,.9,.35),M4.RZ(-.6)),C('#f2bf4f'))}
   q.add(cylP(.13,.15,.16,8),T(0,1.24,0),C(o.skin));q.add(sphP(14,10),ch(T(0,1.56,0),S_(.3,.31,.29)),C(o.skin));
   const st=o.style||'';const bald=o.hat==='bald';
   if(st==='curly')[[-.18,1.74,-.05],[.18,1.74,-.05],[0,1.84,-.02],[-.24,1.55,-.12],[.24,1.55,-.12],[0,1.62,-.24]].forEach(([x,y,z])=>q.add(sphP(8,6),ch(T(x,y,z),S_(.16)),C(o.hair)));
   else q.add(sphP(14,10),ch(T(0,1.62,-.05),S_(.33,bald?.2:.32,.31)),C(bald?o.skin:o.hair));
   if(bald)[-1,1].forEach(k=>q.add(sphP(8,6),ch(T(.27*k,1.55,-.02),S_(.08,.12,.12)),C(o.hair)));else if(st!=='curly')q.add(sphP(12,8),ch(T(0,1.76,.13),S_(.3,.12,.18)),C(o.hair));
   if(st==='long')q.add(sphP(10,8),ch(T(0,1.3,-.2),S_(.3,.42,.16)),C(o.hair));
   if(st==='bun')q.add(sphP(10,8),ch(T(0,1.98,-.1),S_(.17)),C(o.hair));
   if(st==='braid'||o.braid){for(let k=0;k<5;k++)q.add(sphP(8,6),ch(T(.02*(k%2),1.46-k*.12,-.3-k*.025),S_(.095-k*.008)),C(o.hair));q.add(sphP(6,5),ch(T(0,.86,-.38),S_(.05)),C('#f2bf4f'))}
   [-1,1].forEach(k=>{q.add(sphP(8,6),ch(T(.1*k,1.55,.265),S_(.04,.055,.025)),C('#2e2622'));q.add(sphP(6,5),ch(T(.175*k,1.47,.23),S_(.055,.04,.02)),C('#f39a8a'))});q.add(boxP(.08,.02,.02),T(0,1.44,.285),C('#a35a46'));
   if(o.bag){q.add(boxP(.3,.26,.12),T(-.4,.72,.02),C('#9a6a42'));q.add(boxP(.05,.75,.03),ch(T(-.08,.92,.28),M4.RZ(.8)),C('#7a4b2c'))}
   if(o.camera){q.add(boxP(.26,.16,.1),T(0,.98,.4),C('#3d3a40'));q.add(cylP(.06,.06,.06,10),ch(T(0,1.06,.45),M4.RX(Math.PI/2)),C('#26242a'))}
   const hat=o.hat;
   if(hat==='chef'){q.add(cylP(.24,.2,.34,12),T(0,1.86,0),C('#ffffff'));q.add(sphP(10,6),ch(T(0,2.22,0),S_(.32,.16,.32)),C('#ffffff'))}
   if(hat==='cap'||hat==='cap2'){q.add(sphP(12,6),ch(T(0,1.72,-.02),S_(.34,.22,.33)),C(hat==='cap'?'#3f86c9':'#f2bf2f'));q.add(boxP(.36,.03,.22),T(0,1.72,.3),C(hat==='cap'?'#2f6aa0':'#d99a2e'))}
   if(hat==='police'){q.add(cylP(.3,.3,.18,14),T(0,1.78,0),C('#203a66'));q.add(boxP(.4,.03,.22),T(0,1.78,.28),C('#14284a'));q.add(sphP(6,4),ch(T(0,1.88,.3),S_(.05)),C('#f2bf4f'))}
   if(hat==='top'){q.add(cylP(.42,.42,.03,16),T(0,1.82,0),C('#2e2e40'));q.add(cylP(.24,.24,.45,14),T(0,1.84,0),C('#2e2e40'))}
   if(hat==='bun'&&!st){q.add(sphP(12,8),ch(T(0,2.02,-.08),S_(.3)),C(o.hair));q.add(sphP(8,6),ch(T(.24,1.92,.12),S_(.11)),C('#ffd0e2'))}
   if(hat==='moss'){q.add(sphP(12,6),ch(T(0,1.78,-.02),S_(.36,.18,.34)),C('#7fbf5a'))}
   if(hat==='hat_straw'){q.add(cylP(.56,.56,.04,20),T(0,1.82,0),C('#e8c674'));q.add(cylP(.26,.3,.26,14),T(0,1.84,0),C('#f3dc95'));q.add(cylP(.305,.305,.07,14),T(0,1.88,0),C('#e0533f'))}
   if(hat==='hat_beret')q.add(sphP(12,6),ch(T(.05,1.84,0),S_(.34,.1,.34)),C('#c8413a'));
   if(hat==='hat_beanie'){q.add(sphP(12,6),ch(T(0,1.74,-.02),S_(.34,.26,.33)),C('#4f86c6'));q.add(sphP(6,4),ch(T(0,2.02,0),S_(.08)),C('#ffffff'))}
   if(o.scarf){q.add(cylP(.22,.26,.13,14),T(0,1.17,0),C('#d8463a'));q.add(boxP(.12,.36,.05),ch(T(.1,.84,.3),M4.RZ(.1)),C('#c03a30'))}
   if(o.beard)q.add(sphP(10,8),ch(T(0,1.36,.16),S_(.24,.2,.16)),C(o.hat==='moss'?'#e8e4dc':'#e8e4dc'));
   if(o.glasses)[-1,1].forEach(k=>q.add(cylP(.07,.07,.02,10),ch(T(.1*k,1.56,.29),M4.RX(Math.PI/2)),C('#8b5a45')));
   q.add(cylP(.27,.27,.08,14),T(0,1.2,0),C(o.coat2))});
  const leg=P(q=>{q.add(cylP(.09,.1,.5,8),T(0,-.5,0),C(o.legs));q.add(cylP(.12,.12,.16,8),T(0,-.6,.02),C(o.boots));q.add(sphP(8,5),ch(T(0,-.56,.1),S_(.12,.08,.12)),C(o.boots))});
  const arm=P(q=>{q.add(cylP(.08,.1,.48,8),T(0,-.48,0),C(o.coat));q.add(sphP(8,6),ch(T(0,-.54,0),S_(.085)),C(o.skin))});
  return{body,leg,arm,s,dress:!!o.dress}},
 rebuildGirl(){if(!this.gl)return;const av=S.av||avDefault(),c=avCol(av),W=S.wear||{};const coat=W.coat?(SHOP_CLOTHES.find(x=>x.id===W.coat)||{}).col||c.coat:c.coat;
  this.girl=this.buildPerson({coat,coat2:shade(coat,.85),hair:c.hair,skin:c.skin,style:av.style,camera:1,bag:1,legs:av.body==='boy'?'#4a5a78':'#5b4a3f',boots:'#4f8a55',hat:W.hat||'',scarf:W.scarf,glasses:W.glasses,scale:av.body==='boy'?1.04:1})},
 drawPerson(P,x,y,z,a,ph,move,t){const ch=M4.ch,T=M4.T,RY=M4.RY,RX=M4.RX,S_=M4.S;const s=P.s;const bob=move?Math.abs(Math.sin(ph))*.06:Math.sin(t*2)*.012;const base=ch(T(x,y+bob*s,z),RY(a),S_(s));
  this.draw(P.body,base);const sw=move?Math.sin(ph)*.7:0;
  if(!P.dress){this.draw(P.leg,ch(base,T(-.12,.56,0),RX(sw)));this.draw(P.leg,ch(base,T(.12,.56,0),RX(-sw)))}else{this.draw(P.leg,ch(base,T(-.1,.42,0),RX(sw*.5),S_(1,.75,1)));this.draw(P.leg,ch(base,T(.1,.42,0),RX(-sw*.5),S_(1,.75,1)))}
  this.draw(P.arm,ch(base,T(-.33,1.16,0),RX(-sw*.8),M4.RZ(-.12)));this.draw(P.arm,ch(base,T(.33,1.16,0),RX(sw*.8),M4.RZ(.12)))},

 bindInput(){const cv=$('#wgl'),jz=$('#joy'),kn=$('#joyK');let camT=null,lx=0;
  const jstart=e=>{const t=e.changedTouches?e.changedTouches[0]:e;this.joy.id=t.identifier;this.joy.on=true;const r=jz.getBoundingClientRect();this.joy.cx=r.left+r.width/2;this.joy.cy=r.top+r.height/2;jmove(e);e.preventDefault()};
  const jmove=e=>{if(!this.joy.on)return;const ts=e.changedTouches?[...e.changedTouches]:[e];const t=ts.find(q=>q.identifier===this.joy.id)||(!e.changedTouches?e:null);if(!t)return;let dx=t.clientX-this.joy.cx,dy=t.clientY-this.joy.cy;const l=Math.hypot(dx,dy),m=46;if(l>m){dx*=m/l;dy*=m/l}this.joy.x=dx/m;this.joy.y=dy/m;kn.style.transform=`translate(${dx}px,${dy}px)`;e.preventDefault&&e.preventDefault()};
  const jend=e=>{const ts=e.changedTouches?[...e.changedTouches]:[e];if(e.changedTouches&&!ts.find(q=>q.identifier===this.joy.id))return;this.joy.on=false;this.joy.x=this.joy.y=0;kn.style.transform=''};
  jz.addEventListener('touchstart',jstart,{passive:false});jz.addEventListener('mousedown',jstart);
  addEventListener('touchmove',e=>{jmove(e);if(camT!=null){const t=[...e.changedTouches].find(q=>q.identifier===camT);if(t){this.yaw-=(t.clientX-lx)*.009;lx=t.clientX}}},{passive:false});
  addEventListener('touchend',e=>{jend(e);if([...e.changedTouches].find(q=>q.identifier===camT))camT=null});
  addEventListener('mousemove',e=>{if(this.joy.on)jmove(e);else if(this.md){this.yaw-=(e.clientX-lx)*.009;lx=e.clientX}});addEventListener('mouseup',e=>{if(this.joy.on)jend(e);this.md=false});
  const onCv=e=>[...e.touches].filter(t=>t.target===cv);let pin=null;const pd=a=>Math.hypot(a[0].clientX-a[1].clientX,a[0].clientY-a[1].clientY);
  cv.addEventListener('touchstart',e=>{const ts=onCv(e);if(ts.length>=2){pin={d:pd(ts),z:this.zoom};camT=null;return}const t=e.changedTouches[0];camT=t.identifier;lx=t.clientX},{passive:true});
  cv.addEventListener('touchmove',e=>{if(!pin)return;const ts=onCv(e);if(ts.length<2)return;this.setZoom(pin.z*pin.d/Math.max(20,pd(ts)));e.preventDefault()},{passive:false});
  cv.addEventListener('touchend',e=>{if(onCv(e).length<2)pin=null});
  cv.addEventListener('wheel',e=>{e.preventDefault();this.setZoom(this.zoom*Math.exp(e.deltaY*.0015))},{passive:false});
  $$('#wZoom button').forEach(b=>b.onclick=()=>{snd('tap');this.setZoom(this.zoom*(b.dataset.z==='in'?.7:1.43))});
  if(S.set.zoom)this.zoom=S.set.zoom;cv.addEventListener('mousedown',e=>{this.md=true;lx=e.clientX});
  addEventListener('keydown',e=>{this.keys[e.key.toLowerCase()]=1});addEventListener('keyup',e=>{this.keys[e.key.toLowerCase()]=0})},
 setZoom(z){this.zoom=clamp(z,this.ZMIN,this.ZMAX);S.set.zoom=+this.zoom.toFixed(2);clearTimeout(this._zs);this._zs=setTimeout(save,600)},
 resize(){if(!this.gl)return;const cv=$('#wgl'),d=Math.min(2,devicePixelRatio||1);this.W=cv.clientWidth||innerWidth;this.H=cv.clientHeight||innerHeight;cv.width=Math.round(this.W*d);cv.height=Math.round(this.H*d);this.gl.viewport(0,0,cv.width,cv.height)},


 // ---------- loop ----------
 enter(){if(!this.ready){this.init();if(!this.ready)return}if(S.room&&ROOMS[S.room]&&!this.room){this.room=this.buildRoom(S.room);this.rp={x:0,z:ROOMS[S.room].d/2-1.3,y:0,a:Math.PI,spd:0,ph:0};$('#sWorld').classList.add('inroom');$('#wRoom').textContent=ROOMS[S.room].name}if(TOWN){this.ZMAX=110;if(!this._tp){this._tp=1;if(!S.wpos||!townFree(this.p.x,this.p.z)){const f=freeNear(2.6,3.4);this.p.x=f[0];this.p.z=f[1];this.p.a=Math.atan2(-f[0],-f[1]);this.yaw=this.p.a+Math.PI}}if(!S.set.zoom)this.zoom=9}if(this._npcCh!==S.ch+'_'+!!S.end){this._npcCh=S.ch+'_'+!!S.end;this.placeNPCs()}this.on=true;this.resize();this.last=performance.now();cancelAnimationFrame(this.raf);this.raf=requestAnimationFrame(t=>this.frame(t));this.labels()},
 leave(){this.on=false;cancelAnimationFrame(this.raf)},
 shopOpen(b){const o=b.opens;if(o==='silas')return S.ch>=1;if(o==='library'||o==='holt')return S.ch>=2;if(o==='wren')return S.ch>=3;return true},
 labels(){const el=$('#wLabels');if(!el||!this.npcs)return;if(this.room){el.innerHTML='';return}
  el.innerHTML=this.npcs.map((n,i)=>{const w=typeof Guide!=='undefined'?Guide.wants(n.id):(this.npcHasNews(n.id)?'quest':'chat');return `<div class="wl npc${w==='quest'?' hasq':''}" data-n="${i}">${w==='quest'?'<em class="qm">!</em>':''}<b>${NPCS[n.id].name}</b>${w==='chat'?'<i>💬</i>':''}</div>`}).join('')
   +BLD.map((b,i)=>b.kind==='board'?`<div class="wl bl" data-b="${i}">📌 Notice Board</div>`:`<div class="wl bl${this.shopOpen(b)?'':' lock'}" data-b="${i}">${this.shopOpen(b)?'':'🔒 '}${b.label}</div>`).join('')
   +Object.entries(GATES).map(([d,[x,z]])=>districtOpen(d)?'':`<div class="wl por lock" data-g="${d}">🔒 ${d==='woods'?'Old Woods · fix the bridge':DISTRICTS[d].name+' · '+DISTRICTS[d].cost+'✦'}</div>`).join('')},
 npcHasNews(id){const w=curWalk();return w&&w.intro&&w.intro[0]===id},
 walkable(x,z){if(TOWN){const d=districtAt(x,z);if(!districtOpen(d))return false;return townFree(x,z)}if(Math.hypot(x,z)>66)return false;const d=districtAt(x,z);if(!districtOpen(d))return false;
  if(S.repairs.bridge&&Math.abs(z)<1.15&&Math.abs(x-creekX(0))<3.4)return true;if(th(x,z)<WATER+.12)return false;
  if(x>50&&Math.abs(z-LMK.pier[1])<.45&&x<LMK.pier[0]+9)return true;return true},
 groundY(x,z){if(S.repairs.bridge&&Math.abs(z)<1.2&&Math.abs(x-creekX(0))<3.4){const k=(x-creekX(0))/.5;return WATER+.3+.6*Math.cos(clamp(k/6,-1,1)*Math.PI/2)+.16}return th(x,z)},
 stepMove(){if(!this.on||!S.set.walkmove)return;const P=this.p;const sy=Math.sin(this.yaw),cy=Math.cos(this.yaw);this.walkPush=(this.walkPush||0)+.7;P.a=Math.atan2(-sy,-cy)},
 frame(t){if(!this.on)return;this.raf=requestAnimationFrame(x=>this.frame(x));const dt=Math.min(.05,(t-this.last)/1000);this.last=t;this.t+=dt;const P=this.p,gl=this.gl;if(this.room){this.roomFrame(dt);return}
  let jx=this.joy.x,jy=this.joy.y;const k=this.keys;if(k.w||k.arrowup)jy=-1;if(k.s||k.arrowdown)jy=1;if(k.a||k.arrowleft)jx=-1;if(k.d||k.arrowright)jx=1;if(k.q)this.yaw+=dt*1.6;if(k.e)this.yaw-=dt*1.6;
  if(modalOpen()||this.cine){jx=jy=0}
  const sy=Math.sin(this.yaw),cy=Math.cos(this.yaw);const fx=-sy,fz=-cy,rx=cy,rz=-sy;let mx=fx*(-jy)+rx*jx,mz=fz*(-jy)+rz*jx;let ml=Math.hypot(mx,mz);
  if(ml<.12&&this.walkPush>0){mx=fx;mz=fz;ml=1}
  const tgt=ml>.12?Math.min(1,ml)*4.6:0;P.spd+=(tgt-P.spd)*Math.min(1,dt*8);
  if(ml>.12){mx/=ml;mz/=ml;const ta=Math.atan2(mx,mz);let da=ta-P.a;da=Math.atan2(Math.sin(da),Math.cos(da));P.a+=da*Math.min(1,dt*10);
   const step=P.spd*dt;if(this.walkPush>0)this.walkPush=Math.max(0,this.walkPush-step);
   let nx=P.x+mx*step,nz=P.z+mz*step;for(const[cx,cz,cr]of this.cols){const dx=nx-cx,dz=nz-cz,d=Math.hypot(dx,dz),r=cr+.35;if(d<r&&d>0){nx=cx+dx/d*r;nz=cz+dz/d*r}}
   if(this.walkable(nx,nz)){P.x=nx;P.z=nz}else if(this.walkable(nx,P.z))P.x=nx;else if(this.walkable(P.x,nz))P.z=nz;else{this.walkPush=0;const d=districtAt(nx,nz);if(!districtOpen(d)&&!this._gateWarn){this._gateWarn=1;setTimeout(()=>this._gateWarn=0,4000);toast(d==='woods'?'The bridge is broken. Repair it on the Notice Board.':`${DISTRICTS[d].name} is locked. Unlock it at the Town Hall.`)}}}
  P.ph+=P.spd*dt*2.6;P.y+=(this.groundY(P.x,P.z)-P.y)*Math.min(1,dt*14);
  this.big=this.big||(TOWN?this.big0:this.cols.filter(c=>c[2]>=1.5));this.zoom=clamp(this.zoom,this.ZMIN,this.ZMAX);this.zd=(this.zd||this.zoom)+(this.zoom-(this.zd||this.zoom))*Math.min(1,dt*8);const zmin=Math.min(2.6,this.zd);let cd=this.zd;for(;cd>zmin&&this.zd<10;cd-=.35){let hit=false;for(let tt=1.6;tt<=cd&&!hit;tt+=.6){const qx=P.x+sy*tt,qz=P.z+cy*tt;for(const[cx,cz,cr]of this.big)if(Math.hypot(qx-cx,qz-cz)<cr+.9){hit=true;break}}if(!hit)break}
  let blocked=false;if(cd<=zmin&&this.zd>2.6){for(const[cx,cz,cr]of this.big)if(Math.hypot(P.x+sy*2.6-cx,P.z+cy*2.6-cz)<cr+.9)blocked=true}this.up=(this.up||0)+((blocked?7:0)-(this.up||0))*Math.min(1,dt*4);
  this.cd=(this.cd||cd)+(cd-(this.cd||cd))*Math.min(1,dt*(cd<(this.cd||cd)?12:3));
  const ex=P.x+sy*this.cd,ez=P.z+cy*this.cd,ey=Math.max(P.y,th(ex,ez)+1)+(.35+this.zd*(.6+.3*clamp((this.zd-8)/30,0,1)))*(.55+.45*this.cd/this.zd)+this.up;this.cam=this.cam||[ex,ey,ez];const c=this.cam,kk=Math.min(1,dt*(this.cine?1.4:5));const E=this.cine?this.cine.eye:[ex,ey,ez];c[0]+=(E[0]-c[0])*kk;c[1]+=(E[1]-c[1])*kk;c[2]+=(E[2]-c[2])*kk;
  const zt=clamp((this.zd-2.8)/5,0,1),L0=this.cine?this.cine.look:[P.x,P.y+1.05+.15*zt,P.z],LK=(this.lk=this.lk||L0.slice()),_l=LK.forEach((v,i)=>LK[i]+=(L0[i]-v)*kk),V=M4.look(c,LK,[0,1,0]),Pm=M4.persp(.95-.2*(1-zt),this.W/this.H,.3,600),VP=M4.mul(Pm,V);this.VP=VP;
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const u=this.u;gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uCam,c);gl.uniform3fv(u.uSun,V3.norm([.45,.8,.35]));gl.uniform3fv(u.uFog,[.88,.89,.89]);gl.uniform1f(u.uFd,Math.max(0,this.zd-6)*2.2);gl.uniform1f(u.uT,this.t);if(u.uSat){const sl=satLevel();this.satS=this.satS==null?sl:this.satS+(sl-this.satS)*Math.min(1,dt*.7);gl.uniform1f(u.uSat,this.satS)}
  gl.disable(gl.BLEND);gl.depthMask(true);
  this.draw(this.terrain);this.draw(this.static);gl.enable(gl.CULL_FACE);gl.cullFace(gl.FRONT);this.draw(this.outline,null,{out:.05});gl.disable(gl.CULL_FACE);if(this.millM)this.draw(this.blades,M4.mul(this.millM,M4.RZ(this.t*.8)));
  ['stalls','flowers','lamps','stage'].forEach(r=>{if(S.repairs[r])this.draw(this.rep[r],this.growM?this.growM(r):null)});if(!TOWN){if(S.repairs.bridge)this.draw(this.rep.bridge,this.growM?this.growM('bridge'):null);else this.draw(this.rep.broken)}if(this.townM)this.drawTown();
  Object.entries(GATES).forEach(([d,[x,z]])=>{if(districtOpen(d))return;const a=d==='woods'||d==='harbor'?0:Math.PI/2;this.draw(this.gateM,M4.ch(M4.T(x,th(x,z),z),M4.RY(a)))});
  BLD.forEach(b=>{if(this.shopOpen(b)||b.kind==='board')return;const[dx,dz]=doorPos(b);const dd=Math.hypot(b.x,b.z)||1;this.draw(this.planks,M4.ch(M4.T(b.x-b.x/dd*1.65*(b.sm||1)+(b.x>0?.0:0),th(b.x,b.z),b.z-b.z/dd*1.65*(b.sm||1)),M4.RY(Math.atan2(-b.x,-b.z))))});
  if(false){const gx=LMK.hut[0]+3+Math.sin(this.t*.3)*1.5,gz=LMK.hut[1]+2+Math.cos(this.t*.25)*1.2;this.draw(this.goat,M4.ch(M4.T(gx,th(gx,gz)+.62,gz),M4.RY(this.t*.3)))}
  const lit=!!S.end;if(S.end)this.draw(this.lantern,M4.T(0,this.lanternY,0),{em:lit?.8:0,tint:lit?[1,1,1]:[.55,.5,.45]});
  if(Player3D.use()){if(!this.skin)this.skin=SkinRenderer(gl,Player3D.model);this.pst=this.pst||{};Player3D.step(this.pst,P.spd,dt);this.skin.draw(VP,M4.ch(M4.T(P.x,P.y,P.z),M4.RY(P.a+PLAYER_YAW),M4.S(Player3D.sc||1)),c);gl.useProgram(this.pg)}
  else this.drawPerson(this.girl,P.x,P.y,P.z,P.a,P.ph,P.spd>.3,this.t);
  let near=null,nd=2.8;
  this.npcs.forEach((n,i)=>{const d=Math.hypot(P.x-n.x,P.z-n.z);if(d<7&&!n.walk){const ta=Math.atan2(P.x-n.x,P.z-n.z);let da=ta-n.a;da=Math.atan2(Math.sin(da),Math.cos(da));n.a+=da*Math.min(1,dt*3)}
   this.drawPerson(n.m,n.x,n.y,n.z,n.a,n.ph||0,!!n.walk,this.t+i);if(n.m2){const ox=Math.cos(n.a)*.7,oz=-Math.sin(n.a)*.7;this.drawPerson(n.m2,n.x+ox,n.y,n.z+oz,n.a,this.t*6,Math.sin(this.t*1.3)>.6,this.t)}
   if(d<nd){nd=d;near={type:'npc',n}}});
  BLD.forEach(b=>{if(!b.act)return;const[dx,dz]=doorPos(b);const d=Math.hypot(P.x-dx,P.z-dz);if(d<2.2&&d<nd){nd=d;near={type:'bld',b}}});
  Object.entries(GATES).forEach(([dname,[x,z]])=>{if(districtOpen(dname))return;const d=Math.hypot(P.x-x,P.z-z);if(d<3.2&&d<nd){nd=d;near={type:'gate',d:dname}}});
  {const d=Math.hypot(P.x,P.z);if(d<3.2&&d<nd){nd=d;near={type:'lantern'}}}
  this.drawBokeh(P,c,VP,dt);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);
  this.draw(this.shadow,null,{a:.18});this.draw(this.blobM,M4.T(P.x,P.y+.05,P.z),{a:.22});this.npcs.forEach(n=>this.draw(this.blobM,M4.T(n.x,n.y+.05,n.z),{a:.2}));
  this.draw(this.water,null,{a:.9,wave:1});this.draw(this.glass,null,{a:.38,em:.2});this.draw(this.glow,null,{em:1,a:S.repairs.lamps?.32:.2});
  if(near&&near.type==='bld'){const[dx,dz]=doorPos(near.b);this.draw(this.ring,M4.ch(M4.T(dx,th(dx,dz)+.06,dz),M4.RY(this.t)),{em:.9,a:.85})}
  if(lit)this.draw(this.halo,M4.ch(M4.T(0,this.lanternY+.5,0),M4.S(1.6+Math.sin(this.t*2)*.15)),{em:1,a:.45});
  gl.depthMask(true);gl.disable(gl.BLEND);
  this.updLabels(VP,P);this.setNear(near);
  this.saveT=(this.saveT||0)+dt;if(this.saveT>3){this.saveT=0;S.wpos=[+P.x.toFixed(1),+P.z.toFixed(1),+P.a.toFixed(2)];save()}},
 proj(VP,x,y,z){const w=VP[3]*x+VP[7]*y+VP[11]*z+VP[15];if(w<.1)return null;return[((VP[0]*x+VP[4]*y+VP[8]*z+VP[12])/w*.5+.5)*this.W,(1-((VP[1]*x+VP[5]*y+VP[9]*z+VP[13])/w*.5+.5))*this.H,w]},
 updLabels(VP,P){$$('#wLabels .wl').forEach(el=>{let x,y,z,maxD=24;
  if(el.dataset.n!=null){const n=this.npcs[+el.dataset.n];if(!n)return;x=n.x;z=n.z;y=n.y+n.m.s*2.1+.35}
  else if(el.dataset.b!=null){const b=BLD[+el.dataset.b];x=b.x;z=b.z;y=th(x,z)+(b.kind==='hall'?7.6:b.kind==='board'?2.9:5.2*(b.sm||1));maxD=30}
  else{[x,z]=GATES[el.dataset.g];y=th(x,z)+2.4;maxD=20}
  const q=this.proj(VP,x,y,z);const d=Math.hypot(P.x-x,P.z-z);if(!q||d>maxD||q[0]<-80||q[0]>this.W+80){el.style.display='none';return}el.style.display='';el.style.transform=`translate(${q[0]}px,${q[1]}px) translate(-50%,-100%) scale(${clamp(9/q[2],.55,1.1)})`;el.style.opacity=clamp((maxD-d)/6,0,1)})},
 setNear(n){const key=n?(n.type+(n.n?n.n.id:n.b?n.b.id:n.p?n.p.id:n.dr?n.dr.id+n.dr.need():n.d||'')):'';if(key===this.nearKey)return;this.nearKey=key;this.near=n;if(n&&n.type==='npc'&&n.n&&typeof firstLine==='function'){this.pre=this.pre||{};const id=n.n.id;if(!this.pre[id])this.pre[id]=firstLine(id);try{Voice.prefetch([[id,this.pre[id]]])}catch(e){}}const b=$('#wAct');
  if(!n){b.classList.remove('on');return}b.classList.add('on');
  if(n.type==='npc')b.innerHTML=`<span class="pf">${npcSVG(n.n.id)}</span><span>Talk to ${NPCS[n.n.id].name}</span>`;
  else if(n.type==='bld')b.innerHTML=this.shopOpen(n.b)?`${ic('play')}<span>Enter ${n.b.label}</span>`:`${ic('lock')}<span>${n.b.label}: closed</span>`;
  else if(n.type==='gate')b.innerHTML=`${ic('lock')}<span>${n.d==='woods'?'Broken bridge':DISTRICTS[n.d].name}</span>`;
  else if(n.type==='item')b.innerHTML=`${ic('star')}<span>${itemLabel(n.p)}</span>`;
  else if(n.type==='door'){const op=n.dr.need();b.innerHTML=`${ic(op?'play':'lock')}<span>${op?'Open: ':''}${n.dr.label}${!op&&n.dr.cost?` · ${n.dr.cost}✦`:''}</span>`}
  else if(n.type==='exit')b.innerHTML=`${ic('back')}<span>Leave ${this.room?this.room.R.name:''}</span>`;
  else b.innerHTML=`<span class="pf">${npcSVG('bokeh')}</span><span>The empty pedestal</span>`},
 act(){const n=this.near;if(!n)return;snd('tap');
  if(n.type==='npc')return talk(n.n.id);
  if(n.type==='bld'){if(!this.shopOpen(n.b)){const st={silas:2,library:3,holt:3,wren:4}[n.b.opens];toast(`${n.b.label} is closed. Opens in stage ${st}.`);return}if(n.b.act==='room'&&ROOMS[n.b.id])return this.enterRoom(n.b.id);return openPlace(n.b.act)}
  if(n.type==='item')return roomItem(this.room.id,n.p.id);
  if(n.type==='exit')return this.leaveRoom();
  if(n.type==='door'){const dr=n.dr;if(!dr.need()){if(dr.cost){if(!spend(dr.cost,dr.label))return;S.doors[dr.id]=1;save();toast('Unlocked!')}else{bokehSay(dr.why);return}}if(dr.onOpen)dr.onOpen();return this.enterRoom(dr.to)}
  if(n.type==='gate'){if(n.d==='woods'){toast('The bridge is broken. Repair it from the Notice Board.');return}return openPlace('hall')}
  if(n.type==='lantern'){const t=S.end?'The Lumen Stone. Home again, glowing. Nora would cry. I might. Cats don\'t cry. Allergies.':'An empty pedestal. The Lumen Stone stood here for two hundred years, until 1956.';bokehSay(t)}}
};

// ===================== INTERIORS: walk inside every building (3D rooms) =====================
// props: k = kind, x/z position, r = collision radius, id = interactive item, c = colour
const ROOMS={
 home:{name:"Grandma Nora's House",w:11,d:9,floor:'#a9784c',wall:'#e8d9bb',trim:'#8b5a3c',town:'home',
  props:[{k:'rug',x:0,z:.5,c:'#b5584a'},{k:'shelf',x:-3.6,z:-4.1,r:1.1},{k:'fireplace',x:0,z:-4.15,r:1.2},{k:'armchair',x:2.4,z:-1.6,r:.9,id:'chair'},{k:'table',x:-1.6,z:.4,r:1},{k:'box',x:-1.6,z:.4,id:'box',y:.82},
   {k:'frame',x:-3.6,z:-3.75,id:'photo',y:1.7},{k:'plant',x:4.6,z:-3.6,r:.5},{k:'window',x:-5.45,z:-.5,side:'l'},{k:'catbed',x:3.6,z:1.8}],
  doors:[{id:'atticdoor',x:3.6,z:-4.35,label:'Attic',to:'home_attic',need:()=>S.q.attic||S.q.silas1,why:'Locked. Silas the gravedigger might have a key.',onOpen:()=>completeQuest('attic')},
         {id:'studydoor',x:-5.35,z:2.2,side:'l',label:"Grandma's study",to:'home_study',cost:60,need:()=>S.doors.studydoor||S.ch>=6,why:'Locked. A small brass lock.'}]},
 home_attic:{name:'The Attic',w:8,d:6,floor:'#8f6a48',wall:'#cdb898',trim:'#6b4a32',parent:'home',dark:1,
  props:[{k:'crate',x:-2.6,z:-2,r:.8},{k:'crate',x:-1.6,z:-2.4,r:.6},{k:'chest',x:2.4,z:-2,r:.9},{k:'musicbox',x:0,z:-2.1,id:'musicbox',y:.62},{k:'table',x:0,z:-2.1,r:.8,small:1},{k:'window',x:0,z:-2.95,round:1}]},
 home_study:{name:"Grandma's Study",w:8,d:6.5,floor:'#9a6c46',wall:'#d9c7a2',trim:'#6b4a32',parent:'home',
  props:[{k:'desk',x:-1.5,z:-2.4,r:1.1,id:'desk'},{k:'board',x:1.8,z:-3.15,id:'puzzle',y:1.5},{k:'shelf',x:3.3,z:-2.9,r:.9},{k:'lamp',x:-3.2,z:-2.6,r:.4},{k:'rug',x:0,z:0,c:'#4f6f8f'}]},
 bakery:{name:"Martha's Bakery",w:10,d:8,floor:'#c9a27a',wall:'#f1e3c8',trim:'#a35a46',town:'bakery',keeper:{id:'miri',x:0,z:-2.7},
  props:[{k:'counter',x:0,z:-1.6,r:1.6,id:'counter',label:'Buy food (energy)'},{k:'oven',x:-3,z:-3.6,r:1},{k:'shelf',x:3.2,z:-3.6,r:1,bread:1},{k:'table',x:-2.6,z:1.6,r:.9},{k:'table',x:2.6,z:1.6,r:.9}]},
 post:{name:'Lumen Falls Library',w:11,d:9,floor:'#8f6a48',wall:'#e2d4b4',trim:'#4f6f5a',town:'post',keeper:{id:'petunia',x:2.8,z:-1.4},
  props:[{k:'shelf',x:-3.8,z:-4.1,r:1},{k:'shelf',x:-1.6,z:-4.1,r:1},{k:'shelf',x:-4.9,z:-1.5,r:.9},{k:'shelf',x:-4.9,z:1,r:.9},{k:'counter',x:2.8,z:-.5,r:1.3,small:1},{k:'table',x:-1,z:1,r:1},{k:'lamp',x:-1,z:1,y:.8},{k:'rug',x:-1,z:1,c:'#5a7a5e'}],
  doors:[{id:'archivedoor',x:2.6,z:-4.35,label:'The 1956 Archive',to:'library_archive',need:()=>hearts('petunia')>=1,why:"Agnes won't let you in. Make her like you first (1 heart). Try a gift from Rosie's."}]},
 library_archive:{name:'The Archive',w:8,d:6,floor:'#7a5a3e',wall:'#c8b690',trim:'#4f3a2a',parent:'post',dark:1,
  props:[{k:'shelf',x:-2.8,z:-2.6,r:.9},{k:'shelf',x:-.8,z:-2.6,r:.9},{k:'crate',x:2.6,z:-2.2,r:.7},{k:'desk',x:1.8,z:-.4,r:1,id:'archive'}]},
 hall:{name:'Town Hall',w:12,d:9,floor:'#9a8a78',wall:'#ece4d4',trim:'#6a5a8a',town:'hall',keeper:{id:'pim',x:0,z:-3,when:()=>S.ch>=4},
  props:[{k:'desk',x:0,z:-2.1,r:1.3,id:'ledger',big:1},{k:'flag',x:-3.6,z:-4},{k:'flag',x:3.6,z:-4},{k:'plant',x:-5,z:-3.6,r:.5},{k:'plant',x:5,z:-3.6,r:.5},{k:'board',x:-4.2,z:-4.35,id:'hallboard',label:'Town notices & repairs',y:1.5},{k:'rug',x:0,z:.8,c:'#7a3a4a'}]},
 camera:{name:"Wren's Antiques",w:10,d:8,floor:'#7d5c42',wall:'#d8c6a6',trim:'#5a3e2a',town:'camera',keeper:{id:'lou',x:-2.2,z:-2.8},
  props:[{k:'counter',x:-2.2,z:-1.7,r:1.5,id:'counter',label:'Browse antiques'},{k:'shelf',x:2.4,z:-3.6,r:1},{k:'chest',x:3.6,z:-.4,r:.8},{k:'clockstand',x:-4.2,z:-3.5,r:.5},{k:'lamp',x:1,z:1.6,r:.4},{k:'crate',x:3.4,z:2,r:.6}]},
 fennel:{name:"Hartley's General Store",w:11,d:9,floor:'#b49470',wall:'#efe2c6',trim:'#c2577a',town:'fennel',keeper:{id:'fennel',x:3,z:-2.8},
  props:[{k:'counter',x:3,z:-1.7,r:1.5,id:'counter',label:'Shop: clothes, home, gifts'},{k:'rack',x:-3.6,z:-2.6,r:1},{k:'rack',x:-3.6,z:.4,r:1},{k:'shelf',x:0,z:-4.1,r:1,bread:1},{k:'crate',x:1,z:1.8,r:.6},{k:'plant',x:4.8,z:2.6,r:.5}]},
 clockshop:{name:'The Holt House',w:12,d:9,floor:'#c7b08e',wall:'#f4ecdc',trim:'#3f6a8a',town:'clockshop',keeper:{id:'noni',x:-3,z:-2.6},
  props:[{k:'sofa',x:-3,z:-1.1,r:1.2},{k:'rug',x:-1,z:.4,c:'#6a8fb0'},{k:'shelf',x:-5,z:-3.9,r:.9},{k:'party',x:2.4,z:-1.6,r:1.2,id:'party',label:'The birthday table'},{k:'plant',x:5.2,z:-3.6,r:.5},{k:'window',x:0,z:-4.45}],
  doors:[{id:'shed',x:4.6,z:-4.35,label:'The shed',to:'holt_shed',need:()=>S.ch>=7,why:"It's the Holts' shed. You'd need a very good reason to go in there."}]},
 holt_shed:{name:'The Holt Shed',w:7,d:6,floor:'#6f5a46',wall:'#a8916f',trim:'#4a3a2c',parent:'clockshop',dark:1,
  props:[{k:'crate',x:-2,z:-2,r:.7},{k:'crate',x:-1.2,z:-2.3,r:.5},{k:'chest',x:1.6,z:-2,r:.8,id:'shedbox'},{k:'shoes',x:-2.4,z:.6}]},
 petunia:{name:"Silas's Lodge",w:9,d:7,floor:'#8a6b4e',wall:'#cfc0a2',trim:'#5a4a3a',town:'petunia',keeper:{id:'zalman',x:1.6,z:-1.6},
  props:[{k:'armchair',x:1.6,z:-2.4,r:.9},{k:'fireplace',x:-2,z:-3.15,r:1.1},{k:'table',x:-1.6,z:.4,r:.9},{k:'frame',x:-1.6,z:.4,id:'silasphoto',y:.82,small:1},{k:'shovel',x:3.6,z:-2.6}]}
};

Object.assign(World,{
 roomCache:{},npcMesh:{},
 buildRoom(id){if(this.roomCache[id])return this.roomCache[id];const R=ROOMS[id],g=new Geo(),C=hx,T=M4.T,ch=M4.ch,S_=M4.S,RY=M4.RY;const w=R.w,d=R.d,H=3.2;
  // floor planks + walls + skirting
  for(let i=0;i<Math.ceil(w/.9);i++)g.add(boxP(.88,.12,d),T(-w/2+.45+i*.9,-.06,0),(x,y,z,lx,ly)=>{const b=C(R.floor);const k=1-((i*37)%5)*.025;return b.map(v=>v*k)});
  g.add(boxP(w+.4,H,.2),T(0,0,-d/2-.1),(x,y,z,lx,ly)=>{const b=C(R.wall);return ly<.9?b.map(v=>v*.86):b});
  g.add(boxP(.2,H,d),T(-w/2-.1,0,0),(x,y,z,lx,ly)=>{const b=C(R.wall);return ly<.9?b.map(v=>v*.8):b.map(v=>v*.94)});g.add(boxP(.2,H,d),T(w/2+.1,0,0),(x,y,z,lx,ly)=>{const b=C(R.wall);return ly<.9?b.map(v=>v*.8):b.map(v=>v*.94)});
  g.add(boxP(w+.4,.18,.08),T(0,.9,-d/2+.02),C(R.trim));g.add(boxP(.08,.18,d),T(-w/2+.02,.9,0),C(R.trim));g.add(boxP(.08,.18,d),T(w/2-.02,.9,0),C(R.trim));
  g.add(boxP(w+.4,.14,.24),T(0,H,-d/2-.1),C(R.trim));
  {const sw=w/2+.2-.85,sx=(w/2+.2+.85)/2;[-1,1].forEach(s=>{g.add(boxP(sw,H,.2),T(s*sx,0,d/2+.1),(x,y,z,lx,ly)=>{const b=C(R.wall);return ly<.9?b.map(v=>v*.86):b});g.add(boxP(sw,.18,.08),T(s*sx,.9,d/2-.02),C(R.trim))});
   g.add(boxP(1.7,H-2.3,.2),T(0,2.3,d/2+.1),C(R.wall));g.add(boxP(1.9,.14,.26),T(0,2.25,d/2+.08),C(R.trim));g.add(boxP(1.6,2.25,.08),T(0,0,d/2+.06),C('#8b5a3c'));g.add(boxP(1.3,.9,.04),T(0,1.2,d/2+.01),C('#a06a46'));g.add(sphP(6,5),ch(T(.6,1.05,d/2),S_(.06)),C('#e0b04a'))}
  // exit mat at the front
  g.add(boxP(1.8,.03,.9),T(0,.01,d/2-.55),C('#7a5a3c'));
  const W=(k,c)=>C(c||'#8b5a3c');
  R.props.forEach(p=>{const M=ch(T(p.x,p.y||0,p.z),RY(p.rot||0));const c=p.c;
   switch(p.k){
    case'rug':g.add(cylP(1.6,1.6,.02,24),ch(M,S_(1,1,.7)),C(c));g.add(cylP(1.3,1.3,.025,24),ch(M,S_(1,1,.7)),C(c).map(v=>Math.min(1,v*1.18)));break;
    case'shelf':g.add(boxP(1.8,2.4,.5),M,C('#7a5034'));for(let r=0;r<4;r++)for(let b=0;b<7;b++)if(((b*3+r*5)%4)){const bc=p.bread?['#d9a35c','#c78a44','#e8c27a'][(b+r)%3]:['#b5584a','#4f6f8f','#6a8f4a','#d9a35c','#7a5a9a'][(b*7+r)%5];g.add(p.bread?sphP(6,5):boxP(.18,.42,.3),ch(M,T(-.7+b*.23,.25+r*.55,.12),p.bread?S_(.12,.1,.14):S_(1)),C(bc))}break;
    case'fireplace':g.add(boxP(2.2,1.6,.6),M,C('#a39b8e'));g.add(boxP(1.2,.9,.3),ch(M,T(0,.15,.2)),C('#3a2a22'));g.add(sphP(8,6),ch(M,T(0,.35,.25),S_(.35,.25,.15)),C('#f2a33c'));g.add(boxP(2.5,.15,.75),ch(M,T(0,1.6,0)),C('#7a5034'));break;
    case'armchair':g.add(boxP(1.1,.5,1),ch(M,T(0,.15,0)),C(c||'#9a4a4a'));g.add(boxP(1.1,.9,.25),ch(M,T(0,.45,-.45)),C(c||'#8a3e3e'));g.add(boxP(.2,.35,1),ch(M,T(-.5,.55,0)),C(c||'#8a3e3e'));g.add(boxP(.2,.35,1),ch(M,T(.5,.55,0)),C(c||'#8a3e3e'));break;
    case'sofa':g.add(boxP(2.4,.5,1),ch(M,T(0,.15,0)),C('#5a7a9a'));g.add(boxP(2.4,.8,.25),ch(M,T(0,.45,-.45)),C('#4a6a8a'));break;
    case'table':{const s=p.small?.7:1;g.add(boxP(1.4*s,.08,1*s),ch(M,T(0,.74,0)),C('#8b5a3c'));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(boxP(.08,.74,.08),ch(M,T(a*.6*s,0,b*.4*s)),C('#6b4428')));break}
    case'box':g.add(boxP(.55,.32,.4),M,C('#9a6a42'));g.add(boxP(.58,.06,.43),ch(M,T(0,.32,0)),C('#7a5034'));g.add(boxP(.1,.1,.04),ch(M,T(0,.2,.21)),C('#e0b04a'));break;
    case'frame':g.add(boxP(p.small?.3:.5,p.small?.36:.6,.05),M,C('#c99a4a'));g.add(boxP(p.small?.24:.42,p.small?.3:.52,.06),M,C('#e9dcc0'));break;
    case'plant':g.add(cylP(.22,.28,.45,10),M,C('#b5684a'));g.add(sphP(8,6),ch(M,T(0,.75,0),S_(.42,.45,.42)),C('#5f9a3e'));break;
    case'window':if(p.side==='l')g.add(boxP(.06,1.3,1.5),ch(T(p.x,1.2,p.z)),C('#bfe2f2'));else if(p.round)g.add(cylP(.45,.45,.06,16),ch(T(p.x,1.9,p.z),M4.RX(Math.PI/2)),C('#bfe2f2'));else g.add(boxP(1.6,1.2,.06),T(p.x,1.3,p.z),C('#bfe2f2'));break;
    case'catbed':g.add(cylP(.5,.55,.18,14),M,C('#c96a6a'));g.add(cylP(.38,.38,.19,14),M,C('#f2d6c4'));break;
    case'crate':g.add(boxP(.9,.8,.9),M,C('#a07a52'));g.add(boxP(.92,.08,.92),ch(M,T(0,.4,0)),C('#7a5a3c'));break;
    case'chest':g.add(boxP(1.2,.6,.7),M,C('#7a4a2c'));g.add(cylP(.35,.35,1.2,10),ch(M,T(-.6,.6,0),M4.RZ(-Math.PI/2),S_(1,1,1.4)),C('#8a5a34'));g.add(boxP(.14,.16,.05),ch(M,T(0,.5,.36)),C('#e0b04a'));break;
    case'musicbox':g.add(boxP(.4,.22,.3),M,C('#b5584a'));g.add(boxP(.42,.04,.32),ch(M,T(0,.22,0)),C('#e0b04a'));g.add(cylP(.03,.03,.12,6),ch(M,T(.12,.26,0)),C('#e0b04a'));break;
    case'desk':{const s=p.big?1.3:1;g.add(boxP(1.8*s,.1,.9),ch(M,T(0,.76,0)),C('#6b4428'));g.add(boxP(.5,.76,.85),ch(M,T(-.6*s,0,0)),C('#7a5034'));g.add(boxP(.5,.76,.85),ch(M,T(.6*s,0,0)),C('#7a5034'));g.add(boxP(.5,.04,.36),ch(M,T(.1,.82,.05)),C('#f3ead6'));break}
    case'board':g.add(boxP(1.6,1.1,.06),M,C('#b98a5c'));for(let i=0;i<5;i++)g.add(boxP(.3,.24,.02),ch(M,T(-.55+(i%3)*.5,-.2+Math.floor(i/3)*.45,.04)),C(['#fffaf0','#f6e5b8','#e9dcc0'][i%3]));break;
    case'lamp':g.add(cylP(.05,.05,1.3,6),M,C('#5a4a3a'));g.add(cylP(.18,.3,.3,12),ch(M,T(0,1.3,0)),C('#f2d38a'));break;
    case'counter':{const s=p.small?.8:1;g.add(boxP(2.8*s,1,.8),M,C('#8b5a3c'));g.add(boxP(2.9*s,.08,.9),ch(M,T(0,1,0)),C('#c9a27a'));g.add(boxP(.3,.2,.2),ch(M,T(.8*s,1.04,0)),C('#e0b04a'));break}
    case'oven':g.add(boxP(1.6,1.6,1),M,C('#b5684a'));g.add(cylP(.45,.45,.1,12),ch(M,T(0,.7,.5),M4.RX(Math.PI/2)),C('#3a2a22'));g.add(sphP(6,5),ch(M,T(0,.6,.52),S_(.25,.15,.05)),C('#f2a33c'));break;
    case'rack':g.add(boxP(1.6,.06,.06),ch(M,T(0,1.6,0)),C('#5a4a3a'));g.add(boxP(.06,1.6,.06),ch(M,T(-.8,0,0)),C('#5a4a3a'));g.add(boxP(.06,1.6,.06),ch(M,T(.8,0,0)),C('#5a4a3a'));for(let i=0;i<5;i++)g.add(boxP(.26,.7,.36),ch(M,T(-.6+i*.3,.85,0)),C(['#d8503f','#4f86c6','#6fae55','#ee8fb3','#f2bf4f'][i]));break;
    case'flag':g.add(cylP(.04,.04,2.4,6),M,C('#5a4a3a'));g.add(boxP(.7,.5,.02),ch(M,T(.36,1.9,0)),C('#6a5a9a'));break;
    case'clockstand':g.add(boxP(.5,2.1,.4),M,C('#6b4428'));g.add(cylP(.18,.18,.04,14),ch(M,T(0,1.7,.21),M4.RX(Math.PI/2)),C('#f3ead6'));break;
    case'party':g.add(boxP(2,.08,1.1),ch(M,T(0,.74,0)),C('#fffaf0'));[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>g.add(boxP(.08,.74,.08),ch(M,T(a*.9,0,b*.45)),C('#c9a27a')));g.add(cylP(.3,.3,.18,14),ch(M,T(0,.8,0)),C('#f6a6c1'));g.add(cylP(.2,.2,.14,14),ch(M,T(0,.98,0)),C('#fff3b0'));
     [[-1.1,-.6,'#f2bf4f'],[1.1,-.6,'#6aa9e0'],[1.2,.5,'#ee8fb3']].forEach(([a,b,cc])=>{g.add(cylP(.01,.01,1.4,4),ch(M,T(a,.2,b)),C('#ffffff'));g.add(sphP(8,6),ch(M,T(a,1.75,b),S_(.22,.28,.22)),C(cc))});break;
    case'wardrobe':g.add(boxP(1.7,2.5,.65),M,C('#7a5034'));g.add(boxP(.8,2.2,.04),ch(M,T(-.42,.15,.33)),C('#93663f'));g.add(boxP(.8,2.2,.04),ch(M,T(.42,.15,.33)),C('#93663f'));[-1,1].forEach(s=>g.add(sphP(6,5),ch(M,T(.08*s,1.25,.37),S_(.05)),C('#e0b04a')));g.add(boxP(1.85,.12,.75),ch(M,T(0,2.5,0)),C('#6b4428'));break;
    case'ceillamp':g.add(cylP(.015,.015,.7,4),T(p.x,2.5,p.z),C('#3a2a22'));g.add(cylP(.12,.42,.32,14),T(p.x,2.2,p.z),C('#f2d38a'));g.add(sphP(8,6),ch(T(p.x,2.18,p.z),S_(.12)),C('#fff6c8'));break;
    case'frontdoor':g.add(boxP(.18,2.5,.2),T(p.x-.85,0,p.z),C('#6b4428'));g.add(boxP(.18,2.5,.2),T(p.x+.85,0,p.z),C('#6b4428'));g.add(boxP(1.9,.2,.22),T(p.x,2.4,p.z),C('#6b4428'));g.add(boxP(1.45,2.3,.08),ch(T(p.x-.75,0,p.z-.05),RY(-1.15),T(.72,0,0)),C('#8b5a3c'));g.add(boxP(w/2-1,.8,.16),T(-(w/4+.5),0,p.z),C(R.wall));g.add(boxP(w/2-1,.8,.16),T(w/4+.5,0,p.z),C(R.wall));g.add(boxP(w/2-1,.08,.2),T(-(w/4+.5),.8,p.z),C(R.trim));g.add(boxP(w/2-1,.08,.2),T(w/4+.5,.8,p.z),C(R.trim));break;
    case'shoes':g.add(boxP(.22,.14,.42),ch(M,T(-.14,0,0)),C('#e0533f'));g.add(boxP(.22,.14,.42),ch(M,T(.14,0,.05)),C('#e0533f'));break;
    case'shovel':g.add(cylP(.03,.03,1.4,6),ch(M,M4.RZ(.2)),C('#7a5034'));g.add(boxP(.26,.36,.04),ch(M,T(-.14,.05,0)),C('#8a8a8a'));break;
   }});
  // doors on walls
  (R.doors||[]).forEach(dr=>{const M=dr.side==='l'?ch(T(dr.x,0,dr.z),RY(Math.PI/2)):T(dr.x,0,dr.z);g.add(boxP(1.3,2.3,.1),M,C('#6b4428'));g.add(boxP(1.1,2.1,.12),M,C('#8b5a3c'));g.add(sphP(6,5),ch(M,T(.4,1.05,.08),S_(.07)),C('#e0b04a'))});
  const r={id,R,mesh:this.mesh(g)};this.roomCache[id]=r;return r},
 personMesh(id){if(!this.npcMesh[id])this.npcMesh[id]=this.buildPerson(NPC_LOOK[id]);return this.npcMesh[id]},
 enterRoom(id,at){if(!ROOMS[id])return;const R=ROOMS[id];this.room=this.buildRoom(id);S.room=id;
  this.rp=Object.assign({x:0,z:R.d/2-1.3,y:0,a:Math.PI,spd:0,ph:0},at||{});$('#wLabels').innerHTML='';$('#sWorld').classList.add('inroom');$('#wRoom').textContent=R.name;this.nearKey=null;this.setNear(null);save();snd('door');
  if(curScr==='sWorld')setTimeout(()=>roomEntered(id),350)},
 leaveRoom(){const R=this.room&&this.room.R;if(!R)return;if(R.parent){const pr=ROOMS[R.parent];const dr=(pr.doors||[]).find(d=>d.to===this.room.id);const at=dr?(dr.side==='l'?{x:dr.x+1,z:dr.z,a:Math.PI/2}:{x:dr.x,z:dr.z+1.1,a:0}):null;this.enterRoom(R.parent,at);return}
  const b=BLD.find(q=>q.id===R.town);this.room=null;S.room=null;$('#sWorld').classList.remove('inroom');if(b){const[dx,dz]=doorPos(b);const d=Math.hypot(dx,dz)||1;this.p.x=dx-dx/d*1.2;this.p.z=dz-dz/d*1.2;this.p.a=Math.atan2(-dx,-dz);this.yaw=this.p.a+Math.PI}this.nearKey=null;this.labels();save();snd('door')},
 roomFree(x,z){const R=this.room.R;if(Math.abs(x)>R.w/2-.45||z<-R.d/2+.5||z>R.d/2-.35)return false;for(const p of R.props)if(p.r&&Math.hypot(x-p.x,(z-p.z)*1.15)<p.r+.3)return false;const k=R.keeper;if(k&&(!k.when||k.when())&&Math.hypot(x-k.x,z-k.z)<.6)return false;return true},
 roomFrame(dt){const P=this.rp,gl=this.gl,R=this.room.R;
  let jx=this.joy.x,jy=this.joy.y;const k=this.keys;if(k.w||k.arrowup)jy=-1;if(k.s||k.arrowdown)jy=1;if(k.a||k.arrowleft)jx=-1;if(k.d||k.arrowright)jx=1;if(modalOpen())jx=jy=0;
  let ml=Math.hypot(jx,jy);if(ml<.12&&this.walkPush>0){jy=-1;ml=1}const tgt=ml>.12?Math.min(1,ml)*3:0;P.spd+=(tgt-P.spd)*Math.min(1,dt*8);
  if(ml>.12){const sy0=Math.sin(this.yaw),cy0=Math.cos(this.yaw);let mx=-sy0*(-jy)+cy0*jx,mz=-cy0*(-jy)-sy0*jx;const ll=Math.hypot(mx,mz)||1;mx/=ll;mz/=ll;const ta=Math.atan2(mx,mz);let da=ta-P.a;da=Math.atan2(Math.sin(da),Math.cos(da));P.a+=da*Math.min(1,dt*10);const st=P.spd*dt;if(this.walkPush>0)this.walkPush=Math.max(0,this.walkPush-st);
   const nx=P.x+mx*st,nz=P.z+mz*st;if(this.roomFree(nx,nz)){P.x=nx;P.z=nz}else if(this.roomFree(nx,P.z))P.x=nx;else if(this.roomFree(P.x,nz))P.z=nz}
  P.ph+=P.spd*dt*2.6;
  const sy=Math.sin(this.yaw),cy=Math.cos(this.yaw),rd=clamp((this.zoom||6)*.7,2.3,7),hw=R.w/2-.3,hd=R.d/2-.3;const eye=[clamp(P.x+sy*rd,-hw,hw),1.45+rd*.42,clamp(P.z+cy*rd,-hd,hd)],look=[P.x,1.0,P.z];this.rcam=this.rcam||eye.slice();const c=this.rcam,kk=Math.min(1,dt*6);for(let i=0;i<3;i++)c[i]+=(eye[i]-c[i])*kk;
  const V=M4.look(c,look,[0,1,0]),Pm=M4.persp(1.0,this.W/this.H,.1,80),VP=M4.mul(Pm,V);this.VP=VP;
  gl.clearColor(R.dark?.16:.93,R.dark?.13:.9,R.dark?.12:.86,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const u=this.u;gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniform3fv(u.uCam,c);gl.uniform3fv(u.uSun,V3.norm([.3,.9,.5]));gl.uniform3fv(u.uFog,[.9,.88,.84]);gl.uniform1f(u.uFd,200);gl.uniform1f(u.uT,this.t);if(u.uSat)gl.uniform1f(u.uSat,Math.max(.7,satLevel()));
  gl.disable(gl.BLEND);gl.depthMask(true);this.draw(this.room.mesh);
  let near=null,nd=1.7;const kp=R.keeper;if(kp&&(!kp.when||kp.when())){const m=this.personMesh(kp.id);const a=Math.atan2(P.x-kp.x,P.z-kp.z);this.drawPerson(m,kp.x,0,kp.z,a,0,false,this.t);const d=Math.hypot(P.x-kp.x,P.z-kp.z);if(d<2.2){nd=d;near={type:'npc',n:{id:kp.id}}}}
  R.props.forEach(p=>{if(!p.id)return;const d=Math.hypot(P.x-p.x,P.z-p.z)-(p.r||.4);if(d<1.2&&d<nd){nd=d;near={type:'item',p}}});
  (R.doors||[]).forEach(dr=>{const d=Math.hypot(P.x-dr.x,P.z-dr.z);if(d<1.8&&d<nd){nd=d;near={type:'door',dr}}});
  if(P.z>R.d/2-1.3&&Math.abs(P.x)<1.6&&(!near||nd>.8)){near={type:'exit'}}
  if(Player3D.use()){if(!this.skin)this.skin=SkinRenderer(gl,Player3D.model);this.pst=this.pst||{};Player3D.step(this.pst,P.spd,dt);this.skin.draw(VP,M4.ch(M4.T(P.x,0,P.z),M4.RY(P.a+PLAYER_YAW),M4.S(Player3D.sc||1)),c,{fog:[.9,.88,.84],fogK:0});gl.useProgram(this.pg)}
  else this.drawPerson(this.girl,P.x,0,P.z,P.a,P.ph,P.spd>.3,this.t);
  this.drawBokeh(P,c,VP,dt);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);this.draw(this.blobM,M4.T(P.x,.04,P.z),{a:.22});
  if(near&&(near.type==='item'||near.type==='door')){const q=near.p||near.dr;this.draw(this.ring,M4.ch(M4.T(q.x,.05,q.z+(near.dr&&near.dr.side!=='l'?.5:0)),M4.RY(this.t)),{em:.9,a:.85})}
  gl.depthMask(true);gl.disable(gl.BLEND);this.setNear(near)},
 drawBokeh(P,c,VP,dt){const gl=this.gl;const fo=Fairy3D.ready?.62:.8,bx=P.x+Math.cos(P.a+2.5)*fo,bz=P.z-Math.sin(P.a+2.5)*fo,byy=(P.y||0)+(Fairy3D.ready?1.72:1.9)+Math.sin(this.t*2.4)*.07;this.bk=this.bk||[bx,byy,bz];const b=this.bk,fk=Math.min(1,dt*9);b[0]+=(bx-b[0])*fk;b[1]+=(byy-b[1])*fk;b[2]+=(bz-b[2])*fk;
  if(Fairy3D.ready){if(!this.fskin)this.fskin=SkinRenderer(gl,Fairy3D.model);const fa=Math.atan2(c[0]-b[0],c[2]-b[2])*.6+P.a*.4;this.fskin.draw(VP,M4.ch(M4.T(b[0],b[1]-.1,b[2]),M4.RY(fa+Math.sin(this.t*.8)*.2),M4.RX(.06),M4.S(.42)),c,{flap:Fairy3D.flap(this.t,P.spd>2),em:.18,fogK:0});gl.useProgram(this.pg)}
  else this.draw(this.bokeh,M4.ch(M4.T(b[0],b[1],b[2]),M4.RY(P.a)),{em:.7})}
});

// ===================== GLB (glTF 2.0) loader + skinned renderer, hand-written =====================
const GLTF={
 parse(ab){const dv=new DataView(ab);const jl=dv.getUint32(12,true);const json=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,20,jl)));const bo=20+jl;const bl=dv.getUint32(bo,true);return{json,bin:new Uint8Array(ab,bo+8,bl)}},
 acc(g,i){const a=g.json.accessors[i],v=g.json.bufferViews[a.bufferView];const n={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type];const C={5126:Float32Array,5123:Uint16Array,5121:Uint8Array,5125:Uint32Array,5122:Int16Array,5120:Int8Array}[a.componentType];
  const off=g.bin.byteOffset+(v.byteOffset||0)+(a.byteOffset||0),es=C.BYTES_PER_ELEMENT,st=v.byteStride||n*es;const out=new C(a.count*n);
  if(st===n*es){out.set(new C(g.bin.buffer.slice(off,off+a.count*n*es)))}else{const src=new DataView(g.bin.buffer);for(let k=0;k<a.count;k++)for(let c=0;c<n;c++){const p=off+k*st+c*es;out[k*n+c]=es===4?(C===Float32Array?src.getFloat32(p,true):src.getUint32(p,true)):es===2?src.getUint16(p,true):src.getUint8(p)}}
  if(a.normalized&&C!==Float32Array){const f=new Float32Array(out.length),m=C===Uint8Array?255:65535;for(let k=0;k<out.length;k++)f[k]=out[k]/m;return f}return out},
 async load(ab){const g=this.parse(ab),J=g.json;const m={nodes:[],anims:{},prims:[],extras:J.extras||{}};
  J.nodes.forEach(n=>m.nodes.push({name:n.name||'',t:n.translation||[0,0,0],r:n.rotation||[0,0,0,1],s:n.scale||[1,1,1],ch:n.children||[],mesh:n.mesh,skin:n.skin}));
  const par=new Array(m.nodes.length).fill(-1);m.nodes.forEach((n,i)=>n.ch.forEach(c=>par[c]=i));m.par=par;m.roots=(J.scenes[J.scene||0]||{nodes:[0]}).nodes;
  const sk=J.skins&&J.skins[0];if(sk){m.joints=sk.joints;m.ibm=sk.inverseBindMatrices!=null?this.acc(g,sk.inverseBindMatrices):null}
  J.meshes.forEach(me=>me.primitives.forEach(p=>{const A=p.attributes;const pr={pos:this.acc(g,A.POSITION),nrm:A.NORMAL!=null?this.acc(g,A.NORMAL):null,uv:A.TEXCOORD_0!=null?this.acc(g,A.TEXCOORD_0):null,
   wing:A._WING!=null?this.acc(g,A._WING):null,j:A.JOINTS_0!=null?Float32Array.from(this.acc(g,A.JOINTS_0)):null,w:A.WEIGHTS_0!=null?this.acc(g,A.WEIGHTS_0):null,idx:p.indices!=null?this.acc(g,p.indices):null,mat:p.material};
   if(pr.idx&&!(pr.idx instanceof Uint16Array))pr.idx=Uint16Array.from(pr.idx);m.prims.push(pr)}));
  const hips=m.nodes.findIndex(n=>/hips/i.test(n.name));m.hips=hips;
  (J.animations||[]).forEach(a=>{const ch=[];let dur=0;a.channels.forEach(c=>{const s=a.samplers[c.sampler];const times=this.acc(g,s.input),vals=this.acc(g,s.output);dur=Math.max(dur,times[times.length-1]);ch.push({node:c.target.node,path:c.target.path,times,vals,k:0})});m.anims[(a.name||'anim').toLowerCase()]={dur,ch}});
  const mat=J.materials&&J.materials[0];const ti=mat&&mat.pbrMetallicRoughness&&mat.pbrMetallicRoughness.baseColorTexture;m.baseColor=(mat&&mat.pbrMetallicRoughness&&mat.pbrMetallicRoughness.baseColorFactor)||[1,1,1,1];
  if(ti){const img=J.images[J.textures[ti.index].source];const v=J.bufferViews[img.bufferView];const bytes=g.bin.slice(v.byteOffset||0,(v.byteOffset||0)+v.byteLength);const url=URL.createObjectURL(new Blob([bytes],{type:img.mimeType||'image/png'}));
   m.image=await new Promise(res=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>res(null);im.src=url})}
  m.local=m.nodes.map(()=>new Float32Array(16));m.world=m.nodes.map(()=>new Float32Array(16));m.bones=new Float32Array(16*(m.joints?m.joints.length:1));
  m.pose=(n,t,b)=>poseModel(m,n,t,b);m.pose('idle',0);return m}};
function trs(o,t,r,s){const[x,y,z,w]=r,x2=x+x,y2=y+y,z2=z+z,xx=x*x2,xy=x*y2,xz=x*z2,yy=y*y2,yz=y*z2,zz=z*z2,wx=w*x2,wy=w*y2,wz=w*z2;
 o[0]=(1-(yy+zz))*s[0];o[1]=(xy+wz)*s[0];o[2]=(xz-wy)*s[0];o[3]=0;o[4]=(xy-wz)*s[1];o[5]=(1-(xx+zz))*s[1];o[6]=(yz+wx)*s[1];o[7]=0;o[8]=(xz+wy)*s[2];o[9]=(yz-wx)*s[2];o[10]=(1-(xx+yy))*s[2];o[11]=0;o[12]=t[0];o[13]=t[1];o[14]=t[2];o[15]=1;return o}
function mul4(o,a,b){for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
GLTF.sample=function(c,t){const T=c.times,n=T.length,sz=c.path==='rotation'?4:3;if(t<=T[0])return Array.from(c.vals.subarray(0,sz));if(t>=T[n-1])return Array.from(c.vals.subarray((n-1)*sz,n*sz));
 let k=c.k;if(k>=n-1||T[k]>t)k=0;while(k<n-2&&T[k+1]<t)k++;c.k=k;const f=(t-T[k])/(T[k+1]-T[k]),a=k*sz,b=(k+1)*sz,v=c.vals;
 if(sz===4){let d=v[a]*v[b]+v[a+1]*v[b+1]+v[a+2]*v[b+2]+v[a+3]*v[b+3];const sg=d<0?-1:1;const o=[0,1,2,3].map(i=>v[a+i]*(1-f)+v[b+i]*f*sg);const l=Math.hypot(...o)||1;return o.map(x=>x/l)}
 return[0,1,2].map(i=>v[a+i]*(1-f)+v[b+i]*f)};
// pose: name of animation ('walking'/'running'/'idle'); missing → bind pose / frozen walk
function localPose(m,name,time){const A=m.anims[name]||(/^idle/.test(name)?(m.anims.idle_9||m.anims.idle||m.anims.walking||null):null);const L=m.nodes.map(n=>({t:n.t.slice(),r:n.r.slice(),s:n.s.slice()}));
 if(A){const frozen=/^idle/.test(name)&&!m.anims[name]&&!m.anims.idle_9&&!m.anims.idle;const tt=frozen?A.dur*.25:((time%A.dur)+A.dur)%A.dur;A.ch.forEach(c=>{if(!L[c.node])return;const v=GLTF.sample(c,tt);if(c.path==='translation'){if(c.node===m.hips){L[c.node].t=[m.nodes[c.node].t[0],v[1],m.nodes[c.node].t[2]]}else L[c.node].t=v}else if(c.path==='rotation')L[c.node].r=v;else if(c.path==='scale')L[c.node].s=v})}
 return L}
// pose with optional cross-fade from a previous animation (b = {name,time,w})
function poseModel(m,name,time,b){const L=localPose(m,name,time);
 if(b&&b.w>0.001){const P=localPose(m,b.name,b.time),w=b.w;for(let i=0;i<L.length;i++){const a=L[i],p=P[i];for(let k=0;k<3;k++){a.t[k]=a.t[k]*(1-w)+p.t[k]*w;a.s[k]=a.s[k]*(1-w)+p.s[k]*w}
   const d=a.r[0]*p.r[0]+a.r[1]*p.r[1]+a.r[2]*p.r[2]+a.r[3]*p.r[3],sg=d<0?-1:1;let l=0;for(let k=0;k<4;k++){a.r[k]=a.r[k]*(1-w)+p.r[k]*w*sg;l+=a.r[k]*a.r[k]}l=Math.sqrt(l)||1;for(let k=0;k<4;k++)a.r[k]/=l}}
 const W=m.world,done=new Uint8Array(m.nodes.length);const walk=i=>{if(done[i])return;trs(m.local[i],L[i].t,L[i].r,L[i].s);if(m.par[i]>=0){walk(m.par[i]);mul4(W[i],W[m.par[i]],m.local[i])}else W[i].set(m.local[i]);done[i]=1};
 for(let i=0;i<m.nodes.length;i++)walk(i);
 if(m.joints){const tmp=new Float32Array(16);m.joints.forEach((j,k)=>{const ib=m.ibm?m.ibm.subarray(k*16,k*16+16):M4.id();mul4(tmp,W[j],ib);m.bones.set(tmp,k*16)})}}

function SkinRenderer(gl,m){const nj=Math.max(1,m.joints?m.joints.length:1);
 const vs=`attribute vec3 aP;attribute vec3 aN;attribute vec2 aUV;attribute vec4 aJ;attribute vec4 aW;attribute float aWing;uniform mat4 uVP;uniform mat4 uM;uniform mat4 uB[${nj}];uniform float uFlap;uniform vec3 uHL;uniform vec3 uHR;varying vec3 vN;varying vec3 vW;varying vec2 vUV;
 vec3 rotY(vec3 v,float a){float c=cos(a),s=sin(a);return vec3(c*v.x+s*v.z,v.y,-s*v.x+c*v.z);}
 void main(){mat4 sk=aW.x*uB[int(aJ.x)]+aW.y*uB[int(aJ.y)]+aW.z*uB[int(aJ.z)]+aW.w*uB[int(aJ.w)];if(aW.x+aW.y+aW.z+aW.w<.01)sk=mat4(1.);
 vec3 p=aP,n=aN;if(abs(aWing)>.001){float sd=sign(aWing);vec3 h=sd>0.?uHR:uHL;float a=-sd*uFlap*abs(aWing);p=rotY(p-h,a)+h;n=rotY(n,a);}
 vec4 w=uM*sk*vec4(p,1.);vW=w.xyz;vN=normalize(mat3(uM*sk)*n);vUV=aUV;gl_Position=uVP*w;}`;
 const fs=`precision mediump float;varying vec3 vN;varying vec3 vW;varying vec2 vUV;uniform sampler2D uTex;uniform vec3 uSun;uniform vec3 uCam;uniform vec3 uFog;uniform float uFogK;uniform vec4 uBase;uniform float uEm;
 void main(){vec3 n=normalize(vN);vec3 v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;float d=max(dot(n,uSun),0.);vec3 hemi=mix(vec3(.5,.5,.42),vec3(.86,.92,1.),n.y*.5+.5);float rim=pow(1.-max(dot(n,v),0.),3.);
 vec4 tx=texture2D(uTex,vUV)*uBase;vec3 col=tx.rgb*(hemi*.72+vec3(1.,.94,.8)*d*.55)+rim*vec3(1.,.95,.85)*.14;col=mix(col,tx.rgb*1.08+.05,uEm);float f=smoothstep(26.,80.,length(uCam-vW))*uFogK;col=mix(col,uFog,f*.85);gl_FragColor=vec4(col,1.);}`;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));return o};
 const pg=gl.createProgram();gl.attachShader(pg,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pg,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))console.error('skin link',gl.getProgramInfoLog(pg));
 const loc={};['aP','aN','aUV','aJ','aW','aWing'].forEach(k=>loc[k]=gl.getAttribLocation(pg,k));const u={};['uVP','uM','uB','uTex','uSun','uCam','uFog','uFogK','uBase','uFlap','uHL','uHR','uEm'].forEach(k=>u[k]=gl.getUniformLocation(pg,k));
 const buf=a=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);return b};
 const prims=m.prims.map(p=>{const n=p.pos.length/3;return{P:buf(p.pos),N:buf(p.nrm||new Float32Array(n*3).fill(0)),UV:buf(p.uv||new Float32Array(n*2)),J:buf(p.j||new Float32Array(n*4)),WG:buf(p.wing||new Float32Array(n)),W:buf(p.w||new Float32Array(n*4)),I:(()=>{if(!p.idx)return null;const b=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,p.idx,gl.STATIC_DRAW);return b})(),n:p.idx?p.idx.length:n}});
 const tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);if(m.image){gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m.image);const pot=v=>(v&(v-1))===0;if(pot(m.image.width)&&pot(m.image.height)){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)}else{gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}}
 else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([230,200,150,255]));
 return{draw(VP,M,cam,o={}){const prev=gl.getParameter(gl.CURRENT_PROGRAM);gl.useProgram(pg);gl.uniformMatrix4fv(u.uVP,false,VP);gl.uniformMatrix4fv(u.uM,false,M);gl.uniformMatrix4fv(u.uB,false,m.bones);gl.uniform3fv(u.uSun,o.sun||V3.norm([.45,.8,.35]));gl.uniform3fv(u.uCam,cam);gl.uniform3fv(u.uFog,o.fog||[.86,.92,.9]);gl.uniform1f(u.uFogK,o.fogK==null?1:o.fogK);gl.uniform4fv(u.uBase,m.baseColor);const hg=m.extras.hinge||[[0,0,0],[0,0,0]];gl.uniform1f(u.uFlap,o.flap||0);gl.uniform3fv(u.uHL,hg[0]);gl.uniform3fv(u.uHR,hg[1]);gl.uniform1f(u.uEm,o.em||0);
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex);gl.uniform1i(u.uTex,0);
  prims.forEach(p=>{[['aP',p.P,3],['aN',p.N,3],['aUV',p.UV,2],['aJ',p.J,4],['aW',p.W,4],['aWing',p.WG,1]].forEach(([k,b,s])=>{if(loc[k]<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(loc[k]);gl.vertexAttribPointer(loc[k],s,gl.FLOAT,false,0,0)});
   if(p.I){gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,p.I);gl.drawElements(gl.TRIANGLES,p.n,gl.UNSIGNED_SHORT,0)}else gl.drawArrays(gl.TRIANGLES,0,p.n)});
  ['aUV','aJ','aW','aWing'].forEach(k=>{if(loc[k]>=0)gl.disableVertexAttribArray(loc[k])});if(prev)gl.useProgram(prev)}}}

// ---------- the player model ----------
const Player3D={model:null,ready:false,
 async init(){if(this.ready)return;try{/* v2.1: the model is a file now (assets/player.glb), not text inside the HTML */const ab=await (await fetch(PLAYER_GLB_URL)).arrayBuffer();this.model=await GLTF.load(ab);this.ready=true}catch(e){console.warn('glb',e)}},
 use(){return this.ready&&(S.av||{}).body!=='boy'},
 animFor(spd){if(spd<.3)return['idle_9',1];if(spd>=2.8)return['running',spd/3.6];return['walking',clamp(spd/1.5,.6,1.7)]},
 // standing: breathing idle, and now and then she checks her look (Mirror_Viewing), then back to idle
 step(st,spd,dt){const m=this.model,A=m.anims;let[name,rate]=this.animFor(spd);
  if(name==='idle_9'){st.still=(st.still||0)+dt;if(st.cur==='mirror_viewing'&&st.t<A.mirror_viewing.dur-.35)name='mirror_viewing';
   else if(st.cur!=='mirror_viewing'&&A.mirror_viewing&&st.still>(st.next||(st.next=7+Math.random()*6))){name='mirror_viewing';st.next=0}
   else if(st.cur==='mirror_viewing'){st.still=0}}else st.still=0;
  if(name!==st.cur){st.prev={name:st.cur||name,time:st.t||0,w:1};st.cur=name;st.t=name==='mirror_viewing'?0:(name==='idle_9'?0:(st.t||0))}
  st.t=(st.t||0)+dt*(rate||1);if(st.prev){st.prev.time+=dt;st.prev.w=Math.max(0,st.prev.w-dt/.28);if(st.prev.w<=0)st.prev=null}
  m.pose(st.cur,st.t,st.prev)}};
const Fairy3D={model:null,ready:false,
 async init(){if(this.ready||typeof FAIRY_GLB==='undefined')return;try{const bin=atob(FAIRY_GLB);const u8=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u8[i]=bin.charCodeAt(i);this.model=await GLTF.load(u8.buffer);this.ready=true}catch(e){console.warn('fairy',e)}},
 flap(t,fast){return .18+Math.sin(t*(fast?11:6.5))*(fast?.42:.3)},
 bob(t){return Math.sin(t*2.2)*.06}};
// small standalone 3D views (walk screen, creator, hello)
const Mini3D={views:{},
 attach(host,id,front,kind){const M=kind==='fairy'?Fairy3D:Player3D;if(!M.ready)return false;let v=this.views[id];if(v&&v.kind!==(kind||'p')){cancelAnimationFrame(v.raf);v=this.views[id]=null}if(!v){const cv=document.createElement('canvas');cv.className='mini3d';const gl=cv.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true});if(!gl)return false;gl.enable(gl.DEPTH_TEST);v=this.views[id]={cv,gl,r:SkinRenderer(gl,M.model),t:0,front,yaw:0,kind:kind||'p'}}
  host.innerHTML='';host.appendChild(v.cv);if(!v.drag){v.drag=1;let px=null;v.cv.addEventListener('pointerdown',e=>{px=e.clientX;v.spin=false});v.cv.addEventListener('pointermove',e=>{if(px==null)return;v.yaw+=(e.clientX-px)*.012;px=e.clientX});['pointerup','pointercancel','pointerleave'].forEach(k=>v.cv.addEventListener(k,()=>px=null))}v.front=front;v.on=true;this.loop(id);return true},
 loop(id){const v=this.views[id];if(!v||v.raf)return;let last=performance.now();const fr=t=>{v.raf=requestAnimationFrame(fr);if(!v.cv.isConnected||!v.cv.offsetParent){return}const dt=Math.min(.05,(t-last)/1000);last=t;
   const W=v.cv.clientWidth,H=v.cv.clientHeight,d=Math.min(2,devicePixelRatio||1);if(v.cv.width!==Math.round(W*d)){v.cv.width=Math.round(W*d);v.cv.height=Math.round(H*d)}const gl=v.gl;gl.viewport(0,0,v.cv.width,v.cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   v.t+=dt;if(v.kind==='fairy'){const sp=v.anim?v.anim():0;const eye=[0,.15,2.6],Mm=M4.ch(M4.T(0,Fairy3D.bob(v.t),0),M4.RY((v.yaw||0)+Math.sin(v.t*.7)*.25),M4.RX(.08));const V=M4.look(eye,[0,0,0],[0,1,0]),P=M4.persp(.55,W/H,.1,50);v.r.draw(M4.mul(P,V),Mm,eye,{fogK:0,flap:Fairy3D.flap(v.t,sp>1)});return}
   v.st=v.st||{};Player3D.step(v.st,v.anim?v.anim():0,dt);if(v.spin)v.yaw+=dt*.6;
   const eye=v.front?[0,1.05,3.3]:[0,1.55,-3.1],Mm=M4.ch(M4.RY(v.front?v.yaw:0),M4.S(1));const V=M4.look(eye,[0,.95,0],[0,1,0]),P=M4.persp(.62,W/H,.1,50);v.r.draw(M4.mul(P,V),Mm,eye,{fogK:0})};v.raf=requestAnimationFrame(fr)}};

// ---------- Bokeh: snapshots for portraits + live 3D spots ----------
let BOKEH_IMG=null,BOKEH_PF=null;
Fairy3D.snap=function(){try{const cv=document.createElement('canvas');cv.width=cv.height=320;const gl=cv.getContext('webgl',{alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:false});if(!gl)return;gl.enable(gl.DEPTH_TEST);const r=SkinRenderer(gl,this.model);
 const shot=(eye,tgt,fov,bg)=>{gl.viewport(0,0,320,320);gl.clearColor(...(bg||[0,0,0,0]));gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);r.draw(M4.mul(M4.persp(fov,1,.1,20),M4.look(eye,tgt,[0,1,0])),M4.ch(M4.RY(-.18),M4.RX(.05)),eye,{fogK:0,flap:.35,em:.12});return cv.toDataURL('image/png')};
 BOKEH_IMG=shot([0,.1,2.5],[0,0,0],.5);BOKEH_PF=shot([0,.2,1.55],[0,.12,0],.5,[1,.94,.77,1])}catch(e){console.warn(e)}};
{const _b=bokehSVG;bokehSVG=function(){return BOKEH_IMG?`<img class="bk3d" src="${BOKEH_IMG}" alt="Bokeh">`:_b()};const _n=npcSVG;npcSVG=function(id){return id==='bokeh'&&BOKEH_PF?`<img class="bk3d pfimg" src="${BOKEH_PF}" alt="Bokeh">`:_n(id)}}
function fairyInto(host,id){if(!host)return;if(Fairy3D.ready&&Mini3D.attach(host,id,true,'fairy')){host.classList.add('has3d')}else host.innerHTML=bokehSVG()}

