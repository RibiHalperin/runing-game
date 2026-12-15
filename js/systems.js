// STORY SYSTEMS: stages, quests, friendship, energy, shops, cinematics, the Book, guide.
// Lines 2861-3111 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== STORY SYSTEMS: stages, quests, friendship, energy, shards, rooms =====================
function ensureState(){const d={stMin:0,totMin:0,xp:0,q:{},fr:{},frDay:{},en:100,enT:Date.now(),shards:[],inv:{},camLv:1,room:null,doors:{},restT:0,seen:{}};for(const k in d)if(S[k]==null)S[k]=d[k]}
ensureState();
// ---------- friendship ----------
function fr(id){return S.fr[id]||0}
function hearts(id){return Math.min(5,Math.floor(fr(id)/4))}
function heartsHTML(id){const h=hearts(id);return `<span class="hearts">${'♥'.repeat(h)}<i>${'♥'.repeat(5-h)}</i></span>`}
function addFr(id,n){if(!NPCS[id]||id==='bokeh'||id==='grandma')return;const before=hearts(id);S.fr[id]=Math.min(20,fr(id)+n);const after=hearts(id);save();
 if(after>before){const r=10*after;S.coins+=r;S.xp=(S.xp||0)+10;save();refreshHUD();setTimeout(()=>{toast(`${NPCS[id].name} likes you more! ${'♥'.repeat(after)} · +${r} sparkles`,3400);confetti('#f6a6c1',50);snd('magic')},300)}
 checkQuests()}
// ---------- energy & level ----------
function enMax(){return 100+(S.own.charm?25:0)}
function energyTick(){const now=Date.now();if(!S.enT)S.enT=now;const steps=Math.floor((now-S.enT)/240000);if(steps>0){S.en=Math.min(enMax(),S.en+steps);S.enT+=steps*240000;save()}}
function useEnergy(n){energyTick();if(S.en<n){snd('no');modal(`<div class="panel pop" style="text-align:center"><div style="font-size:46px">🥱</div><h2>Too tired</h2><p>You need ${n} energy and you have ${Math.round(S.en)}. Eat something at Martha's Bakery, rest in Grandma's armchair, or wait a little (energy refills by itself).</p><button class="btn" id="enOk">OK</button></div>`,true);$('#enOk').onclick=closeModal;return false}S.en-=n;save();refreshHUD();return true}
function level(){return Math.floor(Math.sqrt((S.xp||0)/15))+1}
function satLevel(){if(S.end)return 1;return clamp(.16+S.ch*.05+Object.keys(S.repairs).length*.07+S.shards.length*.05,0,.88)}
// ---------- quests & stages ----------
function curQuests(){return(CHAPTERS[S.ch]||{}).quests||[]}
function qDone(q){if(S.q[q.id])return true;if(q.t==='hearts'&&hearts(q.npc)>=q.n)return true;if(q.t==='buy'&&(S.own[q.item]||S.lens[q.item]))return true;return false}
function completeQuest(id){if(S.q[id])return;const q=curQuests().find(x=>x.id===id);S.q[id]=1;S.xp=(S.xp||0)+15;S.coins+=10;save();refreshHUD();if(q){setTimeout(()=>{toast('✓ '+q.text+'  +10 ✦',3200);snd('magic')},200)}setTimeout(checkStage,1500)}
function checkQuests(){curQuests().forEach(q=>{if(!S.q[q.id]&&(q.t==='hearts'||q.t==='buy')&&qDone(q))completeQuest(q.id)})}
function stageInfo(){const c=CHAPTERS[S.ch];if(!c)return null;const need=STAGE_MIN[S.ch]||0;return{c,need,min:Math.min(need,Math.floor(S.stMin||0)),walks:S.wi>=c.walks.length,quests:curQuests().every(qDone),left:curQuests().filter(q=>!qDone(q))}}
function checkStage(){if(S.end||curScr!=='sWorld'||modalOpen())return;const i=stageInfo();if(!i||i.c.final)return;if(i.walks&&i.quests&&i.min>=i.need)chapterClear()}
function stageHint(){const i=stageInfo();if(!i)return'';const bits=[];if(!i.walks)bits.push(`the story walk "${i.c.walks[S.wi].title}"`);if(i.min<i.need)bits.push(`${i.need-i.min} more walking minutes`);if(i.left.length)bits.push(i.left.map(q=>q.text.toLowerCase()).join(', '));return bits.length?'Still to do: '+bits.join(' · '):''}
// ---------- HUD ----------
function refreshHUD(){energyTick();const c=$('#wCoins');if(c)c.innerHTML=`${sparkle()} ${S.coins}`;const f=$('#wFilm');if(f)f.innerHTML=`⚡ ${Math.round(S.en)}`;
 const st=$('#wStg');if(st){const i=stageInfo();if(S.end){st.innerHTML=`<b>Lumen Falls glows again ✨</b>`}else if(i){const p=i.need?i.min/i.need:1;const qn=curQuests().filter(qDone).length,qt=curQuests().length;st.innerHTML=`<div class="stT"><b>Stage ${S.ch+1} · ${i.c.title}</b><span>Lv ${level()}</span></div><div class="stBar"><i style="width:${Math.round(p*100)}%"></i></div><small>${i.need?`🚶 ${i.min}/${i.need} min`:'🏃 The race'} · 📜 ${qn}/${qt} · ${i.walks?'✓ story walk':'▶ story walk'}</small>`}}}
