/* Optional sanctuary pantry and renewable garden plots. Time is wall-clock,
   so watered plants finish growing even while the player is away. */
const SanctuaryProduce=(()=>{
 const CAP=9999,FEED_COOLDOWN=3*60*1000;
 const CROPS={
  cropCarrot:{name:'Carrot bed',food:'carrot',cost:35,level:1,minutes:2,yield:4,index:0,size:[94,72]},
  cropLettuce:{name:'Lettuce bed',food:'greens',cost:30,level:1,minutes:2,yield:4,index:1,size:[94,72]},
  cropBerries:{name:'Berry bushes',food:'berries',cost:65,level:3,minutes:4,yield:5,index:2,size:[98,95],perennial:true},
  cropApple:{name:'Apple tree',food:'apple',cost:95,level:4,minutes:5,yield:6,index:3,size:[112,136],perennial:true},
  cropWheat:{name:'Wheat bed',food:'seeds',cost:45,level:2,minutes:3,yield:5,index:4,size:[94,92]}
 };
 const FOOD=[
  ['greens',4,1],['carrot',5,1],['hay',4,1],['seeds',5,1],['apple',6,4],['berries',6,3],['branch',5,1],['biscuit',5,1],['catfood',7,2],['meat',9,2],['fish',8,2],['aquatic',6,2],['worms',6,2],['birdpellets',6,2],['nectar',5,3],['waterplants',5,2],['wildflowers',5,3],['aphids',5,3],['mildew',4,3],['bamboo',7,4],['eucalyptus',7,4],['moss',6,4],['moonfruit',10,4],['krill',9,6],['shrimp',7,6],['squidFeed',10,6]
 ].map(([id,price,level])=>({id,price,level}));
 const food=id=>FOOD.find(x=>x.id===id);
 const crop=type=>Object.hasOwn(CROPS,type)?CROPS[type]:null;
 const count=(s,id)=>food(id)&&Number.isSafeInteger(s.produce?.[id])?Math.min(CAP,Math.max(0,s.produce[id])):0;
 function normalise(s){
  const pantry={};for(const f of FOOD){const n=count(s,f.id);if(n)pantry[f.id]=n} s.produce=pantry;
  for(const o of s.objects||[])if(o.kind==='decor'&&crop(o.type)){
   if(!Number.isSafeInteger(o.cropDue)||o.cropDue<0)o.cropDue=0;
  }
  for(const p of s.pets||[])if(!Number.isSafeInteger(p.produceFedAt)||p.produceFedAt<0)delete p.produceFedAt;
  return s;
 }
 function add(s,id,n){if(!food(id)||!Number.isSafeInteger(n)||n<=0)return 0;s.produce??={};const old=count(s,id),qty=Math.min(n,CAP-old);if(qty)s.produce[id]=old+qty;return qty}
 function buy(s,id,qty,level){
  const f=food(id);if(!f||![1,5,10].includes(qty)||level<f.level||s.coins<f.price*qty||count(s,id)+qty>CAP)return false;
  s.coins-=f.price*qty;add(s,id,qty);return true;
 }
 function status(o,now=Date.now()){
  if(o?.kind!=='decor'||!crop(o.type))return null;
  return !o.cropDue?'dry':o.cropDue<=now?'ready':'growing';
 }
 function water(o,now=Date.now()){const c=crop(o?.type);if(!c||status(o,now)!=='dry')return false;o.cropDue=now+c.minutes*60000;return true}
 function harvest(s,o,now=Date.now()){
  const c=crop(o?.type);if(!c||status(o,now)!=='ready'||count(s,c.food)>CAP-c.yield)return 0;
  const n=add(s,c.food,c.yield);if(n)o.cropDue=0;return n;
 }
 const remaining=(p,now=Date.now())=>p.produceFedAt?Math.max(0,p.produceFedAt+FEED_COOLDOWN-now):0;
 function feed(s,p,id,allowed,now=Date.now()){
  if(!p||!s.pets.includes(p)||p.health?.status==='treating'||!Array.isArray(allowed)||!allowed.includes(id)||!count(s,id)||remaining(p,now))return false;
  s.produce[id]--;if(!s.produce[id])delete s.produce[id];p.produceFedAt=now;p.bond=(p.bond||0)+5;s.xp+=1;s.careCount=(s.careCount||0)+1;return true;
 }
 return {CROPS,FOOD,CAP,FEED_COOLDOWN,food,crop,count,normalise,add,buy,status,water,harvest,remaining,feed};
})();
