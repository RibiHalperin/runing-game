// STORY DATA — DRAFT. Story, characters, chapters, walks, shops, lines. Edit freely; no code changes needed.
// Lines 640-962 of the v10 single file (24.11.2026), moved here unchanged except where marked "v2.1".
// ===================== STORY DATA — "The Missing Lantern of Little Bramble" =====================
// Station types: call (NPC calls, quick replies) · find (AR search; lens: none|hidden|echo) · task (photograph a real object) · memory (Bokeh)
const TASKS = {
  round:{p:'Photograph something ROUND', cls:['clock','sports ball','frisbee','pizza','donut','orange','cake','bowl','cup','stop sign','apple'], fb:'something round'},
  wheels:{p:'Photograph something with WHEELS', cls:['bicycle','car','motorcycle','bus','truck','train','skateboard','suitcase'], fb:'something with wheels'},
  secret:{p:'Photograph something that could HOLD A SECRET', cls:['handbag','backpack','suitcase','book','bottle','vase','refrigerator','microwave'], fb:'a bag, box or book'},
  seat:{p:'Photograph a PLACE TO SIT', cls:['bench','chair','couch'], fb:'a bench or a chair'},
  bird:{p:'Photograph a BIRD', cls:['bird'], fb:'a bird'},
  clock:{p:'Photograph a CLOCK', cls:['clock'], fb:'a clock'},
  plant:{p:'Photograph a PLANT or a flower pot', cls:['potted plant','vase','broccoli'], fb:'a plant'},
  cup:{p:'Photograph a CUP or a mug', cls:['cup','wine glass','bottle','bowl'], fb:'a cup'},
  animal:{p:'Photograph an ANIMAL', cls:['dog','cat','bird','horse','sheep','cow'], fb:'an animal'}
};

