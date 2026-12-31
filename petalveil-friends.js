/* Petalveil's plushie friends. All discoveries belong to the save; an
   expired/consumed whirlpool can never count twice. No offline punishment. */
const PetalveilFriends=(()=>{
 const GOAL=3,FIRST=30000,SPAWN_MS=45000,MIN=120000,MAX=240000;
 const STATUES=[
  {id:'dwayneHonk',name:'Mighty Honk',weight:10},
  {id:'dwayneWaddle',name:'Waddling Dwayne',weight:10},
  {id:'dwayneFlap',name:'Furious Flap',weight:10},
  {id:'dwayneSleep',name:'Sleeping Dwayne',weight:10},
  {id:'dwayneDive',name:'Upside-Down Dwayne',weight:10},
  {id:'dwayneRoyal',name:'Royal Dwayne',weight:10},
  {id:'dwayneGold',name:'Golden Dwayne',weight:1},
  {id:'dwayneSplash',name:'Supreme Splash',weight:5}
 ];
 const statue=id=>STATUES.find(t=>t.id===id);
 const integer=(v,fallback=0)=>Number.isSafeInteger(v)&&v>=0?v:fallback;
 // One unique reward per discovery, with golden Dwayne the rarest.
 function award(v,random=Math.random){
  const remaining=STATUES.filter(t=>!v.statues.includes(t.id));
  if(!remaining.length)return null;
  let roll= Math.max(0,Math.min(.999999999,random()))*remaining.reduce((n,t)=>n+t.weight,0);
  const chosen=remaining.find(t=>(roll-=t.weight)<0)||remaining[remaining.length-1];
  v.statues.push(chosen.id);return chosen;
 }
 function normalise(s){
  const v=s.petalveilFriends||{};
  s.petalveilFriends={nextAt:integer(v.nextAt),activeUntil:integer(v.activeUntil),discoveries:Math.min(GOAL-1,integer(v.discoveries)),summons:integer(v.summons)};
  const next=s.petalveilFriends;
  next.statues=Array.isArray(v.statues)?[...new Set(v.statues.filter(id=>statue(id)))]:[];
  // Older saves only recorded completed summons and current discoveries.
  // Backfill precisely the number of previous encounters, capped at eight.
  const encounters=Math.min(STATUES.length,Math.min(STATUES.length,next.summons)*GOAL+next.discoveries);
  if(!Array.isArray(v.statues)){
   let seed=2166136261;
   for(const c of String(s.sanctuary||'Petalveil')+'|'+next.summons+'|'+next.discoveries)seed=Math.imul(seed^c.charCodeAt(0),16777619);
   const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
   while(next.statues.length<encounters)award(next,random);
  }
  return next;
 }
 function enabled(s){return s.zone==='petalveil'&&s.magicUnlocked&&s.objects.some(o=>o.type==='dwayneLake'&&o.zone==='petalveil')}
 function schedule(now,random){return now+MIN+Math.floor(random()*(MAX-MIN))}
 function tick(s,now=Date.now(),random=Math.random){
  if(!enabled(s))return {changed:false};
  const v=s.petalveilFriends||normalise(s);
  if(v.activeUntil&&now>=v.activeUntil){v.activeUntil=0;v.nextAt=schedule(now,random);return {changed:true}}
  if(v.activeUntil)return {changed:false};
  if(!v.nextAt){v.nextAt=now+FIRST;return {changed:true}}
  if(now>=v.nextAt){v.activeUntil=now+SPAWN_MS;return {changed:true,appeared:true}}
  return {changed:false};
 }
 function active(s,now=Date.now()){return enabled(s)&&s.petalveilFriends?.activeUntil>now}
 function discover(s,now=Date.now(),random=Math.random){
  if(!active(s,now))return null;
  const v=s.petalveilFriends;v.activeUntil=0;v.nextAt=schedule(now,random);
  if(!Array.isArray(v.statues))normalise(s);
  const record=s.petalveilFriends;
  record.discoveries++;const reward=award(record,random);
  if(record.discoveries<GOAL)return {summoned:false,discoveries:record.discoveries,statue:reward};
  record.discoveries=0;record.summons++;
  // Keep existing housekeeping stamps so already-active cleaners can finish.
  // Stored homes and ongoing construction are not exposed to the splash.
  const homes=s.objects.filter(o=>o.kind==='habitat'&&o.zone==='petalveil'&&!o.stored&&!o.construction);
  let newlyDirty=0;
  for(const o of homes)if(!o.dirtySince){o.dirtySince=Math.max(1,now);newlyDirty++}
  return {summoned:true,homes:homes.length,newlyDirty,statue:reward};
 }
 return {GOAL,FIRST,SPAWN_MS,MIN,MAX,STATUES,statue,normalise,tick,active,discover};
})();
