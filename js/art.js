// ART: all 2D drawings (SVG) made in code — landmarks, characters, items, icons, scenes, the valley map.
// Lines 963-1493 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== ART (all original, drawn in code) =====================
function mulberry(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const f1=v=>Math.round(v*10)/10;

const DEFS = `
<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#76bce3"/><stop offset=".55" stop-color="#cde8e6"/><stop offset="1" stop-color="#fbe7bc"/></linearGradient>
<linearGradient id="gSkyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa6d8"/><stop offset=".5" stop-color="#f1c3b0"/><stop offset="1" stop-color="#fde2a6"/></linearGradient>
<radialGradient id="gSun"><stop offset="0" stop-color="#fffbe6"/><stop offset=".25" stop-color="#ffefb0" stop-opacity=".9"/><stop offset="1" stop-color="#ffe9a3" stop-opacity="0"/></radialGradient>
<radialGradient id="lA" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#c6e78c"/><stop offset=".45" stop-color="#78b459"/><stop offset="1" stop-color="#3b7340"/></radialGradient>
<radialGradient id="lB" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#afe0a0"/><stop offset=".5" stop-color="#4f9a5f"/><stop offset="1" stop-color="#28583f"/></radialGradient>
<radialGradient id="lC" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#e8e992"/><stop offset=".5" stop-color="#9cbf52"/><stop offset="1" stop-color="#557f33"/></radialGradient>
<linearGradient id="gPine" x1="0" x2="1"><stop offset="0" stop-color="#6aa86c"/><stop offset=".5" stop-color="#3a7350"/><stop offset="1" stop-color="#22483a"/></linearGradient>
<linearGradient id="gWall" x1="0" x2="1"><stop offset="0" stop-color="#fff5de"/><stop offset="1" stop-color="#ddc9a2"/></linearGradient>
<linearGradient id="gStone" x1="0" x2="1"><stop offset="0" stop-color="#f3e9d2"/><stop offset="1" stop-color="#c3b190"/></linearGradient>
<linearGradient id="gRoofR" x1="0" x2="1"><stop offset="0" stop-color="#e8806000"/><stop offset="0" stop-color="#e57d5d"/><stop offset="1" stop-color="#a3443a"/></linearGradient>
<linearGradient id="gRoofO" x1="0" x2="1"><stop offset="0" stop-color="#f7ab5c"/><stop offset="1" stop-color="#c4602c"/></linearGradient>
<linearGradient id="gRoofB" x1="0" x2="1"><stop offset="0" stop-color="#86aedc"/><stop offset="1" stop-color="#46699f"/></linearGradient>
<linearGradient id="gWood" x1="0" x2="1"><stop offset="0" stop-color="#b98a5c"/><stop offset="1" stop-color="#7c5236"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a3dcee"/><stop offset="1" stop-color="#3a95c2"/></linearGradient>
<linearGradient id="gPond" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93e2d2"/><stop offset="1" stop-color="#2c8a86"/></linearGradient>
<linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f8fc4"/><stop offset="1" stop-color="#8fd6e4"/></linearGradient>
<linearGradient id="gMap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd27a"/><stop offset=".5" stop-color="#86c167"/><stop offset="1" stop-color="#a5d47c"/></linearGradient>
<linearGradient id="gWheat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe484"/><stop offset="1" stop-color="#e2a536"/></linearGradient>
<linearGradient id="gRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".6"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient>
<linearGradient id="gBeam" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#fff3b0" stop-opacity=".85"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></linearGradient>
<linearGradient id="gFog" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f6f0e0" stop-opacity="0"/><stop offset=".18" stop-color="#f6f0e0" stop-opacity=".62"/><stop offset="1" stop-color="#f6f0e0" stop-opacity=".82"/></linearGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#fff6c4" stop-opacity="1"/><stop offset=".35" stop-color="#ffd970" stop-opacity=".55"/><stop offset="1" stop-color="#ffd970" stop-opacity="0"/></radialGradient>
<radialGradient id="gWarm"><stop offset="0" stop-color="#fff0b0"/><stop offset="1" stop-color="#f4b850"/></radialGradient>
<linearGradient id="gCoat" x1="0" x2="1"><stop offset="0" stop-color="#f8cf62"/><stop offset=".6" stop-color="#e9ac3c"/><stop offset="1" stop-color="#c98a26"/></linearGradient>
<linearGradient id="gHair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a65f3a"/><stop offset="1" stop-color="#5a2d1b"/></linearGradient>
<linearGradient id="gSkin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbd8b8"/><stop offset="1" stop-color="#eab48f"/></linearGradient>
<linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0a8"/><stop offset=".5" stop-color="#f2bf4f"/><stop offset="1" stop-color="#c98a26"/></linearGradient>
<filter id="fGrey" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="saturate" values="0.06"/><feComponentTransfer><feFuncR type="linear" slope=".85" intercept=".1"/><feFuncG type="linear" slope=".85" intercept=".1"/><feFuncB type="linear" slope=".85" intercept=".11"/></feComponentTransfer></filter>
<filter id="fSoft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="fBlur2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.6"/></filter>
`;

// ---------- vegetation ----------
function tree(x,y,s,k='A'){return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s*100)/100})"><ellipse cy="2" rx="24" ry="6" fill="rgba(30,55,25,.28)"/><path d="M-4 0Q-2-18-5-32L5-32Q2-18 4 0Z" fill="#74502f"/><circle cx="-13" cy="-36" r="15" fill="url(#l${k})"/><circle cx="13" cy="-38" r="16" fill="url(#l${k})"/><circle cx="0" cy="-54" r="19" fill="url(#l${k})"/><circle cx="-7" cy="-61" r="7" fill="#fffde0" opacity=".22"/><circle cx="-16" cy="-41" r="4" fill="#fffde0" opacity=".16"/></g>`}
function pine(x,y,s){return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s*100)/100})"><ellipse cy="2" rx="18" ry="5" fill="rgba(30,55,25,.28)"/><rect x="-3" y="-12" width="6" height="13" fill="#6b4a2c"/><path d="M-20-10L0-44L20-10Z" fill="url(#gPine)"/><path d="M-16-28L0-60L16-28Z" fill="url(#gPine)"/><path d="M-11-46L0-74L11-46Z" fill="url(#gPine)"/><path d="M0-74L-11-46L-4-48Z M0-60L-16-28L-7-31Z M0-44L-20-10L-9-13Z" fill="#a6d79a" opacity=".35"/></g>`}
function bush(x,y,s,fl='#f6a6c1'){return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s*100)/100})"><ellipse cy="1" rx="20" ry="4" fill="rgba(30,55,25,.25)"/><circle cx="-10" cy="-7" r="9" fill="url(#lA)"/><circle cx="8" cy="-8" r="10" fill="url(#lA)"/><circle cx="0" cy="-13" r="10" fill="url(#lA)"/><circle cx="-6" cy="-14" r="2.4" fill="${fl}"/><circle cx="6" cy="-10" r="2.2" fill="${fl}"/><circle cx="-12" cy="-6" r="2" fill="#fff"/><circle cx="10" cy="-15" r="2" fill="#fff6c8"/></g>`}
function flowers(x,y,R){let s='';for(let i=0;i<5;i++){const a=x+(R()-.5)*20,b=y+(R()-.5)*8;const c=['#f6a6c1','#fff','#ffd65a','#c4b2f2','#f48c7a'][Math.floor(R()*5)];s+=`<path d="M${f1(a)} ${f1(b)}v-6" stroke="#4f8f45" stroke-width="1.2"/><circle cx="${f1(a)}" cy="${f1(b-7)}" r="2.2" fill="${c}"/>`}return s}
function fireflies(n,w,h,R,x0=0,y0=0){let s='';for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h,d=(2+R()*3).toFixed(1);s+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(1.2+R()*1.6)}" fill="#fff4b0"><animate attributeName="opacity" values="0;1;0" dur="${d}s" begin="${(R()*3).toFixed(1)}s" repeatCount="indefinite"/><animate attributeName="cy" values="${f1(y)};${f1(y-8-R()*10)};${f1(y)}" dur="${(d*2).toFixed(1)}s" repeatCount="indefinite"/></circle>`}return s}
function cloud(x,y,s,dur){return `<g opacity=".92"><g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="12" fill="#fff"/><circle cx="-14" cy="-6" r="13" fill="#fff"/><circle cx="6" cy="-12" r="17" fill="#fff"/><circle cx="22" cy="-4" r="11" fill="#fff"/><ellipse cx="0" cy="4" rx="32" ry="5" fill="#dfeef2"/></g><animateTransform attributeName="transform" type="translate" values="0 0;40 0;0 0" dur="${dur}s" repeatCount="indefinite"/></g>`}

// ---------- landmarks (origin = bottom centre) ----------
const LM = {
  bakery:()=>{let st='';for(let i=0;i<8;i++){const c=i%2?'#fff4e6':'#d8463a';st+=`<rect x="${-44+i*11}" y="-52" width="11" height="13" fill="${c}"/><circle cx="${-38.5+i*11}" cy="-39" r="5.5" fill="${c}"/>`}
    return `<ellipse cy="3" rx="56" ry="9" fill="rgba(40,50,20,.25)"/>
    <rect x="20" y="-108" width="12" height="30" fill="#8b5a45"/><rect x="18" y="-112" width="16" height="6" rx="2" fill="#6d4433"/>
    <g fill="#fff">${[0,1.4,2.8].map(b=>`<circle cx="26" cy="-118" r="5" opacity="0"><animate attributeName="cy" values="-116;-160" dur="4.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".85;0" dur="4.2s" begin="${b}s" repeatCount="indefinite"/><animate attributeName="r" values="4;13" dur="4.2s" begin="${b}s" repeatCount="indefinite"/></circle>`).join('')}</g>
    <rect x="-40" y="-64" width="80" height="64" fill="url(#gWall)"/>
    <path d="M-40-30h80M-40-64h80" stroke="#b08a62" stroke-width="2.5"/>
    <path d="M-52-60L0-116L52-60Z" fill="url(#gRoofR)"/><path d="M-52-60L0-116L0-60Z" fill="#fff" opacity=".13"/>
    <path d="M-40-72h80M-30-84h60M-19-96h38M-9-106h18" stroke="rgba(90,30,20,.32)" stroke-width="2"/>
    <circle cx="0" cy="-80" r="8" fill="#ffd98a" stroke="#7a4b32" stroke-width="3"/><path d="M-8-80h16M0-88v16" stroke="#7a4b32" stroke-width="1.5"/>
    ${st}
    <path d="M-10 0v-24a10 10 0 0 1 20 0V0Z" fill="#7a4b32"/><circle cx="6" cy="-11" r="1.7" fill="#f2c45a"/>
    <rect x="-35" y="-27" width="18" height="15" rx="3" fill="#ffe3a0" stroke="#7a4b32" stroke-width="2.5"/><rect x="17" y="-27" width="18" height="15" rx="3" fill="#ffe3a0" stroke="#7a4b32" stroke-width="2.5"/>
    <rect x="-37" y="-12" width="22" height="5" rx="2" fill="#8b5a45"/><rect x="15" y="-12" width="22" height="5" rx="2" fill="#8b5a45"/>
    <circle cx="-32" cy="-13" r="2.6" fill="#e0533f"/><circle cx="-26" cy="-14" r="2.6" fill="#f6a6c1"/><circle cx="-20" cy="-13" r="2.6" fill="#e0533f"/><circle cx="20" cy="-13" r="2.6" fill="#f6a6c1"/><circle cx="26" cy="-14" r="2.6" fill="#e0533f"/><circle cx="32" cy="-13" r="2.6" fill="#fff"/>
    <path d="M40-48h14" stroke="#6d4433" stroke-width="2.5"/><path d="M50-48v5" stroke="#6d4433" stroke-width="1.5"/><circle cx="50" cy="-35" r="9" fill="#f6e5bf" stroke="#7a4b32" stroke-width="2"/><ellipse cx="50" cy="-35" rx="5.5" ry="3.2" fill="#d7964a"/><path d="M47-36l1.5 1.5M50-37l1.5 1.5M53-36l1 1" stroke="#a96a2c" stroke-width="1"/>`},

  bridge:()=>{const P=t=>[(1-t)*(1-t)*-64+t*t*64,(1-t)*(1-t)*-6+2*(1-t)*t*-48+t*t*-6];let posts='',rail='M',pl='';
    for(let i=0;i<=8;i++){const [x,y]=P(i/8);posts+=`<path d="M${f1(x)} ${f1(y)}v-17" stroke="#6d4630" stroke-width="3.2" stroke-linecap="round"/>`;rail+=`${i?'L':''}${f1(x)} ${f1(y-17)}`}
    return `<path d="M-90-6Q-40 10 0 2T90-4L90 18Q40 26 0 22T-90 18Z" fill="url(#gWater)"/>
    <path d="M-70 6q10-3 20 0M-20 12q10-3 20 0M30 8q10-3 20 0M-50 16q8-2 16 0M10 18q8-2 16 0" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"><animate attributeName="opacity" values=".3;.9;.3" dur="3s" repeatCount="indefinite"/></path>
    <path d="M-86-2q-4-18 2-24M-80 0q2-16 8-22M80-2q4-18-2-24M74 0q-2-14-8-20" stroke="#5f9a4a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M-52 0Q0-36 52 0" stroke="#5d3b28" stroke-width="5" fill="none"/>
    <path d="M-64-6Q0-90 64-6" stroke="url(#gWood)" stroke-width="11" fill="none" stroke-linecap="round" transform="translate(0 0)"/>
    <path d="M-64-6Q0-90 64-6" stroke="#d6a875" stroke-width="5" fill="none" stroke-dasharray="5 3" opacity=".6"/>
    ${posts}<path d="${rail}" stroke="#7c5236" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M-20-54l8 4-8 4z" fill="#3f86c9"/><path d="M24-54l8 4-8 4z" fill="#5fa3dc"/><path d="M-20-54v12M24-54v12" stroke="#6d4630" stroke-width="1.5"/>
    <circle cx="0" cy="-70" r="4" fill="#ffd980"/><circle cx="0" cy="-70" r="9" fill="url(#gGlow)"/>`},

  mill:()=>{let blades='';for(let k=0;k<4;k++)blades+=`<g transform="rotate(${k*90})"><rect x="-2" y="-72" width="4" height="66" fill="#7c5236"/><rect x="2" y="-70" width="13" height="56" fill="#f6ead0" stroke="#8b5a45" stroke-width="1.6"/><path d="M2-56h13M2-42h13M2-28h13M8.5-70v56" stroke="#8b5a45" stroke-width="1"/></g>`;
    let wheat='';const R=mulberry(11);for(let i=0;i<46;i++){const x=(R()-.5)*130,y=(R()-.5)*22;wheat+=`<path d="M${f1(x)} ${f1(y+4)}l${f1((R()-.5)*3)}-9" stroke="#c48a2a" stroke-width="1.3"/>`}
    return `<ellipse cx="0" cy="2" rx="74" ry="17" fill="url(#gWheat)"/>${wheat}
    <path d="M-25 0L-16-100L16-100L25 0Z" fill="url(#gStone)"/><path d="M-25 0L-16-100L0-100L0 0Z" fill="#fff" opacity=".12"/>
    <path d="M-22-30h44M-20-60h40M-18-84h36" stroke="rgba(120,95,60,.28)" stroke-width="2"/>
    <path d="M-7 0v-18a7 7 0 0 1 14 0V0Z" fill="#7a4b32"/><rect x="-5" y="-62" width="10" height="13" rx="5" fill="#ffe3a0" stroke="#7a4b32" stroke-width="2"/>
    <path d="M-23-98Q0-132 23-98Z" fill="#8b5a45"/><path d="M-23-98Q0-132 0-98Z" fill="#fff" opacity=".12"/>
    <g transform="translate(0 -104)"><g>${blades}<circle r="6" fill="#6d4433"/><circle r="2.5" fill="#d9b27a"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="16s" repeatCount="indefinite"/></g></g>`},

  green:()=>{let fl='';const R=mulberry(5);for(let i=0;i<26;i++){const a=R()*Math.PI,r=R()*36;const x=Math.cos(a)*r*1.05,y=-12-Math.sin(a)*r*.95;fl+=`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(2.5+R()*3)}" fill="${['#f08bb3','#f6b6cf','#d95b8e','#fff'][Math.floor(R()*4)]}"/>`}
    let leaves='';for(let i=0;i<14;i++){const x=(R()-.5)*70,y=-12-R()*26;leaves+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="5" ry="3" fill="#5fa055" transform="rotate(${f1(R()*180)} ${f1(x)} ${f1(y)})"/>`}
    return `<ellipse cy="3" rx="58" ry="9" fill="rgba(40,50,20,.25)"/>${bush(-56,2,1.1,'#f08bb3')}${bush(56,2,1.15,'#f6b6cf')}
    <rect x="-48" y="-14" width="96" height="14" rx="3" fill="url(#gStone)"/>
    <g>${leaves}${fl}</g>
    <path d="M-46-14A46 54 0 0 1 46-14Z" fill="#cdeef2" opacity=".5" stroke="#fbf6ea" stroke-width="3.2"/>
    <path d="M-23-14Q-26-52 0-68M23-14Q26-52 0-68M0-14V-68M-46-14h92M-42-36Q0-46 42-36" stroke="#fbf6ea" stroke-width="2.2" fill="none"/>
    <path d="M-36-30Q-30-56-6-64" stroke="#fff" stroke-width="4" fill="none" opacity=".55" stroke-linecap="round"/>
    <circle cy="-71" r="4.5" fill="url(#gGold)"/>`},

  pond:()=>{const head=(x,s,d)=>`<g transform="translate(${x} -6) scale(${s})"><path d="M-14 4V-40Q-14-58 0-58Q14-58 14-40V4Z" fill="#bcb6a5"/><path d="M-14 4V-40Q-14-58 0-58L0 4Z" fill="#fff" opacity=".14"/><path d="M-15-40Q-15-62 0-62Q15-62 15-40Q8-46 3-42Q-4-48-8-42Q-12-46-15-40Z" fill="#7cc05a"/><path d="M-9-31q3 2.5 6 0M3-31q3 2.5 6 0" stroke="#6b6555" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M0-28v8M-5-12q5 3 10 0" stroke="#8a8474" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-12-40q-1 8 1 12M11-42q2 6 0 10" stroke="#6aae4c" stroke-width="3" stroke-linecap="round"/>${d?`<path d="M-4-60q-6-10 2-14q2 8-2 14Z" fill="#9fd07a"/>`:''}</g>`;
    return `<ellipse cy="-4" rx="72" ry="22" fill="url(#gPond)"/><ellipse cy="-10" rx="52" ry="10" fill="#c9f2ea" opacity=".35"/>
    ${[-62,-40,40,62,-70,70].map((x,i)=>`<ellipse cx="${x}" cy="${i>3?-8:6}" rx="10" ry="6" fill="#a9a393"/>`).join('')}
    ${head(-34,.78,0)}${head(0,1,1)}${head(34,.8,0)}
    <ellipse cx="-50" cy="0" rx="9" ry="3.5" fill="#5fa055"/><ellipse cx="48" cy="4" rx="8" ry="3" fill="#5fa055"/><circle cx="48" cy="2" r="2.6" fill="#f6a6c1"/>
    ${fireflies(7,140,60,mulberry(3),-70,-70)}`},

  clock:()=>`<ellipse cy="3" rx="44" ry="8" fill="rgba(40,50,20,.25)"/>
    <rect x="-22" y="-124" width="44" height="124" fill="url(#gStone)"/><rect x="-22" y="-124" width="22" height="124" fill="#fff" opacity=".1"/>
    <path d="M-22-40h44M-22-80h44" stroke="rgba(120,95,60,.28)" stroke-width="2"/>
    <path d="M-30-122L0-182L30-122Z" fill="url(#gRoofO)"/><path d="M-30-122L0-182L0-122Z" fill="#fff" opacity=".14"/>
    <path d="M0-182v-14" stroke="#6d4433" stroke-width="2"/><path d="M0-196l14 4-14 4z" fill="#ee8a33"><animate attributeName="d" values="M0-196l14 4-14 4z;M0-196l12 6-12 2z;M0-196l14 4-14 4z" dur="2s" repeatCount="indefinite"/></path>
    <circle cx="0" cy="-98" r="14" fill="#fffaf0" stroke="#8b5a45" stroke-width="3"/>
    <path d="M0-98v-9" stroke="#3a3226" stroke-width="2.2" stroke-linecap="round"/><path d="M0-98h7" stroke="#3a3226" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 0 -98" to="360 0 -98" dur="20s" repeatCount="indefinite"/></path>
    <path d="M-8 0v-18a8 8 0 0 1 16 0V0Z" fill="#7a4b32"/>
    <path d="M-6-58v-10a6 6 0 0 1 12 0v10Z" fill="#ffe3a0" stroke="#7a4b32" stroke-width="2"/>
    <path d="M-22-74h10v28l-5-5-5 5ZM12-74h10v28l-5-5-5 5Z" fill="#ee8a33"/>
    ${[[-26,-6],[-27,-20],[-24,-32],[-28,-46],[-25,-58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="url(#lA)"/>`).join('')}`,

  light:(on)=>`<path d="M-80 6Q-70-24-40-28L40-28Q70-24 80 6Z" fill="#9c8f78"/><path d="M-70-14Q-60-30-40-30L40-30Q60-30 72-14Q40-22 0-20Q-40-24-70-14Z" fill="#7fbf5a"/>
    ${on?`<g><path d="M0-150L-190-196L-190-104Z" fill="url(#gBeam)" opacity=".75"/><animateTransform attributeName="transform" type="rotate" values="0 0 -150;30 0 -150;0 0 -150" dur="6s" repeatCount="indefinite"/></g><circle cy="-150" r="40" fill="url(#gGlow)"/>`:''}
    <path d="M-19-26L-12-134L12-134L19-26Z" fill="#fbf7ee"/><path d="M-19-26L-12-134L0-134L0-26Z" fill="#fff" opacity=".5"/>
    <path d="M-17.4-50L-16-72L16-72L17.4-50Z M-14.6-92L-13.6-110L13.6-110L14.6-92Z" fill="#e0533f" opacity=".82"/>
    <path d="M-6-26v-16a6 6 0 0 1 12 0v16Z" fill="#7a4b32"/>
    <rect x="-20" y="-140" width="40" height="6" rx="2" fill="#4a4540"/>
    <rect x="-11" y="-162" width="22" height="22" rx="3" fill="${on?'#fff3b0':'#7d8a90'}" stroke="#4a4540" stroke-width="2.5"/>
    <path d="M-14-162Q0-182 14-162Z" fill="#4a4540"/><circle cy="-180" r="2.5" fill="#4a4540"/>`
};
function landmark(key,x,y,s,on){return `<g transform="translate(${x} ${y}) scale(${s})">${LM[key](!!on)}</g>`}

// ---------- girl (original character: chestnut braid, mustard raincoat) ----------
function girlBack(w={}){return `<svg class="girl gb" viewBox="-70 -232 140 242" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="0" cy="4" rx="30" ry="7" fill="rgba(20,30,15,.3)"/>
 <g transform="translate(-9 -62)"><g class="lg l"><rect x="-6" y="0" width="12" height="46" rx="5.5" fill="#5b4a3f"/><path d="M-8 34h16v14q0 5-5 5H-4q-4 0-4-5Z" fill="#4f8a55"/><path d="M-8 40h16" stroke="#3d6e44" stroke-width="2"/></g></g>
 <g transform="translate(9 -62)"><g class="lg r"><rect x="-6" y="0" width="12" height="46" rx="5.5" fill="#5b4a3f"/><path d="M-8 34h16v14q0 5-5 5H-4q-4 0-4-5Z" fill="#4f8a55"/><path d="M-8 40h16" stroke="#3d6e44" stroke-width="2"/></g></g>
 <g class="body">
  <g transform="translate(-25 -124)"><g class="arm l"><path d="M0 0Q-9 22-6 44" stroke="#e2a33a" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="-6" cy="48" r="6" fill="url(#gSkin)"/></g></g>
  <g transform="translate(25 -124)"><g class="arm r"><path d="M0 0Q9 22 6 44" stroke="#d99a2e" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="6" cy="48" r="6" fill="url(#gSkin)"/></g></g>
  <path d="M-31-58Q-35-110-23-130L23-130Q35-110 31-58Q0-50-31-58Z" fill="url(#gCoat)"/>
  <path d="M0-128V-56" stroke="rgba(140,90,20,.35)" stroke-width="2"/>
  <path d="M-31-60Q0-52 31-60" stroke="rgba(140,90,20,.4)" stroke-width="3" fill="none"/>
  <path d="M-19-132Q0-118 19-132Q16-114 0-110Q-16-114-19-132Z" fill="#fbe08a"/>
  <path d="M22-128L-24-74" stroke="#7a4b2c" stroke-width="4"/>
  <path d="M-36-84h22a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3h-19a3 3 0 0 1-3-3Z" fill="#9a6a42"/><path d="M-36-84h22v10q-11 4-22 0Z" fill="#b5804f"/><circle cx="-25" cy="-74" r="2" fill="#f2c45a"/>
  ${w.scarf?`<path d="M-20-134Q0-122 20-134Q22-126 18-122Q0-114-18-122Q-22-126-20-134Z" fill="#d8463a"/><path d="M6-122l4 30l-9-2l-1-28Z" fill="#c03a30"/><path d="M3-100h6" stroke="#fff" stroke-width="1.5" opacity=".6"/>`:''}
  <circle cx="-26" cy="-160" r="5" fill="#eab48f"/><circle cx="26" cy="-160" r="5" fill="#eab48f"/>
  <circle cx="0" cy="-162" r="26" fill="url(#gHair)"/>
  <path d="M-18-178Q-4-190 12-182" stroke="#c07a4c" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
  <path d="M-6-150Q0-140 6-150" stroke="#4a2516" stroke-width="2" fill="none"/>
  <g transform="translate(0 -146)"><g class="braid">${[0,9,18,27,36].map((y,i)=>`<ellipse cx="${i%2?1.5:-1.5}" cy="${y+6}" rx="${7-i*.6}" ry="6" fill="url(#gHair)" stroke="#4a2516" stroke-width=".8"/>`).join('')}<circle cx="0" cy="49" r="3.5" fill="#f2bf4f"/><path d="M-3 52q3 8 6 0" fill="#8a4a2c"/>${w.flower?`<g transform="translate(9 4)">${[0,72,144,216,288].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*4)}" cy="${f1(Math.sin(a*Math.PI/180)*4)}" r="3.4" fill="#f39abd"/>`).join('')}<circle r="2.4" fill="#ffd65a"/></g>`:''}</g></g>
  ${w.hat?`<ellipse cx="0" cy="-176" rx="44" ry="11" fill="#e8c674"/><ellipse cx="0" cy="-178" rx="40" ry="8" fill="#f2d68a"/><path d="M-22-178Q-22-204 0-204Q22-204 22-178Z" fill="#f3dc95"/><path d="M-22-184h44v6h-44Z" fill="#e0533f"/>`:''}
 </g>
</svg>`}