setInterval(()=>{if(curScr==='sWorld')refreshHUD()},30000);
// ---------- talking ----------
const QUEST_LINES={
 milo1:['moss',"Hey! You must be Nora's grandkid! Welcome, welcome! I'm Milo. I pick up the bins. Your grandma left me lemonade every Thursday. If you need anything, I'm everywhere. Literally. It's my route."],
 rosie1:['fennel',"Oh! Nora's grandchild! Come in, come in! Food, clothes, furniture, gifts, gossip. Mostly gossip. Did you know someone broke into your house after the funeral? Everyone knows. I told them."],
 silas1:['zalman',"So you're the one. You have her eyes. Nora gave me a key to her attic. 'For emergencies,' she said. I suppose you are the emergency. Take it."],
 dot1:['dot',"Officer Dot. That's Biscuit. Biscuit does not like cats. Someone ran past the cemetery at midnight. Not Silas. Silas doesn't run. Silas barely walks."],
 agnes1:['petunia',"No. ...Fine. You may look at the books. You may not look at the archive. The archive is for people I like. I don't like people."],
 holt1:['noni',"Welcome to Lumen Falls! I'm Simon. That's Claire, she's baking. Those two monsters are Little Nora and Theo. Anything you need, the Holts look after this town. Find anything interesting in your grandma's boxes?"],
 martha1:['miri',"My mother's cake tin. From 1956. Gone, from my own shelf! If you find it, I'll bake you something. Something good. Not just adequate."],
 wren1:['lou',"Ah. You have Nora's camera. I knew her, long ago. We wrote letters for forty years. I came to Lumen Falls because her letters stopped."],
 mayor1:['pim',"Mayor Edward Crane! I'm only here on Mondays, but for you, Tuesday too. You want to know about my museum? Of course you do. Everyone wants to know about my museum."],
 milo2:['moss',"The tin? I... found it. In a bin. Somebody pays me to collect old stuff. Letters with money. Fancy paper. I never asked. I'm sorry."],
 simon2:['noni',"Through the camera, Simon's pocket watch glows pink. Bright pink. He has no idea... does he? \"Something on my face?\" he asks. \"No,\" you say."],
 kids2:['twins',"Little Nora: Dad's watch? Theo: We'll get it! Little Nora: We'll BORROW it. Theo: Spy mission!"],
 theo:['twins',"Theo: The night after Grandma Nora's funeral, Dad went for a run. At midnight. In his red shoes. Little Nora: Dad never runs at night. Theo: He said he was home. He wasn't home."],
 dot2:['dot',"Simon Holt? The nicest man in town? ...Biscuit growls at him every single day. I thought Biscuit was being rude. Biscuit was being a detective."],
 milo3:['moss',"It was Simon's paper. I knew it. I'm so sorry. I'll help. Whatever you need. I'll even stop reading letters."],
 silas3:['zalman',"The founders' bell, up on the hill. It rang when the stone broke and never rang again. I always knew. I was too old to climb. You're not."]};
function firstLine(id){const w=curWalk();const intro=w&&w.intro[0]===id;const c=CHAPTERS[S.ch]||{};
 if(S.end)return pick(["The square glows again. I can't stop smiling. Don't tell anyone.","Thank you, "+nm()+". Nora would be so proud."]);
 const q=curQuests().find(q=>q.t==='talk'&&q.npc===id&&!S.q[q.id]);if(q&&QUEST_LINES[q.id])return QUEST_LINES[q.id][1];
 if(intro)return w.intro[1];if(id===c.suspect)return pick(["Everyone's looking at me funny today.","If you've come to accuse me, take a number."]);
 if(hearts(id)<1&&['miri','petunia','zalman'].includes(id))return pick(["...What.","Hm.","We're busy. We're always busy."]);return pick(BANTER[id]||["Hello!"])}
function giftsOwned(){return SHOP_GIFTS.filter(g=>g.id!=='gift_party'&&(S.inv[g.id]||0)>0)}
function talk(id){S.talks++;const w=curWalk();const intro=w&&w.intro[0]===id&&!S.end;let first=(World.pre||{})[id]||firstLine(id);if(World.pre)delete World.pre[id];
 const day=new Date().toISOString().slice(0,10);if(S.frDay[id]!==day){S.frDay[id]=day;addFr(id,2)}
 const q=curQuests().find(q=>q.t==='talk'&&q.npc===id&&!S.q[q.id]);if(q){completeQuest(q.id);addFr(id,2)}
 const show=(txt,stage)=>{const g=giftsOwned();const replies=stage===0?[["What's new in town?",'news'],['How are you?','chat'],...(g.length?[['Give a gift 🎁','gift']]:[]),...(intro?[[`Let's start the walk!`,'walk']]:[]),['Bye!','bye']]:[['Thanks!','bye'],['Anything else?','chat']];
  modal(`<div class="panel talk"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG(id)}</div><div style="flex:1"><div class="kicker">${NPCS[id].role}</div><h2>${NPCS[id].name}</h2>${heartsHTML(id)}</div>${sayBtn(id,txt)}</div><p style="font-size:18px">${txt}</p>
  <div class="replies">${replies.map(([t,k])=>`<button class="reply" data-r="${k}">${t}</button>`).join('')}</div></div>`);speak(id,txt);
  $$('.reply').forEach(b=>b.onclick=()=>{const r=b.dataset.r;snd('tap');if(r==='bye'){stopSpeak();closeModal();setTimeout(checkStage,400);return}if(r==='walk'){stopSpeak();closeModal();openWalkCard();return}
   if(r==='gift'){const it=g[0];S.inv[it.id]--;const n=it.id==='g_book'&&id==='petunia'?8:it.id==='g_book'?4:4;addFr(id,n);save();show(pick(GIFT_LINES[id]||["For me? Thank you!"]),1);return}
   if(r==='news')show(newsLine(id),1);else show(pick(BANTER[id]||['...']),1)})};show(first,0)}
const GIFT_LINES={moss:["For me?! Nobody gives the bin guy presents. I'm keeping this forever."],fennel:["A gift! Oh, I'm telling EVERYONE about this."],miri:["...Thank you. That's... adequate. Very adequate."],zalman:["Hm. Nora used to bring me things like this. Thank you, child."],petunia:["A BOOK. ...You may call me Agnes. Not out loud."],dot:["Biscuit says thank you. Biscuit also says it's his now."],twins:["Little Nora: For us?! Theo: Best day EVER."],noni:["How thoughtful! The Holts won't forget this."],lou:["A fine object. It will be loved."],pim:["A gift for the Mayor! I shall cut a ribbon for it."]};
function newsLine(id){const c=CHAPTERS[S.ch];if(S.end)return'No news! Just happy news. Everything is in colour!';if(c.suspect===id)return"Fine. I know what people say. Ask your questions on your walk.";
 if(c.suspect)return `Have you heard? Everyone's whispering about ${NPCS[c.suspect].name}. ${pick(["I don't believe it.","I totally believe it.","I have no opinion. (I have many opinions.)"])}`;return c.rumour}
