const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
process.chdir(require('path').resolve(__dirname,'..'));
const storage=new Map(),noop=()=>{};
const makeCtx=()=>new Proxy({}, {get:(t,k)=>k in t?t[k]:k==='measureText'?()=>({width:10}):k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop:noop}):k==='getImageData'||k==='createImageData'?()=>({data:new Uint8ClampedArray(4)}):noop});
const makeEl=()=>({hidden:true,dataset:{},style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},addEventListener:noop,removeEventListener:noop,setAttribute:noop,getAttribute:()=>'',getBoundingClientRect:()=>({width:1050,height:760,left:0,top:0}),getContext:makeCtx,append:noop,appendChild:noop,replaceChildren:noop,remove:noop,focus:noop,select:noop,click:noop,showModal:noop,close:noop,querySelector:()=>makeEl(),querySelectorAll:()=>[],isConnected:true,innerHTML:'',textContent:'',value:'',parentElement:{style:{},setAttribute:noop,classList:{add:noop,remove:noop}},width:100,height:100});
const els=new Map(),document={getElementById:id=>{if(!els.has(id))els.set(id,makeEl());return els.get(id)},querySelectorAll:()=>[],querySelector:()=>null,createElement:makeEl,addEventListener:noop,body:makeEl(),documentElement:makeEl(),hidden:false};
class Img{constructor(){this.complete=false;this.naturalWidth=0}}
class Aud{constructor(src){this.src=src;this.paused=true}addEventListener(){}pause(){}play(){return Promise.resolve()}load(){}}
const ctx=vm.createContext({console,assert,document,Image:Img,Audio:Aud,Math,Date,TextEncoder,TextDecoder,Uint8Array,Uint8ClampedArray,Blob,URL,CompressionStream,DecompressionStream,btoa,atob,performance,location:{href:'https://example.test/game/',hash:'',reload:noop},navigator:{},sessionStorage:{setItem:noop,getItem:()=>null},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},indexedDB:{open:()=>({})},setTimeout:noop,setInterval:noop,clearTimeout:noop,clearInterval:noop,requestAnimationFrame:noop,devicePixelRatio:1,matchMedia:()=>({matches:false,addEventListener:noop}),addEventListener:noop});
ctx.window=ctx;ctx.globalThis=ctx;const run=code=>vm.runInContext(code,ctx);
for(const p of ['owner','staff','care','cleaning','donations','produce','cafe','feeding','cove','soundscape','habitat-layout','paths','levels','portal-effects','playtime','grooming','intro-art','intro','petalveil-friends','community'])run(fs.readFileSync(p+'.js','utf8'));
run(fs.readFileSync('game.js','utf8'));
run(`
let checked=0,placementsChecked=0,worstOverlap=0,oversize=0,normalFoot=0;
for(const type of Object.keys(SPECIES)){
 for(const zone of ['woodland','petalveil','ocean']){
  if(zone==='ocean'&&!OCEAN_TYPES.includes(type))continue;if(zone==='petalveil'&&!SPECIES[type].magical)continue;
  for(let level=1;level<=5;level++){const o=createObj('habitat',type,0,0,{zone,level,plotLevel:level});const [key,index]=habitatImageRef(o);assert(SanctuaryHabitatLayout.isCalibrated(key,index),type+':'+key+':'+index);checked++;
   const [fw,fh]=footprint(o),scale=(fw+fh)/4,rect=NEW_ATLASES[key]?.rects?.[index]||[0,0,500,400],{width,height}=SanctuaryHabitatLayout.dimensions(rect,225*scale,172*scale);
   if(zone==='ocean')continue;
   const count=capacity(o);
   const residents=Array.from({length:count},(_,i)=>{const baby=i===count-1,p={type,color:0,sex:i%2?'F':'M',baby,adultAt:0,parents:baby?['a','b']:null};const [k,j]=animalRef(petSprite(p));let r=NEW_ATLASES[k]?.rects?.[j]||[0,0,1,1];const size=animalWorldSize(p,baby),d=SanctuaryHabitatLayout.dimensions(r,size,size);return {id:''+i,baby,...d}});
   for(const rot of [0,1]){
    const plan=SanctuaryHabitatLayout.safePlan({key,index,width,height,rot,residents});assert.equal(plan.length,count);
    assert.equal(SanctuaryHabitatLayout.safePlan({key,index,width,height,rot,residents}),plan);
    for(let i=0;i<count;i++){
     const r=residents[i],q=plan[i],orig=SanctuaryHabitatLayout.groundRegions(key,index);assert(orig.includes(q.box.region));if(q.box.deficit>0)oversize++;else normalFoot++;
     const [a,b,c,d]=q.box.region;
     for(let phase=0;phase<8;phase++){
      const p=SanctuaryHabitatLayout.safePosition({plan:q,width,height,centerX:0,baseY:height,rot,spriteHeight:r.height,driftX:Math.sin(phase)*12,driftY:Math.cos(phase)*8,lift:0});
      assert(Number.isFinite(p.x)&&Number.isFinite(p.y));assert(p.groundX>=a-1e-9&&p.groundX<=c+1e-9&&p.groundY>=b-1e-9&&p.groundY<=d+1e-9,type+'/'+key);
      assert(Math.abs((rot?-p.x:p.x)/width+.5-p.groundX)<1e-8);
      if(q.box.deficit===0){let halfX=(q.mode==='swim'?r.width*.5:r.width*.38)/width;let halfY=(q.mode==='swim'?r.height*.5:Math.min(r.height*.09,r.width*.12))/height;assert(p.groundX-halfX>=a-1e-8&&p.groundX+halfX<=c+1e-8&&p.groundY-halfY>=b-1e-8&&p.groundY+halfY<=d+1e-8);}
      placementsChecked++;
     }
    }
   }
  }
 }
}
console.log({routes:checked,animatedPositions:placementsChecked,normalFoot,oversize});
assert.equal(oversize,0,'Every current adult and baby baseline profile must fit a clear area.');
const o=createObj('habitat','husky',0,0,{level:4,plotLevel:4});const [fw,fh]=footprint(o);const scale=(fw+fh)/4,room=SanctuaryHabitatLayout.dimensions(NEW_ATLASES.huskyHab.rects[3],225*scale,172*scale);
const residents=[{id:'adult1',width:66,height:91,baby:false},{id:'adult2',width:67,height:91,baby:false},{id:'baby',width:50,height:45,baby:true}];
for(const rot of [0,1]){
 const plan=SanctuaryHabitatLayout.safePlan({key:'huskyHab',index:3,...room,rot,residents});
 for(let i=0;i<plan.length;i++){
  const q=plan[i],p=SanctuaryHabitatLayout.safePosition({plan:q,...room,rot,centerX:0,baseY:room.height,spriteHeight:residents[i].height,driftX:-3});
  assert(p.groundX>=.33&&p.groundX<=.82);
  assert(!(p.groundX<.33&&p.groundY>.48),'never on the stream');
  assert(!(p.groundX>.59&&p.groundX<.69&&p.groundY>.61&&p.groundY<.70),'never on the log steps');
 }
}
// The artwork and scale upgrade must not move or resize existing plots.
const lionAdult={type:'lion',color:0,sex:'M',adultAt:0},lioness={...lionAdult,sex:'F'};
assert.equal(animalWorldSize(lionAdult,false),330);
assert.equal(animalWorldSize(lioness,false),330*.94);
assert.equal(animalWorldSize(lionAdult,true),135);
assert.equal(NEW_ATLASES.lionFamily.file,'lion-family-natural.webp');
assert.equal(atlasSources.get('lionFamily').src,'assets/lion-family-natural.webp');
const lionSpriteIds=new Set();
for(const color of [0,1])for(const sex of ['M','F'])for(const baby of [false,true]){
 const [key,index]=animalRef(petSprite({...lionAdult,color,sex,baby,adultAt:baby?Date.now()+60000:0,parents:baby?['a','b']:null}));
 assert.equal(key,'lionFamily');assert.equal(index,color*3+(baby?2:sex==='F'?1:0));lionSpriteIds.add(index);
}
assert.equal(lionSpriteIds.size,6);
const lionRects=[];
for(let level=1;level<=5;level++){
 const o=createObj('habitat','lion',3,7,{level,plotLevel:level,scaleLayout:SCALE_LAYOUT_VERSION});
 const side=Math.ceil(260*[4.8,5.5,6.3,7.05,7.8][level-1]/108);
 assert.deepEqual(footprint(o),[side,side]);
 const [key,index]=habitatImageRef(o);lionRects.push(key+':'+index);
 assert.equal(key,level===5?'lionSavannaB':'lionSavannaA');
 assert(habitatArt('lion',level,'woodland').includes(NEW_ATLASES[key].file));
 assert.equal(atlasSources.get(key).src,'assets/'+NEW_ATLASES[key].file);
 const room=SanctuaryHabitatLayout.dimensions(NEW_ATLASES[key].rects[index],225*side/2,172*side/2);
 for(let color=0;color<2;color++)for(const group of ['family','adults','males']){
  const residents=Array.from({length:capacity(o)},(_,i)=>{
   const baby=group==='family'&&i===capacity(o)-1,p={...lionAdult,color,sex:group==='males'?'M':i%2?'F':'M',baby,adultAt:baby?Date.now()+60000:0,parents:baby?['a','b']:null};
   const [k,j]=animalRef(petSprite(p)),size=animalWorldSize(p,baby);
   return {id:String(i),baby,...SanctuaryHabitatLayout.dimensions(NEW_ATLASES[k].rects[j],size,size)};
  });
  for(const rot of [0,1]){
   const plan=SanctuaryHabitatLayout.safePlan({key,index,...room,rot,residents});
   assert(plan.every(q=>q.box.deficit===0),'whole pride fits at level '+level);
   let worst=0;
   for(let i=0;i<plan.length;i++)for(let j=0;j<i;j++){
    const a=plan[i],b=plan[j],ox=Math.max(0,Math.min(a.px+a.w/2,b.px+b.w/2)-Math.max(a.px-a.w/2,b.px-b.w/2)),oy=Math.max(0,Math.min(a.py,b.py)-Math.max(a.py-a.h,b.py-b.h));
    worst=Math.max(worst,ox*oy/Math.min(a.w*a.h,b.w*b.h));
   }
   assert(worst<(group==='males'?.25:.18),'Lion pride should not crowd each other at level '+level);
  }
 }
}
assert.equal(new Set(lionRects).size,5);
// A single shared build entry supports every snake/frog while retaining species identity.
for(const group of [SNAKE_TYPES,FROG_TYPES,SONG_BIRDS,GIANT_TORTOISE_TYPES,ELEPHANT_TYPES]){
 const representative=homeRepresentative(group[0]);
 for(const type of group){
  assert.equal(homeRepresentative(type),representative);
  for(const member of group)assert(compatibleHome(type,member));
  assert(!compatibleHome(type,'rabbit'));
  assert(!sameSpeciesPair({type,sex:'F',color:0},{type:group.find(t=>t!==type),sex:'M',color:0}));
  assert(sameSpeciesPair({type,sex:'F',color:0},{type,sex:'M',color:0}));
  for(let level=1;level<=5;level++){
   const o=createObj('habitat',type,0,0,{level,plotLevel:level});
   const [key,index]=habitatImageRef(o),[fw,fh]=footprint(o),rect=NEW_ATLASES[key].rects[index];
   const room=SanctuaryHabitatLayout.dimensions(rect,225*(fw+fh)/4,172*(fw+fh)/4);
   // All adult species including the largest resident may use every art tier.
   const largest=group.reduce((a,b)=>animalWorldSize({type:a,color:0},false)>=animalWorldSize({type:b,color:0},false)?a:b);
   const residents=Array.from({length:capacity(o)},(_,i)=>{const baby=i===capacity(o)-1,t=i%2===0?largest:group[i%group.length],p={type:t,color:0,sex:i%2?'F':'M',baby};
    const [k,j]=animalRef(petSprite(p)),r=NEW_ATLASES[k]?.rects[j]||[0,0,1,1],size=animalWorldSize(p,baby);
    return {id:String(i),baby,...SanctuaryHabitatLayout.dimensions(r,size,size)};
   });
   for(const rot of [0,1])assert(SanctuaryHabitatLayout.safePlan({key,index,...room,rot,residents}).every(q=>q.box.deficit===0),type+' shared residents fit at tier '+level);
  }
 }
}
const backup=state;
const legacy=JSON.parse(JSON.stringify(state));
legacy.size=30;legacy.objects=[];legacy.pets=[];legacy.births=[];
const snake=createObj('habitat','hognose',1,1,{zone:'woodland',level:2,plotLevel:2,mixedSpace:false});
const frog=createObj('habitat','poisonDartFrog',13,1,{zone:'woodland',mixedSpace:false});
const obstacle=createObj('decor','tree',5,1,{zone:'woodland'});
legacy.objects.push(snake,frog,obstacle);
legacy.pets.push({id:'snake1',type:'hognose',home:snake.id,name:'Noodle',sex:'F',color:0,baby:false},{id:'frog1',type:'poisonDartFrog',home:frog.id,name:'Bean',sex:'M',color:0,baby:false});
legacy.births.push({id:'pending',type:'hognose',home:snake.id,parents:['snake1','old'],due:Date.now()+60000});
delete legacy.mixedHabitatVersion;
const beforePets=JSON.stringify(legacy.pets),beforeBirths=JSON.stringify(legacy.births),beforeCoins=legacy.coins;
migrateMixedHabitats(legacy);
assert(snake.mixedSpace&&frog.mixedSpace);assert.equal(snake.level,2);
assert.equal(JSON.stringify(legacy.pets),beforePets);assert.equal(JSON.stringify(legacy.births),beforeBirths);assert.equal(legacy.coins,beforeCoins);
assert.equal(obstacle.x,5);assert.equal(obstacle.y,1);
for(const o of [snake,frog])assert(freeRegion(legacy.objects,o.x,o.y,legacy.size,o,o.id));
const after=JSON.stringify(legacy);migrateMixedHabitats(legacy);assert.equal(JSON.stringify(legacy),after);
state=legacy;state.xp=100000;state.zone='woodland';state.births=[];
assert(habitatFor('boaConstrictor').includes(snake));assert(habitatFor('bullfrog').includes(frog));
assert(!habitatFor('bullfrog').includes(snake));
state.pets.push({id:'boa1',type:'boaConstrictor',home:snake.id,name:'Boa',sex:'M',color:0,baby:true});
state.pets.push({id:'bullfrog1',type:'bullfrog',home:frog.id,name:'Pond',sex:'F',color:0,baby:true});
const postcard=SanctuaryCommunity.capture(state,isBaby);
assert(postcard.objects.filter(o=>o.kind==='habitat').every(o=>o.mixedSpace));
assert.equal(postcard.pets.length,4);
assert.equal(SanctuaryCommunity.validate(postcard).pets.length,4);
const badPost=JSON.parse(JSON.stringify(postcard));badPost.pets[0].type='rabbit';assert.throws(()=>SanctuaryCommunity.validate(badPost),/invalid habitat/);
renderSongbirdAdopt(snake.id);assert(panel.innerHTML.includes('Adopt a snake'));assert(panel.innerHTML.includes('Boa constrictor'));assert(!panel.innerHTML.includes('American bullfrog'));
focusAdoption('boaConstrictor',snake.id);assert.equal(adoptHomeId,snake.id);assert(panel.innerHTML.includes('Adopt a boa constrictor'));
renderSongbirdAdopt(frog.id);assert(panel.innerHTML.includes('Adopt a frog'));assert(panel.innerHTML.includes('American bullfrog'));
renderBuild();const buildIds=[...panel.innerHTML.matchAll(/data-kind="habitat" data-type="([^"]+)"/g)].map(m=>m[1]);assert.equal(buildIds.filter(t=>SNAKE_TYPES.includes(t)).length,1);assert.equal(buildIds.filter(t=>FROG_TYPES.includes(t)).length,1);assert.equal(buildIds.filter(t=>GIANT_TORTOISE_TYPES.includes(t)).length,1);assert.deepEqual(buildIds.filter(t=>ELEPHANT_TYPES.includes(t)),['elephant']);
resetAdoptFocus();adoptCategory='reptiles';renderAdopt(false);
const catIds=[...panel.innerHTML.matchAll(/data-act="adoptCategory" data-category="([^"]+)"/g)].map(m=>m[1]);
const catLabels=catIds.map(id=>ADOPTION_GROUPS.find(g=>g[0]===id)[1]);assert.deepEqual(catLabels,[...catLabels].sort((a,b)=>a.localeCompare(b)));
const shown=[...panel.innerHTML.matchAll(/data-act="species" data-type="([^"]+)"/g)].map(m=>SPECIES[m[1]].name);assert.deepEqual(shown,[...shown].sort((a,b)=>a.localeCompare(b)));
state.settings.woodlandTrack='willow';state.zone='woodland';updateAudio();assert.equal(musicFile,'woodland-willow.mp3');
state.zone='petalveil';updateAudio();assert.equal(musicFile,'petalveil-theme.mp3');
state.zone='ocean';updateAudio();assert.equal(musicFile,'coralhaven-theme.mp3');
state.zone='woodland';updateAudio();assert.equal(musicFile,'woodland-willow.mp3');
state.settings.woodlandTrack='bloom';updateAudio();assert.equal(musicFile,'woodland-bloom.mp3');
state.settings.woodlandTrack='invalid';assert.equal(woodlandTrack(),'garden');
state=backup;
// Adoption from the catalogue with no compatible home is a single purchase.
const oldState=state;state=JSON.parse(JSON.stringify(state));
state.objects=[];state.pets=[];state.births=[];state.arrivals=[];state.zone='woodland';state.size=60;
state.coins=10000;state.wood=100;state.quest=quests.length;state.xp=10000;state.levelRewarded=SanctuaryLevels.levelFor(state.xp);state.lastGrant=Date.now();
const catCost=SPECIES.housecat.buildCost+SPECIES.housecat.cost;
focusAdoption('housecat');adoptColor=7;adoptSex='M';adoptName='Snowball';renderAdopt(false);
assert(panel.innerHTML.includes('Build &amp; adopt'));assert(panel.innerHTML.includes(String(catCost)));
const preCoins=state.coins,preWood=state.wood;
startAdoptionBuild();assert(placement&&placement.adoption);assert.equal(placement.adoption.name,'Snowball');assert.equal(placement.adoption.color,7);assert.equal(placement.adoption.sex,'M');
assert.equal(state.coins,preCoins);assert.equal(state.wood,preWood);cancelPlacement();
assert.equal(state.coins,preCoins);assert.equal(state.objects.length,0);
focusAdoption('housecat');adoptColor=7;adoptSex='M';adoptName='Snowball';startAdoptionBuild();
assert(validPlot(2,2));place(2,2);
const newCatHome=state.objects.find(o=>o.type==='housecat');
assert(newCatHome?.construction);assert.equal(newCatHome.pendingAdoption.name,'Snowball');assert.equal(state.pets.length,0);
assert.equal(state.coins,preCoins-catCost);assert.equal(state.wood,preWood-2);
assert(panel.innerHTML.includes('reserved and paid for'));
focusAdoption('housecat');assert(panel.innerHTML.includes('already reserved and paid for'));
const loaded=JSON.parse(JSON.stringify(state));SanctuaryCare.normalise(loaded);state=loaded;const restoredHome=state.objects.find(o=>o.id===newCatHome.id);restoredHome.construction.due=Date.now()-1;
const beforeCompletion=state.coins;
tick();const kitty=state.pets.find(p=>p.name==='Snowball');assert(kitty);assert.equal(kitty.type,'housecat');assert.equal(kitty.color,7);assert.equal(kitty.sex,'M');assert.equal(kitty.home,restoredHome.id);
assert(!restoredHome.pendingAdoption);assert(!restoredHome.construction);assert.equal(state.coins,beforeCompletion);
tick();assert.equal(state.pets.filter(p=>p.name==='Snowball').length,1);assert.equal(state.coins,beforeCompletion);
focusAdoption('housecat',restoredHome.id);assert(panel.innerHTML.includes('data-act="adopt"'));assert(!panel.innerHTML.includes('Build &amp; adopt'));
const rabbitCost=SPECIES.rabbit.buildCost+SPECIES.rabbit.cost;
focusAdoption('rabbit');adoptName='Flopsy';adoptSex='F';const beforeRabbit=state.coins;startAdoptionBuild();assert(validPlot(20,20));place(20,20);
const bunny=state.pets.find(p=>p.name==='Flopsy');assert(bunny);assert(!state.objects.find(o=>o.id===bunny.home).pendingAdoption);assert.equal(state.coins,beforeRabbit-rabbitCost);
focusAdoption('boaConstrictor');adoptName='Noodle';adoptSex='M';const snakeTotal=SPECIES.cornSnake.buildCost+SPECIES.boaConstrictor.cost;const beforeSnake=state.coins;
startAdoptionBuild();assert.equal(placement.type,'cornSnake');assert.equal(placement.adoption.type,'boaConstrictor');
assert(validPlot(35,35));place(35,35);const newSnakeHome=state.objects.find(o=>o.type==='cornSnake');assert(newSnakeHome.pendingAdoption);assert.equal(state.coins,beforeSnake-snakeTotal);
newSnakeHome.construction.due=Date.now()-1;tick();const noodle=state.pets.find(p=>p.name==='Noodle');assert.equal(noodle?.type,'boaConstrictor');assert.equal(noodle.home,newSnakeHome.id);
// Insufficient funds at placement must never create a home or deduct wood.
focusAdoption('persian');startAdoptionBuild();assert(placement?.adoption);state.coins=1;const beforeFailWood=state.wood,beforeFailHomes=state.objects.length;
assert(validPlot(48,2));place(48,2);assert.equal(state.coins,1);assert.equal(state.wood,beforeFailWood);assert.equal(state.objects.length,beforeFailHomes);cancelPlacement();
state=oldState;
// Direct worker taps are distinct from the team roster and shopkeeper actions.
state=JSON.parse(JSON.stringify(oldState));
state.xp=100000;state.staff=SanctuaryStaff.normalise(state.staff);
state.objects=[];state.zone='petalveil';closePanel();
const oldHits=hit;
hit=[{kind:'object',id:'cafe',x:100,y:100,w:180,h:180},{kind:'worker',id:'sylvan',x:120,y:120,w:90,h:100}];
tap(cam.x+160*cam.z,cam.y+160*cam.z);
assert.equal(currentPanel,'worker');assert.equal(focusedWorker,'sylvan');
assert(panel.innerHTML.includes('<h2>Sylvan</h2>'));
assert(panel.innerHTML.includes('Fairy rescue specialist'));
assert(!panel.innerHTML.includes('Kerstin'));assert(!panel.innerHTML.includes('Petal Café'));
assert(!panel.innerHTML.includes('id="staff-aster"'));
assert(panel.innerHTML.includes('data-id="sylvan"'));
for(const w of SanctuaryStaff.TEAM){
 state.zone=w.zone;closePanel();
 hit=[{kind:'worker',id:w.id,x:120,y:120,w:90,h:100}];
 tap(cam.x+160*cam.z,cam.y+160*cam.z);
 assert.equal(currentPanel,'worker');assert.equal(focusedWorker,w.id);
 assert(panel.innerHTML.includes('<h2>'+w.name+'</h2>'));
 assert.equal((panel.innerHTML.match(/id="staff-/g)||[]).length,1);
 assert(!panel.innerHTML.includes('Kerstin'));
 renderPanel('worker');assert.equal(currentPanel,'worker');assert.equal(focusedWorker,w.id);
}
hit=oldHits;state.zone='petalveil';renderPanel('team');
assert.equal(currentPanel,'team');assert(panel.innerHTML.includes('id="staff-sylvan"'));assert(panel.innerHTML.includes('id="staff-aster"'));
state.zone='woodland';openObject({type:'petalCafe'});assert.equal(currentPanel,'cafe');assert(panel.innerHTML.includes('Kerstin'));
let prevented=0,stopped=0;const trailing={detail:1,preventDefault(){prevented++},stopImmediatePropagation(){stopped++}};
mapTapAt=100;assert(suppressTrailingMapClick(trailing,120));assert.equal(prevented,1);assert.equal(stopped,1);
mapTapAt=100;assert(!suppressTrailingMapClick({...trailing,detail:0},120));
clearMapTapGuard();assert(!suppressTrailingMapClick(trailing,120));
mapTapAt=100;assert(!suppressTrailingMapClick(trailing,1000));clearMapTapGuard();state=oldState;
console.log('PASS: exact worker panels for all three worlds, overlapping object hit, team roster, cafe keeper, and trailing map-click guard.');
// Dwayne awards exactly one uncollected statue per whirlpool, including summons.
const gooseState={zone:'petalveil',magicUnlocked:true,sanctuary:'Lily Lake',objects:[{kind:'structure',type:'dwayneLake',zone:'petalveil'},{kind:'habitat',zone:'petalveil'}]};
PetalveilFriends.normalise(gooseState);
let gooseNow=100000, rewards=[];
for(let i=0;i<10;i++){
 gooseState.petalveilFriends.activeUntil=gooseNow+1000;
 const reward=PetalveilFriends.discover(gooseState,gooseNow,()=>.3);
 assert.equal(reward.summoned,(i+1)%3===0);
 if(i<8){assert(reward.statue);rewards.push(reward.statue.id)}else assert.equal(reward.statue,null);
 assert.equal(PetalveilFriends.discover(gooseState,gooseNow,()=>.3),null);
 gooseNow+=300000;
}
assert.equal(new Set(rewards).size,8);assert.equal(gooseState.petalveilFriends.summons,3);assert(gooseState.objects[1].dirtySince>0);
const legacyGoose={sanctuary:'Petalveil',petalveilFriends:{summons:1,discoveries:2}};
PetalveilFriends.normalise(legacyGoose);assert.equal(legacyGoose.petalveilFriends.statues.length,5);
const restoredGoose=JSON.stringify(legacyGoose);PetalveilFriends.normalise(legacyGoose);assert.equal(JSON.stringify(legacyGoose),restoredGoose);
const allLegacy={petalveilFriends:{summons:100,discoveries:1}};PetalveilFriends.normalise(allLegacy);assert.equal(allLegacy.petalveilFriends.statues.length,8);
state=JSON.parse(JSON.stringify(oldState));state.zone='petalveil';state.magicUnlocked=true;state.oceanUnlocked=true;state.magicSize=20;state.oceanSize=20;state.size=20;state.objects=[];state.pets=[];state.coins=0;state.updated=Math.max(Date.now(),readStored(KEY)?.updated||0)+1;state.levelRewarded=SanctuaryLevels.levelFor(state.xp);state.quest=quests.length;
state.petalveilFriends={statues:['dwayneHonk'],summons:0,discoveries:1,nextAt:0,activeUntil:0};
decorTheme='statues';renderDecor();assert(panel.innerHTML.includes('1 / 8 collected'));assert(panel.innerHTML.includes('Golden Dwayne'));assert(panel.innerHTML.includes('data-type="dwayneHonk"'));assert(!panel.innerHTML.includes('data-type="dwayneGold"'));
for(const zone of ['petalveil','woodland','ocean']) {
 state.zone=zone;const startXP=state.xp;
 startPlacement('decor','dwayneGold');assert(!placement);
 startPlacement('decor','dwayneHonk');assert(placement);assert(validPlot(3,3));place(3,3);
 const placed=placedStatue('dwayneHonk');assert(placed);assert.equal(placed.zone,zone);assert.equal(state.coins,0);assert.equal(state.xp,startXP);
 startPlacement('decor','dwayneHonk');assert(!placement);
 const postcard=SanctuaryCommunity.capture(state,isBaby,{habitat:SPECIES,decor:DECOR,structure:STRUCT});assert(postcard.objects.some(o=>o.type==='dwayneHonk'));
 assert(returnStatue(placed.id));assert(!placedStatue('dwayneHonk'));assert(statueEarned('dwayneHonk'));assert.equal(state.coins,0);
}
state.zone='petalveil';albumTab='statues';renderAlbum();assert(panel.innerHTML.includes('Dwayne’s statues'));assert(panel.innerHTML.includes('1/8'));assert(panel.innerHTML.includes('Collected'));assert(panel.innerHTML.includes('Not discovered'));albumTab='varieties';
state=oldState;
console.log('PASS: Dwayne statues, unique rewards, legacy migration, zero-cost cross-world placement, no XP farming, return to collection, album and community postcard.');
// Giant tortoises use distinctly posed adult females and baby sprites, without changing saves.
for(const type of GIANT_TORTOISE_TYPES){
 const adult={type,color:0,sex:'M',baby:false,adultAt:0};
 const male=petSprite(adult),female=petSprite({...adult,sex:'F'}),baby=petSprite({...adult,baby:true,parents:['a','b']});
 assert.notEqual(male,female);assert.notEqual(baby,male);assert.notEqual(baby,female);
 assert.equal(animalRef(female)[0],'giantTortoisePoses');assert.equal(animalRef(baby)[0],'giantTortoisePoses');
}
for(let level=1;level<=5;level++){
 const o=createObj('habitat','flamingo',0,0,{level,plotLevel:level,zone:'woodland'});
 const [key,index]=habitatImageRef(o);
 assert.equal(key,'flamingoHD'+level);assert.equal(index,0);
 assert(NEW_ATLASES[key].rects[0][2]>=1400);
 assert(habitatArt('flamingo',level,'woodland').includes('flamingoHD'+level+'.webp'));
}
// Upgrade existing individual tortoise reserves without losing animals or paid upgrades.
const tortoiseSave=JSON.parse(JSON.stringify(oldState));tortoiseSave.zone='woodland';tortoiseSave.size=40;tortoiseSave.objects=[];tortoiseSave.pets=[];tortoiseSave.births=[];tortoiseSave.xp=100000;tortoiseSave.mixedHabitatVersion=1;
const ghome=createObj('habitat','galapagosTortoise',1,1,{level:2,plotLevel:2,zone:'woodland',mixedSpace:false}),ahome=createObj('habitat','aldabraTortoise',22,22,{zone:'woodland',mixedSpace:false});
tortoiseSave.objects.push(ghome,ahome);
tortoiseSave.pets.push({id:'gan',type:'galapagosTortoise',home:ghome.id,name:'Gan',color:0,sex:'F',baby:false},{id:'al',type:'aldabraTortoise',home:ahome.id,name:'Al',color:0,sex:'M',baby:false});
const originalTortoises=JSON.stringify(tortoiseSave.pets),originalTortoiseCoins=tortoiseSave.coins;
migrateMixedHabitats(tortoiseSave);assert.equal(tortoiseSave.mixedHabitatVersion,3);assert(ghome.mixedSpace&&ahome.mixedSpace);assert.equal(ghome.level,2);assert.equal(JSON.stringify(tortoiseSave.pets),originalTortoises);assert.equal(tortoiseSave.coins,originalTortoiseCoins);
for(const o of [ghome,ahome])assert(freeRegion(tortoiseSave.objects,o.x,o.y,tortoiseSave.size,o,o.id));
state=tortoiseSave;assert(habitatFor('galapagosTortoise').includes(ahome));assert(habitatFor('aldabraTortoise').includes(ghome));renderSongbirdAdopt(ghome.id);assert(panel.innerHTML.includes('Adopt a giant tortoise'));assert(panel.innerHTML.includes('Aldabra giant tortoise'));assert(panel.innerHTML.includes('Galápagos giant tortoise'));
const tortoiseCard=SanctuaryCommunity.capture(state,isBaby,{habitat:SPECIES,decor:DECOR,structure:STRUCT});assert.equal(tortoiseCard.pets.length,2);state=oldState;
// Every horse paddock tier has a full-sized HD texture and safe open floor for the largest horses.
for(let tier=1;tier<=5;tier++){
 const o=createObj('habitat','horse',0,0,{level:tier,plotLevel:tier,zone:'woodland'});
 const [key,index]=habitatImageRef(o),oldRef=wildHabRef('horse',tier);
 assert.equal(key,'horsePaddockHD'+tier);assert.equal(index,0);assert.notEqual(key,oldRef[0]);
 const rect=NEW_ATLASES[key].rects[index];assert(rect[2]>=1400&&rect[3]>=900);
 assert(habitatArt('horse',tier,'woodland').includes('horsePaddockHD'+tier+'.webp'));
 const [fw,fh]=footprint(o),room=SanctuaryHabitatLayout.dimensions(rect,225*(fw+fh)/4,172*(fw+fh)/4);
 const profiles=availableColors('horse').map(color=>{const p={type:'horse',color,sex:'M',baby:false,adultAt:0},[k,j]=animalRef(petSprite(p)),r=NEW_ATLASES[k]?.rects[j]||[0,0,1,1],size=animalWorldSize(p,false);return SanctuaryHabitatLayout.dimensions(r,size,size)});
 const widest=profiles.reduce((a,b)=>a.width>=b.width?a:b),tallest=profiles.reduce((a,b)=>a.height>=b.height?a:b);
 const residents=Array.from({length:capacity(o)},(_,i)=>({id:String(i),baby:false,width:widest.width,height:tallest.height}));
 for(const rot of [0,1])assert(SanctuaryHabitatLayout.safePlan({key,index,...room,rot,residents}).every(q=>q.box.deficit===0));
}
console.log('PASS: five HD horse paddocks and maximum-size full-herd clearance in both rotations.');
// Standalone HD texture for each rhino and Ice Age tier, with safe space for full herds.
for(const type of ['rhino','mammoth','sabertooth'])for(let tier=1;tier<=5;tier++){
 const o=createObj('habitat',type,0,0,{level:tier,plotLevel:tier,zone:'woodland'});
 const keyExpected=(type==='rhino'?'rhinoHD':'iceAgeHD')+tier;
 const [key,index]=habitatImageRef(o);assert.equal(key,keyExpected);assert.equal(index,0);
 const rect=NEW_ATLASES[key].rects[index];assert(rect[2]>=900&&rect[3]>=900);
 assert(habitatArt(type,tier,'woodland').includes(key+'.webp'));assert.equal(atlasSources.get(key).src,'assets/'+key+'.webp');
 const [fw,fh]=footprint(o),room=SanctuaryHabitatLayout.dimensions(rect,225*(fw+fh)/4,172*(fw+fh)/4);
 const profiles=availableColors(type).flatMap(color=>['M','F'].map(sex=>{const p={type,color,sex,baby:false,adultAt:0},[k,j]=animalRef(petSprite(p)),r=NEW_ATLASES[k]?.rects[j]||[0,0,1,1],size=animalWorldSize(p,false);return SanctuaryHabitatLayout.dimensions(r,size,size)}));
 const widest=profiles.reduce((a,b)=>a.width>=b.width?a:b),tallest=profiles.reduce((a,b)=>a.height>=b.height?a:b);
 const residents=Array.from({length:capacity(o)},(_,i)=>({id:String(i),baby:false,width:widest.width,height:tallest.height}));
 for(const rot of [0,1])assert(SanctuaryHabitatLayout.safePlan({key,index,...room,rot,residents}).every(q=>q.box.deficit===0),type+' full herd clearance at tier '+tier);
}
console.log('PASS: all five HD rhino and Ice Age tiers, adult full-herd clearance in both rotations.');

// Asian elephants share existing meadows without changing African elephant IDs or plots.
assert.equal(SPECIES.elephant.sprites[0],83);assert.equal(SPECIES.elephant.sprites[1],87);
assert.equal(SPECIES.elephant.name,'African elephant');
assert.equal(SanctuaryStaff.requiredLevel('asianElephant'),SanctuaryStaff.requiredLevel('elephant'));
assert.deepEqual(SanctuaryFeeding.DIETS.asianElephant,SanctuaryFeeding.DIETS.elephant);
assert.equal(SanctuarySound.feedCue('asianElephant','branch'),'feed-graze');
const asianIds=new Set();
for(const sex of ['M','F'])for(const baby of [false,true]){
 const p={type:'asianElephant',sex,baby,color:0};
 const id=petSprite(p),[key,index]=animalRef(id);asianIds.add(id);
 assert.equal(key,'asianElephantFamily');assert(NEW_ATLASES[key].rects[index]);
 assert(sprite(id).includes('asian-elephant-family.webp'));
 assert.equal(petAgeLabel(p),baby?'Calf':'Adult');
}
assert.equal(asianIds.size,4);
for(let level=1;level<=5;level++){
 const african=createObj('habitat','elephant',0,0,{level,plotLevel:level,zone:'woodland'});
 const asian=createObj('habitat','asianElephant',0,0,{level,plotLevel:level,zone:'woodland'});
 assert.deepEqual(habitatImageRef(asian),habitatImageRef(african));assert.deepEqual(footprint(asian),footprint(african));
}
const eleSave=JSON.parse(JSON.stringify(oldState));eleSave.zone='woodland';eleSave.size=40;eleSave.objects=[];eleSave.pets=[];eleSave.births=[];eleSave.xp=100000;eleSave.coins=2000;
const meadow=createObj('habitat','elephant',1,1,{level:2,plotLevel:2,zone:'woodland'});
eleSave.objects.push(meadow);
eleSave.pets.push({id:'african',type:'elephant',home:meadow.id,name:'Ellie',sex:'F',color:0,baby:false});
state=eleSave;
assert(habitatFor('asianElephant').includes(meadow));assert.equal(habitatFor('asianElephant').length,1);
renderSongbirdAdopt(meadow.id);assert(panel.innerHTML.includes('African elephant'));assert(panel.innerHTML.includes('Asian elephant'));assert(panel.innerHTML.includes('Adopt an elephant'));
focusAdoption('asianElephant',meadow.id);assert.equal(adoptHomeId,meadow.id);assert(panel.innerHTML.includes('Asian elephant'));
const asianMale=addPet('asianElephant','M',0,meadow.id,'Ari');
const asianFemale=addPet('asianElephant','F',0,meadow.id,'Mali');
assert.equal(usedSpace(meadow),3);assert(breedingPartners(asianFemale).includes(asianMale));assert(!breedingPartners(asianFemale).some(p=>p.type==='elephant'));assert(!breedingPartners(state.pets[0]).some(p=>p.type==='asianElephant'));
const eleCard=SanctuaryCommunity.capture(state,isBaby,{habitat:SPECIES,decor:DECOR,structure:STRUCT});assert.equal(eleCard.pets.length,3);
assert.equal(SanctuaryCommunity.validate(eleCard).pets.filter(p=>p.type==='asianElephant').length,2);
state=oldState;resetAdoptFocus();
console.log('PASS: Asian elephant poses, diets, shared meadow, existing IDs and plots, same-species breeding, postcard and adoption.');

// New colour and life-stage art remains compatible with existing saves.
assert.equal(SPECIES.pug.colors[0],'Fawn');
assert.equal(SPECIES.chihuahua.colors[0],'Smooth coat · Fawn & white');
assert.equal(SPECIES.chihuahua.colors[1],'Long coat · Cream & tan');
assert.equal(availableColors('pug').length,4);
assert.equal(availableColors('chihuahua').length,8);
const littleDogIds=new Set();
for(const type of ['pug','chihuahua']){
 const variants=SMALL_DOG_VARIANTS[type];
 for(const [color,v] of variants.entries()){
  for(const sex of ['M','F'])for(const baby of [false,true]){
   const p={type,color,sex,baby,adultAt:0,parents:baby?['a','b']:null};
   const n=petSprite(p),[key,index]=animalRef(n);
   littleDogIds.add(n);assert.equal(key,v.key);assert.equal(index,v.col+(baby?8:sex==='F'?4:0));
   assert(NEW_ATLASES[key].rects[index]);assert.equal(atlasSources.get(key).src,'assets/'+key+'.webp');
   assert(sprite(n).includes(key+'.webp'));assert.equal(babySprite(type,color),v.baby);
  }
  assert.equal(petSprite({type,color,sex:'M'}),v.male);
  assert.equal(petSprite({type,color,sex:'F'}),v.female);
 }
}
assert.equal(littleDogIds.size,36);
adoptType='chihuahua';adoptColor=1;
assert(adoptAppearanceChoices(SPECIES.chihuahua).includes('Coat type'));
assert(adoptAppearanceChoices(SPECIES.chihuahua).includes('Chocolate &amp; white'));
assert(!adoptAppearanceChoices(SPECIES.chihuahua).includes('Chocolate &amp; tan'));
adoptColor=2;
assert(adoptAppearanceChoices(SPECIES.chihuahua).includes('Chocolate &amp; tan'));
assert(!adoptAppearanceChoices(SPECIES.chihuahua).includes('Chocolate &amp; white'));
for(let i=0;i<100;i++){const c=offspringColor({type:'chihuahua',color:0},{type:'chihuahua',color:3});assert.equal(CHIHUAHUA_VARIANTS[c].coatType,'Smooth coat');}
resetAdoptFocus();
console.log('PASS: all 36 pug and Chihuahua colour/stage poses, valid adoption choices, coat inheritance, legacy colour indices and baby routing.');
// All twelve new collections route to crisp transparent single-image artwork at each level.
const sharedArtKeys=new Set();let sharedWorstOverlap=0,sharedPlans=0;const groupOverlaps={};
for(const group of SanctuaryCommunity.SHARED_COLLECTIONS){
 const representative=group.types[0];assert.equal(Math.min(...group.types.map(SanctuaryStaff.requiredLevel)),SanctuaryStaff.requiredLevel(representative));
 let maxOverlap=0;
 for(const type of group.types){
  assert.equal(homeRepresentative(type),representative);
  assert.equal(SPECIES[type].habitat,group.name);
  for(const member of group.types)assert(compatibleHome(type,member));
  assert(!compatibleHome(type,'lion'));
  assert(!sameSpeciesPair({type,sex:'M',color:0},{type:group.types.find(t=>t!==type),sex:'F',color:0}));
  assert(sameSpeciesPair({type,sex:'M',color:0},{type,sex:'F',color:0}));
  for(let level=1;level<=5;level++){
   const o=createObj('habitat',type,1,1,{level,plotLevel:level,zone:'woodland'});
   const [key,index]=habitatImageRef(o),rect=NEW_ATLASES[key].rects[index],fw=footprint(o);
   assert.equal(key,'shared_'+group.key+(level<=2?'_starter':'_grand'));
   assert(rect[2]>=1400&&rect[3]>=900);sharedArtKeys.add(key);
   assert.equal(atlasSources.get(key).src,'assets/'+key+'.webp');
   assert.equal(habitatArt(type,level).includes(key+'.webp'),true);
   const room=SanctuaryHabitatLayout.dimensions(rect,225*(fw[0]+fw[1])/4,172*(fw[0]+fw[1])/4);
   const largest=group.types.reduce((a,b)=>animalWorldSize({type:a,color:0},false)>=animalWorldSize({type:b,color:0},false)?a:b);
   for(const herd of ['largest','mixed']) {
    const residents=Array.from({length:capacity(o)},(_,i)=>{
     const baby=herd==='mixed'&&i===capacity(o)-1,t=herd==='largest'?largest:group.types[i%group.types.length],p={type:t,color:0,sex:i%2?'F':'M',baby},[k,j]=animalRef(petSprite(p)),r=NEW_ATLASES[k]?.rects[j]||[0,0,1,1],size=animalWorldSize(p,baby);
     return {id:String(i),baby,...SanctuaryHabitatLayout.dimensions(r,size,size)};
    });
    for(const rot of [0,1]){
     const plan=SanctuaryHabitatLayout.safePlan({key,index,...room,rot,residents});
     assert(plan.every(q=>q.box.deficit===0),type+' shared floor at tier '+level);
     for(let i=0;i<residents.length;i++){
      const q=plan[i],r=residents[i],pos=SanctuaryHabitatLayout.safePosition({plan:q,...room,rot,centerX:0,baseY:room.height,spriteHeight:r.height,driftX:120,driftY:120});
      const [l,t,rr,b]=q.box.region,halfX=r.width*.38/room.width,halfY=Math.min(r.height*.09,r.width*.12)/room.height;
      assert(pos.groundX-halfX>=l-1e-8&&pos.groundX+halfX<=rr+1e-8&&pos.groundY-halfY>=t-1e-8&&pos.groundY+halfY<=b+1e-8,'Full feet stay within traced ground even when moving');
      for(let j=0;j<i;j++){
       const a=plan[i],b=plan[j],ox=Math.max(0,Math.min(a.px+a.w/2,b.px+b.w/2)-Math.max(a.px-a.w/2,b.px-b.w/2)),oy=Math.max(0,Math.min(a.py,b.py)-Math.max(a.py-a.h,b.py-b.h));
       maxOverlap=Math.max(maxOverlap,ox*oy/Math.min(a.w*a.h,b.w*b.h));
      }
     }
     sharedPlans++;
    }
   }
  }
 }
 groupOverlaps[group.key]=maxOverlap;sharedWorstOverlap=Math.max(sharedWorstOverlap,maxOverlap);
}
console.log({sharedPlans,sharedWorstOverlap,groupOverlaps});
assert.equal(sharedArtKeys.size,24);
assert(sharedWorstOverlap<.25,'New habitats should leave enough space for the largest full-capacity herds');
const shareSave=JSON.parse(JSON.stringify(oldState));shareSave.zone='woodland';shareSave.size=18;shareSave.objects=[];shareSave.pets=[];shareSave.births=[];shareSave.xp=100000;shareSave.mixedHabitatVersion=2;
const oldHerdHome=createObj('habitat','goat',1,1,{mixedSpace:false,zone:'woodland',level:2,plotLevel:2}),oldBunnyHome=createObj('habitat','uprightRabbit',9,1,{mixedSpace:false,zone:'woodland'}),oldStoredHome=createObj('habitat','pug',0,0,{mixedSpace:false,stored:true,zone:'woodland'});
shareSave.objects.push(oldHerdHome,oldBunnyHome,oldStoredHome);
shareSave.pets.push({id:'goat-a',type:'goat',home:oldHerdHome.id,name:'Billy',sex:'F',color:0,baby:false},{id:'dwarf-a',type:'uprightRabbit',home:oldBunnyHome.id,name:'Dwarf',sex:'M',color:3,baby:false});
const sharePets=JSON.stringify(shareSave.pets),shareCoins=shareSave.coins;
migrateMixedHabitats(shareSave);assert.equal(shareSave.mixedHabitatVersion,3);assert.equal(JSON.stringify(shareSave.pets),sharePets);assert.equal(shareSave.coins,shareCoins);assert(shareSave.objects.every(o=>o.mixedSpace));assert.equal(oldHerdHome.level,2);assert(oldStoredHome.stored);
for(const o of shareSave.objects.filter(o=>!o.stored))assert(freeRegion(shareSave.objects.filter(h=>!h.stored),o.x,o.y,shareSave.size,o,o.id));
const once=JSON.stringify(shareSave);migrateMixedHabitats(shareSave);assert.equal(JSON.stringify(shareSave),once);
shareSave.updated=Date.now()+1000000;state=shareSave;assert(habitatFor('cow').includes(oldHerdHome));assert(habitatFor('rabbit').includes(oldBunnyHome));
assert(setHabitatSharing(oldHerdHome.id,'goat'));assert(!habitatFor('cow').includes(oldHerdHome));assert(habitatFor('goat').includes(oldHerdHome));
assert(!setHabitatSharing(oldHerdHome.id,'cow'));assert(setHabitatSharing(oldHerdHome.id,''));
const cow=addPet('cow','M',0,oldHerdHome.id,'Cow');assert.equal(usedSpace(oldHerdHome),2);assert(!breedingPartners(cow).some(q=>q.type==='goat'));assert(!setHabitatSharing(oldHerdHome.id,'goat'));
const donationHome=createObj('habitat','goat',0,0,{zone:'woodland',level:2,plotLevel:2,nextDonation:1});
const giftState={objects:[donationHome],pets:[{type:'cow',home:donationHome.id}]};
SanctuaryDonations.tick(giftState,10000,()=>0);
assert.equal(donationHome.donationCoins,SanctuaryDonations.reward('cow',1,2).coins);assert.equal(donationHome.donationXP,SanctuaryDonations.reward('cow',1,2).xp);
assert(setHabitatSharing(oldBunnyHome.id,'uprightRabbit'));const shareCard=SanctuaryCommunity.capture(state,isBaby,{habitat:SPECIES,decor:DECOR,structure:STRUCT});
assert(shareCard.objects.some(o=>o.reservedSpecies==='uprightRabbit'));
assert.equal(SanctuaryCommunity.validate(shareCard).pets.length,3);
assert(!habitatFor('rabbit').includes(oldBunnyHome));
assert(setHabitatSharing(oldBunnyHome.id,''));assert(habitatFor('rabbit').includes(oldBunnyHome));
renderSongbirdAdopt(oldBunnyHome.id);assert(panel.innerHTML.includes('Lop rabbit')&&panel.innerHTML.includes('Upright-eared rabbit'));
state=oldState;resetAdoptFocus();
const lops=new Set();
for(let color=0;color<3;color++)for(const sex of ['M','F'])for(const baby of [false,true]){
 const p={type:'rabbit',color,sex,baby},n=petSprite(p),[key,index]=animalRef(n);lops.add(n);
 assert.equal(key,'lopFamily');assert.equal(index,color+(baby?6:sex==='F'?3:0));assert(sprite(n).includes('lop-family-natural.webp'));assert.equal(babySprite('rabbit',color),LOP_RABBIT_IDS.baby[color]);
}
assert.equal(lops.size,9);assert.equal(SPECIES.rabbit.colors.join('|'),'Caramel & white|Cream|Silver');
// Coralhaven additions: distinct art for adults and babies, separate reserves,
// correct diet and care, safe whole-silhouette movement at every capacity.
const marineIds=new Set(),marineArt=new Set();let marinePlans=0,marinePositions=0,marineOverlap=0;
assert.equal(MARINE_TYPES.length,14);
for(const type of MARINE_TYPES){
 const m=MARINE_SPECIES[type];
 assert.equal(SanctuaryPlaytime.profile(type).motion,'swim');
 assert.equal(SanctuaryGrooming.profile(type).tool,'sponge');
 assert.equal(SanctuarySound.feedCue(type,SanctuaryFeeding.DIETS[type][0]),'feed-water');
 assert(SanctuaryStaff.requiredLevel(type)>=OCEAN_LEVEL);
 assert(OCEAN_TYPES.includes(type));assert.equal(adoptionGroup(type),m.group);
 assert.equal(babySprite(type,0),m.baby);
 for(const sex of ['M','F'])for(const baby of [false,true]){
  const p={type,color:0,sex,baby},sid=petSprite(p),[key,index]=animalRef(sid);
  marineIds.add(sid);assert.equal(key,'marine_'+m.group);assert(NEW_ATLASES[key].rects[index]);assert(sprite(sid).includes(NEW_ATLASES[key].file));
  assert.equal(petAgeLabel(p),baby?m.age:'Adult');
 }
 const puzzle=SanctuaryFeeding.start(type,()=>.4);assert(puzzle);for(const r of puzzle.rounds){assert(SanctuaryFeeding.DIETS[type].includes(r.target));assert(SanctuaryProduce.food(r.target));}
 for(let level=1;level<=5;level++){
  const o=createObj('habitat',type,1,1,{zone:'ocean',level,plotLevel:level});
  const [key,index]=habitatImageRef(o);marineArt.add(key);
  assert.equal(key,'marineHab_'+m.group+(level<=2?'_starter':'_grand'));
  assert(SanctuaryHabitatLayout.isCalibrated(key,index));assert(habitatArt(type,level,'ocean').includes(NEW_ATLASES[key].file));
  assert(atlasSources.has(key));const [fw,fh]=footprint(o),room=SanctuaryHabitatLayout.dimensions(NEW_ATLASES[key].rects[index],225*(fw+fh)/4,172*(fw+fh)/4);
  for(const family of [true,false])for(const rot of [0,1]){
   const residents=Array.from({length:capacity(o)},(_,i)=>{
    const baby=family&&i===capacity(o)-1,p={type,color:0,sex:i%2?'F':'M',baby},[a,b]=animalRef(petSprite(p)),size=animalWorldSize(p,baby);
    return {id:String(i),baby,...SanctuaryHabitatLayout.dimensions(NEW_ATLASES[a].rects[b],size,size)};
   });
   const plan=SanctuaryHabitatLayout.safePlan({key,index,...room,rot,residents});marinePlans++;
   for(let i=0;i<plan.length;i++){
    const q=plan[i],r=residents[i],box=q.box.region;assert.equal(q.mode,'swim');assert.equal(q.box.deficit,0,type+' Lv '+level+' silhouette must fit');
    for(let phase=0;phase<16;phase++){
     const p=SanctuaryHabitatLayout.safePosition({plan:q,...room,rot,centerX:0,baseY:room.height,spriteHeight:r.height,driftX:Math.sin(phase)*room.width*.012,driftY:Math.cos(phase)*room.height*.010});
     const halfX=r.width/2/room.width,halfY=r.height/2/room.height;
     assert(p.groundX-halfX>=box[0]-1e-8&&p.groundX+halfX<=box[2]+1e-8&&p.groundY-halfY>=box[1]-1e-8&&p.groundY+halfY<=box[3]+1e-8);marinePositions++;
    }
    for(let j=0;j<i;j++){
     const b=plan[j],ox=Math.max(0,Math.min(q.px+q.w/2,b.px+b.w/2)-Math.max(q.px-q.w/2,b.px-b.w/2)),oy=Math.max(0,Math.min(q.py,b.py)-Math.max(q.py-q.h,b.py-b.h));
     marineOverlap=Math.max(marineOverlap,ox*oy/Math.min(q.w*q.h,b.w*b.h));
    }
   }
  }
 }
}
assert.equal(marineIds.size,42);assert.equal(marineArt.size,8);
console.log({marinePlans,marinePositions,marineOverlap});
assert(marineOverlap<.23,'full-capacity marine habitats are not crowded');
assert(animalWorldSize({type:'blueWhale'},false)>animalWorldSize({type:'narwhal'},false)*1.8);
assert(!compatibleHome('greatWhiteShark','linedSeahorse'));
assert(!compatibleHome('orca','bottlenoseDolphin'));
const oceanState=JSON.parse(JSON.stringify(oldState));state=oceanState;state.updated=Math.max(Date.now(),readStored(KEY)?.updated||0)+1;state.zone='woodland';state.oceanUnlocked=true;state.oceanSize=13;state.objects=[];state.pets=[];state.births=[];state.arrivals=[];state.coins=20000;state.wood=100;state.xp=100000;state.levelRewarded=SanctuaryLevels.levelFor(state.xp);state.quest=quests.length;
assert(!adoptableHere(SPECIES.blueWhale));state.zone='ocean';assert(adoptableHere(SPECIES.blueWhale));
resetAdoptFocus();adoptCategory='whale';renderAdopt(false);assert(panel.innerHTML.includes('Blue whale')&&panel.innerHTML.includes('Humpback whale'));assert(!panel.innerHTML.includes('Great white shark'));
focusAdoption('blueWhale');adoptSex='F';adoptName='Bluebell';startAdoptionBuild();assert(placement?.adoption?.type==='blueWhale');
assert(state.oceanSize>13,'free land to fit a huge whale reserve');const s=scaleSite(state.objects,{...placement,id:null,x:0,y:0},state.oceanSize,placement);assert(s.pos);assert(validPlot(s.pos.x,s.pos.y));place(s.pos.x,s.pos.y);
const bigHome=state.objects.find(o=>o.type==='blueWhale');assert(bigHome?.pendingAdoption||state.pets.some(p=>p.name==='Bluebell'));assert.equal(bigHome.zone,'ocean');
if(bigHome.construction){bigHome.construction.due=Date.now()-1;tick()}
const bluebell=state.pets.find(p=>p.name==='Bluebell');assert(bluebell);
assert.equal(bluebell.sex,'F');assert.equal(bluebell.home,bigHome.id);
const maleWhale=addPet('blueWhale','M',0,bigHome.id,'Blue');
assert(breedingPartners(bluebell).some(p=>p.id===maleWhale.id));
const marinePostcard=SanctuaryCommunity.capture(state,isBaby,{habitat:SPECIES,decor:DECOR,structure:STRUCT});assert.equal(SanctuaryCommunity.validate(marinePostcard).pets.length,2);
transferOceanHome(bigHome.id);assert.equal(bigHome.zone,'ocean');
const marineViewport=[W,H];W=390;H=720;
const grandWhale={...bigHome,level:5,plotLevel:5};
focusPlot(grandWhale.x,grandWhale.y,grandWhale);
assert(cam.z<.20);assert(225*(footprint(grandWhale)[0]+footprint(grandWhale)[1])/4*cam.z<=W-54+1e-6);
zoomAt(.1,W/2,H/2);assert.equal(cam.z,.055);[W,H]=marineViewport;
state=oldState;resetAdoptFocus();
console.log('PASS: 14 Marine species, 42 distinct sprites, eight HD reserves, 5 capacity levels, clear animated swimming, matching food & grooming, Coralhaven-only adoption and free expansion, same-species breeding and community visits.');
console.log('PASS: twelve shared habitat families, HD art, adult and baby clearance, free idempotent migration, optional single-species reservations, shared adoption, community visits, same-species breeding and nine new lop poses.');
console.log('PASS: five HD flamingo levels, giant tortoise sex and baby poses, shared reserve, existing saves and same-species breeding.');
console.log('PASS: build & adopt combined price; cancellation; timed, instant and shared-home adoption; save/reopen; exact-once completion; insufficient funds.');
console.log('PASS: shared habitats, every group at capacity, species-only breeding, collision-free free expansion, alphabetical adoption, and zone-aware soundtrack selection.');
console.log('PASS: every current habitat has a clearance map; cached plans, full-foot support, rotation, swimming, animation, husky regression and all lion coats, ages and five savannah tiers at capacity.');
`);
