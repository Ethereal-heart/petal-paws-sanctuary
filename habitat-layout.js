/* Ground-space calibration against each of the existing illustrated habitat
   sprites. Values describe the inside of the front boundary, not the plot. */
const SanctuaryHabitatLayout=(()=>{
 // Front-centre ground line, measured as a fraction of the trimmed artwork
 // height, from its top. Five entries correspond to the five upgrade tiers.
 const FRONT={batHab:[.86,.86,.86,.86,.86],iceAgeHab:[.85,.85,.85,.85,.85],camelDunes:[.85,.85,.85,.85,.85],birdPond:[.88,.88,.88,.88,.88],coastalBird:[.89,.89,.89,.89,.89],shoebillMarsh:[.87,.87,.87,.87,.87],kiwiWood:[.88,.88,.88,.88,.88],oceanReef:[.90,.90,.90,.90,.90],frogGarden:[.87,.87,.87,.87,.87],parrotAviary:[.86,.86,.86,.86,.86],pigFarm:[.85,.85,.85,.85,.85],cowFarm:[.85,.85,.85,.85,.85],goatFarm:[.85,.85,.85,.85,.85],camelFarm:[.85,.85,.85,.85,.85],duckFarm:[.81,.81,.81,.81,.82],housecatGarden:[.88,.88,.88,.88,.88],penguinIce:[.86,.86,.86,.86,.86],penguinCoast:[.86,.86,.86,.86,.86],flamingoLagoon:[.83,.83,.83,.83,.83],desertBurrows:[.87,.87,.87,.87,.87],seaTurtle:[.86,.86,.86,.86,.86],reptileDesert:[.90,.90,.90,.90,.90],reptileTropical:[.90,.90,.90,.90,.90],crocWetland:[.90,.90,.90,.90,.90],unicorn:[.85,.85,.85,.85,.85],pomacorn:[.85,.85,.82,.85,.85],dachshund:[.89,.83,.89,.89,.89],eagle:[.87,.87,.87,.87,.87],narwhal:[.82,.82,.82,.82,.82],hedgehog:[.79,.79,.79,.79,.79],squid:[.79,.79,.79,.79,.79],chicken:[.80,.80,.80,.80,.80],pigeon:[.86,.86,.86,.86,.86],
  gembutterfly:[.88,.88,.88,.88,.88],gemwolf:[.89,.89,.89,.89,.89],gemaxolotl:[.79,.79,.79,.79,.79],gemfox:[.88,.88,.88,.88,.88],gemrabbit:[.73,.77,.79,.77,.80],mouse:[.83,.83,.84,.84,.85],rat:[.79,.80,.82,.82,.83],
  gerbil:[.76,.77,.77,.78,.78],chinchilla:[.79,.80,.80,.80,.81],sugarglider:[.89,.88,.88,.88,.89],
  hamster:[.79,.80,.79,.80,.80],guineapig:[.78,.79,.79,.79,.80],
  rabbit:[.72,.79,.81,.91,.88],uprightRabbit:[.79,.80,.80,.80,.81],butterfly:[.80,.81,.82,.83,.83],
  dog:[.88,.88,.88,.88,.89],axolotl:[.76,.80,.80,.80,.80],bird:[.90,.90,.90,.90,.88],
  tiger:[.81,.82,.82,.82,.82],leopard:[.81,.81,.81,.82,.82],lion:[.79,.82,.82,.82,.82],
  fox:[.86,.87,.88,.87,.88],budgie:[.85,.85,.85,.85,.85],
  elephant:[.83,.83,.83,.83,.83],horse:[.81,.81,.81,.81,.81],zebra:[.83,.83,.83,.83,.83],
  bengal:[.81,.81,.81,.81,.81],cockatoo:[.85,.85,.85,.85,.85],
  ragdoll:[.82,.82,.82,.82,.82],mainecoon:[.81,.82,.82,.82,.82],
  seal:[.77,.78,.79,.79,.80],axobun:[.75,.76,.76,.77,.78],bunseal:[.76,.76,.76,.76,.77],
  flutterfox:[.78,.79,.79,.79,.79],polar:[.77,.78,.77,.78,.78],panda:[.78,.79,.79,.79,.80],
  koala:[.82,.83,.83,.83,.83],forestbear:[.79,.79,.79,.79,.80],husky:[.78,.79,.79,.79,.79],
  giraffe:[.81,.82,.82,.82,.84],rhino:[.78,.79,.79,.79,.80],hippo:[.78,.79,.79,.79,.80],
  chimp:[.79,.80,.80,.80,.80],tortoise:[.79,.79,.79,.79,.80],ladybug:[.77,.78,.79,.80,.80],
  wolf:[.79,.79,.79,.79,.80],deer:[.80,.80,.80,.80,.81],fawngi:[.77,.78,.78,.78,.79],
  spongleboop:[.74,.78,.78,.79,.79]
 };
 const angular=new Set(['frogGarden','parrotAviary','pigFarm','cowFarm','goatFarm','camelFarm','duckFarm','housecatGarden','penguinIce','penguinCoast','reptileDesert','reptileTropical','crocWetland','mouse','gerbil','chinchilla','guineapig','panda','koala','husky','giraffe','rhino','hippo','ladybug','fawngi']);
 const narrow=new Set(['bird','budgie','cockatoo','pigeon','sugarglider']);
 const shallow=new Set(['bird','budgie','cockatoo','sugarglider','chimp','koala']);
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 function dimensions(rect,maxW,maxH){
  if(!rect||!rect[2]||!rect[3])return {width:maxW,height:maxH};
  const ratio=Math.min(maxW/rect[2],maxH/rect[3]);
  return {width:rect[2]*ratio,height:rect[3]*ratio};
 }
 function position({type,level,width,height,centerX,baseY,spriteWidth,slotX,slotY,driftX=0,lift=0}){
  const front=(FRONT[type]||[.72,.75,.76,.77,.78])[clamp((level||1)-1,0,4)];
  const span=type==='duckFarm'?.31:['lion','dachshund','unicorn','pomacorn'].includes(type)?.34:narrow.has(type)?.34:angular.has(type)?.37:.39;
  const slope=angular.has(type)?.18:narrow.has(type)?.10:.145;
  const depth=['batHab','iceAgeHab','camelDunes'].includes(type)?.25:['birdPond','coastalBird','shoebillMarsh','kiwiWood'].includes(type)?.28:type==='oceanReef'?.28:type==='frogGarden'?.25:type==='parrotAviary'?.24:type==='duckFarm'?.23:['pigFarm','cowFarm','goatFarm','camelFarm'].includes(type)?.26:type==='housecatGarden'?.27:['penguinIce','penguinCoast'].includes(type)?.23:type==='flamingoLagoon'?.30:type==='desertBurrows'?.30:type==='crocWetland'?.25:['reptileDesert','reptileTropical'].includes(type)?.28:['dachshund','unicorn','pomacorn'].includes(type)?.30:type==='eagle'?.26:type==='gembutterfly'?.27:type==='gemwolf'?.31:type==='fox'?.24:['dog','gemfox','rabbit'].includes(type)?.225:shallow.has(type)?.14:['forestbear','husky','wolf','lion','tiger','elephant','rhino','hippo','giraffe','panda','polar'].includes(type)?.23:.19;
  // Protect the whole sprite width, not just the feet's centre. Include the
  // shadow/water ripple and a small padding for the illustrated fence itself.
  const half=Math.min(width*.47,Math.max(spriteWidth/2+2,width*.045));
  const maxX=Math.max(0,width*span-half-2);
  const dx=clamp(slotX/225*width*1.12+driftX,-maxX,maxX);
  // Front sides curve back towards the rear; diamond-shaped fences have a
  // steeper, linear front edge. Account for the outermost edge of the sprite.
  const outer=clamp((Math.abs(dx)+half)/(width*span),0,1);
  const safeFront=front-slope*(angular.has(type)?outer:outer*outer)-.025;
  const desired=front-.035-depth*(1-clamp((slotY+18)/46,0,1));
  // Pom gardens have a purpose-built clear lawn; the lowest rear ground
  // line stays below the kennel/ramp/hoop even in the rotated layout.
  const floorY=['batHab','iceAgeHab','camelDunes'].includes(type)?Math.min(safeFront,Math.max(.57,desired)):['frogGarden','parrotAviary'].includes(type)?Math.min(safeFront,Math.max(.59,desired)):type==='duckFarm'?Math.min(safeFront,Math.max(.54,desired)):['pigFarm','cowFarm','goatFarm','camelFarm'].includes(type)?Math.min(safeFront,Math.max(.59,desired)):type==='housecatGarden'?Math.min(safeFront,Math.max(.60,desired)):['penguinIce','penguinCoast'].includes(type)?Math.min(safeFront,Math.max(.59,desired)):type==='flamingoLagoon'?Math.min(safeFront,Math.max(.52,desired)):type==='desertBurrows'?Math.min(safeFront,Math.max(.58,desired)):['reptileDesert','reptileTropical','crocWetland'].includes(type)?Math.min(safeFront,Math.max(type==='crocWetland'?.64:.58,desired)):type==='fox'?Math.min(safeFront,Math.max([.55,.58,.66,.60,.60][clamp((level||1)-1,0,4)],desired)):type==='lion'?Math.min(safeFront,Math.max([.52,.56,.62,.63,.67][clamp((level||1)-1,0,4)],desired)):['dog','gemfox','gemwolf','gembutterfly','dachshund','eagle','unicorn','pomacorn','rabbit'].includes(type)?Math.max(type==='rabbit'?(level>=4?.65:.53):['dachshund','unicorn','pomacorn'].includes(type)?(.49+.12*(Math.abs(dx)/width*2)**2):type==='eagle'?([.55,.57,.59,.64,.64][clamp((level||1)-1,0,4)]+.10*(Math.abs(dx)/width*2)**2):type==='gembutterfly'?([.52,.53,.55,.60,.62][clamp((level||1)-1,0,4)]+.11*(Math.abs(dx)/width*2)**2):type==='gemwolf'?(.55+.12*(Math.abs(dx)/width*2)**2):type==='gemfox'?.65:.62,Math.min(desired,safeFront)):Math.min(desired,safeFront);
  return {x:centerX+dx,y:baseY-height+height*Math.min(floorY,safeFront)-Math.max(0,lift),safeFront,dx,half,span};
 }
 // Exclusion zones for the illustrated logs, stumps, water and agility
 // apparatus in the two especially busy habitats. Coordinates are relative
 // to the trimmed artwork; mirror them when the player rotates a habitat.
 const OBSTACLES={fox:[[],[],[],[[.17,.58,.16,.13]],[]],pigFarm:Array.from({length:5},()=>[[.18,.78,.13,.10],[.30,.49,.14,.09]]),goatFarm:Array.from({length:5},()=>[[.76,.53,.18,.13]]),cowFarm:Array.from({length:5},()=>[[.72,.43,.16,.10]]),camelFarm:Array.from({length:5},()=>[[.70,.43,.15,.10]]),
  tiger:[[[.24,.55,.17,.11],[.68,.49,.17,.12]],[[.22,.52,.14,.14],[.80,.61,.12,.10]],[[.68,.53,.25,.14]],[[.72,.55,.19,.17]],[[.20,.61,.15,.14],[.72,.68,.24,.14]]],
  leopard:[[[.24,.53,.19,.10],[.75,.54,.12,.10]],[[.26,.51,.16,.13],[.77,.55,.10,.10]],[[.34,.55,.16,.12],[.75,.53,.13,.10]],[[.25,.50,.18,.12],[.72,.73,.13,.08],[.81,.56,.12,.10]],[[.31,.55,.17,.13],[.75,.57,.13,.11]]],
  elephant:[[[.80,.55,.13,.09]],[],[[.69,.51,.24,.14]],[[.79,.55,.13,.09]],[[.73,.50,.23,.14]]],
  giraffe:[[[.79,.44,.13,.13]],[[.62,.42,.26,.12]],[[.73,.70,.18,.12]],[[.77,.69,.18,.13]],[[.79,.51,.19,.17]]],
  zebra:[[],[],[[.72,.53,.22,.13]],[[.65,.48,.21,.14]],[[.75,.55,.16,.12]]],

  lion:[[[.49,.30,.25,.13]],[[.72,.42,.19,.15]],[[.77,.56,.22,.18],[.10,.52,.12,.17]],[[.24,.51,.20,.15],[.77,.48,.22,.16]],[[.80,.55,.23,.19],[.64,.60,.09,.07],[.44,.49,.29,.13],[.12,.61,.12,.12]]],
  forestbear:[[[.25,.76,.13,.045],[.77,.74,.07,.06]],[[.26,.75,.15,.06],[.79,.65,.06,.06]],[[.73,.77,.20,.13],[.22,.70,.10,.05]],[[.77,.74,.15,.16],[.67,.82,.15,.045]],[[.76,.61,.18,.10],[.77,.80,.16,.06],[.24,.78,.06,.06]]],
  husky:[[[.76,.67,.12,.10],[.29,.69,.10,.06]],[[.23,.69,.11,.09],[.72,.80,.15,.05]],[[.25,.68,.10,.08],[.60,.77,.13,.07],[.80,.65,.10,.10]],[[.22,.76,.17,.15],[.68,.71,.16,.10]],[[.25,.68,.10,.10],[.72,.73,.12,.06],[.71,.86,.18,.10]]]
 };
 const layoutCache=new Map();
 function arrange({type,level,width,height,rot=0,residents}){
  if(!residents.length)return [];
  const key=[type,level,width.toFixed(1),height.toFixed(1),rot,...residents.map(r=>[r.id,r.width.toFixed(1),r.height.toFixed(1),+r.baby].join(':'))].join('|');
  if(layoutCache.has(key)){const hit=layoutCache.get(key);layoutCache.delete(key);layoutCache.set(key,hit);return hit;}
  const n=residents.length,wideRoom=width>=4.2*Math.max(...residents.map(r=>r.width)),rows=n<=2||n===3&&wideRoom?1:n<=6?2:Math.ceil(n/3.4),slots=[];
  let left=n;
  for(let row=0;row<rows;row++){
   const count=Math.ceil(left/(rows-row));left-=count;
   const yy=rows===1?18:-15+43*row/(rows-1);
   const limit=count===1?0:count===2?40:count===3?59:66;
   for(let col=0;col<count;col++)slots.push([count===1?0:-limit+2*limit*col/(count-1),yy]);
  }
  const water=['squid','gemaxolotl','narwhal','seaTurtle'].includes(type);
  const picked=[],result=[],obstacles=OBSTACLES[type]?.[clamp((level||1)-1,0,4)]||[];
  const xs=type==='lion'?Array.from({length:18},(_,i)=>-68+i*8):['fox','dog','gemfox','gemwolf','gembutterfly','dachshund','eagle','unicorn','pomacorn','rabbit','lion','reptileDesert','reptileTropical','crocWetland','housecatGarden'].includes(type)?[-68,-56,-44,-32,-20,-8,4,16,28,40,52,64,68]:[-64,-48,-32,-16,0,16,32,48,64],ys=type==='lion'?[-18,-14,-10,-6,-2,2,6,10,14,18,22,26,28]:['fox','dog','gemfox','gemwolf','gembutterfly','dachshund','eagle','unicorn','pomacorn','rabbit','lion','reptileDesert','reptileTropical','crocWetland','housecatGarden'].includes(type)?[-18,-12,-6,0,6,12,18,24,28]:[-18,-9,0,9,18,28];
  for(let j=0;j<n;j++){
   const r=residents[j],pref=slots[j];let best=null;
   // Try preferred point and a fine grid of alternatives. Score visible body
   // overlap and foot clearance, not just a tile's centre. Never hide a pet.
   for(const [sx,sy] of [pref,...xs.flatMap(x=>ys.map(y=>[x,y]))]){
    const args={type,level,width,height,centerX:0,baseY:height,rot,spriteWidth:r.width,spriteHeight:r.height,slotX:sx,slotY:sy};const spot=type==='oceanReef'?reefPosition(args):water?(type==='squid'?squidPosition(args):aquariumPosition(args)):position(args);
    const x=spot.x,y=spot.y,fx=(rot?-x:x)/width+.5,fy=y/height;
    let score=((sx-pref[0])/68)**2*.7+((sy-pref[1])/46)**2*.65;
    if(type==='lion'&&level===5&&(fx<.23||fx>.73||fy<.665||(fx>.64&&fy<.70)))score+=1000;
    for(const [ox,oy,rx,ry] of obstacles){const d=((fx-ox)/rx)**2+((fy-oy)/ry)**2;if(d<1.35)score+=(type==='lion'?70:['elephant','zebra','giraffe','leopard','tiger'].includes(type)?20:3)*(1.35-d)}
    for(const prev of picked){
     const overlapX=Math.max(0,Math.min(x+r.width*.53,prev.x+prev.w*.53)-Math.max(x-r.width*.53,prev.x-prev.w*.53));
     const overlapY=Math.max(0,Math.min(y,prev.y)-Math.max(y-r.height,prev.y-prev.h));
     const overlap=overlapX*overlapY/Math.max(1,Math.min(r.width*r.height,prev.w*prev.h));score+=70*overlap+180*overlap*overlap;
     const footDx=Math.abs(x-prev.x)/Math.max(1,(r.width+prev.w)*.57),footDy=Math.abs(y-prev.y)/Math.max(1,(r.height+prev.h)*.28);
     score+=24*Math.max(0,1-footDx**2-footDy**2);
     if(type==='lion')score+=90*Math.max(0,1-footDx**2*2.5-footDy**2*2.5);
    }
    if(!best||score<best.score)best={sx,sy,x,y,score,w:r.width,h:r.height};
   }
   picked.push(best);result.push([best.sx,best.sy]);
  }
  layoutCache.set(key,result);while(layoutCache.size>1200)layoutCache.delete(layoutCache.keys().next().value);return result;
 }
 // Water-volume calibration against the five trimmed crystal tank sprites.
 // X values are mirrored in artwork space when the player rotates a tank.
 const NARWHAL_LINES=[[.40,.20,.84,.70],[.37,.17,.82,.66],[.36,.17,.82,.67],[.37,.17,.81,.67],[.35,.16,.81,.68]];
 const TANK_LINES=[
  [.40,.17,.88,.67],[.36,.15,.83,.65],[.35,.15,.83,.66],[.34,.15,.82,.69],[.32,.14,.82,.68]
 ];
 function aquariumPosition({type='gemaxolotl',level,width,height,centerX,baseY,rot=0,spriteWidth,spriteHeight,slotX,slotY,swimX=0,swimY=0}){
  if(type==='seaTurtle'){const half=spriteWidth/(2*width),sh=spriteHeight/height,lim=Math.max(0,.33-half),x=clamp(slotX/225*1.06+swimX,-lim,lim),side=Math.min(1,(Math.abs(x)+half)/.4),top=.40+.07*side,bottom=.86-.10*side,start=Math.min(bottom,top+sh),f=clamp((slotY+18)/46,0,1),yy=clamp(start+(bottom-start)*(.12+.76*f)+swimY,start,bottom);return {x:centerX+(rot?-x:x)*width,y:baseY-height+height*yy,artX:x+.5,top,bottom};}
  const [tL,tR,bL,bR]=(type==='narwhal'?NARWHAL_LINES:TANK_LINES)[clamp((level||1)-1,0,4)],half=spriteWidth/(2*width),sh=spriteHeight/height;
  const min=.20+half+.016,max=.94-half-.016;
  const x=clamp(.57+slotX/225*1.01+swimX,min,max);
  // The aquarium's front panel is asymmetric; mirror the entire layout.
  const xSafe=x;
  const left=clamp((xSafe-half-.18)/.78,0,1),right=clamp((xSafe+half-.18)/.78,0,1);
  const top=tL+(tR-tL)*left+.022,bottom=bL+(bR-bL)*right-.025;
  const start=Math.min(bottom,top+sh),f=clamp((slotY+18)/46,0,1);
  const y=clamp(start+(bottom-start)*(.10+.82*f)+swimY,start,bottom);
  return {x:centerX+((rot?1-xSafe:xSafe)-.5)*width,y:baseY-height+height*y,artX:xSafe,top,bottom};
 }
 // Coralhaven reefs have an open-water ellipse between the rear coral and
 // foreground shells. Fit the WHOLE sprite inside this central swim area;
 // clamp the actual animated position, not just its resting anchor.
 function reefPosition({level,width,height,centerX,baseY,rot=0,spriteWidth,spriteHeight,slotX,slotY,swimX=0,swimY=0}){
  const tier=clamp((level||1)-1,0,4),cy=[.625,.65,.65,.65,.65][tier],rx=[.325,.325,.345,.345,.345][tier],ry=[.205,.215,.23,.23,.23][tier];
  const half=spriteWidth/(2*width)+.013,hh=spriteHeight/(2*height)+.016;
  // Reserve sufficient vertical clearance first, including at the widest sides.
  const minY=Math.min(ry,hh+.015),lim=Math.max(0,rx*Math.sqrt(Math.max(0,1-(minY/ry)**2))-half);
  const dx=clamp(slotX/225*.84+swimX,-lim,lim),edge=Math.min(1,(Math.abs(dx)+half)/rx);
  const vertical=Math.max(0,ry*Math.sqrt(1-edge*edge)-hh);
  const desired=cy+(slotY-5)/46*.26+swimY;
  const mid=clamp(desired,cy-vertical,cy+vertical);
  return {x:centerX+(rot?-dx:dx)*width,y:baseY-height+height*mid+spriteHeight/2,artX:dx+.5,top:cy-vertical,bottom:cy+vertical};
 }
 function squidPosition({width,height,centerX,baseY,spriteWidth,spriteHeight,slotX,slotY,swimX=0,swimY=0}){
  const lim=Math.max(0,width*.29-spriteWidth/2),x=centerX+clamp(slotX/225*width+swimX,-lim,lim);
  const top=.33,bottom=.80,waterTop=baseY-height*(1-top),waterBottom=baseY-height*(1-bottom),start=Math.min(waterBottom,waterTop+spriteHeight);
  const f=clamp((slotY+18)/46,0,1);
  return {x,y:clamp(start+(waterBottom-start)*f+swimY,start,waterBottom),top,bottom};
 }
 return {FRONT,dimensions,position,arrange,aquariumPosition,squidPosition,reefPosition};
})();

