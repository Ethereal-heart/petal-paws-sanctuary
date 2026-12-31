/* Optional habitat housekeeping. No health, happiness or income penalties. */
const SanctuaryCleaning=(()=>{
 const COINS=25,STARS=1,FIRST=45000,MIN=180000,MAX=360000,MAX_DIRTY=2,AUTO_MS=30000;
 function normalise(s,now=Date.now()){
  if(!Number.isFinite(s.nextCleaning)||s.nextCleaning<=0)s.nextCleaning=now+FIRST;
  const occupied=new Set(s.objects.flatMap(o=>o.construction?.workers||[]));
  for(const o of s.objects){
   if(o.kind!=='habitat'||o.construction||!Number.isFinite(o.dirtySince)||o.dirtySince<=0)delete o.dirtySince;
   const j=o.autoClean,w=SanctuaryStaff.worker(j?.worker);
   if(!j||!o.dirtySince||!w||occupied.has(j.worker)||s.staff?.[j.worker]?.trip||w.cost&&s.staff?.[j.worker]?.hired!==true||j.stamp!==o.dirtySince||!Number.isFinite(j.due)||!Number.isFinite(j.started)||j.due<=j.started){delete o.autoClean;continue}
   occupied.add(j.worker);
  }
  return s;
 }
 const isDirty=o=>!!(o?.kind==='habitat'&&!o.stored&&!o.construction&&o.dirtySince);
 function tick(s,now=Date.now(),random=Math.random){
  if(now<s.nextCleaning)return {changed:false,dirty:null};
  const occupied=new Set(s.pets.map(p=>p.home)),dirtyCount=s.objects.filter(isDirty).length;
  const options=s.objects.filter(o=>o.kind==='habitat'&&!o.stored&&!o.construction&&!isDirty(o)&&occupied.has(o.id));
  let dirty=null;
  if(dirtyCount<MAX_DIRTY&&options.length){
   dirty=options[Math.min(options.length-1,Math.floor(random()*options.length))];
   dirty.dirtySince=now;
   s.nextCleaning=now+MIN+Math.floor(random()*(MAX-MIN));
  }else s.nextCleaning=now+60000;
  return {changed:true,dirty};
 }
 function finish(s,id,stamp){
  const o=s.objects.find(o=>o.id===id);
  if(!isDirty(o)||o.dirtySince!==stamp||o.autoClean)return false;
  delete o.dirtySince;s.coins+=COINS;s.stars+=STARS;
  return true;
 }
 function startAuto(s,id,workerId,level,now=Date.now()){
  const o=s.objects.find(o=>o.id===id);
  if(!isDirty(o)||o.autoClean||!SanctuaryStaff.home(s.staff,level,o.zone||'woodland').some(w=>w.id===workerId)||SanctuaryCare.busy(s).has(workerId))return false;
  o.autoClean={worker:workerId,started:now,due:now+AUTO_MS,stamp:o.dirtySince};return true;
 }
 function completeAuto(s,now=Date.now()){
  const done=[];
  for(const o of s.objects){const j=o.autoClean;if(!j||now<j.due)continue;delete o.autoClean;
   if(isDirty(o)&&o.dirtySince===j.stamp){delete o.dirtySince;done.push({habitat:o,worker:SanctuaryStaff.worker(j.worker)})}
  }return done;
 }
 function cancelAuto(s,id){const o=s.objects.find(o=>o.id===id);if(!o?.autoClean)return false;delete o.autoClean;return true}
 // Each dirt patch is cleaned by real pointer travel across it.
 function scrub(patches,a,b){
  const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);
  if(length<1.5)return false;
  const steps=Math.max(1,Math.ceil(length/5)),amount=length/steps/106;let changed=false;
  for(let i=0;i<steps;i++){
   const x=a.x+dx*(i+.5)/steps,y=a.y+dy*(i+.5)/steps;
   for(const p of patches){
    if(p.remaining>0&&Math.hypot(p.x-x,p.y-y)<p.r+30){p.remaining=Math.max(0,p.remaining-amount);changed=true}
   }
  }
  return changed;
 }
 function progress(patches){
  if(!patches.length)return 0;
  return patches.every(p=>p.remaining<=0)?100:Math.min(99,Math.floor((1-patches.reduce((sum,p)=>sum+p.remaining,0)/patches.length)*100));
 }
 return {COINS,STARS,FIRST,MIN,MAX,MAX_DIRTY,AUTO_MS,normalise,isDirty,tick,finish,startAuto,completeAuto,cancelAuto,scrub,progress};
})();
