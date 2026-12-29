/* Moonpearl Cove: saved shells, gemstone inventory and independent timed collecting crew. */
const SanctuaryCove=(()=>{
 const GEMS=[
  {id:'bloom',name:'Bloomstone',form:'Bloom lop',cost:12,theme:'Petal-pink tones and delicate blossoms'},
  {id:'moon',name:'Moonstone',form:'Moon lop',cost:16,theme:'Moonlit silver and lilac starlight'},
  {id:'prism',name:'Prismstone',form:'Prism lop',cost:20,theme:'Opalescent rainbow magic'},
  {id:'ember',name:'Emberstone',form:'Ember lop',cost:15,theme:'Warm amber tones and glowing ember highlights'},
  {id:'tide',name:'Tidestone',form:'Tide lop',cost:15,theme:'Seafoam waves and pearly accents'},
  {id:'dream',name:'Dreamstone',form:'Dream lop',cost:18,theme:'Cloud-soft violet and little stars'}
 ];
 const SCOUTS=[{id:'coralie',name:'Coralie',role:'Shoreline scout',level:4},{id:'finn',name:'Finn',role:'Tidepool explorer',level:8},{id:'mira',name:'Mira',role:'Pearl diver',level:12}];
 const TRIPS=[{id:'beach',name:'Shell-strewn beach',minutes:30,shells:14},{id:'pools',name:'Hidden tidepools',minutes:120,shells:44},{id:'reef',name:'Moonlit reef',minutes:480,shells:125,bonus:true}];
 const gem=id=>GEMS.find(g=>g.id===id),scout=id=>SCOUTS.find(s=>s.id===id),trip=id=>TRIPS.find(t=>t.id===id);
 const count=n=>Number.isSafeInteger(n)&&n>=0?n:0;
 const compatible=type=>['rabbit','fox','axolotl','wolf','butterfly'].includes(type);
 const homeType=type=>({fox:'gemfox',rabbit:'gemrabbit',axolotl:'gemaxolotl',wolf:'gemwolf',butterfly:'gembutterfly'}[type]||null);
 const validForm=p=>!!(p&&compatible(p.type)&&gem(p.gemForm));
 const formName=(id,type='rabbit')=>{const g=gem(id);return g?(type==='fox'?g.form.replace(' lop',' fox'):type==='axolotl'?g.form.replace(' lop',' axolotl'):type==='wolf'?g.form.replace(' lop',' wolf'):type==='butterfly'?g.form.replace(' lop',' butterfly'):g.form):''};
 const spriteId=(id,baby,type='rabbit')=>{const i=GEMS.findIndex(g=>g.id===id);return i<0||!compatible(type)?null:(type==='butterfly'?455:type==='wolf'?443:type==='axolotl'?431:type==='fox'?419:335)+i+(i>=3?3:0)+(baby?3:0)};
 function normalise(input){
  const data=input&&typeof input==='object'?input:{};
  return {shells:count(data.shells),welcomed:data.welcomed===true,gems:Object.fromEntries(GEMS.map(g=>[g.id,count(data.gems?.[g.id])])),
   scouts:Object.fromEntries(SCOUTS.map(s=>{const job=data.scouts?.[s.id]?.job,last=data.scouts?.[s.id]?.last;const t=trip(job?.id);
    return [s.id,{job:t&&Number.isFinite(job.due)&&job.due>0?{id:t.id,due:job.due,bonus:t.bonus&&gem(job.bonus)?job.bonus:null}:null,
     last:trip(last?.id)&&Number.isFinite(last.at)?{id:last.id,at:last.at,bonus:gem(last.bonus)?last.bonus:null}:null}]}))};
 }
 function welcome(data){if(data.welcomed)return 0;data.welcomed=true;data.shells+=18;return 18}
 function start(data,level,id,tripId,now=Date.now(),random=Math.random){
  const sc=scout(id),t=trip(tripId),record=data.scouts[id];
  if(!sc||!t||!record||level<sc.level||record.job)return false;
  const bonus=t.bonus?GEMS[Math.min(GEMS.length-1,Math.floor(random()*GEMS.length))].id:null;
  record.job={id:t.id,due:now+t.minutes*60000,bonus};return true;
 }
 function complete(data,now=Date.now()){
  const returns=[];
  for(const sc of SCOUTS){const r=data.scouts[sc.id],j=r?.job,t=trip(j?.id);
   if(!j||!t||now<j.due)continue;
   r.job=null;r.last={id:t.id,at:j.due,bonus:j.bonus};data.shells+=t.shells;
   if(j.bonus&&gem(j.bonus))data.gems[j.bonus]++;
   returns.push({scout:sc,trip:t,bonus:j.bonus});
  }return returns;
 }
 function buy(data,id){const g=gem(id);if(!g||data.shells<g.cost)return false;data.shells-=g.cost;data.gems[id]++;return true}
 function canApply(data,p,id){return !!(p&&compatible(p.type)&&gem(id)&&data.gems[id]>0&&p.gemForm!==id&&p.health?.status!=='treating')}
 function apply(data,p,id){if(!canApply(data,p,id))return false;data.gems[id]--;p.gemForm=id;return true}
 return {GEMS,SCOUTS,TRIPS,gem,scout,trip,normalise,welcome,start,complete,buy,canApply,apply,compatible,homeType,validForm,formName,spriteId}
})();