function hintText(){if(S.end)return"Lumen Falls glows again! Take free walks, finish side stories, decorate the house.";const h=stageHint();return h||'Talk to people, then press WALK when you are ready.'}
// ---------- places & shops ----------
function openPlace(kind){snd('tap');({camera:shopCamera,fennel:shopFennel,hall:townHall,board:noticeBoard,home:openHome,bakery:shopFood})[kind]()}
function itemLabel(p){const L={box:S.q.box?'The old box (empty)':"Open Grandma's box",photo:'A photo of Nora',chair:"Rest in Grandma's armchair",musicbox:'An old music box',desk:"Grandma's diary pages",puzzle:'The photo puzzle',archive:'The 1956 archive',ledger:"The Mayor's museum list",party:'The birthday table',shedbox:'A locked box',silasphoto:'An old photo',hallboard:'Town notices & repairs'};return p.label||L[p.id]||'Look'}
function roomEntered(id){const k='room_'+id;if(S.seen[k])return;S.seen[k]=1;save();const L={home:null,home_attic:"Dusty. Grandma never let me up here. Now I see why. Look at that music box.",home_study:"Grandma's study. She spent seventy years at that desk.",post:"Shh. That's the only word Agnes knows.",library_archive:"The archive. Smells like old newspaper and secrets.",clockshop:"The Holt house. Everything is so... perfect. Too perfect?",holt_shed:"The shed. Running shoes by the door. Red ones. Big ones.",camera:"Antiques. Every object here remembers someone.",petunia:"Forty vases of fresh flowers. Not one guest chair."}[id];if(L)setTimeout(()=>worldBubble('bokeh',L),300)}
function roomItem(room,id){snd('tap');
 if(id==='counter'){({bakery:shopFood,camera:shopCamera,fennel:shopFennel})[room]();return}
 if(id==='hallboard'){noticeBoard();return}
 if(id==='box'){if(S.q.box){bokehSay("Empty now. Grandma's camera is yours. The diary, too. What's left of it.");return}return playDiary(()=>{S.lens.none=1;save();convo(CONVOS.after_diary,()=>{completeQuest('box');Guide.kick()})})}
 if(id==='photo'){bokehSay("Nora at ten, in her yellow coat. Look behind her: the square is glowing. In colour. That's the Lumen Stone.");return}
 if(id==='chair'){const now=Date.now();if(now-(S.restT||0)<2*3600e3){bokehSay("You already rested. Go walk. I'll keep the chair warm. Forever.");return}S.restT=now;S.en=Math.min(enMax(),S.en+30);save();refreshHUD();toast('Rested. +30 energy ⚡');return}
 if(id==='musicbox'){if(S.shards.includes(1)){bokehSay('It still plays her song. Just quieter, without the shard.');return}if(S.ch<1){bokehSay("It's stuck. Grandma's diary says it only opens for 'the one who listens'. Maybe later.");return}return shardReveal(1,"The music box opens and plays Grandma's song. Inside, under the little dancer: a crystal that hums. A shard of the Lumen Stone!",()=>completeQuest('musicbox'))}
 if(id==='desk'){const n=S.clues.length;modal(`<div class="panel pop"><div class="kicker" style="text-align:center">Grandma Nora's desk</div><div class="letter"><p>${esc(DIARY.slice(0,4).map(d=>d[1]).join('\n\n'))}</p></div><p class="sub" style="text-align:center">${n} clue${n===1?'':'s'} collected. Find the torn pages to learn the rest.</p><button class="btn" id="dOk">Close</button></div>`,true);$('#dOk').onclick=closeModal;return}
 if(id==='puzzle'){if(S.ch<7){bokehSay("Grandma's photo puzzle. Four empty frames. Photos from our walks will fill it, one day.");return}const ph=S.album.slice(0,4);modal(`<div class="panel pop" style="text-align:center"><div class="kicker">The photo puzzle</div><div class="pz">${[0,1,2,3].map(i=>ph[i]?`<img src="${ph[i].src}">`:`<div class="pzE">?</div>`).join('')}</div><p>Four photos from your walks, side by side. In the corner of every one, the same shadow: a tall man in red running shoes, outside Grandma's house.</p><button class="btn" id="pzOk">Simon...</button></div>`,true);$('#pzOk').onclick=()=>{closeModal();completeQuest('puzzle')};return}
 if(id==='archive'){if(!S.clues.includes('clipping'))S.clues.push('clipping');save();modal(`<div class="panel pop" style="text-align:center"><div class="kicker">The 1956 archive</div><div class="shard">${clueSVG('poster')}</div><h2>FOUNDERS' DAY ENDS IN CHAOS</h2><p>"The Lumen Stone, symbol of our town for two centuries, cracked during a scuffle. Witnesses: a girl, Nora W., aged 10, and a young gravedigger, Silas."</p><button class="btn" id="aOk">So Silas was a witness</button></div>`,true);$('#aOk').onclick=()=>{closeModal();completeQuest('archive')};return}
 if(id==='ledger'){if(S.ch<4){bokehSay("The Mayor's desk. Very tidy. Suspiciously tidy.");return}modal(`<div class="panel pop"><div class="kicker" style="text-align:center">"Museum of 1956" · acquisitions</div><div class="letter"><p>1. Founders' cake tin (Bell family) — STOLEN\n2. Library reading lamp (Pell) — STOLEN\n3. Brass compass (Whitfield) — sold to an antique dealer\n4. Pocket watch, found in the creek 1996 (Holt) — owner refuses\n5. The founders' bell — too heavy\n\nNote to self: say sorry for Grandfather.</p></div><button class="btn" id="lOk">A pocket watch from 1996...</button></div>`,true);$('#lOk').onclick=()=>{closeModal();completeQuest('ledger')};return}
 if(id==='party'){if(S.ch<5){bokehSay("A table. For parties. The Holts have a lot of parties.");return}if(S.q.party){bokehSay("Leftover cake. I'm not saying I ate some. I'm not saying I didn't.");return}if(!S.own.gift_party){bokehSay("You can't go to a birthday party empty-handed. Rosie sells presents.");return}addFr('twins',6);addFr('noni',2);modal(`<div class="panel pop" style="text-align:center"><div style="font-size:54px">🎂</div><h2>Happy birthday, Little Nora!</h2><p>She loves the snow globe. Theo is jealous of the snow globe. Claire's cookies are perfect. Simon keeps checking his pocket watch.</p><button class="btn" id="ptOk">Lovely party</button></div>`,true);$('#ptOk').onclick=()=>{closeModal();completeQuest('party')};return}
 if(id==='shedbox'){if(!S.clues.includes('pages'))S.clues.push('pages');save();modal(`<div class="panel pop" style="text-align:center"><div class="kicker">Inside the box</div><div class="shard">${clueSVG('poster')}</div><h2>Grandma's torn pages</h2><p>In Nora's handwriting: "The Holt boy found something in the creek in 1996. Since then, everything goes his way. I think it's a shard. I think he knows. I think he is watching me."</p><button class="btn" id="sbOk">It was Simon</button></div>`,true);$('#sbOk').onclick=()=>{closeModal();completeQuest('shed')};return}
 if(id==='silasphoto'){bokehSay("Silas and Nora, 1956. He's holding her hand. She's holding something glowing behind her back. Sneaky Nora.");return}
 bokehSay('Hm. Nothing special.')}