function girlFront(w={}){return `<svg class="girl gf" viewBox="-70 -232 140 242" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="0" cy="4" rx="30" ry="7" fill="rgba(20,30,15,.28)"/>
 <rect x="-15" y="-62" width="11" height="50" rx="5" fill="#5b4a3f"/><rect x="4" y="-62" width="11" height="50" rx="5" fill="#5b4a3f"/>
 <path d="M-18-20h15v16q0 5-5 5h-12q-3 0-3-4Z" fill="#4f8a55"/><path d="M3-20h15v17q0 4-3 4H3q-5 0-5-5Z" fill="#4f8a55"/>
 <g class="idle">
 <path d="M-26-122Q-38-100-35-78" stroke="#e2a33a" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="-35" cy="-74" r="6" fill="url(#gSkin)"/>
 <path d="M26-122Q36-104 22-92" stroke="#d99a2e" stroke-width="13" fill="none" stroke-linecap="round"/>
 <path d="M-32-58Q-36-110-23-130L23-130Q36-110 32-58Q0-50-32-58Z" fill="url(#gCoat)"/>
 <path d="M3-128V-56" stroke="rgba(140,90,20,.4)" stroke-width="2"/>
 ${[-116,-100,-84].map(y=>`<circle cx="8" cy="${y}" r="2.3" fill="#8a5a2a"/>`).join('')}
 <path d="M-22-130L-4-118L-8-108Z" fill="#fbe08a"/><path d="M22-130L4-118L8-108Z" fill="#fbe08a"/>
 <path d="M-22-74h14M12-74h14" stroke="rgba(140,90,20,.45)" stroke-width="2.5" stroke-linecap="round"/>
 <path d="M-18-128L-6-106M18-128L6-106" stroke="#6d4433" stroke-width="3"/>
 <rect x="-16" y="-110" width="32" height="21" rx="5" fill="#3d3a40"/><rect x="-16" y="-110" width="32" height="6" rx="3" fill="#56525a"/><rect x="5" y="-114" width="8" height="5" rx="1.5" fill="#3d3a40"/>
 <circle cx="0" cy="-99" r="8" fill="#26242a" stroke="#c9c6cf" stroke-width="2"/><circle cx="0" cy="-99" r="4" fill="#4a5a7a"/><circle cx="-2" cy="-101" r="1.6" fill="#fff"/><circle cx="-11" cy="-106" r="1.6" fill="#e0533f"/>
 <circle cx="22" cy="-90" r="6" fill="url(#gSkin)"/>
 ${w.scarf?`<path d="M-20-134Q0-122 20-134Q22-126 18-122Q0-114-18-122Q-22-126-20-134Z" fill="#d8463a"/><path d="M-12-122l-3 26l9 0l2-26Z" fill="#c03a30"/>`:''}
 <rect x="-5" y="-140" width="10" height="12" fill="#eab48f"/>
 <path d="M-30-160Q-32-198 0-198Q32-198 30-160L28-140Q0-150-28-140Z" fill="url(#gHair)"/>
 <circle cx="-26" cy="-160" r="5" fill="#eab48f"/><circle cx="26" cy="-160" r="5" fill="#eab48f"/>
 <circle cx="0" cy="-162" r="25" fill="url(#gSkin)"/>
 <path d="M-27-166Q-26-194 0-192Q26-194 27-166Q18-178 10-172Q2-182-6-172Q-16-180-27-166Z" fill="url(#gHair)"/>
 <g class="blink"><ellipse cx="-9" cy="-159" rx="3.3" ry="4.4" fill="#2e2622"/><ellipse cx="9" cy="-159" rx="3.3" ry="4.4" fill="#2e2622"/><circle cx="-8" cy="-161" r="1.3" fill="#fff"/><circle cx="10" cy="-161" r="1.3" fill="#fff"/></g>
 <path d="M-13-167q4-2.5 8 0M5-167q4-2.5 8 0" stroke="#6b3a26" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 <circle cx="-16" cy="-150" r="4.5" fill="#f3998a" opacity=".5"/><circle cx="16" cy="-150" r="4.5" fill="#f3998a" opacity=".5"/>
 <circle cx="-13" cy="-152" r=".9" fill="#b8765a"/><circle cx="-17" cy="-154" r=".9" fill="#b8765a"/><circle cx="14" cy="-152" r=".9" fill="#b8765a"/><circle cx="18" cy="-154" r=".9" fill="#b8765a"/>
 <path d="M-5-147Q0-142 5-147" stroke="#8a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>
 ${w.glasses?`<circle cx="-9" cy="-159" r="7.5" fill="rgba(255,255,255,.15)" stroke="#6d4433" stroke-width="1.8"/><circle cx="9" cy="-159" r="7.5" fill="rgba(255,255,255,.15)" stroke="#6d4433" stroke-width="1.8"/><path d="M-1.5-160h3" stroke="#6d4433" stroke-width="1.8"/>`:''}
 <g>${[0,9,18,27,36].map((y,i)=>`<ellipse cx="${24+i*1.6}" cy="${-150+y}" rx="${7-i*.6}" ry="6" fill="url(#gHair)" stroke="#4a2516" stroke-width=".8"/>`).join('')}<circle cx="32" cy="-108" r="3.5" fill="#f2bf4f"/></g>
 ${w.flower?`<g transform="translate(-18 -184)">${[0,72,144,216,288].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*4.5)}" cy="${f1(Math.sin(a*Math.PI/180)*4.5)}" r="3.8" fill="#f39abd"/>`).join('')}<circle r="2.6" fill="#ffd65a"/></g>`:''}
 ${w.hat?`<ellipse cx="0" cy="-180" rx="44" ry="10" fill="#e8c674"/><ellipse cx="0" cy="-182" rx="40" ry="7" fill="#f2d68a"/><path d="M-22-182Q-22-208 0-208Q22-208 22-182Z" fill="#f3dc95"/><path d="M-22-188h44v6h-44Z" fill="#e0533f"/>`:''}
 </g>