const NPCS = {
  bokeh:{name:'Bokeh', role:"Grandma Nora's cat. Talks. Mostly complains."},
  moss:{name:'Milo', role:'Garbage collector · always smiling'},
  fennel:{name:'Rosie Hartley', role:"Hartley's General Store"},
  miri:{name:'Martha Bell', role:'The Baker'},
  zalman:{name:'Old Silas', role:'Gravedigger, 96 years old'},
  dot:{name:'Officer Dot', role:'Town police · with Biscuit the dog'},
  petunia:{name:'Agnes Pell', role:'The Librarian'},
  twins:{name:'Little Nora & Theo', role:'The Holt kids'},
  noni:{name:'Simon Holt', role:'Nice dad · town donor'},
  lou:{name:'Mr. Wren', role:'Antique dealer, new in town'},
  pim:{name:'Mayor Edward Crane', role:'The Mayor (in town once a week)'},
  grandma:{name:'Grandma Nora', role:''}
};
// minutes of walking each stage needs (the stage bar), then the story quests
const STAGE_MIN=[30,45,60,75,90,120,150,180,210,0];
const CHAPTERS = [
 { title:'The Inheritance', suspect:null,
   rumour:"Grandma's house. Her cardigan is still on the chair. Her cup is still by the sink. And her diary box has been moved.",
   quests:[{id:'box',t:'item',room:'home',item:'box',text:"Open Grandma's diary box"},{id:'milo1',t:'talk',npc:'moss',text:'Tell Milo what you found'},{id:'rosie1',t:'talk',npc:'fennel',text:"Find Rosie at Hartley's General Store"}],
   walks:[
    { title:'A Walk with Bokeh', goal:600, intro:['bokeh',"You walk. I supervise. Grandma walked every single morning. She said the town talks to you if you go slowly."],
      stations:[
       {t:'memory', line:"Nora walked this exact way. Every morning at seven. I know, because breakfast was at seven-thirty and she was NEVER late."},
       {t:'task', task:'round', line:"Grandma's diary says: photograph round things, they hide the best secrets. Find something round!"},
       {t:'find', lens:'none', clue:'page', hint:"Something papery is flapping nearby. Hold up the camera and turn slowly!"} ],
      end:['bokeh',"A torn page from Grandma's diary. Out HERE. Someone took pages from her house and dropped one. Sloppy. I like sloppy. Sloppy gets caught."], clue:'page' } ],
   clear:{title:'Someone was in the house', text:"The missing diary pages didn't fall out by themselves. Someone broke in after the funeral. Whoever it was also moved Bokeh's food bowl. Bokeh has decided this is personal.", reward:30,
          next:"Old Silas the gravedigger was seen at Grandma's grave at midnight. And he has a key to this house. Hmm."} },

 { title:'The Music Box', suspect:'zalman',
   rumour:"New morning in Lumen Falls. Officer Dot says someone was at the cemetery at midnight, near Grandma's grave. Old Silas lives right next to it.",
   start:{lens:'hidden', line:"Look, the camera has a switch I never noticed. HIDDEN. Grandma's diary says it shows what people try to hide. Try it on the next walk."},
   quests:[{id:'silas1',t:'talk',npc:'zalman',text:"Find Old Silas at the cemetery lodge"},{id:'attic',t:'item',room:'home',item:'atticdoor',text:'Open the attic with the key from Silas'},{id:'musicbox',t:'item',room:'home_attic',item:'musicbox',text:'Look inside the old music box'},{id:'dot1',t:'talk',npc:'dot',text:'Talk to Officer Dot'}],
   walks:[
    { title:'Footprints at the Grave', goal:900, intro:['zalman',"Nora's grave needs flowers. I bring them. Every day. Is that a crime now, little camera?"],
      stations:[
       {t:'call', npc:'dot', line:"Officer Dot. Biscuit smelled someone at the grave at midnight. Biscuit is never wrong. Except about squirrels.", replies:[["Was it Silas?","Silas walks like a tortoise. These footprints RAN."],["Can I pet Biscuit?","Biscuit says no. Biscuit says yes. Biscuit is complicated."]]},
       {t:'find', lens:'hidden', clue:'footprints', hint:"The Hidden Lens! Look at the ground near you. Something glowing in a shoe shape..."},
       {t:'memory', line:"Silas and Nora were the only ones left who remember the stone. That's not suspicious. That's sad."} ],
      end:['bokeh',"Running shoes. Big ones. Silas can barely run for the bus. So who RUNS to a grave at midnight?"], clue:'footprints' } ],
   clear:{title:'The first shard!', text:"Inside Grandma's music box: a tiny crystal that hums when you hold it. A piece of the Lumen Stone. Grandma hid it. Four more are out there.", reward:40, shard:1,
          next:"The librarian, Agnes, keeps the town archive from 1956. She doesn't like visitors. Let's be a visitor."} },

 { title:'The Archive', suspect:'petunia',
   rumour:"New morning. A window at the library was found open, and Agnes Pell has been standing at it all morning, holding a ruler. She says the 1956 newspapers are 'not for tourists'. We are not tourists. We live here now.",
   quests:[{id:'agnes1',t:'talk',npc:'petunia',text:'Talk to Agnes at the library'},{id:'agnesH',t:'hearts',npc:'petunia',n:1,text:'Make Agnes like you (1 heart · try a gift)'},{id:'archive',t:'item',room:'library_archive',item:'archive',text:'Search the 1956 archive'},{id:'holt1',t:'talk',npc:'noni',text:'Meet the Holt family'}],
   walks:[
    { title:'Echoes of 1956', goal:1200, intro:['petunia',"You may walk past the library. You may not touch the library. Unless you have a card. You do not have a card."],
      stations:[
       {t:'call', npc:'twins', line:"Little Nora: Are you the new lady in Grandma Nora's house? I'm named after her! Theo: She gave us candy. Little Nora: Sour candy. Theo: The BEST candy.", replies:[["She was my grandma.","Little Nora: Then you're kind of our cousin. Theo: Can we have your candy?"],["Did you know her well?","Little Nora: She told us stories about a magic stone. Theo: Dad says stories are for babies."]]},
       {t:'task', task:'secret', line:"Agnes says the archive hides secrets in boxes and books. Photograph something that could hold a secret!"},
       {t:'find', lens:'hidden', clue:'clipping', hint:"Hidden Lens again. There's an old newspaper scrap blowing around here!"} ],
      end:['zalman',"1956. Founders' Day. I was 26, Nora was 10. Everyone grabbed for the stone at once. It cracked into five. We both saw it. Nobody else remembers. Nobody else wants to."], clue:'clipping' } ],
   clear:{title:'Silas is innocent', text:"Silas was never sneaking. He's been leaving flowers for Nora, his oldest friend. And he told you the truth: five shards, swallowed by things around town.", reward:50,
          next:"Things are disappearing around town. Old things. From 1956. And a stranger just opened an antique shop."} },

 { title:'Things Go Missing', suspect:'lou',
   rumour:"New morning. Martha's 1956 cake tin is GONE. Agnes's old reading lamp is GONE. And a man named Mr. Wren just opened an antique shop. He buys old things.",
   quests:[{id:'martha1',t:'talk',npc:'miri',text:"Ask Martha about her missing cake tin"},{id:'wren1',t:'talk',npc:'lou',text:'Visit Mr. Wren at his antique shop'},{id:'echo',t:'buy',item:'echo',text:'Buy the Echo Lens from Mr. Wren'},{id:'marthaH',t:'hearts',npc:'miri',n:2,text:'Make Martha warm up to you (2 hearts)'}],
   walks:[
    { title:'The Stranger', goal:1400, intro:['lou',"Old things have old stories. I buy both. That camera of yours, though... I would never sell a thing like that. Never."],
      stations:[
       {t:'call', npc:'fennel', line:"Rosie here! Did you hear? Mr. Wren asked me about anything from 1956. ANYTHING. Who asks that? A thief, that's who. Or a historian. Same thing.", replies:[["Did he buy anything?","A spoon! A 1956 spoon! Who needs a spoon that badly?"],["Maybe he's just a collector.","Maybe. Or MAYBE. You see what I mean."]]},
       {t:'find', lens:'echo', clue:'echo56', hint:"The Echo Lens sees what a place remembers. Look around slowly. The past is right here."},
       {t:'memory', line:"Grandma wrote: the shards hide inside THINGS. A music box, a watch, who knows. That's why somebody's stealing old things."} ],
      end:['bokeh',"An Echo of 1956: five sparks flying into five different things. Whoever's stealing knows that too."], clue:'echo56' } ],
   clear:{title:'Somebody knows', text:"Whoever is stealing old things knows the shards hide inside objects. Mr. Wren knows a lot about old objects. Hmm. But so does the Mayor, who is suddenly 'collecting for a museum'.", reward:55,
          next:"The Mayor is in town today. He only comes once a week. Don't miss him."} },

 { title:'The Mayor', suspect:'pim',
   rumour:"New morning. Mayor Edward Crane is in town, buying 1956 heirlooms 'for a museum'. His grandfather started the fight over the stone in 1956. Coincidence? Bokeh says no. Bokeh says that about everything.",
   quests:[{id:'mayor1',t:'talk',npc:'pim',text:'Catch Mayor Crane at the Town Hall'},{id:'ledger',t:'item',room:'hall',item:'ledger',text:"Read the Mayor's museum list"},{id:'compass',t:'buy',item:'compass',text:"Buy Grandma's old brass compass from Mr. Wren"}],
   walks:[
    { title:"The Mayor's Collection", goal:1600, intro:['pim',"A museum! For the town! Nothing suspicious about a mayor quietly buying every object from one specific year. Nothing at ALL."],
      stations:[
       {t:'call', npc:'lou', line:"Mr. Wren. I have something that belonged to your grandmother. A brass compass. She sold it to me forty years ago, when she needed money. I kept it. It always pointed... oddly.", replies:[["Why did you keep it?","Because she asked me to. 'Keep it till my grandchild comes.' Well. Here you are."],["How much?","For you? A fair price. Things like this should go home."]]},
       {t:'find', lens:'hidden', clue:'list', hint:"Something the Mayor dropped is hidden around here. Hidden Lens!"},
       {t:'memory', line:"The Mayor isn't stealing. He's buying. Guilty people don't keep receipts."} ],
      end:['pim',"Fine. FINE. My grandfather broke the stone. I wanted to put it back together and say sorry for him. With a museum. And a ribbon. I'm not a thief. I'm just... ashamed."], clue:'list' } ],
   clear:{title:'The second shard!', text:"Grandma's compass had a shard inside all along, and now it glows near other shards. The Mayor isn't the thief, just ashamed. And Mr. Wren was Grandma's old friend.", reward:60, shard:2,
          next:"Little Nora's birthday party is this week, at the Holt house. Everyone's invited. Even Bokeh. Bokeh is not going."} },

 { title:'The Party', suspect:'moss',
   rumour:"New morning. Martha's cake tin turned up in Milo's garbage truck. Milo, the nicest man in town. He says he 'just found it'. Also: Little Nora's birthday party is today!",
   quests:[{id:'gift',t:'buy',item:'gift_party',text:"Buy Little Nora a birthday present at Rosie's"},{id:'party',t:'item',room:'clockshop',item:'party',text:'Go to the party at the Holt house'},{id:'milo2',t:'talk',npc:'moss',text:'Ask Milo about the cake tin'},{id:'kidsH',t:'hearts',npc:'twins',n:2,text:'Become friends with the Holt kids (2 hearts)'}],
   walks:[
    { title:'Birthday Errands', goal:1800, intro:['twins',"Little Nora: It's my birthday! Theo: Mum says you have to bring a cake. Little Nora: She did NOT say that. Theo: She thought it."],
      stations:[
       {t:'task', task:'cup', line:"Party supplies! Photograph a cup for the lemonade."},
       {t:'call', npc:'moss', line:"Milo! Hey, friend. About that tin... I find things. In bins. Somebody pays me to collect old junk. Letters with money. I never ask who. Is that bad?", replies:[["Who sends the letters?","No name. Just money and a list. Fancy paper, though."],["Can I see a letter?","I burn them. The letter says to. ...I should stop doing what letters say."]]},
       {t:'find', lens:'hidden', clue:'pinkglow', hint:"Hidden Lens near the Holt house... is that a faint pink glow by the shed? Look carefully, it's easy to miss."} ],
      end:['bokeh',"Milo has been collecting old things for someone. Paid in envelopes. On fancy paper. Rich-person paper. Hmm."], clue:'pinkglow' } ],
   clear:{title:'Milo is a helper', text:"Milo is not the thief. Someone pays him to collect old objects, and he never asked why. The letters come on expensive paper. And there was a pink glow by the Holt shed.", reward:70,
          next:"The camera is getting stronger. Grandma's diary says at level 5 it can see shards inside things. Even inside things people wear."} },

 { title:'The Watch', suspect:null,
   rumour:"New morning. The camera hums louder than ever. Level 5. Simon Holt waved at you this morning. His pocket watch was glowing pink through the camera. He has no idea. Right?",
   quests:[{id:'simon2',t:'talk',npc:'noni',text:'Look at Simon through the camera'},{id:'kidsH3',t:'hearts',npc:'twins',n:3,text:'Get the kids to trust you (3 hearts)'},{id:'kids2',t:'talk',npc:'twins',text:'Ask Little Nora and Theo for help'}],
   walks:[
    { title:'Tick Tock', goal:2000, intro:['noni',"This old watch? Found it in the creek when I was ten. Lucky watch. Everything good in my life started that day. Why do you ask?"],
      stations:[
       {t:'call', npc:'twins', line:"Theo: We borrowed Dad's watch. Little Nora: BORROWED. Theo: He'll never notice. Little Nora: He notices EVERYTHING about that watch.", replies:[["You didn't have to!","Little Nora: Grandma Nora would want us to. Theo: Also it was fun."],["Bring it back soon.","Theo: After you look. Little Nora: Quickly."]]},
       {t:'find', lens:'hidden', clue:'watchglow', hint:"Hidden Lens on the watch the kids gave you. Look for the light inside..."},
       {t:'memory', line:"Simon found the watch in 1996. Everything went right for him after that. Shards give luck. One shard, one lucky man."} ],
      end:['bokeh',"The third shard, inside Simon's watch. He doesn't know. ...Does he? He looked VERY nervous about that watch."], clue:'watchglow' } ],
   clear:{title:'The third shard!', text:"Simon's lucky watch had a shard inside. The kids helped. Simon is frantic that his watch is 'lost'. A grown man, crying about a watch. Strange.", reward:80, shard:3,
          next:"Theo told you something odd: the night after Grandma's funeral, his dad went 'for a run'. At midnight."} },

 { title:'Contradictions', suspect:'noni',
   rumour:"New morning. Simon says he was home all night after the funeral. Theo says Dad went running at midnight. Running shoes. Big ones. Like the footprints at the grave.",
   quests:[{id:'theo',t:'talk',npc:'twins',text:'Ask Theo about the night of the funeral'},{id:'puzzle',t:'item',room:'home_study',item:'puzzle',text:"Finish the photo puzzle in Grandma's study"},{id:'shed',t:'item',room:'holt_shed',item:'shedbox',text:'Check the Holt shed'},{id:'dot2',t:'talk',npc:'dot',text:'Tell Officer Dot'}],
   walks:[
    { title:'The Night Run', goal:2200, intro:['dot',"Biscuit growls every time Simon Holt walks by. I thought Biscuit was just jealous of his nice shoes. Now I'm not sure."],
      stations:[
       {t:'sprint', secs:45, line:"Let's retrace a midnight run. Run with me! Just 45 seconds."},
       {t:'find', lens:'echo', clue:'echorun', hint:"Echo Lens. This street remembers the night after the funeral. Look around!"},
       {t:'memory', line:"Fancy paper. Running shoes. A lucky watch. A man who 'was home all night'. ...Oh no."} ],
      end:['bokeh',"The Echo shows a man running to Grandma's house at midnight. It's Simon. The nice dad. The one who gave the library its new wing."], clue:'echorun' } ],
   clear:{title:'It was Simon', text:"The torn diary pages were in the Holt shed. Simon broke in after the funeral. Grandma had written about him: the boy who found a shard in 1996 and never let it go.", reward:90,
          next:"You told Simon what you found. You trusted him. That was a mistake."} },

 { title:'Betrayal', suspect:'noni',
   rumour:"New morning. Grandma's house was broken into again. The music box shard, the compass shard, the watch shard: GONE. Simon Holt has left town. He took the luck with him.",
   quests:[{id:'milo3',t:'talk',npc:'moss',text:'Milo wants to confess'},{id:'silas3',t:'talk',npc:'zalman',text:'Ask Silas where the last shard is'},{id:'townH',t:'hearts',npc:'miri',n:3,text:'Rally the town: Martha (3 hearts)'},{id:'townH2',t:'hearts',npc:'petunia',n:3,text:'Rally the town: Agnes (3 hearts)'}],
   walks:[
    { title:'Gathering the Town', goal:2400, intro:['moss',"It was Simon's paper. I knew the paper. I'm so sorry. Tell me what to do, I'll do it. I'll do anything except read letters."],
      stations:[
       {t:'call', npc:'pim', line:"Mayor Crane. The whole town is with you. Even me. Especially me. I have a ribbon ready for when this is over.", replies:[["Thank you, Mayor.","Don't thank me. Run. I'll cut the ribbon."],["Where did Simon go?","Up the hill. To the old founders' bell. He's looking for the last one."]]},
       {t:'sprint', secs:60, line:"Simon is ahead of us. Run for one minute!"},
       {t:'memory', line:"Silas says the founders' bell on the hill rang the day the stone broke. And never rang again. Something's inside it."} ],
      end:['zalman',"The bell. I always knew. I was too old to climb up there. You're not. Go. Nora would have run."], clue:null } ],
   clear:{title:'The race is on', text:"The last shard is inside the founders' bell on the hill. Simon is already on his way. The whole town is watching. Time to run.", reward:100,
          next:"Final stage. You'll need to RUN. Eat something first, you'll need the energy."} },

 { title:'The Race', suspect:null, final:true,
   rumour:"Final morning. The whole town is outside. Simon is running to the founders' bell. You have to get there first.",
   quests:[],
   walks:[
    { title:'The Race to the Bell', goal:2000, final:true, intro:['bokeh',"This is it. I'm a cat. I don't run. Today, I run. RUN!"],
      stations:[
       {t:'sprint', secs:60, line:"Simon is ahead! Sprint for one minute!"},
       {t:'call', npc:'noni', line:"You don't understand! Without the shards I'm nothing! I'm that lonely kid again!", replies:[["You were never nothing.","...Stop running. Please. Just stop."],["Give them back, Simon.","Never!"]]},
       {t:'sprint', secs:90, line:"The bell is in sight! Ninety seconds, as fast as you can!"},
       {t:'sprint', secs:60, line:"Last push! One more minute!"} ],
      end:['bokeh',"We made it. The bell. The fourth shard. And Simon... right behind us."], clue:null } ],
   clear:{title:'The Lumen Stone', text:'', reward:200, ending:true} }
];