function shardReveal(n,text,cb){if(!S.shards.includes(n))S.shards.push(n);S.xp=(S.xp||0)+30;save();snd('magic');confetti('#bfe8ff',120);
 modal(`<div class="panel pop" style="text-align:center"><div class="kicker">Shard ${n} of 5</div><div class="shardBig">${shardSVG(true)}</div><h2>${SHARDS[n-1].name}</h2><p>${text}</p><div class="shardRow">${[1,2,3,4,5].map(i=>`<span class="${S.shards.includes(i)?'on':''}">${shardSVG(S.shards.includes(i))}</span>`).join('')}</div><button class="btn" id="shOk">Wow</button></div>`,true);speak('bokeh',text);
 $('#shOk').onclick=()=>{stopSpeak();closeModal();if(cb)cb();refreshHUD()}}
function shardSVG(on){return `<svg viewBox="0 0 40 50"><defs><linearGradient id="shg${on?1:0}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${on?'#e9fbff':'#ddd6c8'}"/><stop offset=".5" stop-color="${on?'#8fd8f0':'#bdb5a6'}"/><stop offset="1" stop-color="${on?'#c9a2f0':'#9a9284'}"/></linearGradient></defs><path d="M20 2 L34 18 L28 46 L12 46 L6 18 Z" fill="url(#shg${on?1:0})" stroke="${on?'#6fb6d8':'#8a8273'}" stroke-width="2"/><path d="M20 2 L22 24 L28 46 M22 24 L6 18 M22 24 L34 18" stroke="#fff" stroke-opacity=".5" fill="none"/></svg>`}
function shopFood(){const L="Martha's Bakery. Buy something. You look like you walked too far.";
 const m=modal(`<div class="panel shop"><div class="mh"><div class="pf" style="width:60px;height:60px">${npcSVG('miri')}</div><div style="flex:1"><div class="kicker">Martha's Bakery</div><h2>Food = energy</h2>${heartsHTML('miri')}</div><div class="chip">${coinTxt(S.coins)}</div></div><p>${L} <b>⚡ ${Math.round(S.en)}/${enMax()}</b></p>
 ${SHOP_FOOD.map(it=>`<div class="acc"><span class="em">${it.id==='muffin'?'🧁':it.id==='pie'?'🥧':'☕'}</span><div style="flex:1"><b>${it.name}</b><small style="display:block;color:var(--ink2)">${it.desc}</small></div><button class="btn sm" data-buy="${it.id}">${coinTxt(it.price)}</button></div>`).join('')}
 <button class="btn ghost" id="sX">Leave</button></div>`);speak('miri',L);
 $$('[data-buy]',m).forEach(b=>b.onclick=()=>{const it=SHOP_FOOD.find(i=>i.id===b.dataset.buy);if(S.en>=enMax()){toast("You're full of energy already!");return}if(!spend(it.price,it.name))return;S.en=Math.min(enMax(),S.en+it.en);save();refreshHUD();snd('coin');toast(`Yum! +${it.en} energy ⚡`);shopFood()});$('#sX').onclick=()=>{stopSpeak();closeModal()}}
function shopCamera(){const L=S.ch<4?"Every object remembers the hand that held it. Look around, take your time.":"Ah, Nora's grandchild. I have something of hers. When you're ready.";
 const m=modal(`<div class="panel shop"><div class="mh"><div class="pf" style="width:60px;height:60px">${npcSVG('lou')}</div><div style="flex:1"><div class="kicker">Wren's Antiques</div><h2>Rare things</h2>${heartsHTML('lou')}</div><div class="chip">${coinTxt(S.coins)}</div></div><p>${L}</p>
 ${SHOP_CAMERA.map(it=>{const owned=(it.lens&&S.lens[it.id])||(it.special&&S.own[it.id]);const locked=it.after&&S.ch<it.after;return `<div class="acc"><span class="em">${it.id==='film'?'🎞️':it.id==='echo'?'🟤':it.id==='compass'?'🧭':it.id==='charm'?'🍀':'🌙'}</span><div style="flex:1"><b>${it.name}</b><small style="display:block;color:var(--ink2)">${it.desc}${it.id==='film'?` You have ${S.film}.`:''}</small></div>${owned?'<span class="tag ok">Owned</span>':locked?`<span class="tag">Stage ${it.after+1}</span>`:`<button class="btn sm" data-buy="${it.id}">${coinTxt(it.price)}</button>`}</div>`}).join('')}
 <button class="btn ghost" id="sX">Leave</button></div>`);speak('lou',L);
 $$('[data-buy]',m).forEach(b=>b.onclick=()=>{const it=SHOP_CAMERA.find(i=>i.id===b.dataset.buy);if(!spend(it.price,it.name))return;if(it.id==='film')S.film+=5;else if(it.lens)S.lens[it.id]=1;else S.own[it.id]=1;save();refreshHUD();confetti('#ffe08a',30);
  if(it.id==='compass'){stopSpeak();closeModal();return shardReveal(2,"The compass needle spins and points... at the camera. You open the back of the compass: a second shard, glowing. Grandma's compass was carrying it all along.",()=>{checkQuests();addFr('lou',4)})}
  checkQuests();shopCamera()});$('#sX').onclick=()=>{stopSpeak();closeModal()}}