</svg>`}

// ---------- Bokeh: tiny light-creature that lives in the camera ----------
function bokehSVG(){return `<svg class="bokeh" viewBox="-44 -44 88 88" xmlns="http://www.w3.org/2000/svg">
 <circle r="38" fill="url(#gGlow)"><animate attributeName="r" values="30;40;30" dur="2.6s" repeatCount="indefinite"/></circle>
 <g><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="2.6s" repeatCount="indefinite"/>
 <ellipse cx="-17" cy="-4" rx="11" ry="6" fill="#fff" opacity=".55" transform="rotate(-25 -17 -4)"><animate attributeName="ry" values="6;2;6" dur=".5s" repeatCount="indefinite"/></ellipse>
 <ellipse cx="17" cy="-4" rx="11" ry="6" fill="#fff" opacity=".55" transform="rotate(25 17 -4)"><animate attributeName="ry" values="6;2;6" dur=".5s" repeatCount="indefinite"/></ellipse>
 <path d="M9 10Q30 24 28 2" stroke="#ffe7a0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="28" cy="1" r="5" fill="#fff8d0"/><circle cx="28" cy="1" r="9" fill="url(#gGlow)"/>
 <path d="M-12-8L-15-27L-3-14Z" fill="#fdf1d6"/><path d="M12-8L15-27L3-14Z" fill="#fdf1d6"/><path d="M-11-11L-13-21L-6-14Z" fill="#f6b3a6"/><path d="M11-11L13-21L6-14Z" fill="#f6b3a6"/>
 ${[0,45,90,135,180,225,270,315].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*13)}" cy="${f1(Math.sin(a*Math.PI/180)*13)}" r="5" fill="#fff8e8"/>`).join('')}
 <circle r="14" fill="#fff8e8"/>
 <ellipse cx="-5" cy="-1" rx="3.2" ry="4.2" fill="#2e2622"/><ellipse cx="5" cy="-1" rx="3.2" ry="4.2" fill="#2e2622"/><circle cx="-4" cy="-3" r="1.3" fill="#fff"/><circle cx="6" cy="-3" r="1.3" fill="#fff"/>
 <circle cx="-10" cy="4" r="3" fill="#f6b3a6" opacity=".7"/><circle cx="10" cy="4" r="3" fill="#f6b3a6" opacity=".7"/>
 <path d="M-2.5 5q1.2 1.6 2.5 0q1.3 1.6 2.5 0" stroke="#8a4a3a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
 </g></svg>`}

// ---------- NPC portraits ----------
function npcSVG(id){const bg={miri:'#f7c9b8',zalman:'#bcd8ee',twins:'#fbe3a0',petunia:'#f7cde0',stone:'#cfe6bf',noni:'#f9d2ad',bokeh:'#fff0c4'}[id]||'#eee';
 const face=(x,y,r,sk='url(#gSkin)')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${sk}"/>`;
 const eyes=(x,y,g=7,c='#2e2622')=>`<ellipse cx="${x-g}" cy="${y}" rx="2.4" ry="3.2" fill="${c}"/><ellipse cx="${x+g}" cy="${y}" rx="2.4" ry="3.2" fill="${c}"/><circle cx="${x-g+.8}" cy="${y-1.2}" r=".9" fill="#fff"/><circle cx="${x+g+.8}" cy="${y-1.2}" r=".9" fill="#fff"/>`;
 const smile=(x,y,w=5)=>`<path d="M${x-w} ${y}Q${x} ${y+w} ${x+w} ${y}" stroke="#8a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 const blush=(x,y,g=12)=>`<circle cx="${x-g}" cy="${y}" r="4" fill="#f3998a" opacity=".5"/><circle cx="${x+g}" cy="${y}" r="4" fill="#f3998a" opacity=".5"/>`;
 let b='';
 if(id==='miri') b=`<path d="M16 104Q20 74 50 72Q80 74 84 104Z" fill="#fff"/><path d="M34 74h32l-4 12H38Z" fill="#e0533f"/><path d="M28 46Q22 30 34 30Q50 20 66 30Q78 30 72 46Q50 52 28 46Z" fill="#3a2a22"/>${face(50,52,21)}<path d="M30 34Q30 12 50 14Q70 12 70 34Q60 30 50 32Q40 30 30 34Z" fill="#fff"/><circle cx="36" cy="18" r="9" fill="#fff"/><circle cx="50" cy="12" r="10" fill="#fff"/><circle cx="64" cy="18" r="9" fill="#fff"/>${eyes(50,52)}${blush(50,60)}${smile(50,62)}<circle cx="50" cy="57" r="2.4" fill="#fff" opacity=".9"/>`;
 if(id==='zalman') b=`<path d="M14 104Q20 72 50 70Q80 72 86 104Z" fill="#46699f"/><path d="M42 72h16v32H42Z" fill="#f3e6c8"/>${face(50,50,21)}<path d="M30 54Q32 82 50 84Q68 82 70 54Q60 66 50 64Q40 66 30 54Z" fill="#e8e4dc"/><path d="M40 62q10 5 20 0" stroke="#cfc8bc" stroke-width="3" fill="none"/><path d="M28 42Q28 20 50 20Q72 20 72 42Q50 34 28 42Z" fill="#3f86c9"/><path d="M28 42h44" stroke="#2f6aa0" stroke-width="4"/><circle cx="50" cy="18" r="4" fill="#3f86c9"/><path d="M37 49l6-1M57 48l6 1" stroke="#b7b0a4" stroke-width="2.4" stroke-linecap="round"/>${eyes(50,52,8)}`;
 if(id==='twins') b=`${[34,66].map((x,i)=>`<path d="M${x-20} 104Q${x-16} 76 ${x} 74Q${x+16} 76 ${x+20} 104Z" fill="${i?'#e9ac3c':'#f2bf2f'}"/>${face(x,54,16)}<path d="M${x-17} 50Q${x-18} 32 ${x} 32Q${x+18} 32 ${x+17} 50Q${x+8} 42 ${x} 44Q${x-8} 42 ${x-17} 50Z" fill="#c4743a"/><path d="M${x-16} 44Q${x} 22 ${x+16} 44Z" fill="${i?'#f2bf2f':'#e9ac3c'}"/><path d="M${x-20} 44h${i?36:40}" stroke="#b07a1c" stroke-width="3"/>${eyes(x,56,5)}${smile(x,63,4)}`).join('')}`;
 if(id==='petunia') b=`<path d="M14 104Q20 72 50 70Q80 72 86 104Z" fill="#9a62a8"/>${[30,38,46,54,62,70].map(x=>`<circle cx="${x}" cy="76" r="2.6" fill="#fff"/>`).join('')}<circle cx="50" cy="24" r="20" fill="#e66a9a"/><circle cx="34" cy="38" r="12" fill="#e66a9a"/><circle cx="66" cy="38" r="12" fill="#e66a9a"/>${face(50,52,20)}<path d="M30 46Q32 30 50 32Q68 30 70 46Q60 38 50 42Q40 38 30 46Z" fill="#e66a9a"/><g transform="translate(70 22)">${[0,72,144,216,288].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*5)}" cy="${f1(Math.sin(a*Math.PI/180)*5)}" r="4.5" fill="#ffd0e2"/>`).join('')}<circle r="3" fill="#ffd65a"/></g><path d="M39 48q4-3 8 0M53 48q4-3 8 0" stroke="#9a62a8" stroke-width="2.6" fill="none"/>${eyes(50,53)}${blush(50,60)}<ellipse cx="50" cy="64" rx="4.5" ry="3" fill="#c0395f"/>`;
 if(id==='stone') b=`<path d="M22 104V48Q22 18 50 18Q78 18 78 48V104Z" fill="#bcb6a5"/><path d="M20 48Q20 10 50 10Q80 10 80 48Q66 36 56 42Q46 30 38 42Q28 34 20 48Z" fill="#7cc05a"/><path d="M36 58q5 4 10 0M54 58q5 4 10 0" stroke="#6b6555" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M50 62v12M42 84q8 5 16 0" stroke="#8a8474" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M24 50q-2 14 2 20M76 48q3 12-1 18" stroke="#6aae4c" stroke-width="4" stroke-linecap="round"/>`;
 if(id==='noni') b=`<path d="M16 104Q20 74 50 72Q80 74 84 104Z" fill="#ee8a33"/><path d="M44 74l6 10 6-10" fill="#fff"/>${face(50,52,21)}<path d="M29 44Q31 34 36 36M71 44Q69 34 64 36" stroke="#9a9a9a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M47 31q3-8 6 0" stroke="#9a9a9a" stroke-width="3" fill="none"/><circle cx="58" cy="52" r="8.5" fill="rgba(200,230,255,.35)" stroke="#8b5a45" stroke-width="2.4"/><path d="M66 54l6 12" stroke="#8b5a45" stroke-width="1.6"/>${eyes(50,52,8)}<path d="M42 64h16" stroke="#8a4a3a" stroke-width="2" stroke-linecap="round"/><path d="M36 60q6 4 12 0q6 4 12 0" stroke="#9a9a9a" stroke-width="3" fill="none"/>`;
 if(id==='bokeh') return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="50" fill="${bg}"/><g transform="translate(50 52) scale(1.25)">${bokehSVG().replace(/<\/?svg[^>]*>/g,'')}</g></svg>`;
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><clipPath id="cp-${id}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#cp-${id})"><rect width="100" height="100" fill="${bg}"/><circle cx="30" cy="20" r="30" fill="#fff" opacity=".25"/>${b}</g></svg>`}

