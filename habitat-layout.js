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

 // Walkable regions traced against the actual source artwork at all five
 // upgrade tiers. Regions are [left,top,right,bottom] in trimmed art space,
 // NOT fractions of the plot. Reused habitat designs automatically share
 // their map; newly drawn artwork can be calibrated here without changing
 // a species, save data or the world map.
 const GROUND_REGIONS={
// BEGIN MARINE SWIM MASKS
marineHab_seahorse_starter:[[[0.15,0.35,0.85,0.75],[0.25,0.28,0.75,0.86],[0.08,0.47,0.92,0.64]]],
marineHab_seahorse_grand:[[[0.18,0.39,0.82,0.76],[0.28,0.34,0.72,0.86],[0.09,0.52,0.91,0.66]]],
marineHab_whale_starter:[[[0.15,0.28,0.85,0.76],[0.26,0.23,0.74,0.88],[0.07,0.43,0.93,0.65]]],
marineHab_whale_grand:[[[0.15,0.32,0.85,0.76],[0.25,0.27,0.75,0.86],[0.08,0.44,0.92,0.66]]],
marineHab_dolphin_starter:[[[0.15,0.34,0.85,0.76],[0.25,0.28,0.75,0.87],[0.08,0.47,0.92,0.66]]],
marineHab_dolphin_grand:[[[0.15,0.36,0.85,0.75],[0.26,0.29,0.74,0.87],[0.08,0.47,0.92,0.66]]],
marineHab_shark_starter:[[[0.15,0.31,0.85,0.76],[0.25,0.25,0.75,0.86],[0.08,0.45,0.92,0.65]]],
marineHab_shark_grand:[[[0.15,0.35,0.85,0.74],[0.26,0.29,0.74,0.86],[0.08,0.46,0.92,0.63]]],
// END MARINE SWIM MASKS
shared_rabbit_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_rabbit_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_cat_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_cat_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_smallDog_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_smallDog_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_largeDog_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_largeDog_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_pig_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_pig_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_camelid_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_camelid_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_farm_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_farm_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_penguin_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_penguin_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_parrot_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_parrot_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_gecko_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_gecko_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_croc_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_croc_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_deer_starter:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],
shared_deer_grand:[[[.20,.48,.80,.63],[.29,.58,.71,.73],[.38,.67,.62,.80]]],

rhinoHD1:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
rhinoHD2:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
rhinoHD3:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
rhinoHD4:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
rhinoHD5:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
iceAgeHD1:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
iceAgeHD2:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
iceAgeHD3:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
iceAgeHD4:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
iceAgeHD5:[[[.22,.48,.78,.63],[.30,.58,.70,.73],[.41,.68,.59,.80]]],
horsePaddockHD1:[[[.18,.48,.82,.74],[.28,.73,.72,.81]]],
horsePaddockHD2:[[[.18,.48,.82,.74],[.28,.73,.72,.81]]],
horsePaddockHD3:[[[.18,.48,.82,.74],[.28,.73,.72,.81]]],
horsePaddockHD4:[[[.18,.48,.82,.74],[.28,.73,.72,.81]]],
horsePaddockHD5:[[[.18,.48,.82,.74],[.28,.73,.72,.81]]],