function shopFennel(tab='gifts'){const items=tab==='clothes'?SHOP_CLOTHES:tab==='home'?SHOP_HOME:SHOP_GIFTS.filter(g=>!g.after||S.ch>=g.after);
 const m=modal(`<div class="panel shop"><div class="mh"><div class="pf" style="width:60px;height:60px">${npcSVG('fennel')}</div><div style="flex:1"><div class="kicker">Hartley's General Store</div><h2>Everything + gossip</h2>${heartsHTML('fennel')}</div><div class="chip">${coinTxt(S.coins)}</div></div>
 <div class="seg" style="align-self:center"><button data-t="gifts" class="${tab==='gifts'?'on':''}">Gifts</button><button data-t="clothes" class="${tab==='clothes'?'on':''}">Clothes</button><button data-t="home" class="${tab==='home'?'on':''}">Home</button></div>
 ${tab==='clothes'?`<div class="cPrev sm">${personFront(S.av,wear())}</div>`:''}${tab==='gifts'?'<p class="sub">Gifts make people like you. Give them when you talk.</p>':''}
 ${items.map(it=>{const own=S.own[it.id];const cnt=S.inv[it.id]||0;const on=tab==='clothes'&&(S.wear[it.slot]===it.id||(it.slot==='scarf'&&S.wear.scarf)||(it.slot==='glasses'&&S.wear.glasses));
  if(tab==='gifts')return `<div class="acc"><span class="em">${it.id==='g_flowers'?'💐':it.id==='g_choc'?'🍫':it.id==='g_book'?'📕':'🎁'}</span><div style="flex:1"><b>${it.name}</b><small style="display:block;color:var(--ink2)">${it.desc}${cnt?` · you have ${cnt}`:''}</small></div>${it.id==='gift_party'&&own?'<span class="tag ok">Bought ✓</span>':`<button class="btn sm" data-buy="${it.id}">${coinTxt(it.price)}</button>`}</div>`;
  return `<div class="acc"><div style="flex:1"><b>${it.name}</b></div>${own?(tab==='clothes'?`<button class="btn sm ${on?'green':'ghost'}" data-w="${it.id}">${on?'Wearing ✓':'Wear'}</button>`:'<span class="tag ok">At home ✓</span>'):`<button class="btn sm" data-buy="${it.id}">${coinTxt(it.price)}</button>`}</div>`}).join('')}
 <button class="btn ghost" id="sX">Leave</button></div>`);
 $$('[data-t]',m).forEach(b=>b.onclick=()=>shopFennel(b.dataset.t));
 $$('[data-buy]',m).forEach(b=>b.onclick=()=>{const it=items.find(i=>i.id===b.dataset.buy);if(!spend(it.price,it.name))return;if(tab==='gifts'){if(it.id==='gift_party')S.own.gift_party=1;else S.inv[it.id]=(S.inv[it.id]||0)+1}else{S.own[it.id]=1;if(tab==='clothes')equip(it);else S.house[it.id]=1}save();confetti('#f6a6c1',30);snd('coin');checkQuests();shopFennel(tab)});
 $$('[data-w]',m).forEach(b=>b.onclick=()=>{const it=SHOP_CLOTHES.find(i=>i.id===b.dataset.w);equip(it,true);shopFennel('clothes')});$('#sX').onclick=closeModal}
function townHall(){noticeBoard()}
// ---------- cinematics ----------
function playDiary(cb){let i=0;const arts=['festival','friends','moss','festival'];const step=()=>{const[who,t]=DIARY[i];const last=i===DIARY.length-1;
  modal(`<div class="panel pop diary"><div class="kicker" style="text-align:center">${who==='grandma'?"Grandma Nora's diary":'Bokeh'}</div>${who==='grandma'?`<div class="dArt">${echoArtSVG(arts[i]||'festival')}</div><div class="letter"><p>${esc(t)}</p></div>`:bubbleHTML('bokeh',t,1)}<button class="btn" id="dyN">${last?'Close the diary':'Next page'}</button></div>`,true);speak(who,t);
  $('#dyN').onclick=()=>{stopSpeak();if(last){closeModal();cb&&cb()}else{i++;step()}}};step()}
function newMorning(){const c=CHAPTERS[S.ch];if(!c)return go('sWorld');S.rumour[S.ch]=1;save();
 modal(`<div class="panel pop morning" style="text-align:center"><div class="sunrise">${sunSVG()}</div><div class="kicker">Stage ${S.ch+1} · A new morning</div><h2>${c.title}</h2>${bubbleHTML('bokeh',c.rumour,1)}<button class="btn" id="nmOk">Let's go</button></div>`,true);speak('bokeh',c.rumour);
 $('#nmOk').onclick=()=>{stopSpeak();closeModal();go('sWorld');if(c.start&&c.start.lens&&!S.lens[c.start.lens]){S.lens[c.start.lens]=1;save();setTimeout(()=>worldBubble('bokeh',c.start.line),900)}}}
function sunSVG(){return `<svg viewBox="0 0 200 90"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd9a8"/><stop offset="1" stop-color="#fff3df"/></linearGradient></defs><rect width="200" height="90" fill="url(#sky)" rx="14"/><circle cx="100" cy="78" r="30" fill="#ffc35c"/>${[0,1,2,3,4,5,6].map(k=>{const a=Math.PI+k*Math.PI/6;return `<line x1="${100+Math.cos(a)*38}" y1="${78+Math.sin(a)*38}" x2="${100+Math.cos(a)*50}" y2="${78+Math.sin(a)*50}" stroke="#ffb340" stroke-width="4" stroke-linecap="round"/>`}).join('')}<path d="M0 78 Q50 66 100 76 T200 72 V90 H0Z" fill="#9fb59a"/></svg>`}
function chapterClear(){const c=CHAPTERS[S.ch];const cl=c.clear;if(cl.ending)return playEnding();
 S.coins+=cl.reward;S.xp=(S.xp||0)+40;const gotShard=cl.shard&&!S.shards.includes(cl.shard);if(cl.shard&&!S.shards.includes(cl.shard))S.shards.push(cl.shard);
 const camUp={0:2,2:3,4:4,5:5}[S.ch];if(camUp)S.camLv=Math.max(S.camLv||1,camUp);
 S.ch++;S.wi=0;S.stMin=0;save();if(World.ready)World._npcCh=null;confetti('#ffe08a',120);snd('magic');
 modal(`<div class="panel pop" style="text-align:center"><div class="kicker">Stage ${S.ch} complete</div><h2 style="font-size:28px">${cl.title}</h2>${cl.shard?`<div class="shardBig">${shardSVG(true)}</div>`:''}<p>${cl.text}</p><div class="coinsBig">+${cl.reward} ${sparkle()}</div>${camUp?`<div class="note">📷 Camera level ${camUp}!</div>`:''}<button class="btn" id="ccOk">The next morning…</button></div>`,true);speak('bokeh',cl.title+'. '+cl.text);
 $('#ccOk').onclick=()=>{stopSpeak();closeModal();newMorning()}}
function playEnding(){let i=0;const step=()=>{const[who,t]=ENDING[i];const last=i===ENDING.length-1;if(i===3&&!S.shards.includes(5)){S.shards.push(5);if(!S.shards.includes(4))S.shards.push(4)}
  if(i===8){S.end=1;save();if(World.ready)World._npcCh=null;confetti('#ffe08a',200);confetti('#f6a6c1',150)}
  modal(`<div class="panel pop" style="text-align:center"><div class="kicker">${i<8?'The founders\' bell':'Lumen Falls'}</div>${i===3?`<div class="shardBig">${shardSVG(true)}</div>`:i===7||i===8?`<div class="shardRow big">${[1,2,3,4,5].map(()=>`<span class="on">${shardSVG(true)}</span>`).join('')}</div>`:''}${who==='grandma'?`<div class="letter"><p>${esc(t)}</p></div>`:bubbleHTML(who,t,1)}<button class="btn" id="enN">${last?'…':'Next'}</button></div>`,true);speak(who,t);
  $('#enN').onclick=()=>{stopSpeak();if(last){closeModal();toBeContinued()}else{i++;step()}}};step()}