const CLUES = {
  page:{name:'Torn Diary Page', desc:"From Grandma Nora's diary. Someone tore it out and dropped it in the street.", icon:'poster'},
  footprints:{name:'Running Footprints', desc:'Big running shoes, at the grave at midnight. Silas cannot run.', icon:'hoof'},
  clipping:{name:'1956 Newspaper', desc:'"FOUNDERS DAY ENDS IN CHAOS. Lumen Stone cracked." Photo: a girl (Nora, 10) and a young man (Silas).', icon:'poster'},
  echo56:{name:'Echo: Five Sparks', desc:'1956. The stone cracks, and five sparks fly into five different objects.', icon:'echo', echo:'festival'},
  list:{name:"The Mayor's List", desc:'Objects from 1956 he wants to buy "for the museum". Half of them are already stolen.', icon:'poster'},
  pinkglow:{name:'Pink Glow by the Shed', desc:'Only visible with the Hidden Lens. At the Holt house.', icon:'dust'},
  watchglow:{name:"Simon's Lucky Watch", desc:'Found in the creek in 1996. A shard was inside all along.', icon:'key'},
  echorun:{name:'Echo: The Night Run', desc:"Midnight after the funeral. Simon, running to Grandma's house.", icon:'echo', echo:'moss'},
  pages:{name:'The Stolen Pages', desc:"Found in the Holt shed. Grandma wrote about the boy from 1996.", icon:'poster'}
};
const SHARDS=[
 {id:1,name:'Music Box Shard',where:"Grandma's attic"},
 {id:2,name:'Compass Shard',where:"Grandma's brass compass"},
 {id:3,name:'Watch Shard',where:"Simon's lucky watch"},
 {id:4,name:'Bell Shard',where:"The founders' bell"},
 {id:5,name:'???',where:'Somewhere very close'}];

