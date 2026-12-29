/* Persistent in-game nursery, clinic and construction state. No animal ages without a player decision. */
const SanctuaryCare=(()=>{
 const SUPPLIES={milk:{label:'Milk bottle',seconds:15},vitamins:{label:'Vitamins',seconds:30},wood:{label:'Wood',seconds:15},clay:{label:'Clay',seconds:30},stone:{label:'Stone',seconds:45},metal:{label:'Metal',seconds:60}};
 const NURSERY=['milk','vitamins'],MATERIALS=['wood','clay','stone','metal'];
 const CHECKUP_SECONDS=30, FIRST_CHECK=10*60000;
 const count=(s,k)=>Math.max(0,Math.floor(Number.isFinite(k==='wood'?s.wood:s.supplies?.[k])?(k==='wood'?s.wood:s.supplies[k]):0));
 const isBaby=p=>p?.baby===true||p?.baby===undefined&&!!(p?.adultAt&&Date.now()<p.adultAt);
 const conditions=['A little under the weather','Needs some extra rest','Feeling off colour'];
 const buildSeconds=level=>level<=1?0:level<=3?20:level<=5?60:level<=7?120:240;
 function normalise(s,now=Date.now()){
  s.supplies=Object.fromEntries(Object.keys(SUPPLIES).filter(k=>k!=='wood').map(k=>[k,count(s,k)]));
  s.nextHealthCheck=Number.isFinite(s.nextHealthCheck)&&s.nextHealthCheck>0?s.nextHealthCheck:now+FIRST_CHECK;
  for(const p of s.pets){
   if(typeof p.baby!=='boolean')p.baby=!!(p.adultAt&&p.adultAt>now);
   p.adultAt=0;
   if(!p.health||!['unwell','treating'].includes(p.health.status))p.health=null;
   else if(p.health.status==='treating'&&!Number.isFinite(p.health.due))p.health={status:'unwell',note:conditions[0]};
  }
  for(const o of s.objects){
   const j=o.construction;if(!j)continue;
   if(o.kind!=='habitat'||!Number.isFinite(j.due)||!Number.isFinite(j.started)||!Array.isArray(j.workers)){delete o.construction;continue}
   j.workers=[...new Set(j.workers.filter(id=>!!SanctuaryStaff.worker(id)))];
  }
  return s;
 }
 function add(s,rewards){for(const k of Object.keys(SUPPLIES)){let n=Math.max(0,Math.floor(rewards?.[k]||0));if(!n)continue;if(k==='wood')s.wood=count(s,k)+n;else s.supplies[k]=count(s,k)+n}}
 function spend(s,k){if(!SUPPLIES[k]||count(s,k)<1)return false;if(k==='wood')s.wood--;else s.supplies[k]--;return true}
 function reduce(s,job,k,allowed,now=Date.now()){
  if(!job||!allowed.includes(k)||job.due<=now||!spend(s,k))return false;
  job.due=Math.max(now,job.due-SUPPLIES[k].seconds*1000);return true;
 }
 function grow(p){if(!p||!p.baby)return false;p.baby=false;p.adultAt=0;return true}
 function startBuild(o,seconds,workers,now=Date.now()){if(!seconds)return; o.construction={started:now,due:now+seconds*1000,workers:[...workers]}}
 const busy=s=>new Set(s.objects.flatMap(o=>[...(o.construction?.workers||[]),...(o.autoClean?[o.autoClean.worker]:[])]));
 function completeBuilds(s,now=Date.now()){const done=s.objects.filter(o=>o.construction&&o.construction.due<=now);for(const o of done)delete o.construction;return done}
 function treat(s,p,instant=false,now=Date.now()){
  if(p?.health?.status!=='unwell')return false;
  if(instant){if(!spend(s,'vitamins'))return false;p.health=null;}else p.health={status:'treating',note:p.health.note,due:now+CHECKUP_SECONDS*1000};
  return true;
 }
 // The mini-game uses imaginary percentages only, never real doses.
 const atVet=p=>p?.health?.status==='treating';
 const matchesSyringe=(fill,target)=>Number.isFinite(fill)&&Number.isFinite(target)&&fill>=0&&fill<=100&&target>=5&&target<=95&&Math.abs(fill-target)<=5;
 function finishSyringe(p,fill,target){if(!atVet(p)||!matchesSyringe(fill,target))return false;p.health=null;return true}
 function healthTick(s,now=Date.now(),random=Math.random){
  const recovered=s.pets.filter(p=>p.health?.status==='treating'&&p.health.due<=now);
  for(const p of recovered)p.health=null;
  let ill=null,changed=recovered.length>0;
  if(now>=s.nextHealthCheck){
   // Only one gentle illness at a time, with no offline accumulation or worsening.
   s.nextHealthCheck=now+(s.pets.length?18+Math.floor(random()*13):3)*60000;changed=true;
   if(s.pets.length&&!s.pets.some(p=>p.health)&&!recovered.length){
    ill=s.pets[Math.min(s.pets.length-1,Math.floor(random()*s.pets.length))];
    ill.health={status:'unwell',note:conditions[Math.min(conditions.length-1,Math.floor(random()*conditions.length))]};
   }
  }
  return {recovered,ill,changed};
 }
 return {SUPPLIES,NURSERY,MATERIALS,CHECKUP_SECONDS,normalise,count,add,spend,reduce,isBaby,grow,buildSeconds,startBuild,busy,completeBuilds,treat,atVet,matchesSyringe,finishSyringe,healthTick};
})();