function toBeContinued(){S.finSeen=1;save();modal(`<div class="panel pop tbc"><div class="tbcStone">${shardSVG(true)}</div><p class="tbcT">That night, in the empty square, the Lumen Stone began to shake.<br><br>A gloved hand reached out of the dark…</p><h2>To be continued</h2><button class="btn" id="tbOk">Back to Lumen Falls</button></div>`,true);snd('magic');$('#tbOk').onclick=()=>{closeModal();go('sWorld')}}
// ---------- the Book ----------
R.sJournal=(tab='story')=>{const T=[['story','Story','list'],['shards','Shards','star'],['people','People','user'],['clues','Clues','pin']];let body='';const c=CHAPTERS[S.ch];
 if(tab==='story'){const i=stageInfo();body=`${S.end?'<div class="note">The stone is home. Lumen Falls is in colour again.</div>':`<div class="jStage"><div class="kicker">Stage ${S.ch+1} of 10</div><h2>${c.title}</h2><p>${c.rumour}</p>${i&&i.need?`<div class="stBar big"><i style="width:${Math.round(i.min/i.need*100)}%"></i></div><small>🚶 ${i.min}/${i.need} walking minutes · every walk counts, free walks too</small>`:''}
  <div class="kicker" style="margin-top:12px">Story quests</div>${[...curQuests().map(q=>[qDone(q),q.text]),[i&&i.walks,`Story walk: ${c.walks[0].title}`]].map(([d,t])=>`<div class="qRow${d?' done':''}"><span>${d?'✓':'○'}</span>${t}</div>`).join('')}</div>`}
  <div class="kicker" style="margin:14px 0 8px">Stages</div>${CHAPTERS.map((ch,k)=>{const st=S.end||k<S.ch?'done':k===S.ch?'now':'lock';return `<div class="jc ${st}"><div class="jn">${k+1}</div><div style="flex:1"><b>${st==='lock'?'???':ch.title}</b>${st==='done'&&ch.clear&&ch.clear.title?`<small class="cl">${ch.clear.title}</small>`:''}</div></div>`}).join('')}`}
 if(tab==='shards')body=`<p class="sub">Five shards of the Lumen Stone, swallowed by objects in 1956.</p><div class="shardList">${SHARDS.map(s=>{const has=S.shards.includes(s.id);return `<div class="acc"><span class="sh">${shardSVG(has)}</span><div style="flex:1"><b>${has?s.name:'Shard '+s.id+' · ???'}</b><small style="display:block;color:var(--ink2)">${has?s.where:'Not found yet'}</small></div></div>`}).join('')}</div>`;
 if(tab==='people')body=Object.keys(NPCS).filter(id=>id!=='grandma'&&id!=='bokeh').map(id=>`<div class="acc"><div class="pf" style="width:48px;height:48px">${npcSVG(id)}</div><div style="flex:1"><b>${NPCS[id].name}</b><small style="display:block;color:var(--ink2)">${NPCS[id].role}</small>${heartsHTML(id)}</div>${(CHAPTERS[S.ch]||{}).suspect===id&&!S.end?'<span class="tag no">Suspect</span>':''}</div>`).join('');
 if(tab==='clues')body=`<div class="grid">${Object.entries(CLUES).map(([k,cl])=>{const has=S.clues.includes(k);return `<div class="slot">${clueSVG(cl.icon,!has)}<b>${has?cl.name:'???'}</b><small>${has?cl.desc:''}</small></div>`}).join('')}</div>`;
 $('#sJournal').innerHTML=`<div class="invTop"><button class="ib" id="jBack">${ic('back')}</button><h1>The Book</h1><div class="chip">🔮 ${S.shards.length}/5</div></div><div class="tabs">${T.map(([k,l,ii])=>`<button class="tab${k===tab?' on':''}" data-t="${k}">${ic(ii)}${l}</button>`).join('')}</div><div class="invBody">${body}</div>`;
 $('#jBack').onclick=()=>{snd('tap');go('sWorld')};$$('#sJournal .tab').forEach(b=>b.onclick=()=>{snd('tap');R.sJournal(b.dataset.t)})};
// ---------- quests screen: story quests on top ----------
{const _q=R.sQuests;R.sQuests=(tab='quests')=>{_q(tab);if(tab!=='quests'||S.end)return;const i=stageInfo();if(!i)return;const body=$('#sQuests .invBody');if(!body)return;
 body.insertAdjacentHTML('afterbegin',`<div class="jStage"><div class="kicker">Stage ${S.ch+1} · ${i.c.title}</div>${i.need?`<div class="stBar big"><i style="width:${Math.round(i.min/i.need*100)}%"></i></div><small>🚶 ${i.min}/${i.need} walking minutes</small>`:''}${curQuests().map(q=>`<div class="qRow${qDone(q)?' done':''}"><span>${qDone(q)?'✓':'○'}</span>${q.text}</div>`).join('')}</div>`)}}
// ---------- walk card energy ----------
{const _s=R.sStory;R.sStory=(def)=>{_s(def);const b=$('#sGo');if(!b||!def)return;const cost=def.kind==='free'?0:def.final?30:10;if(cost){b.insertAdjacentHTML('beforeend',` <small style="opacity:.75">⚡${cost}</small>`);const old=b.onclick;b.onclick=e=>{if(!useEnergy(cost))return;old&&old(e)}}}}

