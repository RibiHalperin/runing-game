// REAL MAP: route on your real streets (OpenStreetMap, no key) + walk map drawing.
// Lines 2124-2240 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== REAL MAP: route around your real location (OpenStreetMap, no key) =====================
const WMap={data:null,route:null,
 err:'',
 getPos(ms=20000){return new Promise(res=>{if(!navigator.geolocation)return res(null);if(Walk.coords&&Date.now()-(Walk.coordsT||0)<60000)return res(Walk.coords);let done=false,best=null;
  const fin=c=>{if(done)return;done=true;clearTimeout(t);try{navigator.geolocation.clearWatch(wid)}catch(e){}res(c)};const t=setTimeout(()=>fin(best),ms);let wid;
  try{wid=navigator.geolocation.watchPosition(p=>{Sens.geo='ok';if(!best||p.coords.accuracy<best.accuracy)best=p.coords;if(p.coords.accuracy<60)fin(p.coords)},e=>{if(e&&e.code===1){Sens.geo='no';fin(null)}},{enableHighAccuracy:true,maximumAge:30000,timeout:ms})}catch(e){fin(null)}
  try{navigator.geolocation.getCurrentPosition(p=>{if(!best)best=p.coords;if(p.coords.accuracy<150)fin(p.coords)},()=>{},{enableHighAccuracy:false,maximumAge:120000,timeout:ms})}catch(e){}})},
 MIRRORS:['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter','https://overpass.private.coffee/api/interpreter','https://maps.mail.ru/osm/tools/overpass/api/interpreter'],
 async fetchOSM(lat,lon,R,full){const RB=Math.min(R,260);
  const q=`[out:json][timeout:25];(way["highway"~"^(footway|path|pedestrian|living_street|residential|service|unclassified|tertiary|secondary|primary|steps|track|cycleway)$"](around:${R},${lat},${lon});${full?`way["building"](around:${RB},${lat},${lon});`:''}way["leisure"~"^(park|garden|playground|pitch)$"](around:${R},${lat},${lon});way["natural"~"^(water|wood)$"](around:${R},${lat},${lon});node["amenity"~"^(school|cafe|bench|place_of_worship|library|fountain|post_box|kindergarten)$"](around:${R},${lat},${lon});node["highway"="bus_stop"](around:${R},${lat},${lon});node["leisure"="playground"](around:${R},${lat},${lon}););out body;>;out skel qt;`;
  // ask every mirror at once, take the first good answer
  const ctls=[];const one=url=>new Promise(async(res,rej)=>{const ctl=new AbortController();ctls.push(ctl);const t=setTimeout(()=>ctl.abort(),15000);
   try{const r=await fetch(url+'?data='+encodeURIComponent(q),{signal:ctl.signal});clearTimeout(t);if(!r.ok)return rej(new Error('server '+r.status));const js=await r.json();if(js&&js.elements&&js.elements.length)res(js);else rej(new Error('empty'))}catch(e){clearTimeout(t);rej(new Error(e.name==='AbortError'?'timeout':'blocked'))}});
  return new Promise((res,rej)=>{let left=this.MIRRORS.length,last='';this.MIRRORS.forEach(u=>one(u).then(js=>{ctls.forEach(c=>{try{c.abort()}catch(e){}});res(js)},e=>{last=e.message;if(--left===0)rej(new Error(last))}))})},
 // walking loop that follows real streets, from the free OSRM foot router (no key)
 async fetchLoop(lat,lon,goal){const k=Math.cos(lat*Math.PI/180)*111320;const ROUTERS=['https://routing.openstreetmap.de/routed-foot/route/v1/driving/','https://routing.openstreetmap.de/routed-foot/route/v1/foot/'];
  let r0=goal/(2*Math.PI)*.78;const th0=Math.random()*Math.PI*2;
  for(let attempt=0;attempt<3;attempt++){const cx=Math.cos(th0)*r0,cy=Math.sin(th0)*r0;const pts=[[0,0]];for(let i=1;i<4;i++){const a=th0+Math.PI+i*Math.PI/2;pts.push([cx+Math.cos(a)*r0,cy+Math.sin(a)*r0])}pts.push([0,0]);
   const coords=pts.map(([x,y])=>`${(lon+x/k).toFixed(6)},${(lat-y/110540).toFixed(6)}`).join(';');let js=null,err='';
   for(const base of ROUTERS){try{const ctl=new AbortController();const t=setTimeout(()=>ctl.abort(),12000);const r=await fetch(base+coords+'?overview=full&geometries=geojson',{signal:ctl.signal});clearTimeout(t);if(!r.ok){err='server '+r.status;continue}js=await r.json();if(js.code==='Ok'&&js.routes&&js.routes[0])break;js=null;err='no route'}catch(e){err=e.name==='AbortError'?'timeout':'blocked'}}
   if(!js)throw new Error(err||'router');const g=js.routes[0].geometry.coordinates.map(([lo,la])=>[(lo-lon)*k,-(la-lat)*110540]);const cum=[0];for(let i=1;i<g.length;i++)cum.push(cum[i-1]+Math.hypot(g[i][0]-g[i-1][0],g[i][1]-g[i-1][1]));const len=cum.at(-1);
   if(len>goal*.6&&len<goal*1.6||attempt===2)return{pts:g,cum,len};r0*=clamp(goal/len,.4,2.2)}},
 fakeRoute(goal){const n=64,pts=[];const r=goal/(2*Math.PI);for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;const w=1+.18*Math.sin(a*3)+.08*Math.cos(a*5);pts.push([Math.sin(a)*r*w,(1-Math.cos(a))*-r*w*.8])}const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));const k=goal/cum.at(-1);return{pts:pts.map(p=>[p[0]*k,p[1]*k]),cum:cum.map(c=>c*k),len:goal}},
 SAMPLE:{latitude:31.7808,longitude:35.2163,accuracy:10},
 async prepare(goal,opt={}){this.err='';this.diag={gps:'…',streets:'…',route:'…'};const say=t=>{const el=$('#wLoadTxt');if(el)el.innerHTML=t};
  try{say('Finding where you are…');const c=opt.coords||await this.getPos(15000);if(!c){this.diag.gps='✗';this.err=Sens.geo==='no'?'Location is blocked. Allow location for this site in the browser settings (lock icon → Permissions → Location).':"Couldn't get your location. Turn on Location in the phone settings, or try near a window.";return null}
   this.diag.gps='✓ ±'+Math.round(c.accuracy||0)+'m';const lat=c.latitude,lon=c.longitude;const R=Math.round(clamp(goal*.55,300,700));say('Loading your streets…<br><small>GPS '+this.diag.gps+'</small>');
   const k=Math.cos(lat*Math.PI/180)*111320,P=(la,lo)=>[(lo-lon)*k,-(la-lat)*110540];
   const osm=this.fetchOSM(lat,lon,R,true).then(js=>({js}),e=>({e})),loop=this.fetchLoop(lat,lon,goal).then(r=>({r}),e=>({e}));
   const A=await osm;let route=null;const roads=[],bld=[],green=[],water=[],pois=[];
   if(A.js){this.diag.streets='✓';const js=A.js;const nodes={};js.elements.forEach(e=>{if(e.type==='node')nodes[e.id]=e});const adj={};
    js.elements.forEach(e=>{if(e.type!=='way'||!e.nodes)return;const pts=e.nodes.map(id=>nodes[id]).filter(Boolean).map(n=>P(n.lat,n.lon));const tg=e.tags||{};
     if(tg.highway){roads.push({pts,w:/primary|secondary|tertiary/.test(tg.highway)?9:/residential|unclassified|living|service/.test(tg.highway)?6.5:3.5,name:tg.name});for(let i=0;i<e.nodes.length-1;i++){const a=e.nodes[i],b=e.nodes[i+1];if(!nodes[a]||!nodes[b])continue;const pa=P(nodes[a].lat,nodes[a].lon),pb=P(nodes[b].lat,nodes[b].lon),d=Math.hypot(pa[0]-pb[0],pa[1]-pb[1]);(adj[a]=adj[a]||[]).push([b,d]);(adj[b]=adj[b]||[]).push([a,d])}}
     else if(tg.building)bld.push(pts);else if(tg.natural==='water')water.push(pts);else green.push({pts,wood:tg.natural==='wood'||tg.landuse==='forest',play:tg.leisure==='playground',name:tg['name:en']||tg.name})});
    js.elements.forEach(e=>{if(e.type==='node'&&e.tags){const t=e.tags;const type=t.amenity==='kindergarten'?'school':t.amenity||(t.highway==='bus_stop'?'bus_stop':t.leisure==='playground'?'playground':null);if(type)pois.push({type,p:P(e.lat,e.lon),used:false,name:t['name:en']||t.name})}});
    green.forEach(g=>{if(g.pts.length){const c=g.pts.reduce((a,p)=>[a[0]+p[0]/g.pts.length,a[1]+p[1]/g.pts.length],[0,0]);pois.push({type:g.play?'playground':'park',p:c,used:false,name:g.name})}});
    water.forEach(w=>{if(w.pts.length)pois.push({type:'water',p:w.pts[0],used:false})});
    route=this.makeRoute(adj,nodes,P,goal)}else this.diag.streets='✗ '+A.e.message;
   if(!route){say('Planning a walking loop…<br><small>GPS '+this.diag.gps+' · streets '+this.diag.streets+'</small>');const B=await loop;if(B.r){route=B.r;this.diag.route='✓';if(!roads.length)roads.push({pts:B.r.pts,w:6})}else this.diag.route='✗ '+B.e.message}else this.diag.route='✓';
   if(!route){this.err='The free map servers did not answer. GPS '+this.diag.gps+' · streets '+this.diag.streets+' · route '+this.diag.route;return null}
   this.data={lat0:lat,lon0:lon,k,roads,bld,green,water,pois,P,tilesStrong:!A.js};this.route=route;this.tiles={};return this.data}catch(e){console.warn('map',e);this.err='Map error: '+(e.message||e);return null}},
 // real map tiles under the drawing (OpenStreetMap, no key)
 drawTiles(x,X,Y,alpha){const D=this.data;if(!D)return;const Z=17,n=2**Z,lat0=D.lat0,lon0=D.lon0,k=D.k;const toT=(la,lo)=>[(lo+180)/360*n,(1-Math.log(Math.tan(la*Math.PI/180)+1/Math.cos(la*Math.PI/180))/Math.PI)/2*n];
  const fromT=(tx,ty)=>{const lo=tx/n*360-180,la=Math.atan(Math.sinh(Math.PI*(1-2*ty/n)))*180/Math.PI;return[(lo-lon0)*k,-(la-lat0)*110540]};
  const z=1.55,cx=this.cam[0],cy=this.cam[1],hw=this.W/z/2+60,hh=this.H/z/2+60;const la=v=>lat0-v/110540,lo=v=>lon0+v/k;
  const a=toT(la(cy-hh),lo(cx-hw)),b=toT(la(cy+hh),lo(cx+hw));x.save();x.globalAlpha=alpha;try{x.filter='saturate(.75) sepia(.2) brightness(1.05)'}catch(e){}
  for(let tx=Math.floor(a[0]);tx<=Math.floor(b[0]);tx++)for(let ty=Math.floor(a[1]);ty<=Math.floor(b[1]);ty++){const key=tx+'_'+ty;let im=this.tiles[key];if(!im){im=this.tiles[key]=new Image();im.src=`https://tile.openstreetmap.org/${Z}/${tx}/${ty}.png`}
   if(im.complete&&im.naturalWidth){const p0=fromT(tx,ty),p1=fromT(tx+1,ty+1);x.drawImage(im,X(p0),Y(p0),X(p1)-X(p0)+.5,Y(p1)-Y(p0)+.5)}}
  x.restore();x.fillStyle='rgba(60,60,50,.6)';x.font='9px Rubik,sans-serif';x.textAlign='left';x.fillText('© OpenStreetMap',6,this.H-6)},
 // street name where you are (Nominatim reverse geocoding, no key, at most every 30s)
 async street(c){if(!c||Date.now()-(this.lastRev||0)<30000)return null;this.lastRev=Date.now();try{const r=await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${c.latitude}&lon=${c.longitude}&zoom=17&accept-language=en`);if(!r.ok)return null;const js=await r.json();const a=js.address||{};return{road:a.road||a.pedestrian||a.footway||null,area:a.neighbourhood||a.suburb||a.quarter||null,city:a.city||a.town||a.village||null}}catch(e){return null}},
 makeRoute(adj,nodes,P,goal){const ids=Object.keys(adj);if(ids.length<6)return null;let start=null,bd=1e9;ids.forEach(id=>{const p=P(nodes[id].lat,nodes[id].lon),d=Math.hypot(p[0],p[1]);if(d<bd){bd=d;start=id}});if(bd>400)return null;
  const dij=(src,pen)=>{const dist={},prev={},vis={};dist[src]=0;const Q=[[0,src]];while(Q.length){Q.sort((a,b)=>a[0]-b[0]);const[d,u]=Q.shift();if(vis[u])continue;vis[u]=1;for(const[v,w]of adj[u]||[]){const key=u<v?u+'_'+v:v+'_'+u;const nd=d+w*(pen&&pen[key]?6:1);if(dist[v]==null||nd<dist[v]){dist[v]=nd;prev[v]=u;Q.push([nd,v])}}if(Q.length>6000)Q.splice(3000)}return{dist,prev}};
  const path=(prev,a,b)=>{const out=[b];let c=b,g=0;while(c!==a&&prev[c]!=null&&g++<5000){c=prev[c];out.push(c)}return out.reverse()};
  const A=dij(start);let cand=Object.keys(A.dist).filter(id=>A.dist[id]>goal*.36&&A.dist[id]<goal*.52);if(!cand.length)cand=Object.keys(A.dist).filter(id=>A.dist[id]>goal*.2&&A.dist[id]<goal*.7);let tgt;
  if(cand.length)tgt=cand[Math.floor(Math.random()*cand.length)];else{tgt=Object.keys(A.dist).sort((a,b)=>A.dist[b]-A.dist[a])[0];if(!tgt||A.dist[tgt]<30)return null}
  const p1=path(A.prev,start,tgt);const pen={};for(let i=0;i<p1.length-1;i++){const u=p1[i],v=p1[i+1];pen[u<v?u+'_'+v:v+'_'+u]=1}
  const B=dij(tgt,pen);const p2=path(B.prev,tgt,start);const ids2=p1.concat(p2.slice(1));const pts=ids2.map(id=>P(nodes[id].lat,nodes[id].lon));
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return{pts,cum,len:cum.at(-1)}},
 at(f){const r=this.route;if(!r)return null;const L=f*r.len;let i=1;while(i<r.cum.length&&r.cum[i]<L)i++;if(i>=r.pts.length)return r.pts.at(-1);const a=r.pts[i-1],b=r.pts[i],t=(L-r.cum[i-1])/((r.cum[i]-r.cum[i-1])||1);return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]},
 me(c){const d=this.data;if(!d||!c)return null;return d.P(c.latitude,c.longitude)},
 // ---------- rendering (cozy illustrated map) ----------
 init(){this.cv=$('#wmap');this.x=this.cv.getContext('2d');this.cam=[0,0];this.trail=[]},
 resize(){const d=Math.min(2,devicePixelRatio||1);this.W=this.cv.clientWidth||innerWidth;this.H=this.cv.clientHeight||innerHeight;this.cv.width=Math.round(this.W*d);this.cv.height=Math.round(this.H*d);this.dpr=d},
 draw(me,heading,stations,si,t){const x=this.x,D=this.data;if(!D||!this.W)return;const z=1.55;x.setTransform(this.dpr,0,0,this.dpr,0,0);
  const tgt=me||[0,0];this.cam[0]+=(tgt[0]-this.cam[0])*.08;this.cam[1]+=(tgt[1]-this.cam[1])*.08;const ox=this.W/2-this.cam[0]*z,oy=this.H*.56-this.cam[1]*z;const X=p=>p[0]*z+ox,Y=p=>p[1]*z+oy;
  x.fillStyle='#a3d27f';x.fillRect(0,0,this.W,this.H);this.drawTiles(x,X,Y,D.tilesStrong?.9:.35);
  const poly=(pts,fill,stroke)=>{if(pts.length<3)return;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(X(p),Y(p)):x.moveTo(X(p),Y(p)));x.closePath();x.fillStyle=fill;x.fill();if(stroke){x.strokeStyle=stroke;x.lineWidth=1.5;x.stroke()}};
  if(!D.tilesStrong)D.green.forEach(g=>poly(g.pts,g.wood?'#6fa85a':g.play?'#b7df8f':'#8fc96a'));D.water.forEach(w=>poly(w.pts,'#7cc8e0','#5aaecb'));
  x.lineCap='round';x.lineJoin='round';
  D.roads.forEach(r=>{x.beginPath();r.pts.forEach((p,i)=>i?x.lineTo(X(p),Y(p)):x.moveTo(X(p),Y(p)));x.strokeStyle='#c9a86c';x.lineWidth=(r.w+2.5)*z*.55;x.stroke()});
  D.roads.forEach(r=>{x.beginPath();r.pts.forEach((p,i)=>i?x.lineTo(X(p),Y(p)):x.moveTo(X(p),Y(p)));x.strokeStyle='#efdcab';x.lineWidth=r.w*z*.55;x.stroke()});
  D.bld.forEach(b=>{if(b.length<3)return;x.save();x.translate(2,3);poly(b,'rgba(60,70,40,.18)');x.restore();poly(b,'#f6ecd6','#d3bf98')});
  // trees decoration on green areas
  if(!this.treesD){const RR=mulberry(5);this.treesD=[];D.green.forEach(g=>{if(g.pts.length<3)return;const xs=g.pts.map(p=>p[0]),ys=g.pts.map(p=>p[1]);const n=Math.min(10,Math.floor((Math.max(...xs)-Math.min(...xs))*(Math.max(...ys)-Math.min(...ys))/900));for(let i=0;i<n;i++)this.treesD.push([Math.min(...xs)+RR()*(Math.max(...xs)-Math.min(...xs)),Math.min(...ys)+RR()*(Math.max(...ys)-Math.min(...ys)),4+RR()*4])})}
  this.treesD.forEach(([a,b,r])=>{x.fillStyle='rgba(40,70,30,.25)';x.beginPath();x.ellipse(X([a,b])+2,Y([a,b])+3,r*z,r*z*.7,0,0,7);x.fill();x.fillStyle='#5f9e4f';x.beginPath();x.arc(X([a,b]),Y([a,b]),r*z,0,7);x.fill();x.fillStyle='#86c167';x.beginPath();x.arc(X([a,b])-r*z*.3,Y([a,b])-r*z*.3,r*z*.55,0,7);x.fill()});
  // route
  const R=this.route;if(R){x.beginPath();R.pts.forEach((p,i)=>i?x.lineTo(X(p),Y(p)):x.moveTo(X(p),Y(p)));x.strokeStyle='rgba(255,246,200,.9)';x.lineWidth=9;x.stroke();x.setLineDash([2,12]);x.lineDashOffset=-t*20;x.strokeStyle='#e8a33c';x.lineWidth=5;x.stroke();x.setLineDash([])}
  // trail
  if(me){const l=this.trail.at(-1);if(!l||Math.hypot(l[0]-me[0],l[1]-me[1])>4)this.trail.push(me.slice());}
  if(this.trail.length>1){x.beginPath();this.trail.forEach((p,i)=>i?x.lineTo(X(p),Y(p)):x.moveTo(X(p),Y(p)));x.strokeStyle='rgba(90,140,200,.55)';x.lineWidth=4;x.stroke()}
  // stations
  (stations||[]).forEach((s,i)=>{if(!s.p)return;const sx=X(s.p),sy=Y(s.p);const done=i<si,cur=i===si;const r=cur?13+Math.sin(t*4)*2.5:10;
   if(cur){const g=x.createRadialGradient(sx,sy,0,sx,sy,40);g.addColorStop(0,'rgba(255,240,170,.8)');g.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=g;x.fillRect(sx-40,sy-40,80,80)}
   x.fillStyle=done?'#8fd068':'#fffaf0';x.strokeStyle=done?'#4f8f45':'#e8a33c';x.lineWidth=3;x.beginPath();x.arc(sx,sy,r,0,7);x.fill();x.stroke();x.fillStyle=done?'#fff':'#a86f12';x.font='bold 13px Fredoka,Rubik,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(done?'✓':s.icon||'?',sx,sy+1)});
  if(R){const sx=X(R.pts[0]),sy=Y(R.pts[0]);x.fillStyle='#fffaf0';x.strokeStyle='#4f8f45';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(sx-16,sy-11,32,22,8):x.rect(sx-16,sy-11,32,22);x.fill();x.stroke();x.fillStyle='#4f8f45';x.font='bold 10px Rubik';x.fillText('HOME',sx,sy+1)}
  // me
  if(me){const px=X(me),py=Y(me);x.fillStyle='rgba(40,60,30,.25)';x.beginPath();x.ellipse(px,py+10,14,6,0,0,7);x.fill();
   if(heading!=null){x.save();x.translate(px,py);x.rotate(heading*Math.PI/180);const g=x.createLinearGradient(0,0,0,-60);g.addColorStop(0,'rgba(120,180,240,.45)');g.addColorStop(1,'rgba(120,180,240,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(-24,-60);x.lineTo(24,-60);x.closePath();x.fill();x.restore()}
   x.fillStyle='#fff';x.beginPath();x.arc(px,py,13,0,7);x.fill();const c=avCol(S.av||avDefault());x.fillStyle=c.coat;x.beginPath();x.arc(px,py,10,0,7);x.fill();x.fillStyle=c.skin;x.beginPath();x.arc(px,py-2,5.5,0,7);x.fill();x.fillStyle=c.hair;x.beginPath();x.arc(px,py-4,5.5,Math.PI,0);x.fill()}
  // vignette
  const vg=x.createRadialGradient(this.W/2,this.H/2,this.H*.35,this.W/2,this.H/2,this.H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(30,50,20,.28)');x.fillStyle=vg;x.fillRect(0,0,this.W,this.H)},
 // the overhead view in the game's own style: meadow, sandy path, bushes, stations. Not the real street map.
 drawToy(me,heading,stations,si,t,level){const zc=level>=3?level-3:null;if(zc!=null)level=zc>1.1?1:2;const x=this.x,R=this.route;if(!R||!this.W)return;const z=zc!=null?zc:level===1?1.6:.62;x.setTransform(this.dpr,0,0,this.dpr,0,0);
  let tgt=me||R.pts[0];if(zc!=null&&zc<.6&&this.bc&&!this.pan)tgt=this.bc;if(this.pan)tgt=[tgt[0]+this.pan[0],tgt[1]+this.pan[1]];this.cam[0]+=(tgt[0]-this.cam[0])*.1;this.cam[1]+=(tgt[1]-this.cam[1])*.1;const ox=this.W/2-this.cam[0]*z,oy=this.H*.55-this.cam[1]*z;const X=p=>p[0]*z+ox,Y=p=>p[1]*z+oy;
  const g=x.createLinearGradient(0,0,0,this.H);g.addColorStop(0,'#bfe39a');g.addColorStop(1,'#93cd6c');x.fillStyle=g;x.fillRect(0,0,this.W,this.H);
  if(!this.toyD){const RR=mulberry(9),b=R.pts.reduce((m,p)=>[Math.min(m[0],p[0]),Math.min(m[1],p[1]),Math.max(m[2],p[0]),Math.max(m[3],p[1])],[1e9,1e9,-1e9,-1e9]);this.toyD=[];
   for(let i=0;i<260;i++){const px=b[0]-160+RR()*(b[2]-b[0]+320),py=b[1]-160+RR()*(b[3]-b[1]+320);let near=1e9;for(let j=0;j<R.pts.length;j+=2)near=Math.min(near,Math.hypot(R.pts[j][0]-px,R.pts[j][1]-py));if(near<11)continue;this.toyD.push([px,py,RR()<.25?'f':RR()<.5?'b':'t',4+RR()*6,RR()])}}
  this.toyD.forEach(([a,b,k,r,c])=>{const sx=X([a,b]),sy=Y([a,b]),rr=r*z*(level===1?1:1.6);if(sx<-30||sy<-30||sx>this.W+30||sy>this.H+30)return;
   if(k==='f'){x.fillStyle=['#fff3b0','#ffc1d6','#ffffff'][Math.floor(c*3)];x.beginPath();x.arc(sx,sy,Math.max(1.6,rr*.3),0,7);x.fill();return}
   x.fillStyle='rgba(40,70,30,.22)';x.beginPath();x.ellipse(sx+2,sy+3,rr,rr*.7,0,0,7);x.fill();x.fillStyle=k==='t'?'#5f9e4f':'#79b85a';x.beginPath();x.arc(sx,sy,rr,0,7);x.fill();x.fillStyle=k==='t'?'#86c167':'#9ad27a';x.beginPath();x.arc(sx-rr*.3,sy-rr*.3,rr*.55,0,7);x.fill()});
  x.lineCap='round';x.lineJoin='round';const path=()=>{x.beginPath();R.pts.forEach((p,i)=>i?x.lineTo(X(p),Y(p)):x.moveTo(X(p),Y(p)))};
  path();x.strokeStyle='#c9a86c';x.lineWidth=Math.max(9,15*z);x.stroke();path();x.strokeStyle='#efdcab';x.lineWidth=Math.max(6,11*z);x.stroke();
  if(me){let L=0,best=0,bd=1e9;R.pts.forEach((p,i)=>{const d=Math.hypot(p[0]-me[0],p[1]-me[1]);if(d<bd){bd=d;best=i}});x.beginPath();for(let i=0;i<=best;i++){const p=R.pts[i];i?x.lineTo(X(p),Y(p)):x.moveTo(X(p),Y(p))}x.strokeStyle='rgba(232,163,60,.85)';x.lineWidth=Math.max(3,4*z);x.setLineDash([2,10]);x.lineDashOffset=-t*20;x.stroke();x.setLineDash([])}
  {const s=R.pts[0],sx=X(s),sy=Y(s);x.fillStyle='#fffaf0';x.strokeStyle='#4f8f45';x.lineWidth=3;x.beginPath();x.roundRect?x.roundRect(sx-20,sy-12,40,24,8):x.rect(sx-20,sy-12,40,24);x.fill();x.stroke();x.fillStyle='#4f8f45';x.font='bold 10px Rubik';x.textAlign='center';x.textBaseline='middle';x.fillText('START',sx,sy+1)}
  (stations||[]).forEach((s,i)=>{if(!s.p)return;const sx=X(s.p),sy=Y(s.p);const done=i<si,cur=i===si;const r=cur?14+Math.sin(t*4)*2.5:11;
   if(cur){const gg=x.createRadialGradient(sx,sy,0,sx,sy,44);gg.addColorStop(0,'rgba(255,240,170,.85)');gg.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=gg;x.fillRect(sx-44,sy-44,88,88)}
   x.fillStyle=done?'#8fd068':'#fffaf0';x.strokeStyle=done?'#4f8f45':'#e8a33c';x.lineWidth=3;x.beginPath();x.arc(sx,sy,r,0,7);x.fill();x.stroke();x.fillStyle=done?'#fff':'#a86f12';x.font='bold 13px Fredoka,Rubik,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(done?'✓':s.icon||'?',sx,sy+1)});
  if(me){const px=X(me),py=Y(me);if(heading!=null){x.save();x.translate(px,py);x.rotate(heading*Math.PI/180);const gg=x.createLinearGradient(0,0,0,-60);gg.addColorStop(0,'rgba(255,230,140,.6)');gg.addColorStop(1,'rgba(255,230,140,0)');x.fillStyle=gg;x.beginPath();x.moveTo(0,0);x.lineTo(-24,-60);x.lineTo(24,-60);x.closePath();x.fill();x.restore()}
   x.fillStyle='rgba(40,60,30,.25)';x.beginPath();x.ellipse(px,py+11,14,6,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(px,py,13,0,7);x.fill();const c=avCol(S.av||avDefault());x.fillStyle=c.coat;x.beginPath();x.arc(px,py,10,0,7);x.fill();x.fillStyle=c.skin;x.beginPath();x.arc(px,py-2,5.5,0,7);x.fill();x.fillStyle=c.hair;x.beginPath();x.arc(px,py-4,5.5,Math.PI,0);x.fill()}
  const vg=x.createRadialGradient(this.W/2,this.H/2,this.H*.35,this.W/2,this.H/2,this.H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(30,50,20,.22)');x.fillStyle=vg;x.fillRect(0,0,this.W,this.H)},
 nearPOI(me,r=38){if(!this.data||!me)return null;return this.data.pois.find(p=>!p.used&&Math.hypot(p.p[0]-me[0],p.p[1]-me[1])<r)}
};
// compass heading
const Head={v:null,attached:false,attach(){if(this.attached)return;this.attached=true;const h=e=>{let v=null;if(e.webkitCompassHeading!=null)v=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)v=360-e.alpha;else if(e.alpha!=null)v=360-e.alpha;if(v!=null){this.v=(v+360)%360}this.beta=e.beta;this.gamma=e.gamma};
 window.addEventListener('deviceorientationabsolute',h);window.addEventListener('deviceorientation',h)}};

