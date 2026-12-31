/* Original cafe recipe challenge and stored fundraiser boosters. */
const SanctuaryCafe=(()=>{
 const CAP=99;
 const RECIPES=[
  {id:'smoothie',name:'Berry fruit smoothie',index:0,level:1,coins:12,minutes:5,cup:'Tall glass',ingredients:['Berries','Apple juice'],method:'Blend',brew:68,pour:76,topping:'Fresh berries',pantry:'berries',discount:4,color:'#e98eae'},
  {id:'milkshake',name:'Strawberry milkshake',index:1,level:2,coins:20,minutes:10,cup:'Footed glass',ingredients:['Strawberries','Milk'],method:'Blend',brew:76,pour:80,topping:'Whipped cream',pantry:'berries',discount:5,color:'#edb2c7'},
  {id:'icedcoffee',name:'Iced coffee',index:2,level:3,coins:28,minutes:15,cup:'Ice tumbler',ingredients:['Coffee','Milk'],method:'Brew',brew:65,pour:74,topping:'Caramel drizzle',color:'#bc946e'},
  {id:'bubbletea',name:'Bubble tea',index:3,level:5,coins:36,minutes:20,cup:'Bubble tea cup',ingredients:['Black tea','Milk'],method:'Steep',brew:72,pour:82,topping:'Tapioca pearls',color:'#c7a17b'},
  {id:'frappe',name:'Deluxe frappé',index:4,level:7,coins:48,minutes:30,cup:'Tall glass',ingredients:['Coffee','Ice'],method:'Blend',brew:79,pour:75,topping:'Chocolate drizzle',color:'#b59183'},
  {id:'moonblend',name:'Petalveil dream smoothie',index:5,level:10,coins:65,minutes:45,cup:'Tall glass',ingredients:['Moonfruit','Berry nectar'],method:'Blend',brew:70,pour:84,topping:'Star sprinkles',pantry:'moonfruit',discount:9,color:'#b7aae8'}
 ];
 const CUPS=['Tall glass','Footed glass','Ice tumbler','Bubble tea cup'];
 const INGREDIENTS=['Berries','Apple juice','Strawberries','Milk','Coffee','Black tea','Ice','Moonfruit','Berry nectar','Vanilla','Coconut water','Mint'];
 const TOPPINGS=['Fresh berries','Whipped cream','Caramel drizzle','Tapioca pearls','Chocolate drizzle','Star sprinkles'];
 const recipe=id=>RECIPES.find(r=>r.id===id);
 const qualityNames={1:'Lovely',2:'Wonderful',3:'Perfect'};
 const minutes=(r,q)=>Math.max(1,Math.round(r.minutes*({1:.4,2:.7,3:1}[q]||0)));
 function count(s,id,q){const n=s.cafe?.stock?.[id]?.[q];return Number.isSafeInteger(n)?Math.max(0,Math.min(CAP,n)):0}
 function total(s,id){return [1,2,3].reduce((n,q)=>n+count(s,id,q),0)}
 function normalise(s){
  const stock={},old=s.cafe||{};
  for(const r of RECIPES){const entry={};for(const q of [1,2,3]){const n=count(s,r.id,q);if(n)entry[q]=n}if(Object.keys(entry).length)stock[r.id]=entry}
  s.cafe={stock,discovered:RECIPES.filter(r=>Array.isArray(old.discovered)&&old.discovered.includes(r.id)||total(s,r.id)>0).map(r=>r.id),made:Number.isSafeInteger(old.made)&&old.made>=0?old.made:0};return s;
 }
 const canPantry=(s,r)=>!!r?.pantry&&SanctuaryProduce.count(s,r.pantry)>0;
 const price=(r,pantry=false)=>r.coins-(pantry?r.discount||0:0);
 function canStart(s,id,level,pantry=false){const r=recipe(id);return !!r&&level>=r.level&&s.coins>=price(r,pantry)&&(!pantry||canPantry(s,r))&&total(s,id)<CAP}
 function start(s,id,level,pantry=false){if(!canStart(s,id,level,pantry))return null;return {id,pantry:!!pantry,stage:'cup',score:0,ingredients:[],claimed:false}}
 function selectCup(g,cup){const r=recipe(g?.id);if(!r||g.stage!=='cup'||!CUPS.includes(cup))return false;g.cup=cup;g.score+=cup===r.cup?1:0;g.stage='ingredients';return true}
 function selectIngredient(g,id){if(g?.stage!=='ingredients'||!INGREDIENTS.includes(id))return false;const i=g.ingredients.indexOf(id);if(i>=0)g.ingredients.splice(i,1);else if(g.ingredients.length<2)g.ingredients.push(id);else return false;return true}
 function confirmIngredients(g){const r=recipe(g?.id);if(!r||g.stage!=='ingredients'||g.ingredients.length!==2)return false;g.score+=g.ingredients.filter(x=>r.ingredients.includes(x)).length;g.stage='brew';return true}
 function meter(g,value){
  const r=recipe(g?.id);if(!r||!['brew','pour'].includes(g.stage)||!Number.isFinite(value))return false;
  const delta=Math.abs(Math.max(0,Math.min(100,value))-r[g.stage]);
  g.score+=delta<=10?2:delta<=22?1:0;g.stage=g.stage==='brew'?'pour':'topping';return true;
 }
 function topping(g,value){const r=recipe(g?.id);if(!r||g.stage!=='topping'||!TOPPINGS.includes(value))return false;g.score+=value===r.topping?1:0;g.stage='done';return true}
 const quality=g=>g.score>=7?3:g.score>=4?2:1;
 function finish(s,g,level){
  if(!g||g.stage!=='done'||g.claimed||!canStart(s,g.id,level,g.pantry))return null;
  const r=recipe(g.id),q=quality(g);g.claimed=true;
  s.coins-=price(r,g.pantry);
  if(g.pantry){s.produce[r.pantry]--;if(!s.produce[r.pantry])delete s.produce[r.pantry]}
  s.cafe??={stock:{},discovered:[],made:0};s.cafe.stock[r.id]??={};s.cafe.stock[r.id][q]=count(s,r.id,q)+1;
  if(!s.cafe.discovered.includes(r.id))s.cafe.discovered.push(r.id);s.cafe.made+=1;
  return {id:r.id,quality:q,minutes:minutes(r,q),score:g.score,coins:price(r,g.pantry)};
 }
 function serve(s,workerId,id,q,now=Date.now()){
  const r=recipe(id),w=SanctuaryStaff.worker(workerId),rec=s.staff?.[workerId],trip=rec?.trip;
  if(!r||![1,2,3].includes(q)||!count(s,id,q)||!w||w.cost&&!rec?.hired||!trip||!SanctuaryStaff.mission(trip.id)||!Number.isFinite(trip.due)||trip.due<=now)return null;
  const reduction=Math.min(trip.due-now,minutes(r,q)*60000);
  s.cafe.stock[id][q]--;if(!s.cafe.stock[id][q])delete s.cafe.stock[id][q];
  trip.due-=reduction;return {worker:w.name,ms:reduction,finished:trip.due<=now};
 }
 return {RECIPES,CUPS,INGREDIENTS,TOPPINGS,CAP,recipe,qualityNames,minutes,count,total,normalise,canPantry,price,canStart,start,selectCup,selectIngredient,confirmIngredients,meter,topping,quality,finish,serve};
})();