// ===================== GUIDE: tutorial conversations, objective, pointer, quest markers, NPCs who come to you =====================
const CONVOS={
 bk_meet:[
  ['bokeh',"Oh. It's you. Nora's grandkid. I'd get up, but I've been lying on her bed for a week and I'm not stopping now.",["Hi... wait, you can talk?","You must be Bokeh."]],
  ['bokeh',"Yes, I talk. Yes, I'm Bokeh. No, I don't do tricks. Nora left me to you. Or you to me. The will was unclear.",["Nice to meet you, Bokeh","Okay..."]],
  ['bokeh',"See the wooden box on the table? That's Nora's diary box. She wrote in it every night for sixty years. Right after my dinner.",["Her diary? Can I read it?"]],
  ['bokeh',"That's why she left it to you. Walk over and open it. I'll supervise from here.",["Okay!"]]],
 after_diary:[
  ['bokeh',"Pages torn out. Ten of them. Somebody was in here after the funeral. Somebody who knew exactly where she kept it.",["Who would do that?"]],
  ['bokeh',"Everybody in this town knew Nora. So: everybody. Start with Milo, he's right outside. He talks to everyone. Mostly to bins.",["Let's go find him"]]],
 milo1:[
  ['moss',"There you are! So? How's the old place? Find anything good in there?",["Pages are missing from her diary","Someone was in the house"]],
  ['moss',"What? In Nora's house? No way. ...Huh. I mean, the key IS under the frog. Everybody knows about the frog.",["Who else would know?"]],
  ['moss',"Rosie! Hartley's General Store, the pink roof, over that way. She knows who bought what, when, and why. Tell her Milo sent you.",["Thanks, Milo!"]]],
 rosie1:[
  ['fennel',"Oh my goodness. Nora's grandchild! In MY store! Come here, let me look at you. Same nose.",["Hi Rosie! Someone broke into her house."]],
  ['fennel',"A break-in? At Nora's? I heard a door at two in the morning, the night after the funeral, and I said to myself: Rosie, that's not the wind.",["Did you see who it was?"]],
  ['fennel',"No. But Nora walked every morning, same route, every day. She said the town tells you things if you walk slowly. Maybe it'll tell you.",["Then I'll walk her route"]],
  ['fennel',"Here, hot cocoa, on the house. Walking makes you hungry, hungry makes you tired. And come back! Gifts, clothes, furniture. Gossip is free.",["Thank you, Rosie!"]]]
};
function convo(lines,cb){let i=0;const step=()=>{const[who,t,reps]=lines[i];const last=i===lines.length-1;
  modal(`<div class="panel talk convo"><div class="mh"><div class="pf" style="width:64px;height:64px">${npcSVG(who)}</div><div style="flex:1"><div class="kicker">${who==='bokeh'?"Grandma's cat":NPCS[who].role}</div><h2>${NPCS[who].name}</h2>${who!=='bokeh'?heartsHTML(who):''}</div>${sayBtn(who,t)}</div><p style="font-size:18px">${t}</p>
  <div class="replies">${(reps||['…']).map((r,k)=>`<button class="reply me" data-k="${k}"><span class="meTag">${esc(nm())}</span>${esc(r)}</button>`).join('')}</div></div>`,true);speak(who,t);
  $$('.convo .reply').forEach(b=>b.onclick=()=>{snd('tap');stopSpeak();if(last){closeModal();cb&&cb()}else{i++;step()}})};step()}

// talk quests with a scripted conversation
const _talkBase=talk;
talk=function(id){const q=curQuests().find(q=>q.t==='talk'&&q.npc===id&&!S.q[q.id]);
 if(q&&CONVOS[q.id]){S.talks++;const day=new Date().toISOString().slice(0,10);if(S.frDay[id]!==day){S.frDay[id]=day;addFr(id,2)}
  return convo(CONVOS[q.id],()=>{completeQuest(q.id);addFr(id,2);if(q.id==='rosie1'){S.en=Math.min(enMax()+20,S.en+20);save();refreshHUD();setTimeout(()=>toast('☕ Hot cocoa from Rosie · +20 energy',3000),1800)}Guide.kick()})}
 return _talkBase(id)};

// ---------- what should the player do next ----------
function guideGoal(){if(S.end||!CHAPTERS[S.ch])return null;
 if(S.ch===0&&!S.seen.bk_meet)return{text:'Say hello to Bokeh',tgt:{k:'bokeh'}};
 for(const q of curQuests()){if(qDone(q))continue;
  if(q.t==='talk')return{text:q.text,tgt:{k:'npc',id:q.npc}};
  if(q.t==='item')return{text:q.text,tgt:{k:'prop',room:q.room,id:q.item}};
  if(q.t==='hearts')return{text:q.text,tgt:{k:'npc',id:q.npc}};
  return{text:q.text,tgt:null}}
 const i=stageInfo();if(!i)return null;
 if(!i.walks)return{text:`Start the story walk: ${i.c.walks[S.wi].title}`,tgt:{k:'btn',sel:'#wWalk'}};
 if(i.min<i.need)return{text:`Walk ${i.need-i.min} more minutes · any walk counts`,tgt:{k:'btn',sel:'#wWalk'}};
 return null}
function roomTownOf(r){let R=ROOMS[r];while(R&&R.parent)R=ROOMS[R.parent];return R&&R.town}
function keeperRoom(id){return Object.keys(ROOMS).find(r=>ROOMS[r].keeper&&ROOMS[r].keeper.id===id&&(!ROOMS[r].keeper.when||ROOMS[r].keeper.when()))}
function bldPos(id){const b=BLD.find(b=>b.id===id);if(!b)return null;const[x,z]=doorPos(b);return[x,World.groundY(x,z)+3.2,z]}
// target → 3D point (in the current space: a room or the town)
function guidePoint(t){const W=World;if(!t||t.k==='btn')return null;
 if(W.room){const R=ROOMS[S.room];const exit=[0,1.6,R.d/2-.4];
  if(t.k==='bokeh')return W.bk?[W.bk[0],W.bk[1]+.9,W.bk[2]]:null;
  if(t.k==='prop'){if(t.room===S.room){const p=R.props.find(p=>p.id===t.id);return p?[p.x,(p.y||.6)+1.1,p.z]:null}
   const d=(R.doors||[]).find(d=>d.to===t.room);if(d)return[d.x,2.6,d.z];return exit}
  if(t.k==='npc'){if(R.keeper&&R.keeper.id===t.id)return[R.keeper.x,2.7,R.keeper.z];return exit}
  return exit}
 if(t.k==='npc'){const n=(W.npcs||[]).find(n=>n.id===t.id);if(n)return[n.x,n.y+3.1,n.z];const r=keeperRoom(t.id);return r?bldPos(roomTownOf(r)):null}
 if(t.k==='prop')return bldPos(roomTownOf(t.room));
 if(t.k==='bokeh')return null;return null}