// ---------- items ----------
function gearPath(r1,r2,n){let d='';for(let i=0;i<n*2;i++){const r=i%2?r1:r2,a1=i*Math.PI/n-.18,a2=(i+1)*Math.PI/n+.18*0;d+=(i?'L':'M')+f1(Math.cos(a1)*r)+' '+f1(Math.sin(a1)*r)+'L'+f1(Math.cos(a1+Math.PI/n*.8)*r)+' '+f1(Math.sin(a1+Math.PI/n*.8)*r)}return d+'Z'}
function itemSVG(id,locked){const inner={
 pin:`<g transform="rotate(-35 32 32)"><rect x="8" y="27" width="8" height="10" rx="4" fill="#8b5a45"/><rect x="48" y="27" width="8" height="10" rx="4" fill="#8b5a45"/><rect x="15" y="23" width="34" height="18" rx="9" fill="url(#gGold)"/><path d="M19 27h26" stroke="#fff" stroke-width="2.5" opacity=".6" stroke-linecap="round"/></g>`,
 rod:`<path d="M12 54L50 12" stroke="#7c5236" stroke-width="4" stroke-linecap="round"/><path d="M50 12Q58 30 52 44" stroke="#cfe3f0" stroke-width="1.2" fill="none"/><circle cx="20" cy="46" r="6" fill="#3f86c9" stroke="#2f6aa0" stroke-width="2"/><circle cx="52" cy="46" r="4.5" fill="#fff"/><path d="M47.5 46a4.5 4.5 0 0 0 9 0Z" fill="#e0533f"/>`,
 feather:`<path d="M44 10Q20 18 18 48Q30 46 40 34Q50 20 44 10Z" fill="#f6cf4a"/><path d="M44 10Q34 30 14 56" stroke="#b07a1c" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M38 20l-6 2M34 28l-8 1M29 36l-7 0" stroke="#e2a536" stroke-width="1.6"/>`,
 seed:`<path d="M32 54Q16 44 22 30Q28 18 32 14Q36 18 42 30Q48 44 32 54Z" fill="#ee7fae"/><path d="M28 24Q26 36 30 46" stroke="#fff" stroke-width="2.5" opacity=".5" fill="none" stroke-linecap="round"/><path d="M32 14Q32 6 40 4Q42 12 32 14Z" fill="#6fb05a"/>`,
 moss:`<ellipse cx="32" cy="46" rx="22" ry="8" fill="#5f9e4f"/><circle cx="20" cy="40" r="9" fill="#7cc05a"/><circle cx="32" cy="36" r="11" fill="#8fd068"/><circle cx="44" cy="40" r="9" fill="#7cc05a"/><circle cx="28" cy="32" r="3" fill="#c9ec9a"/><path d="M46 34v-8" stroke="#f3e6c8" stroke-width="3"/><path d="M40 27q6-8 12 0Z" fill="#e0533f"/><circle cx="44" cy="25" r="1.2" fill="#fff"/>`,
 gear:`<g transform="translate(32 32)"><path d="${gearPath(15,21,8)}" fill="#ee8a33" stroke="#b9601f" stroke-width="2" stroke-linejoin="round"/><circle r="7" fill="#fff4e0" stroke="#b9601f" stroke-width="2"/></g>`,
 lens:`<circle cx="32" cy="32" r="21" fill="url(#gGold)"/><circle cx="32" cy="32" r="16" fill="#cfeaf4"/><circle cx="32" cy="32" r="16" fill="url(#gGlow)" opacity=".8"/><path d="M22 26q4-6 10-6" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 10l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff6c8"/>`,
 }[id]||'';
 return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${locked?'':'<circle cx="32" cy="32" r="30" fill="url(#gGlow)" opacity=".55"/>'}<g ${locked?'filter="url(#fGrey)" opacity=".35"':''}>${inner}</g></svg>`}

function accSVG(id){const m={
 hat:`<ellipse cx="32" cy="40" rx="26" ry="8" fill="#e8c674"/><path d="M18 40Q18 18 32 18Q46 18 46 40Z" fill="#f3dc95"/><path d="M18 34h28v5H18Z" fill="#e0533f"/>`,
 scarf:`<path d="M12 22Q32 34 52 22Q54 32 48 36Q32 44 16 36Q10 32 12 22Z" fill="#d8463a"/><path d="M36 38l4 20l-9-1l-2-19Z" fill="#c03a30"/>`,
 flower:`<g transform="translate(32 32)">${[0,72,144,216,288].map(a=>`<circle cx="${f1(Math.cos(a*Math.PI/180)*10)}" cy="${f1(Math.sin(a*Math.PI/180)*10)}" r="9" fill="#f39abd"/>`).join('')}<circle r="6" fill="#ffd65a"/></g>`,
 glasses:`<circle cx="20" cy="34" r="11" fill="rgba(200,230,255,.4)" stroke="#6d4433" stroke-width="3"/><circle cx="44" cy="34" r="11" fill="rgba(200,230,255,.4)" stroke="#6d4433" stroke-width="3"/><path d="M29 33h6" stroke="#6d4433" stroke-width="3"/>`}[id];
 return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${m}</svg>`}

// ---------- UI icons ----------
const IC = {
 cam:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13.5" r="4"/>',
 pause:'<path d="M9 5v14M15 5v14"/>', play:'<path d="M8 5l11 7-11 7Z"/>', stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
 gear:'<circle cx="12" cy="12" r="3.2"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
 bag:'<path d="M5 9h14l-1 11H6Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>', map:'<path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2Z"/><path d="M9 4v14M15 6v14"/>',
 back:'<path d="M15 5l-7 7 7 7"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', check:'<path d="M5 12l5 5 9-10"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 step:'<path d="M8 3c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5ZM6 15h4v2a2 2 0 0 1-4 0ZM16 7c2 0 3 2 3 5s-1 5-3 5-3-2-3-5 1-5 3-5ZM14 19h4v1a2 2 0 0 1-4 0Z"/>',
 pin:'<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/>',
 star:'<path d="M12 2l2.6 6.8L22 9.6l-5.6 4.8L18 22l-6-3.8L6 22l1.6-7.6L2 9.6l7.4-.8Z"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', route:'<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8 17h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>', sound:'<path d="M4 9h4l5-4v14l-5-4H4Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 album:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 16l5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="9.5" r="1.5"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', list:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
 share:'<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>'
};
const ic=(n,cls='')=>`<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
const sparkle=(cls='')=>`<svg class="spk ${cls}" viewBox="0 0 24 24"><path d="M12 1.5c.9 5.4 2.9 7.6 9 10.5-6.1 2.9-8.1 5.1-9 10.5-.9-5.4-2.9-7.6-9-10.5 6.1-2.9 8.1-5.1 9-10.5Z" fill="url(#gGold)" stroke="#c98a26" stroke-width="1"/></svg>`;

// ---------- logo ----------
function logoSVG(){return `<svg class="logo" viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">
 <g transform="translate(160 58)">
  <circle r="46" fill="url(#gGlow)" opacity=".8"><animate attributeName="r" values="42;50;42" dur="3s" repeatCount="indefinite"/></circle>
  <circle r="30" fill="#3d3a40"/><circle r="30" fill="none" stroke="url(#gGold)" stroke-width="6"/>
  <circle r="19" fill="#2a3550"/><circle r="19" fill="url(#gSky)" opacity=".55"/>
  <path d="M-9-8q5-7 13-6" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  <circle cx="7" cy="7" r="3" fill="#fff" opacity=".7"/>
  <path d="M30-30l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5Z" fill="#fff6c8"><animate attributeName="opacity" values=".3;1;.3" dur="2s" repeatCount="indefinite"/></path>
 </g>
 <text x="160" y="128" text-anchor="middle" font-family="Fredoka,Rubik,sans-serif" font-weight="600" font-size="34" fill="#3a3226" >My Little Lens</text>
</svg>`}

// ---------- full scenes ----------
function sceneBase(R,{w=400,h=300,dusk=false,grey=false}={}){
 const hz=h*.62;let s=`<rect width="${w}" height="${h}" fill="url(#${dusk?'gSkyDusk':'gSky'})"/><circle cx="${w*.78}" cy="${h*.22}" r="${h*.42}" fill="url(#gSun)"/>`;
 s+=`<g opacity=".55">${[0,1,2].map(i=>`<path d="M${w*.86} 0L${w*(.5-i*.12)} ${h}L${w*(.6-i*.12)} ${h}Z" fill="url(#gRay)"><animate attributeName="opacity" values=".25;.8;.25" dur="${5+i*1.7}s" repeatCount="indefinite"/></path>`).join('')}</g>`;
 s+=cloud(w*.18,h*.16,1,40)+cloud(w*.62,h*.1,.7,52);
 let m1=`M0 ${hz}`;for(let x=0;x<=w;x+=20)m1+=`L${x} ${f1(hz-30-Math.sin(x*.02+1)*18-R()*10)}`;m1+=`L${w} ${hz}Z`;
 let m2=`M0 ${hz}`;for(let x=0;x<=w;x+=16)m2+=`L${x} ${f1(hz-12-Math.sin(x*.031+3)*12-R()*6)}`;m2+=`L${w} ${hz}Z`;
 s+=`<path d="${m1}" fill="#a9c6cf" opacity=".85"/><path d="${m2}" fill="#8db9a4"/>`;
 s+=`<path d="M0 ${hz}Q${w*.3} ${hz-24} ${w*.6} ${hz-6}T${w} ${hz-10}V${h}H0Z" fill="#a4d27c"/>`;
 let bk='';for(let i=0;i<14;i++)bk+=pine(R()*w,hz-2+R()*10,.35+R()*.2);s+=bk;
 s+=`<path d="M0 ${hz+24}Q${w*.4} ${hz+6} ${w*.7} ${hz+22}T${w} ${hz+18}V${h}H0Z" fill="#7fbb5e"/>`;
 return grey?`<g filter="url(#fGrey)">${s}</g>`:s}

function storyScene(i,restored){const st=STAGES[i],R=mulberry(20+i);const w=400,h=300;
 let s=`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${sceneBase(R,{dusk:st.key==='clock'&&restored})}`;
 s+=`<path d="M170 ${h}Q190 250 205 222L218 222Q235 255 262 ${h}Z" fill="#e8d3a0"/><path d="M182 ${h}Q196 256 208 226" stroke="#d4b97c" stroke-width="2" fill="none" stroke-dasharray="2 8"/>`;
 s+=landmark(st.key,212,226,1.08,st.key==='light'?S.fin:1);
 let fg='';for(let k=0;k<5;k++)fg+=tree(-10+k*24+R()*10,240+R()*30,.9+R()*.4,['A','B','C'][k%3]);for(let k=0;k<5;k++)fg+=tree(w-90+k*24+R()*10,240+R()*30,.9+R()*.4,['B','A','C'][k%3]);
 s+=fg+bush(120,284,1.3)+bush(300,290,1.4,'#fff')+flowers(150,292,R)+flowers(270,294,R)+fireflies(10,w,120,R,0,160)+'</svg>';return s}

function helloScene(){const R=mulberry(77);return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${sceneBase(R)}
 ${landmark('mill',70,190,.42,S.rest[2])}${landmark('light',330,186,.36,S.rest[6])}${landmark('bakery',250,200,.5,S.rest[0])}
 ${tree(-6,262,1.3,'B')}${tree(30,280,1.1,'A')}${tree(380,268,1.3,'A')}${tree(410,290,1.2,'C')}${bush(90,296,1.4)}${bush(330,298,1.3,'#fff')}${flowers(140,296,R)}${flowers(250,298,R)}${fireflies(12,400,140,R,0,130)}</svg>`}

