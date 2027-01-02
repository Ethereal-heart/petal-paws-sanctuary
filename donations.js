/* Sanctuary visitor donations: one saved, collectible gift per habitat.
   Offline time can make a gift ready, but never heaps up invisible income. */
const SanctuaryDonations=(()=>{
 const FIRST_MIN=30000,FIRST_MAX=60000,MIN=120000,MAX=180000,LEGACY_XP=3,MAX_COINS=180;
 const delay=(min,max,random)=>min+Math.floor(random()*(max-min));
 const habitat=o=>o?.kind==='habitat'&&!o.construction;
 const amount=o=>habitat(o)&&Number.isInteger(o.donationCoins)&&o.donationCoins>0&&o.donationCoins<=MAX_COINS?o.donationCoins:0;
 // Base gift is for one resident; each extra resident and upgrade adds coins.
 const tiers=[[2,15,3],[5,25,4],[9,40,6],[14,60,8],[19,85,10],[Infinity,120,15]];
 function reward(type,count=1,level=1){
  const required=SanctuaryStaff.requiredLevel(type);
  const [,base,xp]=tiers.find(([max])=>required<=max);
  return {coins:Math.min(MAX_COINS,base+4*(Math.max(1,Math.floor(count))-1)+5*(Math.min(5,Math.max(1,Math.floor(level||1)))-1)),xp};
 }
 const xpAmount=o=>amount(o)?([3,4,6,8,10,15].includes(o.donationXP)?o.donationXP:LEGACY_XP):0;
 function normalise(s){
  for(const o of s.objects){
   if(!habitat(o)){delete o.donationCoins;delete o.donationXP;delete o.nextDonation;continue}
   if(!amount(o)){delete o.donationCoins;delete o.donationXP}else o.donationXP=xpAmount(o);
   if(!Number.isFinite(o.nextDonation)||o.nextDonation<=0)delete o.nextDonation;
  }
  return s;
 }
 function tick(s,now=Date.now(),random=Math.random){
  const residents=new Map();
  for(const p of s.pets){
   if(p.health?.status==='treating')continue;
   const r=residents.get(p.home)||{count:0,highest:p.type};
   r.count++;
   if(SanctuaryStaff.requiredLevel(p.type)>SanctuaryStaff.requiredLevel(r.highest))r.highest=p.type;
   residents.set(p.home,r);
  }
  let changed=false;const ready=[];
  for(const o of s.objects){
   if(!habitat(o)||o.stored||amount(o))continue;
   const r=residents.get(o.id),count=r?.count||0;
   if(!count){if(o.nextDonation){delete o.nextDonation;changed=true}continue}
   if(!o.nextDonation){o.nextDonation=now+delay(FIRST_MIN,FIRST_MAX,random);changed=true}
   else if(o.nextDonation<=now){
    const residentType=typeof SanctuaryCommunity!=='undefined'&&SanctuaryCommunity.sharedGroup(o.type)?r.highest:o.type;
    const gift=reward(residentType,count,o.level);
    o.donationCoins=gift.coins;o.donationXP=gift.xp;
    delete o.nextDonation;ready.push(o.id);changed=true;
   }
  }
  return {changed,ready};
 }
 // All ready gifts, including gifts saved before an enclosure went into storage.
 // Use the same reward, validation and cooldown rules for single and bulk claims.
 function summary(s){
  let count=0,coins=0,xp=0;
  for(const o of s.objects){const gift=amount(o);if(!gift)continue;count++;coins+=gift;xp+=xpAmount(o)}
  return {count,coins,xp};
 }
 function consume(o,now,random){
  const coins=amount(o),xp=xpAmount(o);if(!coins)return null;
  delete o.donationCoins;delete o.donationXP;o.nextDonation=now+delay(MIN,MAX,random);
  return {coins,xp};
 }
 function collect(s,id,now=Date.now(),random=Math.random){
  const gift=consume(s.objects.find(o=>o.id===id),now,random);if(!gift)return 0;
  s.coins+=gift.coins;s.xp+=gift.xp;return gift.coins;
 }
 function collectAll(s,now=Date.now(),random=Math.random){
  let count=0,coins=0,xp=0;
  for(const o of s.objects){const gift=consume(o,now,random);if(!gift)continue;count++;coins+=gift.coins;xp+=gift.xp}
  if(count){s.coins+=coins;s.xp+=xp}return {count,coins,xp};
 }
 return {FIRST_MIN,FIRST_MAX,MIN,MAX,reward,xpAmount,normalise,amount,tick,collect,summary,collectAll};
})();
