/* A persisted high-water mark prevents the same level paying twice. */
const SanctuaryLevels=(()=>{
 const levelFor=xp=>1+Math.floor(Math.max(0,Number.isFinite(xp)?xp:0)/100);
 const bonusFor=level=>level>=2?500*level:0;
 function normalise(s){
  const current=levelFor(s.xp);
  // Existing saves start at their attained level; don't unexpectedly back-pay.
  if(!Number.isSafeInteger(s.levelRewarded)||s.levelRewarded<1)s.levelRewarded=current;
  return s;
 }
 function award(s){
  normalise(s);
  const to=levelFor(s.xp),previous=s.levelRewarded;
  if(to<=previous)return null;
  const from=previous+1,count=to-previous,coins=250*count*(from+to);
  s.levelRewarded=to;s.coins+=coins;
  return {from,to,count,coins};
 }
 return Object.freeze({levelFor,bonusFor,normalise,award});
})();