// side stories (unlocked at the Town Hall)
const DISTRICTS = {
  harbor:{name:'The Harbor', cost:150, after:2, side:{title:'Low Tide', npc:'zalman', goal:900, intro:"I want to see the harbor one more time. Nora and I used to count boats. You count. I'll complain.", task:'wheels', end:"Twelve boats in 1956. Three today. But the water still sparkles. That's something.", memento:'A paper boat Silas folded for you'}},
  hill:{name:'Windmill Hill', cost:200, after:3, side:{title:'Lost Letters', npc:'twins', goal:900, intro:"Little Nora: We found old letters in the windmill! Theo: Help us deliver them! Little Nora: Mostly to people who moved away. Theo: Or are very old.", task:'secret', end:"Little Nora: This one is to Grandma Nora. From 1956. Theo: It just says 'Sorry I pushed.' Little Nora: ...Who pushed?", memento:'A letter from 1956: "Sorry I pushed."'}},
  woods:{name:'The Old Woods (bridge)', repairOnly:true},
  opera:{name:'The Reading Garden', cost:180, after:4, side:{title:'Quiet, Please', npc:'petunia', goal:1000, intro:"I am opening a reading garden. Outdoors. Where it is NOISY. Find me something quiet to photograph. A plant. Plants don't talk.", task:'plant', end:"Nora used to read here. She always brought me lemon drops. I never thanked her. I'm thanking you instead.", memento:"Agnes's old library card, made out to Nora"}},
  clock:{name:'Clock Tower Square', cost:250, after:5, side:{title:'Lost and Found', npc:'moss', goal:900, intro:"I want to give back everything I collected. Every spoon. Every tin. Help me find the owners?", task:'cup', end:"All back home. I feel lighter. Like my truck after Tuesday.", memento:"Milo's 'World's Okayest Helper' mug"}}
};
const REPAIRS = {
  flowers:{name:'Flower beds', cost:40, desc:'Tulips along the main paths.'},
  stalls:{name:'Market stalls', cost:60, desc:'Bright stalls around the square.'},
  lamps:{name:'Street lamps', cost:80, desc:'Warm lamps for evening walks.'},
  bridge:{name:'Bridge to the Old Woods', cost:300, desc:'Nobody has crossed it in years.', after:3},
  stage:{name:'Pedestal for the Stone', cost:120, desc:'A place for the Lumen Stone, when it comes home.', after:8}
};
const SHOP_CAMERA = [
  {id:'film', name:'Film roll (5 shots)', price:10, desc:'Hidden and Echo photos use film.'},
  {id:'echo', name:'Echo Lens', price:80, desc:'Photographs what a place remembers.', lens:1, after:3},
  {id:'compass', name:"Grandma Nora's brass compass", price:90, desc:'She sold it to Mr. Wren long ago. It points... oddly.', special:1, after:4},
  {id:'charm', name:'Lucky walking charm', price:60, desc:'+25 max energy. Mr. Wren swears it works.', special:1, after:2},
  {id:'night', name:'Night Lens', price:150, desc:'Brighter camera after dark.', lens:1, after:5}
];
const SHOP_FOOD = [
  {id:'muffin', name:'Blueberry muffin', price:5, en:15, desc:'+15 energy'},
  {id:'pie', name:'Apple pie slice', price:12, en:40, desc:'+40 energy'},
  {id:'cocoa', name:'Hot cocoa', price:8, en:25, desc:'+25 energy'}
];
const SHOP_GIFTS = [
  {id:'g_flowers', name:'Flowers', price:10, desc:'A gift for anyone (+1 friendship)'},
  {id:'g_choc', name:'Box of chocolates', price:14, desc:'A gift for anyone (+1 friendship)'},
  {id:'g_book', name:'Old paperback', price:18, desc:'A gift. Agnes would LOVE this (+2)'},
  {id:'gift_party', name:"Little Nora's birthday present", price:20, desc:'A snow globe with a tiny town inside', after:5}
];
const SHOP_CLOTHES = [
  {id:'hat_straw', name:'Straw hat', price:30, slot:'hat'}, {id:'hat_beret', name:'Red beret', price:35, slot:'hat'}, {id:'hat_beanie', name:'Cosy beanie', price:30, slot:'hat'},
  {id:'scarf', name:'Red scarf', price:40, slot:'scarf'}, {id:'glasses', name:'Round glasses', price:35, slot:'glasses'},
  {id:'coat_green', name:'Green coat', price:60, slot:'coat', col:'#6fae55'}, {id:'coat_blue', name:'Blue coat', price:60, slot:'coat', col:'#4f86c6'},
  {id:'coat_pink', name:'Pink coat', price:60, slot:'coat', col:'#ee8fb3'}, {id:'coat_red', name:'Red coat', price:70, slot:'coat', col:'#d8503f'}
];
const SHOP_HOME = [
  {id:'rug', name:'Round rug', price:25}, {id:'plant', name:'Big plant', price:20}, {id:'lamp', name:'Reading lamp', price:30},
  {id:'shelf', name:'Bookshelf', price:45}, {id:'bed', name:'Cosy bed', price:60}, {id:'wall', name:'Clue photo wall', price:50}, {id:'cat', name:'Cat bed for Bokeh', price:35}
];
const BOARD_REQUESTS = [
  {id:'r_round', title:'Photograph 2 round things', task:'round', n:2, reward:25},
  {id:'r_seat', title:'Find a bench and sit with Bokeh', task:'seat', n:1, reward:20, story:1},
  {id:'r_cup', title:"Martha's tea time: photograph a cup", task:'cup', n:1, reward:15},
  {id:'r_wheels', title:"Milo's request: 2 things with wheels", task:'wheels', n:2, reward:25},
  {id:'r_plant', title:'A plant for the reading garden', task:'plant', n:1, reward:15},
  {id:'r_animal', title:'Biscuit wants a friend: photograph an animal', task:'animal', n:1, reward:20}
];
const BOKEH_BENCH_STORIES = [
  "Nora fed me at seven-thirty every day for fourteen years. I'm just saying. It's past seven-thirty somewhere.",
  "When Nora was sad, she walked. When she was happy, she walked further. I mostly napped. Different methods.",
  "Nora told me once the whole square used to glow at night. I said that was the cider talking. She laughed for an hour.",
  "Silas brought Nora flowers every Sunday for sixty years. Never said a word. Humans are strange.",
  "A walk is just a very long photograph. Nora said that. I said a nap is a very long blink. She didn't write mine down."
];
const BANTER = {
  moss:["Morning! Or afternoon. Every hour is a good hour when you've got a truck.","Your grandma always left me lemonade by the bins. Best lady in Lumen Falls."],
  fennel:["Did you hear? You didn't hear. I'll tell you. Sit down.","A new coat fixes most things. A new rumour fixes the rest."],
  miri:["We're closed. ...We're open. For you. Barely.","Your grandmother bought one roll every morning. Never two. Disciplined woman."],
  zalman:["Ninety-six years. Still digging. Still breathing. Mostly.","Nora and I saw it break. Seventy years, and I still hear the crack."],
  dot:["Biscuit says you smell like cat. Biscuit doesn't trust cats.","Officer Dot. Lumen Falls Police. Population: grumpy."],
  petunia:["Shh.","Return your books on time and we'll get along. We'll never get along."],
  twins:["Little Nora: Do you want to see a dead beetle? Theo: It's a GOOD one.","Theo: Dad says we can't talk to you about magic stones. Little Nora: So we're talking about it."],
  noni:["Anything you need, just ask. The Holts look after Lumen Falls.","Claire's baking cookies for the whole street. She's due in March, can you believe it?"],
  lou:["Every object remembers the hand that held it.","I don't sell things. I find them new homes."],
  pim:["I'm only here on Mondays. And today. Today is special.","A town is only as good as its ribbons."]
};
const NAMED_LINES={
 cafe:["{name}! Smell that? Coffee. Nora had one every Sunday, with too much sugar.","Ooh, {name}. Somebody in there is having the best day of the week."],
 school:["{name}. The Holts paid for a whole new wing at the school back home. Here, I mean. Lumen Falls. You know what I mean.","That's {name}. Kids notice everything. Excellent witnesses."],
 place_of_worship:["{name}. Quiet places keep the oldest echoes. Let's walk softly.","That's {name}. People have been making wishes here for a very long time."],
 library:["{name}! Agnes would say 'Shh' at us from here.","A library! {name}. Somewhere inside, a story is waiting for its reader."],
 park:["{name}! Grass, trees, and probably one very proud pigeon.","We're by {name}. Perfect place for a clue to hide behind a bench."],
 playground:["{name}! I can almost hear old laughter echoing off the slide.","That's {name}. Swings remember every kid who ever flew on them."],
 fountain:["A fountain called {name}! Coins in there are tiny wishes. Don't count them, it's rude."],
 bus_stop:["{name} stop. Everybody here is waiting for something. Aren't we all?"]};
