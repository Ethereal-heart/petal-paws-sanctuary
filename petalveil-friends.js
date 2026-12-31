/* Petalveil's plushie friends. All discoveries belong to the save; an
   expired/consumed whirlpool can never count twice. No offline punishment. */
const PetalveilFriends=(()=>{
 const GOAL=3,FIRST=30000,SPAWN_MS=45000,MIN=120000,MAX=240000;
 const integer=(v,fallback=0)=>Number.isSafeInteger(v)&&v>=0?v:fallback;
 function normalise(s){
  const v=s.petalveilFriends||{};
  s.petalveilFriends={nextAt:integer(v.nextAt),activeUntil:integer(v.activeUntil),discoveries:Math.min(GOAL-1,integer(v.discoveries)),summons:integer(v.summons)};
  return s.petalveilFriends;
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
  v.discoveries++;
  if(v.discoveries<GOAL)return {summoned:false,discoveries:v.discoveries};
  v.discoveries=0;v.summons++;
  // Keep existing housekeeping stamps so already-active cleaners can finish.
  // Stored homes and ongoing construction are not exposed to the splash.
  const homes=s.objects.filter(o=>o.kind==='habitat'&&o.zone==='petalveil'&&!o.stored&&!o.construction);
  let newlyDirty=0;
  for(const o of homes)if(!o.dirtySince){o.dirtySince=Math.max(1,now);newlyDirty++}
  return {summoned:true,homes:homes.length,newlyDirty};
 }
 return {GOAL,FIRST,SPAWN_MS,MIN,MAX,normalise,tick,active,discover};
})();
