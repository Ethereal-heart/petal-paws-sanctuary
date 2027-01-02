/* Grooming: real travel across distinct areas of the visible animal.
   Pure geometry keeps mouse, touch and keyboard progress consistent. */
const SanctuaryGrooming=(()=>{
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 const hit=(mask,w,h,x,y,threshold=190)=>{x=Math.round(x);y=Math.round(y);return x>=0&&y>=0&&x<w&&y<h&&mask[(y*w+x)*4+3]>=threshold};
 function targets(mask,w,h,count=6){
  let l=w,r=0,t=h,b=0;
  for(let y=0;y<h;y+=3)for(let x=0;x<w;x+=3)if(hit(mask,w,h,x,y,215)){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
  if(l>=r||t>=b)return [];
  const radius=clamp(Math.min(r-l,b-t)*.082,15,34),spacing=Math.max(10,Math.floor(radius*.48)),candidates=[];
  // Prefer the broad lower / central body. The mask check keeps targets
  // off transparent gaps, long thin tails and the background.
  for(let y=t+radius*.5;y<=b-radius*.3;y+=spacing)for(let x=l+radius*.5;x<=r-radius*.3;x+=spacing){
   if(!hit(mask,w,h,x,y,220))continue;
   let solid=0;
   for(let k=0;k<8;k++){const a=k*Math.PI/4;solid+=hit(mask,w,h,x+Math.cos(a)*radius*.65,y+Math.sin(a)*radius*.65,210)?1:0}
   if(solid>=6)candidates.push({x,y,solid});
  }
  if(!candidates.length)return [{x:(l+r)/2,y:(t+b)/2,r:radius,remaining:1}];
  const selected=[];
  while(selected.length<count&&candidates.length){
   let best=-1,bestScore=-Infinity;
   for(let i=0;i<candidates.length;i++){
    const p=candidates[i],dy=(p.y-t)/(b-t);
    let score=selected.length?Math.min(...selected.map(q=>Math.hypot(p.x-q.x,p.y-q.y))):radius*(1.7-Math.abs(dy-.62));
    score+=p.solid*.35+(dy>.25?radius*.10:0);
    if(score>bestScore){best=i;bestScore=score}
   }
   const p=candidates.splice(best,1)[0];if(selected.some(q=>Math.hypot(p.x-q.x,p.y-q.y)<radius*.9))break;
   selected.push({x:p.x,y:p.y,r:radius,remaining:1});
  }
  return selected;
 }
 function stroke(spots,a,b,onPet){
  if(!a||!b)return false;
  const dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);
  if(length<1.5)return false;
  const samples=Math.max(1,Math.ceil(length/5)),amount=length/samples/86;let changed=false;
  for(let i=0;i<samples;i++){
   const q=(i+.5)/samples,x=a.x+dx*q,y=a.y+dy*q;
   if(!onPet(x,y))continue;
   for(const p of spots)if(p.remaining>0&&Math.hypot(x-p.x,y-p.y)<p.r+21){p.remaining=Math.max(0,p.remaining-amount);changed=true}
  }
  return changed;
 }
 function progress(spots){return spots.length?(spots.every(p=>p.remaining<=0)?100:Math.min(99,Math.floor(100*(1-spots.reduce((n,p)=>n+p.remaining,0)/spots.length)))):0}
 const aquatic=new Set([...["linedSeahorse","tigerTailSeahorse","pygmySeahorse","blueWhale","humpbackWhale","beluga","spermWhale","bottlenoseDolphin","commonDolphin","orca","greatWhiteShark","hammerheadShark","whaleShark","blacktipReefShark"],"poisonDartFrog","bullfrog","whitesTreeFrog","redEyedTreeFrog",'seaTurtle','narwhal','axolotl','axobun','squid','seal','bunseal','hippo']),feathered=new Set([...["goose","swan","pelican","seagull","shoebill","kiwi","woodpecker","hummingbird","blueTit","greatTit","longTailedTit","robin","sparrow","goldfinch"],"macaw","africanGrey","amazonParrot","owl","emperorPenguin","gentooPenguin","africanPenguin","littlePenguin","flamingo","peafowl",'bird','budgie','cockatoo','pigeon','chicken','eagle','duck']),delicate=new Set(["galapagosTortoise","aldabraTortoise",'butterfly','flutterfox','ladybug','tortoise','hedgehog','rhino','elephant','asianElephant','fawngi']);
 function profile(type){if(type==='dodo')return {tool:'soft',verb:'gently groom',label:'Feather care'};if(['bat','echidna','armadillo'].includes(type))return {tool:'soft',verb:'freshen',label:'Gentle grooming'};if(["ballPython","cornSnake","boaConstrictor","hognose","kingSnake","leopardGecko","crestedGecko","gargoyleGecko","tokayGecko","dayGecko","beardedDragon","nileCrocodile","saltwaterCrocodile"].includes(type))return {tool:'sponge',verb:'freshen',label:'Gentle scale care'};return aquatic.has(type)?{tool:'sponge',verb:'rinse',label:'Rinse & freshen'}:feathered.has(type)?{tool:'soft',verb:'gently groom',label:'Feather care'}:delicate.has(type)?{tool:'soft',verb:'freshen',label:'Gentle grooming'}:{tool:'brush',verb:'brush',label:'Grooming'};}
 return {hit,targets,stroke,progress,profile};
})();