flamingoHD1:[[[.22,.46,.78,.75]]],
flamingoHD2:[[[.20,.45,.80,.75]]],
flamingoHD3:[[[.20,.45,.80,.75]]],
flamingoHD4:[[[.20,.45,.80,.75]]],
flamingoHD5:[[[.20,.45,.80,.75]]],
"lionSavannaA":[[[0.14,0.48,0.86,0.7],[0.23,0.4,0.77,0.75],[0.31,0.71,0.69,0.85]],[[0.15,0.48,0.85,0.72],[0.23,0.44,0.77,0.78],[0.31,0.73,0.69,0.85]],[[0.15,0.48,0.85,0.72],[0.24,0.48,0.76,0.78],[0.18,0.60,0.82,0.77],[0.3,0.73,0.7,0.86]],[[0.13,0.53,0.87,0.72],[0.20,0.50,0.80,0.80],[0.27,0.74,0.73,0.86]]],"lionSavannaB":[[[0.12,0.48,0.88,0.73],[0.19,0.40,0.81,0.81],[0.26,0.74,0.74,0.86]]],"birdPond":[[[0.25,0.65,0.75,0.8],[0.28,0.4,0.7,0.59]],[[0.25,0.65,0.78,0.8],[0.27,0.4,0.77,0.61]],[[0.25,0.64,0.78,0.8],[0.25,0.42,0.74,0.59]],[[0.24,0.63,0.78,0.8],[0.23,0.33,0.76,0.59]],[[0.24,0.64,0.77,0.79],[0.25,0.34,0.76,0.6]]],"camelDunes":[[[0.17,0.49,0.82,0.76]],[[0.17,0.5,0.82,0.76]],[[0.17,0.52,0.83,0.78]],[[0.16,0.53,0.84,0.78]],[[0.16,0.53,0.84,0.78]]],"chimpHab":[[[0.2,0.65,0.33,0.76],[0.39,0.72,0.71,0.78],[0.73,0.63,0.86,0.74]],[[0.32,0.7,0.6,0.78],[0.68,0.62,0.81,0.68]],[[0.27,0.71,0.58,0.77],[0.62,0.63,0.81,0.72]],[[0.3,0.68,0.59,0.77],[0.69,0.63,0.82,0.7]],[[0.27,0.69,0.76,0.77],[0.4,0.59,0.64,0.69]]],"zebraHab":[[[0.19,0.53,0.8,0.75]],[[0.18,0.55,0.81,0.76]],[[0.17,0.59,0.55,0.77],[0.43,0.66,0.81,0.77]],[[0.19,0.56,0.83,0.76]],[[0.18,0.59,0.65,0.77],[0.43,0.67,0.8,0.77]]],"kiwiWood":[[[0.22,0.54,0.77,0.75]],[[0.18,0.54,0.82,0.75]],[[0.19,0.54,0.81,0.75]],[[0.18,0.53,0.81,0.76]],[[0.18,0.53,0.82,0.76]]],"iceAgeHab":[[[0.2,0.49,0.78,0.66],[0.35,0.66,0.64,0.78]],[[0.2,0.49,0.79,0.67],[0.35,0.67,0.63,0.78]],[[0.19,0.49,0.57,0.66],[0.35,0.65,0.67,0.78]],[[0.19,0.49,0.78,0.65],[0.35,0.65,0.65,0.78]],[[0.2,0.49,0.77,0.65],[0.35,0.65,0.65,0.78]]],"desertBurrows":[[[0.19,0.49,0.8,0.73]],[[0.17,0.51,0.82,0.74]],[[0.17,0.54,0.83,0.76]],[[0.16,0.52,0.84,0.76]],[[0.17,0.51,0.84,0.78]]],"deerHab":[[[0.18,0.51,0.78,0.75]],[[0.2,0.52,0.85,0.75]],[[0.2,0.54,0.63,0.75],[0.34,0.66,0.71,0.77]],[[0.18,0.53,0.82,0.75]],[[0.19,0.52,0.67,0.75],[0.31,0.67,0.78,0.75]]],"forestHab":[[[0.3,0.55,0.72,0.68],[0.35,0.68,0.68,0.78]],[[0.3,0.53,0.73,0.66],[0.35,0.67,0.7,0.78]],[[0.27,0.56,0.57,0.68],[0.33,0.68,0.58,0.77]],[[0.26,0.53,0.72,0.65],[0.34,0.65,0.61,0.72]],[[0.25,0.54,0.69,0.65],[0.31,0.65,0.73,0.75]]],"batHab":[[[0.21,0.57,0.79,0.75]],[[0.22,0.57,0.79,0.75]],[[0.21,0.57,0.8,0.75]],[[0.19,0.56,0.81,0.76]],[[0.2,0.57,0.81,0.77]]],"coastalBird":[[[0.23,0.64,0.77,0.78],[0.26,0.42,0.74,0.61]],[[0.24,0.63,0.76,0.79],[0.26,0.41,0.74,0.6]],[[0.24,0.65,0.77,0.79],[0.26,0.41,0.74,0.61]],[[0.24,0.65,0.77,0.8],[0.24,0.41,0.74,0.62]],[[0.24,0.64,0.76,0.8],[0.24,0.41,0.76,0.63]]],"shoebillMarsh":[[[0.2,0.6,0.79,0.74],[0.35,0.46,0.65,0.59]],[[0.2,0.6,0.79,0.75],[0.35,0.46,0.67,0.58]],[[0.21,0.61,0.8,0.76],[0.36,0.46,0.67,0.59]],[[0.21,0.6,0.8,0.77],[0.34,0.45,0.68,0.59]],[[0.21,0.6,0.8,0.77],[0.34,0.45,0.68,0.59]]],"parrotHab":[[[0.18,0.58,0.76,0.75]],[[0.18,0.58,0.79,0.76]],[[0.18,0.56,0.79,0.77]],[[0.17,0.54,0.79,0.77]],[[0.16,0.5,0.81,0.76]]],"cowHD1":[[[0.22,0.47,0.75,0.66],[0.37,0.66,0.58,0.77]]],"cowFarm":[null,[[0.19,0.4,0.7,0.64],[0.34,0.64,0.64,0.76]],[[0.18,0.42,0.74,0.65],[0.33,0.65,0.6,0.77]],[[0.17,0.42,0.76,0.66],[0.34,0.66,0.61,0.77]],[[0.17,0.43,0.77,0.65],[0.34,0.65,0.64,0.77]]],"pomGarden":[[[0.16,0.43,0.84,0.76]],[[0.16,0.45,0.84,0.77]],[[0.18,0.46,0.82,0.77]],[[0.18,0.46,0.82,0.77]],[[0.18,0.54,0.82,0.77],[0.29,0.46,0.59,0.55]]],"frogHab":[[[0.22,0.52,0.79,0.78],[0.47,0.36,0.66,0.5]],[[0.22,0.49,0.79,0.78]],[[0.21,0.49,0.81,0.78],[0.43,0.33,0.63,0.49]],[[0.2,0.48,0.82,0.78]],[[0.22,0.5,0.8,0.78],[0.5,0.34,0.69,0.49]]],"pigFarm":[[[0.29,0.48,0.72,0.66],[0.37,0.66,0.58,0.76]],[[0.27,0.47,0.75,0.67],[0.36,0.67,0.6,0.77]],[[0.27,0.48,0.75,0.67],[0.35,0.67,0.6,0.76]],[[0.27,0.5,0.76,0.67],[0.35,0.67,0.61,0.76]],[[0.27,0.5,0.77,0.67],[0.36,0.67,0.63,0.77]]],"goatFarm":[[[0.23,0.43,0.69,0.6],[0.36,0.6,0.6,0.74]],[[0.23,0.46,0.7,0.63],[0.37,0.63,0.61,0.75]],[[0.23,0.46,0.7,0.63],[0.37,0.63,0.61,0.75]],[[0.23,0.46,0.7,0.63],[0.37,0.63,0.61,0.75]],[[0.23,0.46,0.7,0.63],[0.37,0.63,0.61,0.75]]],"duckFarm":[[[0.25,0.45,0.74,0.65],[0.34,0.65,0.61,0.76]],[[0.23,0.45,0.75,0.65],[0.35,0.65,0.61,0.76]],[[0.22,0.44,0.77,0.65],[0.35,0.65,0.61,0.76]],[[0.22,0.44,0.79,0.65],[0.34,0.65,0.61,0.76]],[[0.22,0.44,0.8,0.65],[0.34,0.65,0.61,0.76]]],"camelFarm":[[[0.22,0.45,0.72,0.66],[0.35,0.66,0.6,0.77]],[[0.22,0.45,0.75,0.66],[0.35,0.66,0.6,0.77]],[[0.2,0.44,0.75,0.66],[0.35,0.66,0.6,0.77]],[[0.2,0.44,0.77,0.66],[0.35,0.66,0.6,0.77]],[[0.2,0.44,0.77,0.66],[0.35,0.66,0.6,0.77]]],"housecatGarden":[[[0.24,0.57,0.77,0.73],[0.38,0.73,0.62,0.79]],[[0.22,0.55,0.77,0.73],[0.38,0.73,0.62,0.79]],[[0.21,0.53,0.78,0.73],[0.36,0.73,0.64,0.81]],[[0.21,0.48,0.78,0.72],[0.36,0.72,0.65,0.8]],[[0.2,0.47,0.8,0.72],[0.36,0.72,0.64,0.82]]],"penguinIce":[[[0.2,0.48,0.81,0.65],[0.34,0.65,0.65,0.8]],[[0.2,0.48,0.81,0.65],[0.34,0.65,0.65,0.8]],[[0.18,0.48,0.82,0.67],[0.34,0.67,0.65,0.8]],[[0.17,0.47,0.83,0.67],[0.34,0.67,0.65,0.8]],[[0.17,0.46,0.83,0.67],[0.34,0.67,0.65,0.81]]],"penguinCoast":[[[0.27,0.53,0.75,0.74],[0.33,0.75,0.66,0.79]],[[0.26,0.52,0.75,0.72],[0.38,0.72,0.63,0.8]],[[0.26,0.54,0.76,0.73],[0.38,0.73,0.63,0.8]],[[0.26,0.53,0.75,0.73],[0.38,0.73,0.63,0.8]],[[0.26,0.52,0.76,0.74],[0.38,0.74,0.63,0.8]]],"wolfHab":[[[0.25,0.55,0.76,0.75]],[[0.25,0.52,0.76,0.74]],[[0.23,0.53,0.65,0.66],[0.28,0.65,0.49,0.74]],[[0.26,0.5,0.75,0.66],[0.36,0.64,0.76,0.72]],[[0.28,0.53,0.76,0.76]]],"flamingoLagoon":[[[0.22,0.46,0.78,0.76]],[[0.2,0.44,0.79,0.76]],[[0.2,0.44,0.8,0.76]],[[0.19,0.43,0.81,0.77]],[[0.18,0.43,0.82,0.77]]],"tortoiseHab":[[[0.29,0.48,0.68,0.68],[0.34,0.68,0.55,0.77]],[[0.29,0.52,0.7,0.68],[0.33,0.68,0.58,0.77]],[[0.28,0.52,0.68,0.68],[0.35,0.68,0.62,0.76]],[[0.29,0.5,0.7,0.67],[0.38,0.67,0.67,0.76]],[[0.33,0.56,0.72,0.71],[0.43,0.7,0.63,0.78]]],"pandaHab":[[[0.49,0.52,0.76,0.68],[0.34,0.66,0.63,0.76]],[[0.29,0.53,0.65,0.7],[0.39,0.7,0.7,0.77]],[[0.25,0.53,0.57,0.71],[0.38,0.71,0.6,0.78]],[[0.3,0.49,0.76,0.63],[0.51,0.63,0.7,0.72]],[[0.4,0.53,0.69,0.72],[0.4,0.71,0.66,0.78]]],"reptileTropical":[[[0.24,0.51,0.77,0.77]],[[0.23,0.52,0.77,0.78]],[[0.21,0.53,0.77,0.79]],[[0.21,0.52,0.78,0.79]],[[0.21,0.54,0.78,0.79]]],"reptileDesert":[[[0.18,0.48,0.8,0.77]],[[0.18,0.48,0.8,0.79]],[[0.18,0.49,0.8,0.79]],[[0.18,0.49,0.8,0.79]],[[0.18,0.49,0.8,0.79]]],"crocWetland":[[[0.22,0.43,0.77,0.66],[0.35,0.66,0.65,0.77]],[[0.21,0.43,0.79,0.66],[0.35,0.66,0.65,0.77]],[[0.21,0.43,0.79,0.66],[0.35,0.66,0.65,0.77]],null,[[0.21,0.43,0.8,0.66],[0.35,0.66,0.65,0.77]]],"crocHD4":[[[0.2,0.42,0.8,0.66],[0.35,0.66,0.65,0.77]]],"hedgehogHab":[[[0.36,0.55,0.61,0.72],[0.29,0.58,0.4,0.64],[0.45,0.7,0.72,0.76]],[[0.36,0.55,0.61,0.72],[0.29,0.58,0.4,0.64],[0.45,0.7,0.72,0.76]],[[0.36,0.55,0.61,0.72],[0.29,0.58,0.4,0.64],[0.45,0.7,0.72,0.76]],[[0.36,0.55,0.61,0.72],[0.29,0.58,0.4,0.64],[0.45,0.7,0.72,0.76]],[[0.36,0.55,0.61,0.72],[0.29,0.58,0.4,0.64],[0.45,0.7,0.72,0.76]]],"chickenHab":[[[0.47,0.53,0.75,0.72],[0.29,0.66,0.57,0.77]],[[0.47,0.53,0.75,0.72],[0.29,0.66,0.57,0.77]],[[0.47,0.53,0.75,0.72],[0.29,0.66,0.57,0.77]],[[0.47,0.53,0.75,0.72],[0.29,0.66,0.57,0.77]],[[0.47,0.53,0.75,0.72],[0.29,0.66,0.57,0.77]]],"pigeonHab":[[[0.43,0.58,0.73,0.76],[0.27,0.68,0.42,0.77]],[[0.43,0.58,0.73,0.76],[0.27,0.68,0.42,0.77]],[[0.43,0.58,0.73,0.76],[0.27,0.68,0.42,0.77]],[[0.43,0.58,0.73,0.76],[0.27,0.68,0.42,0.77]],[[0.43,0.58,0.73,0.76],[0.27,0.68,0.42,0.77]]],"gemFoxHab":[[[0.17,0.44,0.83,0.76]],[[0.17,0.46,0.83,0.77]],[[0.17,0.5,0.83,0.77]],[[0.16,0.48,0.84,0.76]],[[0.16,0.51,0.84,0.77]]],"gemRabbitHab":[[[0.31,0.53,0.7,0.72]],[[0.3,0.54,0.7,0.72]],[[0.24,0.58,0.59,0.72],[0.41,0.52,0.68,0.6]],[[0.32,0.55,0.58,0.68],[0.37,0.65,0.58,0.77]],[[0.3,0.54,0.6,0.72],[0.48,0.52,0.68,0.62]]],"mouseHab":[[[0.35,0.56,0.65,0.7],[0.45,0.68,0.57,0.76]],[[0.36,0.54,0.7,0.68],[0.39,0.66,0.63,0.78]],[[0.34,0.55,0.72,0.69],[0.34,0.67,0.54,0.78]],[[0.34,0.57,0.72,0.7],[0.4,0.67,0.59,0.78]],[[0.38,0.53,0.7,0.69],[0.36,0.66,0.65,0.78]]],"ratHab":[[[0.36,0.63,0.75,0.76],[0.63,0.53,0.81,0.65]],[[0.4,0.59,0.72,0.74],[0.34,0.68,0.56,0.78]],[[0.32,0.57,0.66,0.74],[0.39,0.69,0.68,0.78]],[[0.33,0.56,0.73,0.71],[0.35,0.68,0.63,0.78]],[[0.32,0.58,0.77,0.68],[0.37,0.68,0.59,0.77]]],"gerbilHab":[[[0.35,0.49,0.65,0.7],[0.35,0.69,0.68,0.77]],[[0.33,0.49,0.6,0.69],[0.32,0.65,0.58,0.77]],[[0.4,0.57,0.66,0.7],[0.35,0.67,0.56,0.77]],[[0.29,0.51,0.64,0.63],[0.37,0.65,0.66,0.76]],[[0.35,0.54,0.64,0.65],[0.36,0.66,0.62,0.78]]],"chinchillaHab":[[[0.44,0.57,0.71,0.72],[0.38,0.66,0.55,0.75]],[[0.45,0.54,0.68,0.69],[0.43,0.66,0.61,0.77]],[[0.34,0.58,0.48,0.69],[0.55,0.63,0.76,0.69],[0.43,0.71,0.64,0.78]],[[0.42,0.53,0.6,0.69],[0.47,0.69,0.63,0.76]],[[0.44,0.6,0.65,0.73],[0.37,0.69,0.57,0.77]]],"gliderHab":[[[0.34,0.78,0.76,0.86]],[[0.29,0.77,0.73,0.87]],[[0.23,0.73,0.78,0.86]],[[0.26,0.75,0.76,0.87]],[[0.22,0.72,0.78,0.86]]],"hamsterHab":[[[0.34,0.48,0.67,0.67],[0.37,0.67,0.61,0.77]],[[0.35,0.51,0.68,0.67],[0.4,0.66,0.65,0.76]],[[0.36,0.51,0.7,0.65],[0.37,0.66,0.62,0.77]],[[0.35,0.51,0.67,0.63],[0.42,0.64,0.65,0.76]],[[0.35,0.51,0.66,0.64],[0.35,0.65,0.62,0.76]]],"guineaHab":[[[0.31,0.46,0.77,0.64],[0.43,0.63,0.64,0.77]],[[0.32,0.45,0.75,0.64],[0.43,0.63,0.64,0.76]],[[0.31,0.44,0.73,0.63],[0.39,0.64,0.63,0.76]],[[0.35,0.44,0.65,0.62],[0.38,0.62,0.65,0.75]],[[0.36,0.46,0.66,0.63],[0.39,0.63,0.61,0.74]]],"rabbitMeadowA":[[[0.17,0.42,0.82,0.72]],[[0.17,0.5,0.82,0.75]],[[0.17,0.5,0.82,0.75]]],"rabbitMeadowB":[[[0.17,0.55,0.82,0.77]],[[0.19,0.57,0.81,0.77]]],"uprightHab":[[[0.17,0.44,0.83,0.76]],[[0.17,0.48,0.83,0.76]],[[0.19,0.55,0.63,0.73],[0.23,0.7,0.76,0.77]],[[0.35,0.53,0.63,0.76],[0.2,0.66,0.37,0.73]],[[0.21,0.54,0.79,0.76]]],"butterflyHab":[[[0.18,0.45,0.82,0.77]],[[0.17,0.52,0.82,0.77]],[[0.18,0.58,0.82,0.77]],[[0.33,0.57,0.82,0.77]],[[0.18,0.61,0.82,0.77]]],"buildings":[null,null,null,null,null,[[0.2,0.53,0.8,0.76]],[[0.22,0.47,0.78,0.76]]],"upgrades":[null,null,null,null,[[0.3,0.44,0.72,0.76],[0.3,0.69,0.76,0.78]],[[0.3,0.52,0.68,0.77]],[[0.31,0.57,0.69,0.77]],[[0.35,0.53,0.67,0.77]],[[0.22,0.48,0.78,0.78]],[[0.21,0.48,0.78,0.78]],[[0.2,0.48,0.78,0.78]],[[0.2,0.47,0.78,0.78]]],"cockatielHab":[[[0.26,0.72,0.58,0.83]],[[0.25,0.73,0.59,0.83]],[[0.24,0.72,0.59,0.83]],[[0.24,0.73,0.58,0.83]],[[0.24,0.74,0.77,0.84]]],"wildhabA":[[[0.26,0.53,0.78,0.76],[0.17,0.61,0.29,0.7]],[[0.28,0.57,0.7,0.76]],[[0.19,0.57,0.57,0.73],[0.28,0.69,0.73,0.78]],[[0.18,0.56,0.64,0.74],[0.3,0.7,0.74,0.79]],[[0.18,0.59,0.53,0.76],[0.29,0.7,0.69,0.78]],[[0.22,0.55,0.78,0.77]],[[0.22,0.57,0.78,0.76]],[[0.25,0.56,0.69,0.77]],[[0.19,0.57,0.66,0.77]],[[0.22,0.59,0.74,0.77]]],"wildhabB":[[[0.2,0.49,0.82,0.76]],[[0.2,0.54,0.82,0.76]],[[0.18,0.53,0.63,0.75],[0.3,0.67,0.76,0.77]],[[0.19,0.56,0.82,0.76]],[[0.19,0.59,0.67,0.76]]],"foxWoodlandNew":[[[0.19,0.49,0.81,0.76]],[[0.18,0.51,0.82,0.76]],[[0.18,0.53,0.82,0.77]],[[0.27,0.52,0.8,0.76]],[[0.18,0.53,0.82,0.77]]],"budgieHab":[[[0.18,0.54,0.78,0.77]],[[0.2,0.55,0.76,0.77]],[[0.19,0.54,0.57,0.76],[0.52,0.69,0.77,0.78]],[[0.19,0.56,0.76,0.77]],[[0.2,0.57,0.63,0.76],[0.3,0.68,0.77,0.78]]],"elephantHab":[[[0.21,0.53,0.75,0.75]],[[0.19,0.54,0.81,0.76]],null,[[0.18,0.54,0.75,0.77]],[[0.18,0.58,0.81,0.77]]],"elephantHD3":[[[0.19,0.58,0.81,0.77],[0.18,0.47,0.53,0.61]]],"meadowHabB":[[[0.17,0.55,0.81,0.77]],[[0.18,0.58,0.79,0.77]],[[0.21,0.62,0.78,0.77]],[[0.19,0.56,0.68,0.75],[0.29,0.68,0.69,0.77]],[[0.22,0.62,0.65,0.77]]],"catHabA":[[[0.23,0.56,0.78,0.76]],[[0.22,0.58,0.79,0.76]],[[0.22,0.58,0.66,0.77]],[[0.22,0.59,0.66,0.76],[0.28,0.7,0.63,0.78]],[[0.23,0.6,0.75,0.76]]],"cockatooHab":[[[0.18,0.54,0.78,0.77]],[[0.2,0.55,0.77,0.77]],[[0.19,0.54,0.58,0.76],[0.52,0.69,0.77,0.78]],[[0.19,0.56,0.76,0.77]],[[0.2,0.57,0.62,0.76],[0.3,0.68,0.77,0.78]]],"catHabB":[[[0.2,0.56,0.79,0.77]],[[0.2,0.58,0.74,0.77]],[[0.2,0.62,0.73,0.77]],[[0.2,0.63,0.76,0.77]],[[0.2,0.65,0.76,0.77]],[[0.2,0.57,0.8,0.76]],[[0.2,0.58,0.8,0.77]],[[0.21,0.58,0.8,0.77]],[[0.2,0.6,0.8,0.77]],[[0.2,0.61,0.8,0.77]]],"sealHab":[[[0.19,0.48,0.81,0.7]],[[0.18,0.48,0.8,0.71]],[[0.18,0.52,0.81,0.72]],[[0.19,0.51,0.81,0.72]],[[0.18,0.53,0.81,0.72]]],"magicbuild":[null,[[0.19,0.48,0.63,0.76],[0.32,0.67,0.77,0.76]],[[0.19,0.54,0.63,0.76],[0.3,0.69,0.73,0.78]],[[0.19,0.57,0.65,0.77],[0.3,0.69,0.8,0.78]],[[0.18,0.58,0.65,0.77],[0.29,0.69,0.75,0.78]],[[0.18,0.59,0.6,0.77],[0.29,0.71,0.76,0.79]]],"pearlHab":[[[0.23,0.47,0.77,0.77]],[[0.21,0.52,0.64,0.73],[0.41,0.69,0.76,0.78]],[[0.21,0.51,0.78,0.75]],[[0.22,0.53,0.77,0.76]],[[0.22,0.57,0.77,0.77]]],"flutterHab":[[[0.22,0.44,0.76,0.73]],[[0.2,0.46,0.72,0.73]],[[0.2,0.48,0.73,0.73]],[[0.21,0.49,0.72,0.71],[0.3,0.66,0.63,0.77]],[[0.2,0.52,0.73,0.72],[0.3,0.68,0.66,0.77]]],"polarHab":[[[0.24,0.49,0.78,0.63],[0.46,0.62,0.74,0.72]],[[0.27,0.49,0.77,0.62],[0.52,0.63,0.76,0.73]],[[0.27,0.42,0.69,0.54],[0.28,0.5,0.61,0.59]],[[0.26,0.52,0.73,0.64],[0.4,0.65,0.75,0.73]],[[0.28,0.42,0.72,0.54],[0.3,0.54,0.62,0.6]]],"koalaHab":[[[0.36,0.6,0.78,0.76]],[[0.38,0.61,0.79,0.75]],[[0.39,0.62,0.79,0.76]],[[0.24,0.6,0.8,0.75]],[[0.24,0.57,0.58,0.73],[0.34,0.71,0.58,0.78]]],"huskyHab":[[[0.32,0.49,0.69,0.6],[0.22,0.62,0.35,0.7],[0.44,0.66,0.7,0.77]],[[0.34,0.47,0.7,0.61],[0.34,0.65,0.62,0.76]],[[0.35,0.48,0.66,0.6],[0.29,0.64,0.48,0.74],[0.69,0.71,0.81,0.77]],[[0.33,0.38,0.69,0.5],[0.49,0.5,0.62,0.59],[0.69,0.7,0.82,0.76]],[[0.34,0.48,0.72,0.61],[0.32,0.62,0.57,0.73],[0.64,0.54,0.75,0.61]]],"giraffeHab":[[[0.18,0.5,0.73,0.65],[0.34,0.64,0.65,0.77]],[[0.2,0.49,0.79,0.65],[0.33,0.65,0.66,0.78]],[[0.19,0.51,0.63,0.66],[0.33,0.65,0.62,0.77]],[[0.2,0.5,0.65,0.66],[0.33,0.65,0.65,0.77]],[[0.18,0.48,0.77,0.67],[0.33,0.66,0.65,0.78]]],"rhinoHab":[[[0.19,0.48,0.77,0.64],[0.48,0.63,0.72,0.74]],[[0.23,0.5,0.78,0.64],[0.24,0.63,0.48,0.71]],[[0.23,0.51,0.61,0.72]],[[0.23,0.48,0.77,0.64],[0.22,0.63,0.46,0.71]],[[0.21,0.46,0.72,0.65],[0.35,0.64,0.65,0.77]]],"hippoHab":[[[0.22,0.46,0.77,0.68],[0.35,0.65,0.65,0.77]],[[0.22,0.43,0.75,0.68],[0.34,0.65,0.65,0.78]],[[0.21,0.42,0.77,0.69],[0.34,0.66,0.65,0.78]],[[0.22,0.42,0.78,0.69],[0.34,0.66,0.65,0.78]],[[0.22,0.43,0.78,0.69],[0.34,0.66,0.65,0.78]]],"ladybugHab":[[[0.3,0.46,0.72,0.73]],[[0.3,0.5,0.75,0.74]],[[0.26,0.54,0.73,0.73]],[[0.28,0.49,0.73,0.72]],[[0.26,0.51,0.74,0.73]]],"fawngiHab":[[[0.21,0.5,0.79,0.66],[0.35,0.65,0.65,0.77]],[[0.35,0.49,0.76,0.66],[0.35,0.66,0.67,0.77]],[[0.23,0.52,0.76,0.66],[0.36,0.66,0.65,0.76]],[[0.33,0.49,0.74,0.64],[0.45,0.64,0.7,0.72]],[[0.23,0.54,0.75,0.66],[0.35,0.66,0.65,0.77]]],"sponglehab":[[[0.16,0.49,0.84,0.77]],[[0.16,0.51,0.84,0.77]],[[0.17,0.55,0.7,0.78],[0.28,0.69,0.76,0.78]],[[0.16,0.56,0.78,0.77]],[[0.17,0.58,0.78,0.77]]],"eagleHab":[[[0.17,0.57,0.83,0.8]],[[0.17,0.57,0.83,0.8]],[[0.17,0.6,0.83,0.8]],[[0.17,0.62,0.83,0.81]],[[0.17,0.62,0.83,0.81]]],"dachHab":[[[0.17,0.46,0.83,0.77]],[[0.17,0.49,0.83,0.77]],[[0.18,0.51,0.82,0.77]],[[0.18,0.53,0.82,0.77]],[[0.17,0.54,0.83,0.77]]],"unicornHab":[[[0.17,0.46,0.83,0.77]],[[0.17,0.45,0.83,0.77]],[[0.17,0.5,0.83,0.77]],[[0.17,0.42,0.83,0.77]],[[0.17,0.51,0.83,0.77]]],"pomacornHab":[[[0.2,0.56,0.8,0.78]],[[0.2,0.52,0.8,0.78]],[[0.18,0.45,0.82,0.78]],[[0.18,0.48,0.82,0.78]],[[0.18,0.47,0.82,0.78]]],"gemButterflyHab":[[[0.18,0.46,0.82,0.77]],[[0.18,0.53,0.82,0.77]],[[0.18,0.56,0.82,0.77]],[[0.18,0.58,0.82,0.78]],[[0.18,0.61,0.82,0.78]]],"gemWolfHab":[[[0.18,0.53,0.82,0.8]],[[0.18,0.53,0.82,0.8]],[[0.18,0.53,0.82,0.8]],[[0.18,0.53,0.82,0.8]],[[0.18,0.53,0.82,0.8]]],"narwhalHab":[[[0.25,0.39,0.84,0.77]],[[0.25,0.37,0.84,0.76]],[[0.25,0.37,0.84,0.76]],[[0.25,0.37,0.84,0.76]],[[0.25,0.37,0.84,0.76]]],"gemAxolotlHab":[[[0.31,0.39,0.76,0.77]],[[0.28,0.36,0.77,0.76]],[[0.3,0.4,0.75,0.76]],[[0.3,0.44,0.77,0.76]],[[0.3,0.44,0.77,0.76]]],"seaTurtleReef":[[[0.26,0.46,0.76,0.81]],[[0.26,0.46,0.76,0.81]],[[0.25,0.46,0.77,0.81]],[[0.25,0.45,0.77,0.81]],[[0.25,0.45,0.77,0.81]]],"squidHab":[[[0.32,0.29,0.73,0.72]],[[0.32,0.29,0.73,0.72]],[[0.32,0.29,0.73,0.72]],[[0.32,0.29,0.73,0.72]],[[0.32,0.29,0.73,0.72]]]};
 // Open swim volumes require the entire sprite, not merely its feet, to fit.
 const SWIM_ART=new Set(['narwhalHab','gemAxolotlHab','seaTurtleReef','squidHab','sealHab']);
 const safeCache=new Map();
 function groundRegions(key,index){
  return GROUND_REGIONS[key]?.[index]||[[.32,.57,.68,.73]];
 }
 function isCalibrated(key,index){return /^reefHD[1-5]$/.test(key)||!!GROUND_REGIONS[key]?.[index]}
 function modeFor(key){return SWIM_ART.has(key)||key.startsWith('marineHab_')?'swim':'ground'}
 function safeBounds(region,r,width,height,mode){
  // For land animals, reserve the complete foot span with a low ground
  // capsule; the head/torso may naturally cover distant scenery.
  // Swimming animals reserve their full horizontal and vertical silhouette.
  const [l,t,rr,b]=region,halfX=(mode==='swim'?r.width*.50:r.width*.38)/width+.005,
   halfY=(mode==='swim'?r.height*.50:Math.min(r.height*.09,r.width*.12))/height+.005;
  const dx=Math.min(halfX,(rr-l)*.48),dy=Math.min(halfY,(b-t)*.48);
  return {l:l+dx,t:t+dy,r:rr-dx,b:b-dy,deficit:Math.max(0,halfX-dx)+Math.max(0,halfY-dy),region};
 }
 function safePlan({key,index,width,height,rot=0,residents}){
  if(!residents.length)return [];
  const tag=[key,index,width.toFixed(1),height.toFixed(1),rot,...residents.map(r=>[r.id,r.width.toFixed(1),r.height.toFixed(1),+r.baby].join(':'))].join('|');
  if(safeCache.has(tag)){const found=safeCache.get(tag);safeCache.delete(tag);safeCache.set(tag,found);return found}
  const regions=groundRegions(key,index),mode=modeFor(key),n=residents.length,placed=[],result=[];
  const l=Math.min(...regions.map(z=>z[0])),t=Math.min(...regions.map(z=>z[1])),
   rr=Math.max(...regions.map(z=>z[2])),b=Math.max(...regions.map(z=>z[3]));
  // Stable preferred rows: distribute residents over the genuinely clear
  // space instead of pushing them to the border when capacity increases.
  const lionFloor=key.startsWith('lionSavanna');
  const rows=n<=2?1:lionFloor?2:n<=6?2:Math.ceil(n/3.5);
  let left=n,preferred=[];
  for(let row=0;row<rows;row++){
   const count=Math.ceil(left/(rows-row));left-=count;
   const fy=rows===1?.53:lionFloor?.06+.88*row/(rows-1):.25+.5*row/(rows-1);
   for(let col=0;col<count;col++)preferred.push([l+(rr-l)*(count===1?.5:lionFloor?(n<=3?.30+.40*col/(count-1):.07+.86*col/(count-1)):.20+.60*col/(count-1)),t+(b-t)*fy]);
  }
  for(let i=0;i<n;i++){
   const r=residents[i],pref=preferred[i],bounds=regions.map(z=>safeBounds(z,r,width,height,mode));
   let best=null;
   const fitted=bounds.filter(box=>box.deficit<1e-9);
   for(const box of (fitted.length?fitted:bounds)){
    const nx=Math.max(2,Math.min(12,Math.ceil((box.r-box.l)*width/Math.max(5,r.width*.20))));
    const ny=Math.max(2,Math.min(9,Math.ceil((box.b-box.t)*height/Math.max(4,r.height*.13))));
    const points=[[clamp(pref[0],box.l,box.r),clamp(pref[1],box.t,box.b)]];
    for(let a=0;a<=nx;a++)for(let c=0;c<=ny;c++)points.push([box.l+(box.r-box.l)*a/nx,box.t+(box.b-box.t)*c/ny]);
    for(const [x,y] of points){
     // A full-foot or full-swim fit always outranks otherwise similar spots.
     // Never choose an out-of-mask point just to reduce sprite overlap.
     let score=180*box.deficit+4*((x-pref[0])**2+(y-pref[1])**2);
     const px=x*width,py=y*height+(mode==='swim'?r.height/2:0);
     for(const q of placed){
      const ox=Math.max(0,Math.min(px+r.width*.5,q.px+q.w*.5)-Math.max(px-r.width*.5,q.px-q.w*.5));
      const oy=Math.max(0,Math.min(py,q.py)-Math.max(py-r.height,q.py-q.h));
      const overlap=ox*oy/Math.max(1,Math.min(r.width*r.height,q.w*q.h));
      const footDx=Math.abs(px-q.px)/Math.max(1,(r.width+q.w)*.44),footDy=Math.abs(py-q.py)/Math.max(1,(r.height+q.h)*.25);
      score+=22*overlap+90*overlap*overlap+22*Math.max(0,1-footDx**2-footDy**2);
     }
     // Deterministic tie-breaking keeps each animal still between frames.
     if(!best||score<best.score)best={x,y,box,mode,score,px,py,w:r.width,h:r.height};
    }
   }
   result.push(best);placed.push(best);
  }
  safeCache.set(tag,result);
  while(safeCache.size>1200)safeCache.delete(safeCache.keys().next().value);
  return result;
 }
 function safePosition({plan,width,height,centerX,baseY,rot=0,spriteHeight,driftX=0,driftY=0,lift=0}){
  const b=plan.box;
  // The same hard limits apply to the animated positions. Rotating the
  // enclosure mirrors both the art and its placement map, not just the sprite.
  const x=clamp(plan.x+driftX/width,b.l,b.r);
  const y=clamp(plan.y+driftY/height,b.t,b.b);
  return {x:centerX+(rot?(.5-x):(x-.5))*width,y:baseY-height+y*height+(plan.mode==='swim'?spriteHeight/2:-Math.max(0,lift)),zone:plan.box.region,groundX:x,groundY:y};
 }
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
 return {FRONT,dimensions,position,arrange,aquariumPosition,squidPosition,reefPosition,groundRegions,isCalibrated,modeFor,safePlan,safePosition};
})();