function introScene(){const R=mulberry(9);return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${sceneBase(R,{dusk:true})}${landmark('light',300,186,.5,false)}${landmark('clock',120,200,.4,true)}${tree(20,270,1.3,'B')}${tree(380,276,1.3,'A')}${bush(200,296,1.4)}${fireflies(14,400,200,R,0,80)}</svg>`}

// ---------- the valley map ----------
const MAPN=[[118,1660],[282,1430],[128,1190],[276,950],[128,712],[270,470],[196,232]];
const MAPL=[[262,1676,.8],[92,1452,.78],[290,1212,.8],[100,974,.72],[286,736,.72],[106,494,.62],[0,0,0]];
function catmull(pts){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=`C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${p2[0]} ${p2[1]}`}return d}
function mapSVG(){const R=mulberry(42),H=1800,W=400;const pts=[[160,1800],...MAPN];const path=catmull(pts);
 let s=`<svg id="mapSvg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="${H}" fill="url(#gMap)"/>`;
 // meadow patches
 for(let i=0;i<26;i++){const x=R()*W,y=200+R()*(H-200);s+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(50+R()*90)}" ry="${f1(24+R()*40)}" fill="${['#b2dc87','#7ab65c','#93c96c','#c3e39a'][i%4]}" opacity=".55"/>`}
 // sea & cliff at top
 s+=`<path d="M0 0H400V150Q330 176 290 160Q250 140 200 150Q150 140 110 162Q60 182 0 150Z" fill="url(#gSea)"/>`;
 s+=`<path d="M0 150Q60 182 110 162Q150 140 200 150Q250 140 290 160Q330 176 400 150" stroke="#fff" stroke-width="4" fill="none" opacity=".7" stroke-dasharray="14 10"><animate attributeName="stroke-dashoffset" values="0;48" dur="4s" repeatCount="indefinite"/></path>`;
 s+=`${[[60,60],[180,40],[320,80],[250,110]].map(([x,y])=>`<path d="M${x} ${y}q8-5 16 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6" stroke-linecap="round"/>`).join('')}`;
 s+=`<path d="M120 300Q150 210 196 206Q246 210 278 300Z" fill="#a39678"/><path d="M118 300Q146 222 196 218Q248 222 280 300Q240 272 196 276Q150 272 118 300Z" fill="#8fc46c"/>`;
 // creek (blue returns at stage 2)
 s+=`<g><path d="M-10 1470Q80 1400 180 1440T300 1420T410 1380" stroke="#3a95c2" stroke-width="34" fill="none" stroke-linecap="round"/><path d="M-10 1470Q80 1400 180 1440T300 1420T410 1380" stroke="#a3dcee" stroke-width="20" fill="none"/><path d="M-10 1470Q80 1400 180 1440T300 1420T410 1380" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="10 22" opacity=".8"><animate attributeName="stroke-dashoffset" values="0;-64" dur="3s" repeatCount="indefinite"/></path></g>`;
 // forest near pond (dark patch)
 s+=`<ellipse cx="150" cy="700" rx="160" ry="110" fill="#5f9e5a" opacity=".45"/>`;
 // path
 s+=`<path d="${path}" stroke="#b78f55" stroke-width="32" fill="none" stroke-linecap="round" opacity=".5"/><path d="${path}" stroke="#ead19a" stroke-width="24" fill="none" stroke-linecap="round"/><path d="${path}" stroke="#c9a467" stroke-width="3" fill="none" stroke-dasharray="1 12" stroke-linecap="round"/>`;
 // vegetation (avoid path & landmarks)
 const avoid=[...MAPN.map(p=>[p[0],p[1],58]),...MAPL.slice(0,6).map(p=>[p[0],p[1]-30,62]),[196,240,90]];
 const sample=[];for(let i=0;i<pts.length-1;i++)for(let t=0;t<1;t+=.1)sample.push([pts[i][0]+(pts[i+1][0]-pts[i][0])*t,pts[i][1]+(pts[i+1][1]-pts[i][1])*t]);
 const veg=[];for(let i=0;i<260&&veg.length<150;i++){const x=R()*W,y=300+R()*(H-300);if(avoid.some(([a,b,r])=>Math.hypot(x-a,y-b)<r))continue;if(sample.some(([a,b])=>Math.hypot(x-a,y-b)<40))continue;if(y>1385&&y<1490&&Math.abs(y-(1440-((x-180)/230)*30))<40)continue;veg.push([x,y])}
 veg.sort((a,b)=>a[1]-b[1]);
 for(const [x,y] of veg){const r=R();const forest=y>560&&y<860;s+=forest||r<.25?pine(x,y,.8+R()*.5):r<.75?tree(x,y,.6+R()*.45,['A','B','C'][Math.floor(R()*3)]):bush(x,y,.9+R()*.4,['#f6a6c1','#fff','#ffd65a'][Math.floor(R()*3)])}
 for(let i=0;i<30;i++){const x=R()*W,y=320+R()*(H-320);if(!sample.some(([a,b])=>Math.hypot(x-a,y-b)<30))s+=flowers(x,y,R)}
 // landmarks
 STAGES.forEach((st,i)=>{if(i===6){s+=landmark('light',196,252,.82,S.rest[6]);return}const [x,y,sc]=MAPL[i];s+=landmark(st.key,x,y,sc,S.rest[i])});
 // fog over unexplored region
 const cur=Math.min(S.stage,6),fy=MAPN[cur][1]-90;if(!S.fin&&fy>0)s+=`<rect x="0" y="0" width="${W}" height="${fy}" fill="url(#gFog)" pointer-events="none"/>${[0,1,2,3].map(k=>cloud(40+k*100,fy-30-(k%2)*40,1.4,30+k*6)).join('')}`;
 // nodes
 MAPN.forEach(([x,y],i)=>{const done=S.rest[i]&&S.prog[i]>=STAGES[i].goal,open=i<=S.stage,curN=i===Math.min(S.stage,6)&&!S.fin;
  s+=`<g class="node${open?' open':''}" data-i="${i}" transform="translate(${x} ${y})">`;
  if(curN)s+=`<circle r="34" fill="none" stroke="#fff3b0" stroke-width="5" opacity=".9"><animate attributeName="r" values="28;40;28" dur="1.8s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0;.9" dur="1.8s" repeatCount="indefinite"/></circle>`;
  s+=`<ellipse cy="8" rx="26" ry="9" fill="rgba(40,50,20,.3)"/><circle r="25" fill="${open?'url(#gGold)':'#d8d2c2'}" stroke="#fff" stroke-width="5"/>`;
  s+=open?`<text y="9" text-anchor="middle" font-family="Fredoka,Rubik" font-weight="700" font-size="24" fill="#5a3b0c">${i+1}</text>`:`<g transform="translate(-11 -12) scale(.92)" stroke="#8d8573" stroke-width="2.6" fill="none" stroke-linecap="round">${IC.lock}</g>`;
  if(done)s+=`<g transform="translate(17 -20) scale(.55)"><path d="${'M12 2l2.6 6.8L22 9.6l-5.6 4.8L18 22l-6-3.8L6 22l1.6-7.6L2 9.6l7.4-.8Z'}" fill="#fff6c8" stroke="#c98a26" stroke-width="2" transform="translate(-12 -12)"/></g>`;
  s+=`<g transform="translate(0 46)"><rect x="-62" y="-13" width="124" height="25" rx="12.5" fill="${open?'#fffaf0':'#ebe5d6'}" stroke="rgba(90,70,40,.18)" stroke-width="1.5"/><text y="5" text-anchor="middle" font-family="Fredoka,Rubik" font-weight="600" font-size="13" fill="${open?'#3a3226':'#9a9282'}">${st_short(i)}</text></g></g>`});
 if(!S.fin){const [bx,by]=MAPN[Math.min(S.stage,6)];s+=`<g transform="translate(${bx+40} ${by-38}) scale(.55)">${bokehSVG().replace(/<\/?svg[^>]*>/g,'')}</g>`}
 s+=fireflies(26,W,H-300,R,0,300)+'</svg>';return s}
function st_short(i){return ['Bakery','Bridge','Windmill','Greenhouse','Stone Pond','Clock Tower','Lighthouse'][i]}

// ===================== 2D avatar (front / back), extra portraits, clue icons, house =====================
const CH_LM=['bakery','green','clock','bakery','mill','pond','clock','bridge','mill','light'];
function avDefault(){return{body:'girl',skin:1,hair:2,style:'braid',coat:0}}
function avCol(av){return{skin:AV.skins[av.skin]||AV.skins[1],hair:AV.hairs[av.hair]||AV.hairs[2],coat:(av.coatCol)||AV.coats[av.coat]||AV.coats[0]}}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16&255,g=n>>8&255,b=n&255;r=Math.round(clamp(r*k,0,255));g=Math.round(clamp(g*k,0,255));b=Math.round(clamp(b*k,0,255));return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function hatSVG(h,y){if(h==='hat_straw')return `<ellipse cx="0" cy="${y}" rx="44" ry="10" fill="#e8c674"/><ellipse cx="0" cy="${y-2}" rx="40" ry="7" fill="#f2d68a"/><path d="M-22 ${y-2}Q-22 ${y-28} 0 ${y-28}Q22 ${y-28} 22 ${y-2}Z" fill="#f3dc95"/><path d="M-22 ${y-8}h44v6h-44Z" fill="#e0533f"/>`;
 if(h==='hat_beret')return `<ellipse cx="4" cy="${y-6}" rx="31" ry="12" fill="#c8413a"/><circle cx="6" cy="${y-18}" r="3" fill="#a3342e"/>`;
 if(h==='hat_beanie')return `<path d="M-27 ${y+4}Q-28 ${y-30} 0 ${y-32}Q28 ${y-30} 27 ${y+4}Z" fill="#4f86c6"/><rect x="-28" y="${y-2}" width="56" height="9" rx="4" fill="#3d6ea8"/><circle cx="0" cy="${y-34}" r="7" fill="#fff"/>`;return''}
function hairBack(av,c){const s=av.style,boy=av.body==='boy';
 if(s==='long')return `<path d="M-30-160Q-34-200 0-200Q34-200 30-160L32-112Q0-100-32-112Z" fill="${c}"/>`;
 if(s==='curly')return [[-22,-178],[0,-190],[22,-178],[-28,-158],[28,-158],[-16,-196],[16,-196]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="15" fill="${c}"/>`).join('');
 return `<path d="M-30-160Q-32-198 0-198Q32-198 30-160L28-${boy?150:140}Q0-150-28-${boy?150:140}Z" fill="${c}"/>`}
function personFront(av,w={}){av=av||avDefault();const C=avCol(av),hc=C.hair,sk=C.skin,co=C.coat,co2=shade(co,.85),boy=av.body==='boy';
 return `<svg class="girl gf" viewBox="-70 -232 140 242" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="0" cy="4" rx="30" ry="7" fill="rgba(20,30,15,.28)"/>
 <rect x="-15" y="-62" width="11" height="50" rx="5" fill="${boy?'#4a5a78':'#5b4a3f'}"/><rect x="4" y="-62" width="11" height="50" rx="5" fill="${boy?'#4a5a78':'#5b4a3f'}"/>
 <path d="M-18-20h15v16q0 5-5 5h-12q-3 0-3-4Z" fill="#4f8a55"/><path d="M3-20h15v17q0 4-3 4H3q-5 0-5-5Z" fill="#4f8a55"/>
 <g class="idle">
 <path d="M-26-122Q-38-100-35-78" stroke="${co}" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="-35" cy="-74" r="6" fill="${sk}"/>
 <path d="M26-122Q36-104 22-92" stroke="${co2}" stroke-width="13" fill="none" stroke-linecap="round"/>
 <path d="M-32-${boy?66:58}Q-36-110-23-130L23-130Q36-110 32-${boy?66:58}Q0-${boy?58:50}-32-${boy?66:58}Z" fill="${co}"/><path d="M0-130L0-${boy?60:52}Q16-${boy?58:50} 32-${boy?66:58}Q36-110 23-130Z" fill="${co2}" opacity=".5"/>
 <path d="M3-128V-56" stroke="rgba(0,0,0,.18)" stroke-width="2"/>${[-116,-100,-84].map(y=>`<circle cx="8" cy="${y}" r="2.3" fill="rgba(60,40,20,.55)"/>`).join('')}
 <path d="M-22-130L-4-118L-8-108Z" fill="#fff" opacity=".45"/><path d="M22-130L4-118L8-108Z" fill="#fff" opacity=".45"/>
 <path d="M-18-128L-6-106M18-128L6-106" stroke="#6d4433" stroke-width="3"/>
 <rect x="-16" y="-110" width="32" height="21" rx="5" fill="#3d3a40"/><rect x="-16" y="-110" width="32" height="6" rx="3" fill="#56525a"/><circle cx="0" cy="-99" r="8" fill="#26242a" stroke="#c9c6cf" stroke-width="2"/><circle cx="0" cy="-99" r="4" fill="#4a5a7a"/><circle cx="-2" cy="-101" r="1.6" fill="#fff"/>
 <circle cx="22" cy="-90" r="6" fill="${sk}"/>
 ${w.scarf?`<path d="M-20-134Q0-122 20-134Q22-126 18-122Q0-114-18-122Q-22-126-20-134Z" fill="#d8463a"/><path d="M-12-122l-3 26l9 0l2-26Z" fill="#c03a30"/>`:''}
 <rect x="-5" y="-140" width="10" height="12" fill="${sk}"/>
 ${hairBack(av,hc)}
 <circle cx="-26" cy="-160" r="5" fill="${sk}"/><circle cx="26" cy="-160" r="5" fill="${sk}"/>
 <circle cx="0" cy="-162" r="25" fill="${sk}"/>
 ${av.style==='curly'?[[-18,-182],[-4,-188],[12,-186],[22,-176]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="${hc}"/>`).join(''):boy&&av.style==='short'?`<path d="M-27-166Q-26-194 0-192Q26-194 27-166Q20-180 6-178Q-10-182-27-166Z" fill="${hc}"/>`:`<path d="M-27-166Q-26-194 0-192Q26-194 27-166Q18-178 10-172Q2-182-6-172Q-16-180-27-166Z" fill="${hc}"/>`}
 <g class="blink"><ellipse cx="-9" cy="-159" rx="3.3" ry="4.4" fill="#2e2622"/><ellipse cx="9" cy="-159" rx="3.3" ry="4.4" fill="#2e2622"/><circle cx="-8" cy="-161" r="1.3" fill="#fff"/><circle cx="10" cy="-161" r="1.3" fill="#fff"/></g>
 <path d="M-13-167q4-2.5 8 0M5-167q4-2.5 8 0" stroke="${shade(hc,.8)}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
 <circle cx="-16" cy="-150" r="4.5" fill="#f3998a" opacity=".45"/><circle cx="16" cy="-150" r="4.5" fill="#f3998a" opacity=".45"/>
 <path d="M-5-147Q0-142 5-147" stroke="#8a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>
 ${w.glasses?`<circle cx="-9" cy="-159" r="7.5" fill="rgba(255,255,255,.15)" stroke="#6d4433" stroke-width="1.8"/><circle cx="9" cy="-159" r="7.5" fill="rgba(255,255,255,.15)" stroke="#6d4433" stroke-width="1.8"/><path d="M-1.5-160h3" stroke="#6d4433" stroke-width="1.8"/>`:''}
 ${av.style==='braid'?`<g>${[0,9,18,27,36].map((y,i)=>`<ellipse cx="${24+i*1.6}" cy="${-150+y}" rx="${7-i*.6}" ry="6" fill="${hc}" stroke="rgba(0,0,0,.2)" stroke-width=".8"/>`).join('')}<circle cx="32" cy="-108" r="3.5" fill="#f2bf4f"/></g>`:''}
 ${av.style==='bun'?`<circle cx="0" cy="-196" r="13" fill="${hc}"/>`:''}
 ${av.style==='long'?`<path d="M-28-160Q-34-130-28-112L-20-114Q-24-136-22-158Z M28-160Q34-130 28-112L20-114Q24-136 22-158Z" fill="${hc}"/>`:''}
 ${hatSVG(w.hat,-180)}
 </g></svg>`}
function personBack(av,w={}){av=av||avDefault();const C=avCol(av),hc=C.hair,sk=C.skin,co=C.coat,co2=shade(co,.85),boy=av.body==='boy',leg=boy?'#4a5a78':'#5b4a3f';
 return `<svg class="girl gb" viewBox="-70 -232 140 242" xmlns="http://www.w3.org/2000/svg">
 <ellipse cx="0" cy="4" rx="30" ry="7" fill="rgba(20,30,15,.3)"/>
 <g transform="translate(-9 -62)"><g class="lg l"><rect x="-6" y="0" width="12" height="46" rx="5.5" fill="${leg}"/><path d="M-8 34h16v14q0 5-5 5H-4q-4 0-4-5Z" fill="#4f8a55"/></g></g>
 <g transform="translate(9 -62)"><g class="lg r"><rect x="-6" y="0" width="12" height="46" rx="5.5" fill="${leg}"/><path d="M-8 34h16v14q0 5-5 5H-4q-4 0-4-5Z" fill="#4f8a55"/></g></g>
 <g class="body">
  <g transform="translate(-25 -124)"><g class="arm l"><path d="M0 0Q-9 22-6 44" stroke="${co}" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="-6" cy="48" r="6" fill="${sk}"/></g></g>
  <g transform="translate(25 -124)"><g class="arm r"><path d="M0 0Q9 22 6 44" stroke="${co2}" stroke-width="13" fill="none" stroke-linecap="round"/><circle cx="6" cy="48" r="6" fill="${sk}"/></g></g>
  <path d="M-31-58Q-35-110-23-130L23-130Q35-110 31-58Q0-50-31-58Z" fill="${co}"/><path d="M0-130V-54Q16-52 31-58Q35-110 23-130Z" fill="${co2}" opacity=".45"/>
  <path d="M-19-132Q0-118 19-132Q16-114 0-110Q-16-114-19-132Z" fill="#fff" opacity=".35"/>
  <path d="M22-128L-24-74" stroke="#7a4b2c" stroke-width="4"/><path d="M-36-84h22a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3h-19a3 3 0 0 1-3-3Z" fill="#9a6a42"/><path d="M-36-84h22v10q-11 4-22 0Z" fill="#b5804f"/>
  ${w.scarf?`<path d="M-20-134Q0-122 20-134Q22-126 18-122Q0-114-18-122Q-22-126-20-134Z" fill="#d8463a"/><path d="M6-122l4 30l-9-2l-1-28Z" fill="#c03a30"/>`:''}
  <circle cx="-26" cy="-160" r="5" fill="${sk}"/><circle cx="26" cy="-160" r="5" fill="${sk}"/>
  ${av.style==='curly'?[[-18,-178],[0,-186],[18,-178],[-22,-158],[22,-158],[0,-164],[-10,-148],[10,-148]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="${hc}"/>`).join(''):`<circle cx="0" cy="-162" r="26" fill="${hc}"/>`}
  ${av.style==='long'?`<path d="M-26-160Q-30-120-22-104L22-104Q30-120 26-160Z" fill="${hc}"/>`:''}
  ${av.style==='bun'?`<circle cx="0" cy="-188" r="12" fill="${hc}"/>`:''}
  ${boy&&av.style==='short'?`<rect x="-6" y="-140" width="12" height="8" fill="${sk}"/>`:''}
  <g transform="translate(0 -146)"><g class="braid">${av.style==='braid'?[0,9,18,27,36].map((y,i)=>`<ellipse cx="${i%2?1.5:-1.5}" cy="${y+6}" rx="${7-i*.6}" ry="6" fill="${hc}" stroke="rgba(0,0,0,.2)" stroke-width=".8"/>`).join('')+'<circle cx="0" cy="49" r="3.5" fill="#f2bf4f"/>':''}</g></g>
  ${hatSVG(w.hat,-176)}
 </g></svg>`}
girlFront=function(w){return personFront(S.av,w)};girlBack=function(w){return personBack(S.av,w)};

// extra portraits (bust in a circle)
function portrait(id){const P={
  pim:{bg:'#f3d9a8',coat:'#4a4a7a',skin:'#f1c19a',hair:'#bdbdbd',extra:'<path d="M28 76L72 100" stroke="#e0533f" stroke-width="6"/><path d="M24 82L70 106" stroke="#f2bf4f" stroke-width="5"/><path d="M34 32h32v-10h-32Z" fill="#2e2e40"/><rect x="26" y="30" width="48" height="5" rx="2" fill="#2e2e40"/>',mouth:'smile'},
  dot:{bg:'#cfe0f5',coat:'#2f4f86',skin:'#eab48f',hair:'#2e2622',extra:'<path d="M28 34Q30 18 50 18Q70 18 72 34Z" fill="#2f4f86"/><rect x="26" y="32" width="48" height="5" rx="2" fill="#203a66"/><path d="M50 22l3 5 5 1-4 3 1 5-5-3-5 3 1-5-4-3 5-1Z" fill="#f2bf4f"/><path d="M40 86l10 6 10-6" fill="#f2bf4f"/>',mouth:'grin'},
  lou:{bg:'#e6d6f2',coat:'#7a5a3c',skin:'#c98e62',hair:'#2e2622',extra:'<circle cx="38" cy="52" r="7" fill="none" stroke="#3a3226" stroke-width="2"/><circle cx="62" cy="52" r="7" fill="none" stroke="#3a3226" stroke-width="2"/><path d="M45 52h10" stroke="#3a3226" stroke-width="2"/><rect x="40" y="80" width="20" height="13" rx="3" fill="#3d3a40"/><circle cx="50" cy="86" r="4" fill="#26242a"/>',mouth:'smile'},
  fennel:{bg:'#f6e0d2',coat:'#6fae55',skin:'#f7d7bd',hair:'#d86a9a',extra:'<path d="M66 30l14-10M70 34l14-4" stroke="#9aa0a8" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="30" r="3" fill="none" stroke="#9aa0a8" stroke-width="2"/><path d="M30 80h40" stroke="#f2bf4f" stroke-width="3" stroke-dasharray="3 3"/>',mouth:'smile'},
  moss:{bg:'#cfe3c4',coat:'#5a6b3a',skin:'#e9b48f',hair:'#e8e4dc',extra:'<path d="M30 54Q32 88 50 90Q68 88 70 54Q60 66 50 64Q40 66 30 54Z" fill="#e8e4dc"/><path d="M28 40Q28 18 50 18Q72 18 72 40Q60 30 50 34Q40 30 28 40Z" fill="#7fbf5a"/><circle cx="34" cy="22" r="4" fill="#9fd07a"/>',mouth:'none'},
  grandma:{bg:'#fbe7b0',coat:'#f2bf2f',skin:'#f1c19a',hair:'#a65f3a',extra:'',mouth:'smile'}}[id];
 if(!P)return null;const m=P.mouth==='grin'?'<path d="M43 64Q50 71 57 64Z" fill="#8a4a3a"/>':P.mouth==='smile'?'<path d="M44 64Q50 69 56 64" stroke="#8a4a3a" stroke-width="2" fill="none" stroke-linecap="round"/>':'';
 return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><clipPath id="cp-${id}"><circle cx="50" cy="50" r="50"/></clipPath><g clip-path="url(#cp-${id})"><rect width="100" height="100" fill="${P.bg}"/><circle cx="30" cy="20" r="30" fill="#fff" opacity=".25"/><path d="M14 104Q20 72 50 70Q80 72 86 104Z" fill="${P.coat}"/><path d="M28 42Q28 22 50 22Q72 22 72 42L70 50Q50 40 30 50Z" fill="${P.hair}"/><circle cx="50" cy="52" r="20" fill="${P.skin}"/><path d="M31 46Q33 30 50 30Q67 30 69 46Q58 38 50 40Q42 38 31 46Z" fill="${P.hair}"/><ellipse cx="42" cy="53" rx="2.4" ry="3.2" fill="#2e2622"/><ellipse cx="58" cy="53" rx="2.4" ry="3.2" fill="#2e2622"/><circle cx="36" cy="60" r="4" fill="#f3998a" opacity=".5"/><circle cx="64" cy="60" r="4" fill="#f3998a" opacity=".5"/>${m}${P.extra}</g></svg>`}
const _npcSVG=npcSVG;
npcSVG=function(id){return portrait(id)||_npcSVG(id==='twins'?'twins':id)};

// clue icons
function clueSVG(icon,locked){const m={
 ribbon:`<path d="M14 40Q24 20 32 30Q40 20 50 40" stroke="url(#gGold)" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="32" cy="30" r="5" fill="#f2bf4f"/>`,
 flour:`<ellipse cx="22" cy="44" rx="7" ry="10" fill="#f6efe0" stroke="#d9cdb2"/><ellipse cx="40" cy="26" rx="7" ry="10" fill="#f6efe0" stroke="#d9cdb2"/>`,
 dust:`${[[18,44],[26,38],[33,33],[40,27],[46,21],[24,46],[38,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#f2bf4f"/>`).join('')}<path d="M48 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="#fff6c8"/>`,
 cookie:`<circle cx="32" cy="34" r="17" fill="url(#gGold)"/><circle cx="26" cy="30" r="2.5" fill="#a86f12"/><circle cx="37" cy="38" r="2.5" fill="#a86f12"/><circle cx="34" cy="27" r="2" fill="#a86f12"/>`,
 thread:`<circle cx="32" cy="32" r="14" fill="none" stroke="url(#gGold)" stroke-width="5"/><path d="M44 40Q54 50 46 56" stroke="#f2bf4f" stroke-width="3" fill="none"/>`,
 knot:`<path d="M24 20h16l4 8v14l-6 8H26l-6-8V28Z" fill="none" stroke="url(#gGold)" stroke-width="4"/><path d="M32 12v8" stroke="#f2bf4f" stroke-width="3"/>`,
 echo:`<rect x="14" y="16" width="36" height="32" rx="3" fill="#e9d8b4" stroke="#a88a5a" stroke-width="2"/>${[22,32,42].map(x=>`<circle cx="${x}" cy="28" r="4" fill="#8a6f4a"/><path d="M${x-5} 44q5-12 10 0" fill="#8a6f4a"/>`).join('')}`,
 poster:`<rect x="18" y="12" width="28" height="38" rx="2" fill="#fffaf0" stroke="#c9b796" stroke-width="2"/><path d="M24 22h16M24 28h12M24 44h16" stroke="#e0533f" stroke-width="2.5"/><circle cx="32" cy="36" r="4" fill="#f2bf4f"/>`,
 tooth:`<path d="M22 20Q32 12 42 20Q46 32 40 46Q37 50 35 44L32 36L29 44Q27 50 24 46Q18 32 22 20Z" fill="url(#gGold)"/>`,
 key:`<circle cx="24" cy="32" r="9" fill="none" stroke="url(#gGold)" stroke-width="5"/><path d="M33 32h20M46 32v7M51 32v5" stroke="#f2bf4f" stroke-width="5" stroke-linecap="round"/>`,
 hoof:`${[[22,44],[40,24]].map(([x,y])=>`<path d="M${x-6} ${y}q0-8 5-8v10Z M${x+6} ${y}q0-8-5-8v10Z" fill="#8a6f4a"/>`).join('')}`,
 goat:`<ellipse cx="32" cy="38" rx="16" ry="10" fill="#f3efe6"/><circle cx="46" cy="28" r="8" fill="#f3efe6"/><path d="M44 21q-2-8 4-10M49 21q2-7 6-8" stroke="#a88a5a" stroke-width="2.5" fill="none"/><circle cx="48" cy="28" r="1.5" fill="#2e2622"/><path d="M22 46v8M28 47v8M36 47v8M42 46v8" stroke="#a88a5a" stroke-width="2.5"/>`,
 lantern:`<path d="M32 8v6" stroke="#8b5a45" stroke-width="2"/><path d="M22 16h20l-2 6H24Z" fill="#8b5a45"/><path d="M24 22h16l3 22H21Z" fill="url(#gGold)" stroke="#a86f12" stroke-width="1.5"/><path d="M21 44h22v4H21Z" fill="#8b5a45"/><circle cx="32" cy="33" r="5" fill="#fff6c8"/>`
 }[icon]||'';return `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${locked?'':'<circle cx="32" cy="32" r="30" fill="url(#gGlow)" opacity=".5"/>'}<g ${locked?'filter="url(#fGrey)" opacity=".35"':''}>${m}</g></svg>`}