const Guide={sig:'',lastGoal:'',chaseT:0,autoT:{},
 kick(){this.lastGoal='';this.sig=''},
 wants(id){const q=curQuests().find(q=>(q.t==='talk'||q.t==='hearts')&&q.npc===id&&!qDone(q));if(q)return'quest';if(World.npcHasNews&&World.npcHasNews(id))return'quest';
  const day=new Date().toISOString().slice(0,10);return S.frDay[id]!==day?'chat':''},
 tick(W,dt){if(curScr!=='sWorld'||!W.on)return;const g=guideGoal();const key=g?g.text:'';
  // objective chip
  const gl=$('#wGoal');if(gl){if(key!==this.lastGoal){this.lastGoal=key;this.chaseT=0;gl.innerHTML=g?`<span class="gA">➜</span>${esc(g.text)}`:'';gl.classList.toggle('on',!!g);if(g){gl.classList.remove('pop');void gl.offsetWidth;gl.classList.add('pop')}}}
  const wb=$('#wWalk');if(wb)wb.classList.toggle('pulse',!!(g&&g.tgt&&g.tgt.k==='btn'&&!W.room));
  // labels with quest markers
  if(!W.room&&W.npcs){const sig=W.npcs.map(n=>n.id+this.wants(n.id)).join();if(sig!==this.sig){this.sig=sig;W.labels()}}
  // pointer
  const pin=$('#wPin');if(pin){let show=false;const pt=g&&!modalOpen()?guidePoint(g.tgt):null;
   if(pt&&W.VP){const q=W.proj(W.VP,pt[0],pt[1],pt[2]);let x,y,rot=0,edge=false;const M=46,Wd=W.W,H=W.H;
    if(q&&q[0]>M&&q[0]<Wd-M&&q[1]>110&&q[1]<H-200){x=q[0];y=q[1]}
    else{let dx=0,dy=1;if(q){dx=q[0]-Wd/2;dy=q[1]-H/2}
     const k=Math.min((Wd/2-M)/Math.abs(dx||1e-6),(H/2-170)/Math.abs(dy||1e-6));x=Wd/2+dx*k;y=H/2+dy*k;rot=Math.atan2(dy,dx)*180/Math.PI-90;edge=true}
    pin.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;pin.firstElementChild.style.transform=`rotate(${rot}deg)`;pin.classList.toggle('edge',edge);show=true}
   pin.classList.toggle('on',show)}
  if(W.room||modalOpen()){this.chaseT=0;return}
  // NPCs come to you: whoever has something for you walks over if you don't come
  const P=W.p;let goalNpc=g&&g.tgt&&g.tgt.k==='npc'?g.tgt.id:null;
  (W.npcs||[]).forEach(n=>{if(n.hx==null){n.hx=n.x;n.hz=n.z}const d=Math.hypot(P.x-n.x,P.z-n.z);const want=this.wants(n.id)==='quest';
   if(want&&n.id===goalNpc&&d<2.4&&!(this.autoT[n.id]>performance.now())){this.autoT[n.id]=performance.now()+8000;n.walk=0;W.nearKey=null;talk(n.id);return}
   let tx=null,tz=null;if(want&&n.id===goalNpc&&this.chaseT>(S.ch===0?5:9)&&d<38&&d>2){tx=P.x;tz=P.z}else if(Math.hypot(n.x-n.hx,n.z-n.hz)>.4&&!(want&&n.id===goalNpc)){tx=n.hx;tz=n.hz}
   if(tx==null){n.walk=0;return}const dd=Math.hypot(tx-n.x,tz-n.z);if(dd<(tx===P.x?1.9:.3)){n.walk=0;return}
   const sp=Math.min(dd,(tx===P.x?3.1:2)*dt),ux=(tx-n.x)/dd,uz=(tz-n.z)/dd;let nx=n.x+ux*sp,nz=n.z+uz*sp;
   const free=(x,z)=>W.walkable(x,z);
   if(!free(nx,nz)){const a1=Math.atan2(ux,uz)+.9,a2=a1-1.8;const t1=[n.x+Math.sin(a1)*sp,n.z+Math.cos(a1)*sp],t2=[n.x+Math.sin(a2)*sp,n.z+Math.cos(a2)*sp];if(free(...t1))[nx,nz]=t1;else if(free(...t2))[nx,nz]=t2;else{n.walk=0;return}}
   n.a=Math.atan2(nx-n.x,nz-n.z);n.x=nx;n.z=nz;n.y=W.groundY(nx,nz);n.walk=1;n.ph=(n.ph||0)+sp*2.6;
   if(tx===P.x&&!this._said){this._said=1;setTimeout(()=>{this._said=0},15000);toast(`${NPCS[n.id].name} is coming over to talk to you`,2600)}});
  if(goalNpc)this.chaseT+=dt}
};
// hook into the world loop
(function(){const f=World.frame;World.frame=function(t){const t0=this.t;f.call(this,t);try{Guide.tick(this,Math.max(0,Math.min(.05,this.t-t0)))}catch(e){console.warn(e)}}})();
// Bokeh waits on his bed in Grandma's house until you've opened the box
(function(){const db=World.drawBokeh;World.drawBokeh=function(P,c,VP,dt){if(S.room==='home'&&!S.q.box){const fo=Fairy3D.ready?.62:.8,sx=2.4,sz=-1.5,sy=1.15;const fake={x:sx-Math.cos(2.5)*fo,z:sz+Math.sin(2.5)*fo,a:0,y:sy-(Fairy3D.ready?1.72:1.9),spd:0};return db.call(this,fake,c,VP,dt)}return db.call(this,P,c,VP,dt)}})();
// people in rooms with something to say start talking when you walk in
(function(){const er=World.enterRoom;World.enterRoom=function(id,at){const r=er.call(this,id,at);setTimeout(()=>{if(!this.room||S.room!==id||modalOpen())return;
  if(id==='home'&&S.ch===0&&!S.seen.bk_meet){S.seen.bk_meet=1;save();convo(CONVOS.bk_meet,bkMeetDone);return}
  const kp=ROOMS[id].keeper;if(kp&&(!kp.when||kp.when())&&Guide.wants(kp.id)==='quest')talk(kp.id)},1100);return r}})();
// first time the world opens straight into the house (after arriving)
(function(){const en=World.enter;World.enter=function(){const r=en.apply(this,arguments);if(S.room==='home'&&S.ch===0&&!S.seen.bk_meet)setTimeout(()=>{if(curScr==='sWorld'&&S.room==='home'&&!S.seen.bk_meet&&!modalOpen()){S.seen.bk_meet=1;save();convo(CONVOS.bk_meet,bkMeetDone)}},1300);return r}})();

function bkMeetDone(){Guide.kick();setTimeout(()=>worldBubble('bokeh',"Move with the stick. When you're next to something, tap the big button."),500)}