const STREET_FIRST=["We're on {street}! The camera is already warming up.","Okay, {street}. Let's see what this street remembers.","{street}, in {city}. I like the way the light falls here."];
const STREET_LINES=["Now we're on {street}. New street, new secrets.","{street}! Keep your eyes open, something here feels photogenic.","Turning onto {street}. I'll sniff for clues. Cats can do that.","{street}. I have a feeling someone dropped a memory around here."];
const PLACE_LINES = {
  park:["A park! Nora fed the ducks every Tuesday. The ducks still look for her.","Parks are full of benches. And benches are full of stories."],
  playground:["A playground! Little Nora and Theo would race you to the top.","If I had thumbs, I'd go down that slide. I don't. I'm fine."],
  school:["A school! Kids remember everything. Great witnesses.","Theo says recess is the most important subject."],
  cafe:["A café! Martha would judge their pastries. Harshly.","Coffee smell! Detectives run on coffee. Cats run on spite."],
  bakery:["A bakery! Martha would call it 'adequate'. That's her highest praise.","Smells like Martha's shop. Hungry yet? You'll need energy."],
  bench:["A bench! Sit for a second. I'll sit for an hour.","Benches are where people tell secrets."],
  bus_stop:["A bus stop. That's how you got to Lumen Falls.","Buses take people away. And bring the right ones back."],
  place_of_worship:["A quiet place. Let's walk softly here.","Old buildings remember a lot. Like the Echo Lens."],
  library:["A library! Agnes would want us to be quiet. We're outside. We can be loud.","So many stories in there. Like ours."],
  fountain:["A fountain! The Lumen Stone once stood in a square like this.","Water sounds like the creek where Simon found his watch."],
  post_box:["A post box. Milo got letters with money in them. From somebody.","Letters... someone once wrote 'Sorry I pushed.'"],
  shop:["A shop! Rosie would know everything about the owner in five minutes.","Window shopping is still walking."],
  water:["Water! The creek in Lumen Falls hides things. Ask Simon.","Ripples are like echoes, but wet."],
  default:["Keep going. The camera is getting warmer.","Every step, I feel the shards a little more. Or it's my lunch."]
};
const PHOTO_LINES_BY_CLASS = {
  person:"A person! Let's not accuse them. Yet.", dog:"A dog. Biscuit's cousin, probably. I don't trust it.", cat:"A cat! Finally, someone sensible.",
  bird:"A bird. I'm not hunting it. I'm observing it. Intensely.", car:"A car. Simon drives a very shiny one.", bicycle:"A bicycle! Milo used to deliver papers on one.",
  cup:"A cup! Martha says tea solves mysteries.", bench:"A bench! Want to sit for a bit?", 'potted plant':"A plant! Agnes would approve. It's quiet.",
  clock:"A clock. Tick tock. Simon's watch is very important to him. Hmm.", book:"A book! Agnes would want it back by Tuesday.", bottle:"A bottle. Could it hold a message?"
};
const LETTER1 = `To my grandchild,

The house in Lumen Falls is yours now. So is Bokeh. Feed him at seven-thirty. He will tell you the rest, whether you want him to or not.

I'm sorry you never saw this town the way I did, when the square still shone.

Bokeh will show you my old box. Everything I never told you is inside.

All my love,
Grandma Nora`;
const DIARY = [
 ['grandma',"Lumen Falls, 1956. I am ten years old. Every evening, the whole town gathers in the square, around the Lumen Stone. It glows. When it glows, everybody is lucky."],
 ['grandma',"Founders' Day. Everyone wanted to hold the stone. Everyone pushed. I heard a crack. Five sparks flew out of it, into five different things. And the colour went out of the town."],
 ['grandma',"I found one piece. I hid it. I never used it. A shard alone only brings luck to one person, and luck that isn't shared goes bad."],
 ['grandma',"Silas and I are the only ones who remember. One day I'll find all five and bring the stone home. If I can't, my grandchild will. Somebody is watching me. I think it's..."],
 ['bokeh',"The rest of the page is torn out. So are the next ten. Someone was in this house. And I was napping. I will never forgive myself. Or them."]];