// echo overlay art (sepia silhouettes) drawn on photos
function echoArtSVG(kind){const fig=(x,s,coat)=>`<g transform="translate(${x} 0) scale(${s})"><circle cx="0" cy="-150" r="22" fill="#6b5030"/><path d="M-26-60Q-30-110-18-126L18-126Q30-110 26-60Z" fill="${coat||'#6b5030'}"/><rect x="-14" y="-62" width="10" height="60" fill="#6b5030"/><rect x="4" y="-62" width="10" height="60" fill="#6b5030"/></g>`;
 let b='';if(kind==='friends')b=fig(-70,1,'#6b5030')+fig(0,1.05,'#c9a23a')+fig(70,.98,'#6b5030');
 else if(kind==='moss')b=fig(-10,1.15,'#5a4a30')+`<g transform="translate(60 0)"><ellipse cx="0" cy="-30" rx="28" ry="16" fill="#6b5030"/><circle cx="26" cy="-46" r="12" fill="#6b5030"/><path d="M-18-16v18M-6-16v18M8-16v18M18-16v18" stroke="#6b5030" stroke-width="5"/></g><g transform="translate(-48 -96)"><rect x="-10" y="-14" width="20" height="28" rx="3" fill="#e8c46a"/><circle cx="0" cy="0" r="12" fill="#fff3b0" opacity=".7"/></g>`;
 else b=fig(-70,1,'#6b5030')+fig(0,1.05,'#c9a23a')+fig(70,.98,'#6b5030')+`<g transform="translate(0 -210)"><rect x="-14" y="-18" width="28" height="36" rx="4" fill="#e8c46a"/><circle cx="0" cy="0" r="22" fill="#fff3b0" opacity=".8"/></g>`;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="-200 -260 400 300"><g opacity=".62">${b}</g></svg>`}

// house interior
function houseSVG(h){const has=k=>!!(h&&h[k]);return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
 <rect width="400" height="300" fill="#f3e6cc"/><rect y="200" width="400" height="100" fill="#d9b98a"/><path d="M0 200h400" stroke="#b89466" stroke-width="3"/>
 ${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${i*50} 200v100" stroke="#c8a676" stroke-width="2"/>`).join('')}
 <rect x="150" y="50" width="100" height="80" rx="6" fill="url(#gSky)" stroke="#8b5a45" stroke-width="6"/><path d="M200 50v80M150 90h100" stroke="#8b5a45" stroke-width="4"/>
 ${has('rug')?'<ellipse cx="200" cy="250" rx="120" ry="28" fill="#e0705a"/><ellipse cx="200" cy="250" rx="90" ry="19" fill="#f2bf4f" opacity=".6"/>':''}
 ${has('bed')?'<rect x="268" y="168" width="118" height="56" rx="10" fill="#fffaf0" stroke="#b89466" stroke-width="3"/><rect x="268" y="150" width="20" height="74" rx="4" fill="#8b5a45"/><rect x="290" y="172" width="36" height="20" rx="8" fill="#bfe0f0"/><rect x="300" y="196" width="86" height="28" rx="6" fill="#ee8fb3"/>':''}
 ${has('shelf')?'<rect x="20" y="70" width="70" height="140" rx="4" fill="#9a6a42"/><path d="M20 110h70M20 150h70M20 190h70" stroke="#7a4b32" stroke-width="4"/>'+[28,40,52,64,30,46,60,74].map((x,i)=>`<rect x="${x}" y="${i<4?80:120}" width="9" height="28" fill="${['#e0533f','#4f86c6','#6fae55','#f2bf4f'][i%4]}"/>`).join(''):''}
 ${has('plant')?'<rect x="104" y="180" width="30" height="30" rx="4" fill="#c8664f"/>'+[[119,160,22],[106,168,14],[132,168,14]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#lA)"/>`).join(''):''}
 ${has('lamp')?'<path d="M262 120h30l-6-24h-18Z" fill="#f2bf4f"/><rect x="275" y="120" width="4" height="40" fill="#5a4a3e"/><circle cx="277" cy="110" r="34" fill="url(#gGlow)" opacity=".7"/>':''}
 ${has('wall')?`<g>${(S.clues||[]).slice(0,8).map((c,i)=>`<g transform="translate(${170+((i%4)-1.5)*0+ (i%4)*0} 0)"></g>`).join('')}</g><rect x="20" y="20" width="0" height="0"/>`+(S.clues||[]).slice(0,6).map((c,i)=>`<g transform="translate(${266+(i%3)*40} ${30+Math.floor(i/3)*44}) rotate(${(i%2?3:-3)})"><rect width="34" height="38" fill="#fff" stroke="#d9cdb2"/><g transform="translate(1 1) scale(.5)">${clueSVG(CLUES[c].icon).replace(/<\/?svg[^>]*>/g,'')}</g></g>`).join(''):''}
 ${has('cat')?'<g transform="translate(170 214)"><ellipse cx="0" cy="0" rx="20" ry="11" fill="#e8a33c"/><circle cx="16" cy="-8" r="9" fill="#e8a33c"/><path d="M11-14l2-7 4 5M18-15l4-6 1 7" fill="#e8a33c"/><path d="M12-8q2 2 4 0M18-8q2 2 4 0" stroke="#5a3b0c" stroke-width="1.2" fill="none"/></g>':''}
 </svg>`}

// overrides of chapter scenes
function storySceneCh(ch){const key=CH_LM[ch]||'bakery';const R=mulberry(20+ch);const w=400,h=300;
 let s=`<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">${sceneBase(R,{dusk:ch>=6})}`;
 s+=`<path d="M170 ${h}Q190 250 205 222L218 222Q235 255 262 ${h}Z" fill="#e8d3a0"/>`+landmark(key,212,226,1.08,ch>=7);
 let fg='';for(let k=0;k<5;k++)fg+=(ch===6?pine(-10+k*24+R()*10,250+R()*30,1+R()*.5):tree(-10+k*24+R()*10,240+R()*30,.9+R()*.4,['A','B','C'][k%3]));for(let k=0;k<5;k++)fg+=(ch===6?pine(w-90+k*24+R()*10,250+R()*30,1+R()*.5):tree(w-90+k*24+R()*10,240+R()*30,.9+R()*.4,['B','A','C'][k%3]));
 return s+fg+bush(120,284,1.3)+bush(300,290,1.4,'#fff')+flowers(150,292,R)+flowers(270,294,R)+fireflies(10,w,120,R,0,160)+'</svg>'}

// ===================== WALK SCENE (pseudo-3D painted path) =====================
const Scene={pos:0,curve:0,t:0,objs:[],coins:[],parts:[],amb:[],land:{},
 init(){this.cv=$('#scene');this.x=this.cv.getContext('2d');this.mkSprites();addEventListener('resize',()=>this.resize());this.resize()},
 resize(){this.dpr=Math.min(2,window.devicePixelRatio||1);this.W=this.cv.clientWidth||innerWidth;this.H=this.cv.clientHeight||innerHeight;this.cv.width=Math.round(this.W*this.dpr);this.cv.height=Math.round(this.H*this.dpr);this.hy=this.H*.4;this.f=this.H*.95;this.mkBg()},
 mkBg(){const R=mulberry(5),W=this.W,hy=this.hy;this.mtn=[{col:'#a8c5d0',step:22,pts:[]},{col:'#8fb9a6',step:16,pts:[]}];
  this.mtn.forEach((m,i)=>{for(let x=-80;x<=W+80;x+=m.step)m.pts.push(hy-(i?16:38)-Math.sin(x*.018+i*2)*(i?10:22)-R()*(i?6:12))});
  this.tl=[];for(let x=-60;x<=W+60;x+=9)this.tl.push(hy-4-R()*14-Math.abs(Math.sin(x*.05))*6);
  this.clouds=[0,1,2,3].map(i=>({x:R()*W,y:hy*(.12+R()*.4),s:.6+R()*.7,v:3+R()*5}))},
 cvs(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]},
 tree(pal,R){const w=180,h=240,[c,x]=this.cvs(w,h);x.fillStyle='#6b4a32';x.beginPath();x.moveTo(w/2-10,h);x.quadraticCurveTo(w/2-4,h-60,w/2-7,h-118);x.lineTo(w/2+7,h-118);x.quadraticCurveTo(w/2+4,h-60,w/2+10,h);x.fill();x.fillStyle='rgba(255,230,190,.25)';x.fillRect(w/2-6,h-110,3,90);
  const cx=w/2,cy=h-142,rx=76,ry=88,d=[];for(let i=0;i<90;i++){const a=R()*Math.PI*2,r=Math.sqrt(R());const px=cx+Math.cos(a)*r*rx*.82,py=cy+Math.sin(a)*r*ry*.82;const L=(1-(py-cy+ry)/(2*ry))*.62+(1-(px-cx+rx)/(2*rx))*.33+R()*.22;d.push([px,py,8+R()*19,L])}
  d.sort((a,b)=>a[3]-b[3]);for(const[px,py,r,L]of d){x.fillStyle=pal[clamp(Math.floor(L*4.2),0,4)];x.beginPath();x.arc(px,py,r,0,7);x.fill()}
  x.fillStyle=pal[4];for(let i=0;i<16;i++){x.globalAlpha=.6;x.beginPath();x.arc(cx-30+R()*40,cy-60+R()*50,2+R()*5,0,7);x.fill()}x.globalAlpha=1;return{c,h:4.4+R()*1.6,w:w/h,ax:.5}},
 pine(R){const w=140,h=260,[c,x]=this.cvs(w,h);x.fillStyle='#5a3e26';x.fillRect(w/2-6,h-40,12,40);const pal=['#1f4a37','#2f6448','#3f7d57','#66a872'];
  for(let k=0;k<5;k++){const y0=h-30-k*44,y1=y0-80,hw=62-k*11;for(let s=0;s<2;s++){x.fillStyle=pal[s?1:k%2?2:1];x.beginPath();x.moveTo(w/2,y1);for(let j=0;j<=6;j++){const xx=w/2-hw+j*hw*2/6;x.lineTo(xx,y0+(j%2?6:0)+R()*4)}x.closePath();x.fill();if(!s){x.fillStyle=pal[3];x.globalAlpha=.45;x.beginPath();x.moveTo(w/2,y1);x.lineTo(w/2-hw,y0);x.lineTo(w/2-hw*.3,y0);x.closePath();x.fill();x.globalAlpha=1}}}
  return{c,h:5.2+R()*1.5,w:w/h,ax:.5}},
 bush(R,fl){const w=160,h=90,[c,x]=this.cvs(w,h);const pal=['#2f5e37','#467e43','#6aa556','#a6d277'];const d=[];for(let i=0;i<40;i++){const px=20+R()*120,py=30+R()*50;d.push([px,py,8+R()*14,(1-py/90)*.7+(1-px/160)*.3+R()*.2])}d.sort((a,b)=>a[3]-b[3]);
  for(const[px,py,r,L]of d){x.fillStyle=pal[clamp(Math.floor(L*3.4),0,3)];x.beginPath();x.arc(px,py,r,0,7);x.fill()}for(let i=0;i<12;i++){x.fillStyle=pick(fl);x.beginPath();x.arc(24+R()*112,28+R()*40,3+R()*2.5,0,7);x.fill()}return{c,h:1.1,w:w/h,ax:.5}},
 flow(R){const w=120,h=60,[c,x]=this.cvs(w,h);x.strokeStyle='#4f8f45';x.lineWidth=2.5;for(let i=0;i<22;i++){const a=10+R()*100;x.beginPath();x.moveTo(a,h);x.quadraticCurveTo(a+(R()-.5)*10,h-14,a+(R()-.5)*14,h-20-R()*20);x.stroke()}
  const cols=['#f6a6c1','#fff7f0','#ffd65a','#c4b2f2','#f48c7a'];for(let i=0;i<10;i++){const a=12+R()*96,b=10+R()*26,col=pick(cols);x.fillStyle=col;for(let p=0;p<5;p++){x.beginPath();x.arc(a+Math.cos(p*1.26)*4,b+Math.sin(p*1.26)*4,3.4,0,7);x.fill()}x.fillStyle='#ffd65a';x.beginPath();x.arc(a,b,2.2,0,7);x.fill()}return{c,h:.55,w:w/h,ax:.5}},
 rock(R){const w=120,h=80,[c,x]=this.cvs(w,h);x.fillStyle='#9d978a';x.beginPath();x.ellipse(60,55,52,26,0,0,7);x.fill();x.fillStyle='#bdb7a8';x.beginPath();x.ellipse(50,46,38,18,0,0,7);x.fill();x.fillStyle='#7cc05a';x.beginPath();x.ellipse(52,32,30,9,0,0,7);x.fill();return{c,h:.7,w:w/h,ax:.5}},
 lamp(){const w=60,h=200,[c,x]=this.cvs(w,h);const g=x.createRadialGradient(30,40,0,30,40,30);g.addColorStop(0,'rgba(255,240,170,.9)');g.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=g;x.fillRect(0,10,60,60);x.fillStyle='#4a3a2c';x.fillRect(27,50,6,150);x.fillRect(18,26,24,6);x.fillStyle='#ffe9a0';x.fillRect(21,32,18,20);x.strokeStyle='#4a3a2c';x.lineWidth=3;x.strokeRect(21,32,18,20);x.fillStyle='#4a3a2c';x.beginPath();x.moveTo(16,28);x.lineTo(30,14);x.lineTo(44,28);x.fill();return{c,h:2.6,w:w/h,ax:.5}},
 mkSprites(){const R=mulberry(7),P=[['#2f5e37','#467e43','#6aa556','#a6d277','#d4ec9a'],['#2a5544','#3d7659','#5c9c6c','#93cc8e','#c9ecb6'],['#4d6b2c','#6f9139','#97b54d','#c8d771','#eef0a6']];
  this.spr={tree:[0,1,2,0,1,2].map(p=>this.tree(P[p],R)),pine:[0,1,2].map(()=>this.pine(R)),bush:[['#f6a6c1','#fff'],['#ffd65a','#fff'],['#c4b2f2','#f6a6c1']].map(f=>this.bush(R,f)),flow:[0,1,2,3].map(()=>this.flow(R)),rock:[this.rock(R)],lamp:[this.lamp()]}},
 spawn(z){const r=Math.random();let t,lat;if(r<.32){t='tree';lat=2.4+Math.random()*6}else if(r<.47){t='pine';lat=3+Math.random()*7}else if(r<.68){t='bush';lat=1.35+Math.random()*2.4}else if(r<.9){t='flow';lat=1.02+Math.random()*1.4}else if(r<.96){t='rock';lat=1.4+Math.random()*3}else{t='lamp';lat=1.2}
  const a=this.spr[t];this.objs.push({z,t,lat,side:Math.random()<.5?-1:1,s:a[Math.floor(Math.random()*a.length)],k:.85+Math.random()*.35})},
 reset(i){this.objs=[];for(let k=0;k<80;k++)this.spawn(2+Math.random()*58);this.coins=[];for(let z=8;z<60;z+=8)this.coins.push({z,o:Math.random()*6});this.parts=[];
  this.amb=[...Array(16)].map(()=>({x:Math.random(),y:Math.random(),s:.5+Math.random(),p:Math.random()*6,c:pick(['#fff4b0','#ffd6e6','#fff'])}));
  this.stage=i;const key=CH_LM[S.ch]||'bakery';this.landKey=key;[0,1].forEach(on=>{const id=key+on;if(this.land[id])return;const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="-200 -240 400 300"><defs>${DEFS}</defs><g${on?'':' filter="url(#fGrey)"'}>${LM[key](!!on)}</g></svg>`;const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);this.land[id]=img});
  this.cv.style.filter='saturate(1.08)'},
 restore(){for(let k=0;k<40;k++)this.parts.push({x:this.W/2+(Math.random()-.5)*this.W,y:this.H*.5+(Math.random()-.5)*this.H*.5,vx:(Math.random()-.5)*60,vy:-40-Math.random()*80,l:1.6,c:'#ffe08a',r:3+Math.random()*4})},
 coinPop(){const x=this.W/2,y=this.H-(this.H*.32);for(let k=0;k<10;k++)this.parts.push({x,y,vx:(Math.random()-.5)*160,vy:-60-Math.random()*120,l:.9,c:'#ffe08a',r:2+Math.random()*3})},
 P(z){return{y:this.hy+1.55*this.f/z,cx:this.W/2+this.curve*z*.0042*this.f,w:.82*this.f/z}},
 draw(dt,v,p,restored){const x=this.x,W=this.W,H=this.H,hy=this.hy,f=this.f,d=this.dpr;if(!W)return;x.setTransform(d,0,0,d,0,0);this.t+=dt;this.pos+=v*dt;
  const tc=Math.sin(this.pos*.03)*.9+Math.sin(this.pos*.0105+1)*.6;this.curve+=(tc-this.curve)*Math.min(1,dt*1.5);
  
  // sky
  let g=x.createLinearGradient(0,0,0,hy);g.addColorStop(0,'#74bbe2');g.addColorStop(.6,'#c8e7e7');g.addColorStop(1,'#fbe8bf');x.fillStyle=g;x.fillRect(0,0,W,hy+4);
  const sx=W*.8,sy=hy*.3;g=x.createRadialGradient(sx,sy,0,sx,sy,W*.6);g.addColorStop(0,'rgba(255,251,226,1)');g.addColorStop(.1,'rgba(255,240,176,.9)');g.addColorStop(1,'rgba(255,240,176,0)');x.fillStyle=g;x.fillRect(0,0,W,hy+4);
  for(const c of this.clouds){c.x+=dt*c.v;if(c.x>W+120)c.x=-140;this.cloud(c.x-this.curve*8,c.y,c.s)}
  this.mtn.forEach((m,i)=>{const off=-this.curve*(i?26:12);x.fillStyle=m.col;x.beginPath();x.moveTo(-80+off,hy+4);m.pts.forEach((y,j)=>x.lineTo(-80+off+j*m.step,y));x.lineTo(W+80+off,hy+4);x.closePath();x.fill()});
  // landmark on the horizon, grows as you get closer
  const img=this.land[this.landKey+(restored?1:0)];if(img&&img.complete&&img.naturalWidth){const e=this.P(60);const sc=(.45+p*.6)*(H/760);const iw=400*sc,ih=300*sc;const lx=clamp(e.cx+W*.16,W*.22,W*.78);x.drawImage(img,lx-iw/2,hy+10-ih*.8,iw,ih)}
  x.fillStyle='#4f8a55';x.beginPath();x.moveTo(-60-this.curve*30,hy+6);this.tl.forEach((y,j)=>x.lineTo(-60-this.curve*30+j*9,y+6));x.lineTo(W+60,hy+8);x.lineTo(-60,hy+8);x.fill();
  // ground
  g=x.createLinearGradient(0,hy,0,H);g.addColorStop(0,'#94c86e');g.addColorStop(1,'#5a9848');x.fillStyle=g;x.fillRect(0,hy+6,W,H-hy);
  const N=70,zF=60,zN=2;
  for(let i=0;i<N;i++){const z1=zF*Math.pow(zN/zF,i/N),z2=zF*Math.pow(zN/zF,(i+1)/N);const a=this.P(z1),b=this.P(z2);if(a.y>H+2)break;const band=Math.floor((this.pos+z1)/1.7)&1;
   x.fillStyle=band?'rgba(255,255,210,.07)':'rgba(30,70,20,.05)';x.fillRect(0,a.y,W,b.y-a.y+1);
   x.fillStyle='#c09a62';this.quad(a.cx-a.w*1.1,a.y,a.cx+a.w*1.1,a.y,b.cx+b.w*1.1,b.y+1,b.cx-b.w*1.1,b.y+1);
   x.fillStyle=band?'#ead39f':'#e0c68f';this.quad(a.cx-a.w,a.y,a.cx+a.w,a.y,b.cx+b.w,b.y+1,b.cx-b.w,b.y+1);
   if(band&&i%3===0){x.fillStyle='rgba(160,120,70,.25)';const m=(a.cx+b.cx)/2,yy=(a.y+b.y)/2,ww=(a.w+b.w)/2;x.beginPath();x.ellipse(m-ww*.4,yy,ww*.05,Math.max(.6,(b.y-a.y)*.25),0,0,7);x.ellipse(m+ww*.35,yy,ww*.04,Math.max(.6,(b.y-a.y)*.2),0,0,7);x.fill()}}
  g=x.createLinearGradient(0,hy-6,0,hy+50);g.addColorStop(0,'rgba(251,236,196,.75)');g.addColorStop(1,'rgba(251,236,196,0)');x.fillStyle=g;x.fillRect(0,hy-6,W,56);
  // objects
  for(const o of this.objs){o.z-=v*dt;if(o.z<1.3){o.z=zF-Math.random()*4;o.side=Math.random()<.5?-1:1}}
  this.objs.sort((a,b)=>b.z-a.z);
  const drawCoins=[];for(const c of this.coins){c.z-=v*dt;if(c.z<2.6){if(v>.3){const q=this.P(3);this.parts.push(...[0,1,2,3,4,5].map(()=>({x:q.cx,y:q.y-.5*f/3,vx:(Math.random()-.5)*120,vy:-50-Math.random()*90,l:.7,c:'#ffe08a',r:2+Math.random()*2.5})))}c.z+=56}drawCoins.push(c)}
  let ci=0;drawCoins.sort((a,b)=>b.z-a.z);
  for(const o of this.objs){while(ci<drawCoins.length&&drawCoins[ci].z>o.z){this.coin(drawCoins[ci]);ci++}
   const q=this.P(o.z),sc=f/o.z,h=o.s.h*o.k*sc*.62,w=h*o.s.w,sx=q.cx+o.side*o.lat*sc;if(sx+w<-20||sx-w>W+20)continue;
   const al=clamp((zF-o.z)/7,0,1);x.globalAlpha=al;x.fillStyle='rgba(30,55,20,.2)';x.beginPath();x.ellipse(sx,q.y,w*.36,w*.07+1,0,0,7);x.fill();x.drawImage(o.s.c,sx-w*o.s.ax,q.y-h,w,h);x.globalAlpha=1}
  while(ci<drawCoins.length)this.coin(drawCoins[ci++]);
  // light rays
  x.globalCompositeOperation='lighter';for(let k=0;k<3;k++){const a=.04+.03*Math.sin(this.t*.5+k*2);g=x.createLinearGradient(sx,sy,sx-W*.4,H);g.addColorStop(0,`rgba(255,240,190,${a*2})`);g.addColorStop(1,'rgba(255,240,190,0)');x.fillStyle=g;x.beginPath();x.moveTo(sx,sy);x.lineTo(W*(.05+k*.18),H);x.lineTo(W*(.16+k*.18),H);x.closePath();x.fill()}x.globalCompositeOperation='source-over';
  // particles
  for(const a of this.amb){a.p+=dt;const px=(a.x*W+Math.sin(a.p*.7)*20+this.t*6*a.s)%W,py=(a.y*H*.8+H*.15+Math.cos(a.p*.9)*14);x.globalAlpha=.45+.45*Math.sin(a.p*2);x.fillStyle=a.c;x.beginPath();x.arc(px,py,1.4*a.s+.6,0,7);x.fill()}x.globalAlpha=1;
  this.parts=this.parts.filter(q=>(q.l-=dt)>0);for(const q of this.parts){q.vy+=140*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;x.globalAlpha=clamp(q.l*1.4,0,1);x.fillStyle=q.c;this.star(q.x,q.y,q.r);}x.globalAlpha=1},
 quad(a,b,c,d,e,f2,g,h){const x=this.x;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f2);x.lineTo(g,h);x.closePath();x.fill()},
 star(cx,cy,r){const x=this.x;x.beginPath();x.moveTo(cx,cy-r*2);x.quadraticCurveTo(cx,cy,cx+r*2,cy);x.quadraticCurveTo(cx,cy,cx,cy+r*2);x.quadraticCurveTo(cx,cy,cx-r*2,cy);x.quadraticCurveTo(cx,cy,cx,cy-r*2);x.fill()},
 coin(c){if(c.z>58)return;const x=this.x,q=this.P(c.z),sc=this.f/c.z,r=.2*sc,bob=Math.sin(this.t*3+c.o)*.06*sc,cy=q.y-.55*sc+bob;const al=clamp((60-c.z)/8,0,1);
  x.globalAlpha=al*.5;const g=x.createRadialGradient(q.cx,cy,0,q.cx,cy,r*2.4);g.addColorStop(0,'rgba(255,240,170,.9)');g.addColorStop(1,'rgba(255,240,170,0)');x.fillStyle=g;x.fillRect(q.cx-r*2.4,cy-r*2.4,r*4.8,r*4.8);
  x.globalAlpha=al;x.save();x.translate(q.cx,cy);x.scale(Math.abs(Math.cos(this.t*2.4+c.o))*.8+.2,1);x.fillStyle='#f2bf4f';this.star(0,0,r*.6);x.fillStyle='#fff3c0';this.star(-r*.08,-r*.1,r*.28);x.restore();x.globalAlpha=1},
 cloud(cx,cy,s){const x=this.x;x.fillStyle='rgba(255,255,255,.92)';x.beginPath();x.ellipse(cx,cy,34*s,11*s,0,0,7);x.arc(cx-13*s,cy-6*s,13*s,0,7);x.arc(cx+6*s,cy-12*s,17*s,0,7);x.arc(cx+22*s,cy-4*s,11*s,0,7);x.fill()}
};

