/* Fixed sanctuary characters and level progression. All mission times are wall-clock timestamps. */
const SanctuaryStaff=(()=>{
 const TEAM=[
  {id:'pippa',name:'Pippa',role:'Garden keeper',level:1,look:{hair:'Blonde',style:'Fringed bob',eyes:'Green',skin:'Porcelain',outfit:'Gardener',colour:'Sage',presentation:'Feminine'}},
  {id:'hazel',name:'Hazel',role:'Rescue specialist',level:4,look:{hair:'Chocolate',style:'Side part',eyes:'Brown',skin:'Peach',outfit:'Utility jacket',colour:'Caramel',presentation:'Masculine'}},
  {id:'juniper',name:'Juniper',role:'Habitat designer',level:8,look:{hair:'Lavender',style:'High bun',eyes:'Violet',skin:'Porcelain',outfit:'Cosy casual',colour:'Lavender',presentation:'Feminine'}},
  {id:'maple',name:'Maple',role:'Woodland carer',level:10,cost:1500,look:{hair:'Ginger',style:'Short curls',eyes:'Amber',skin:'Peach',outfit:'Sweater & jeans',colour:'Cream',presentation:'Masculine'}},
  {id:'willow',name:'Willow',role:'Wildlife rehabilitator',level:12,cost:2500,look:{hair:'Black',style:'Swept undercut',eyes:'Hazel',skin:'Porcelain',outfit:'Cardigan & chinos',colour:'Sky blue',presentation:'Masculine'}},
  {id:'luna',name:'Luna',role:'Woodland guardian',level:14,cost:3800,look:{hair:'Silver',style:'Twin tails',eyes:'Violet',skin:'Porcelain',outfit:'Cosy casual',colour:'Lavender',presentation:'Feminine'}},
  {id:'rosie',name:'Rosie',role:'Nursery helper',level:16,cost:5200,look:{hair:'Rose',style:'Long waves',eyes:'Blue',skin:'Peach',outfit:'Sweet lolita',colour:'Petal pink',presentation:'Feminine'}},
  {id:'fern',name:'Fern',role:'Habitat caretaker',level:18,cost:6800,look:{hair:'Mint',style:'Tousled crop',eyes:'Green',skin:'Porcelain',outfit:'Hoodie & trousers',colour:'Sage',presentation:'Masculine'}},
  {id:'violet',name:'Violet',role:'Community coordinator',level:20,cost:8500,look:{hair:'Auburn',style:'Side braid',eyes:'Grey',skin:'Peach',outfit:'Vintage',colour:'Midnight',presentation:'Feminine'}}
 ];
 // Each world has its own independent permanent roster. Old IDs stay put.
 for(const w of TEAM)w.zone='woodland';
 TEAM.push(
  {id:'aster',name:'Aster',role:'Fairy garden keeper',zone:'petalveil',level:4,art:0},
  {id:'sylvan',name:'Sylvan',role:'Fairy rescue specialist',zone:'petalveil',level:4,art:1},
  {id:'rowan',name:'Rowan',role:'Centaur habitat keeper',zone:'petalveil',level:4,art:2},
  {id:'marina',name:'Marina',role:'Mermaid garden keeper',zone:'ocean',level:6,art:3},
  {id:'caspi',name:'Caspian',role:'Merman rescue specialist',zone:'ocean',level:6,art:4},
  {id:'pearl',name:'Pearl',role:'Mermaid reef keeper',zone:'ocean',level:6,art:5}
 );
 const teamFor=zone=>TEAM.filter(w=>w.zone===zone);
 const TRIPS=[
  {id:'local',name:'Neighbourhood collection',minutes:1,coins:60,xp:3,supplies:{milk:1,wood:2,clay:1}},
  {id:'fair',name:'Village charity fair',minutes:5,coins:220,xp:8,supplies:{milk:2,vitamins:1,wood:4,clay:2,stone:1}},
  {id:'rescue',name:'Rescue open day',minutes:20,coins:650,xp:18,supplies:{milk:4,vitamins:2,wood:8,clay:4,stone:3,metal:2}},
  {id:'zoo',name:'Zoo fundraising event',minutes:60,coins:1500,xp:35,supplies:{milk:8,vitamins:4,wood:16,clay:8,stone:6,metal:4}}
 ];
 const SPECIES_LEVEL={...{"linedSeahorse":6,"tigerTailSeahorse":7,"pygmySeahorse":8,"blueWhale":19,"humpbackWhale":16,"beluga":11,"spermWhale":18,"bottlenoseDolphin":8,"commonDolphin":8,"orca":14,"greatWhiteShark":13,"hammerheadShark":12,"whaleShark":16,"blacktipReefShark":9},"capybara":4,"camel":9,"dromedary":9,"panther":9,"hyena":7,"dodo":10,"mammoth":20,"sabertooth":19,"armadillo":4,"muntjac":5,"badger":5,"echidna":5,"bat":6,"moose":10,"goose":4,"swan":7,"pelican":8,"seagull":4,"shoebill":10,"kiwi":6,"woodpecker":5,"hummingbird":6,"blueTit":2,"greatTit":2,"longTailedTit":3,"robin":2,"sparrow":2,"goldfinch":3,sheep:4,springerSpaniel:5,cockerSpaniel:4,bulldog:4,poisonDartFrog:4,bullfrog:5,whitesTreeFrog:4,redEyedTreeFrog:5,macaw:7,africanGrey:6,amazonParrot:6,owl:8,pig:3,minipig:3,cow:6,goat:4,duck:2,llama:6,alpaca:5,siamese:4,persian:5,scottishFold:4,devonRex:5,housecat:2,emperorPenguin:11,gentooPenguin:8,africanPenguin:7,littlePenguin:6,squirrel:3,raccoon:5,lemur:8,flamingo:8,peafowl:6,sloth:8,kangaroo:9,galapagosTortoise:12,aldabraTortoise:13,fennec:5,cheetah:9,seaTurtle:8,redPanda:10,lynx:8,meerkat:5,ballPython:4,cornSnake:3,boaConstrictor:7,hognose:3,kingSnake:4,leopardGecko:3,crestedGecko:3,gargoyleGecko:5,tokayGecko:5,dayGecko:6,beardedDragon:4,nileCrocodile:13,saltwaterCrocodile:15,saintBernard:8,newfoundland:8,corgi:4,cardiganCorgi:5,lapphund:6,dalmatian:6,pug:3,staffy:4,collie:5,chihuahua:2,poodle:5,germanShepherd:7,goldenRetriever:6,labrador:6,cavalier:4,unicorn:19,pomacorn:19,dachshund:4,eagle:11,narwhal:19,hedgehog:3,squid:6,chicken:2,pigeon:4,gemrabbit:4,gemfox:4,gemaxolotl:4,gemwolf:4,gembutterfly:4,mouse:2,rat:3,gerbil:3,chinchilla:5,sugarglider:7,hamster:2,guineapig:4,husky:6,koala:15,forestbear:16,panda:17,polar:18,giraffe:11,rhino:12,hippo:13,chimp:14,tortoise:5,ladybug:3,wolf:10,deer:7,fawngi:20,rabbit:1,uprightRabbit:3,butterfly:3,flutterfox:6,bunseal:9,dog:1,axolotl:2,bird:2,budgie:3,fox:3,bengal:4,ragdoll:4,axobun:4,cockatoo:5,mainecoon:5,spongleboop:6,horse:6,zebra:6,leopard:7,lion:7,tiger:8,elephant:8,asianElephant:8,seal:9};
 const PORTAL_LEVEL=4;
 const requiredLevel=type=>SPECIES_LEVEL[type]||1;
 const needed=(type,tier=1)=>Math.max(requiredLevel(type)>=8?3:requiredLevel(type)>=4?2:1,tier>=4?3:tier>=3?2:1);
 const mission=id=>TRIPS.find(t=>t.id===id);
 const worker=id=>TEAM.find(w=>w.id===id);
 const unlocked=(level,zone)=>TEAM.filter(w=>level>=w.level&&(!zone||w.zone===zone));
 const roster=(data,level,zone)=>unlocked(level,zone).filter(w=>!w.cost||data?.[w.id]?.hired===true);
 function hire(s,level,id){
  const w=worker(id),record=s?.staff?.[id];
  if(!w||w.zone!==(s.zone||'woodland')||!w.cost||!record)return 'This worker cannot be hired.';
  if(level<w.level)return 'Unlocks at sanctuary level '+w.level+'.';
  if(record.hired)return w.name+' is already on your team.';
  if(!Number.isFinite(s.coins)||s.coins<w.cost)return 'You need '+w.cost.toLocaleString()+' coins to hire '+w.name+'.';
  s.coins-=w.cost;record.hired=true;return null;
 }
 function normalise(data){
  const out={};for(const w of TEAM){const saved=data?.[w.id],t=saved?.trip,r=saved?.last;
   const hired=!w.cost||saved?.hired===true;
   out[w.id]={hired,trip: hired&&t&&mission(t.id)&&Number.isFinite(t.due)&&t.due>0?{id:t.id,due:t.due}:null,
    last:hired&&r&&mission(r.id)&&Number.isFinite(r.at)&&r.at>0?{id:r.id,at:r.at}:null};
  }return out;
 }
 const home=(data,level,zone)=>roster(data,level,zone).filter(w=>!data?.[w.id]?.trip);
 function start(data,level,id,tripId,now=Date.now()){
  const w=worker(id),t=mission(tripId);if(!w||!t||level<w.level||!data[id]||w.cost&&!data[id].hired||data[id].trip)return false;
  data[id].trip={id:t.id,due:now+t.minutes*60000};return true;
 }
 function complete(data,now=Date.now()){
  const returned=[];for(const w of TEAM){const s=data[w.id],trip=s?.trip;if(!trip||w.cost&&!s.hired||now<trip.due)continue;
   const t=mission(trip.id);s.trip=null;if(!t)continue;s.last={id:t.id,at:now};returned.push({worker:w,mission:t});
  }return returned;
 }
 return {TEAM,teamFor,TRIPS,SPECIES_LEVEL,PORTAL_LEVEL,requiredLevel,needed,mission,worker,unlocked,roster,hire,normalise,home,start,complete};
})();