const LETTER2 = `If you're reading this, the stone is home.

I always knew it would be you. Thank you for walking all those miles for me.

Feed Bokeh. He's lying about the time.

Nora`;
const ENDING = [
 ['bokeh',"The bell. The fourth shard. And Simon, right behind us."],
 ['noni',"Give it to me! I need it! Without it, I'm nobody!"],
 ['bokeh',"He grabbed for the shard. You both pulled. The camera slipped out of your hands and hit the stones. CRACK."],
 ['bokeh',"The camera broke open. And inside the lens... a fifth shard. Glowing. It was with us the whole time. Grandma put it there."],
 ['twins',"Little Nora: Dad, stop! Theo: Why are you being like this?"],
 ['noni',"...When I was ten, I had no friends. Then I found the watch, and everything was good. I was so scared of going back to being that boy. I'm sorry. I'm so sorry."],
 ['noni',"Here. All of them. They were never mine."],
 ['bokeh',"Five shards. One stone. You placed it on the pedestal in the square. And then..."],
 ['bokeh',"COLOUR. Every roof, every door, every flower. Lumen Falls glows again. Exactly the way Nora remembered."],
 ['grandma',LETTER2]];
const VOICE={bokeh:[1.2,1.0],pim:[1.1,1.1],miri:[1.1,1.0],dot:[1.3,1.15],zalman:[.7,.8],twins:[1.6,1.2],petunia:[1.2,.95],noni:[.95,1.05],lou:[.9,.95],fennel:[1.35,1.15],moss:[.85,1.05],grandma:[1.05,.88]};

const AV = { skins:['#f7d7bd','#eab48f','#c98e62','#9a6440','#6b4228'], hairs:['#2e2622','#5a2e1b','#8a4a2c','#c4743a','#e0c27a','#a9a9a9','#d86a9a'],
  coats:['#efb443','#6fae55','#4f86c6','#ee8fb3','#d8503f','#9a62a8'], styles:['short','braid','bun','curly','long'] };

