/* Small, species-specific play reactions using the existing illustrated sprites.
   Motion never stretches the animal art. The game owns rewards and persistence. */
const SanctuaryPlaytime=(()=>{
 const clamp=x=>Math.max(0,Math.min(1,x)),sin=Math.sin,PI=Math.PI;
 const set=(...a)=>new Set(a);
 const hop=set("poisonDartFrog","bullfrog","whitesTreeFrog","redEyedTreeFrog",'rabbit','uprightRabbit','gemrabbit','chinchilla','axobun','spongleboop');
 const pounce=set("springerSpaniel","cockerSpaniel","bulldog",'lemur','fennec','redPanda',"saintBernard","newfoundland","corgi","cardiganCorgi","lapphund","dalmatian","pug","staffy","collie","chihuahua","poodle","germanShepherd","goldenRetriever","labrador","cavalier",'pomacorn','dachshund','dog','husky','wolf','fox','bengal','ragdoll','mainecoon','lion','tiger','leopard');
 const flying=set("macaw","africanGrey","amazonParrot","owl",'bird','budgie','cockatoo','pigeon','sugarglider','eagle','flutterfox','butterfly');
 const water=set(...["linedSeahorse","tigerTailSeahorse","pygmySeahorse","blueWhale","humpbackWhale","beluga","spermWhale","bottlenoseDolphin","commonDolphin","orca","greatWhiteShark","hammerheadShark","whaleShark","blacktipReefShark"],"emperorPenguin","gentooPenguin","africanPenguin","littlePenguin",'seaTurtle','narwhal','squid','axolotl','axobun','seal','bunseal','hippo','polar');
 const large=set('sloth','forestbear','panda','koala','chimp','elephant','asianElephant','rhino');
 const prance=set('sheep','goat','llama','alpaca','kangaroo','unicorn','horse','zebra','deer','fawngi','giraffe');
 const scurry=set('squirrel','raccoon','meerkat','mouse','rat','gerbil','hamster','guineapig','hedgehog');
 const profiles={
  hop:{motion:'hop',toy:'ball',action:'Roll the ball',response:'Happy little hops!',duration:1350},
  pounce:{motion:'pounce',toy:'ball',action:'Roll the ball',response:'A playful pounce!',duration:1450},
  cat:{motion:'pounce',toy:'feather',action:'Wiggle the feather',response:'Caught the feather!',duration:1450},
  flutter:{motion:'flutter',toy:'flower',action:'Wave the flower',response:'A happy flutter!',duration:1600},
  bird:{motion:'flutter',toy:'feather',action:'Wiggle the feather',response:'A playful flutter!',duration:1500},
  swim:{motion:'swim',toy:'bubble',action:'Send bubbles',response:'A happy little swim!',duration:1750},
  sway:{motion:'sway',toy:'ball',action:'Roll the ball',response:'A gentle playful sway!',duration:1550},
  plod:{motion:'plod',toy:'ball',action:'Roll the ball',response:'A happy little stomp!',duration:1550},
  prance:{motion:'prance',toy:'ball',action:'Roll the ball',response:'A cheerful prance!',duration:1450},
  scurry:{motion:'scurry',toy:'leaf',action:'Rustle the leaf',response:'An excited little scurry!',duration:1300},
  peck:{motion:'peck',toy:'leaf',action:'Rustle the leaf',response:'A curious little peck!',duration:1350},
  crawl:{motion:'crawl',toy:'leaf',action:'Rustle the leaf',response:'A curious little wiggle!',duration:1700},
  glimmer:{motion:'hop',toy:'flower',action:'Wave the flower',response:'A magical little bounce!',duration:1500}
 };
 function profile(type,baby=false,magical=false){
  if(type==='bat')return baby?profiles.hop:profiles.bird;
  if(type==='dodo')return profiles.peck;
  if(['panther','sabertooth','hyena'].includes(type))return profiles.cat;
  if(['camel','dromedary','moose','muntjac'].includes(type))return profiles.prance;
  if(type==='mammoth')return profiles.plod;
  if(['armadillo','echidna','badger'].includes(type))return profiles.crawl;
  if(type==='capybara')return profiles.sway;
  if(['duck','goose','swan','pelican'].includes(type))return profiles.swim;
  if(['shoebill','kiwi','seagull'].includes(type))return profiles.peck;
  if(["woodpecker","hummingbird","blueTit","greatTit","longTailedTit","robin","sparrow","goldfinch"].includes(type))return baby?profiles.peck:profiles.bird;
  if(['cow','pig','minipig'].includes(type))return baby?profiles.hop:profiles.plod;
  if(["galapagosTortoise","aldabraTortoise"].includes(type))return profiles.crawl;
  if(['peafowl','flamingo'].includes(type))return profiles.peck;
  if(baby&&['butterfly','ladybug'].includes(type))return profiles.crawl;
  if(["ballPython","cornSnake","boaConstrictor","hognose","kingSnake","leopardGecko","crestedGecko","gargoyleGecko","tokayGecko","dayGecko","beardedDragon","nileCrocodile","saltwaterCrocodile"].includes(type))return profiles.crawl;
  if(type==='ladybug'||type==='tortoise')return profiles.crawl;
  if(type==='chicken')return baby?profiles.hop:profiles.peck;
  if(baby&&['macaw','africanGrey','amazonParrot','owl','bird','budgie','cockatoo','pigeon','sugarglider','eagle'].includes(type))return profiles.peck;
  if(['bengal','ragdoll','mainecoon','lion','tiger','leopard','lynx','cheetah','housecat',"siamese","persian","scottishFold","devonRex"].includes(type))return profiles.cat;
  if(['flutterfox','butterfly'].includes(type))return profiles.flutter;
  if(water.has(type))return profiles.swim;
  if(flying.has(type))return profiles.bird;
  if(pounce.has(type))return profiles.pounce;
  if(prance.has(type))return profiles.prance;
  if(['elephant','asianElephant','rhino'].includes(type))return profiles.plod;
  if(large.has(type))return profiles.sway;
  if(magical&&hop.has(type))return profiles.glimmer;
  if(hop.has(type))return profiles.hop;
  if(scurry.has(type))return profiles.scurry;
  return profiles.hop;
 }
 function motion(kind,t,hello=false,reduced=false){
  t=clamp(t);const wave=sin(PI*t),arc=wave*wave;let x=0,lift=0,angle=0,pose=false;
  if(t===0||t===1)return {x,lift,angle,pose};
  if(reduced){return {x:0,lift:2*arc,angle:.018*wave,pose:false}}
  if(hello){angle=.07*sin(2*PI*t)*wave;lift=kind==='swim'?12*arc:6*arc;x=kind==='swim'?8*arc:0;return {x,lift,angle,pose:false}}
  switch(kind){
   case 'hop':x=87*arc;lift=56*Math.abs(sin(2*PI*t))*wave+11*arc;angle=.07*sin(4*PI*t)*wave;break;
   case 'pounce':x=112*arc;lift=77*Math.abs(sin(PI*t))*wave;angle=-.12*sin(2*PI*t)*wave;pose=t>.2&&t<.72;break;
   case 'flutter':x=92*arc+28*sin(4*PI*t)*wave;lift=84*arc+13*Math.abs(sin(6*PI*t))*wave;angle=.095*sin(4*PI*t)*wave;break;
   case 'swim':x=108*arc;lift=44*arc+15*sin(4*PI*t)*wave;angle=.12*sin(2*PI*t)*wave;break;
   case 'prance':x=100*arc;lift=38*Math.abs(sin(3*PI*t))*wave;angle=.07*sin(6*PI*t)*wave;break;
   case 'plod':x=73*arc;lift=9*Math.abs(sin(3*PI*t))*wave;angle=.038*sin(6*PI*t)*wave;break;
   case 'sway':x=44*arc;lift=8*arc;angle=.075*sin(4*PI*t)*wave;break;
   case 'scurry':x=104*arc;lift=20*Math.abs(sin(4*PI*t))*wave;angle=.065*sin(8*PI*t)*wave;break;
   case 'peck':x=55*arc;lift=10*arc;angle=.14*Math.abs(sin(3*PI*t))*wave;break;
   case 'crawl':x=67*arc;lift=4*arc;angle=.05*sin(4*PI*t)*wave;break;
  }
  return {x,lift,angle,pose};
 }
 function ellipse(g,x,y,rx,ry,fill){g.fillStyle=fill;g.beginPath();g.ellipse(x,y,rx,ry,0,0,PI*2);g.fill()}
 function toy(g,type,x,y,t=0,active=false,reduced=false){
  const wave=active&&!reduced?sin(PI*t):0;g.save();g.translate(x-60*wave,y-(type==='flower'||type==='feather'?38:15)*wave);g.rotate(type==='ball'?wave*PI*.9:.17*sin(t*PI*3)*wave);
  if(type==='ball'){
   ellipse(g,0,12,22,7,'#57724838');const f=g.createRadialGradient(-10,-18,1,1,0,25);f.addColorStop(0,'#fff6d5');f.addColorStop(.3,'#ffb8d1');f.addColorStop(1,'#d8779d');ellipse(g,0,-5,24,24,f);g.strokeStyle='#fff2c9';g.lineWidth=5;g.beginPath();g.ellipse(0,-5,24,10,-.6,0,PI*2);g.stroke();ellipse(g,-9,-17,5,3,'#fff8efae');
  }else if(type==='bubble'){
   for(let i=0;i<4;i++){const bx=(i-1.5)*17+sin(i+t*6)*6,by=-i*27-40*wave,r=11-i*1.5;ellipse(g,bx,by,r,r,'#bdf3fa40');g.strokeStyle='#ebffffe5';g.lineWidth=2;g.beginPath();g.arc(bx,by,r,0,PI*2);g.stroke();ellipse(g,bx-r*.32,by-r*.35,r*.23,r*.23,'#fff')}
  }else if(type==='leaf'){
   g.strokeStyle='#7c8951';g.lineWidth=3;g.beginPath();g.moveTo(-19,12);g.quadraticCurveTo(0,-7,16,-37);g.stroke();g.fillStyle='#96b76c';g.beginPath();g.moveTo(-10,5);g.bezierCurveTo(-35,-38,9,-48,21,-44);g.bezierCurveTo(36,-18,17,5,-10,5);g.fill();g.strokeStyle='#e5e7ab';g.lineWidth=2;g.beginPath();g.moveTo(-10,5);g.lineTo(21,-44);g.stroke();
  }else if(type==='flower'){
   g.strokeStyle='#718c5b';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(-6,25);g.quadraticCurveTo(8,-9,0,-36);g.stroke();for(let i=0;i<6;i++){let a=i*PI/3;ellipse(g,cos(a)*15,-35+sin(a)*15,12,12,i%2?'#f5aec9':'#fbd5e2')}ellipse(g,0,-35,10,10,'#f9d16c');
  }else{
   g.strokeStyle='#9f785b';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(-18,24);g.lineTo(4,-10);g.stroke();for(let i=0;i<5;i++){ellipse(g,5+i*3,-12-i*7,8,15,i%2?'#d0b9ed':'#e9d5f4')}
  }g.restore();
 }
 const cos=Math.cos;
 function particles(g,x,y,t,water=false,magical=false){
  if(t<=0||t>=1)return;const a=sin(PI*t);g.save();g.globalAlpha*=a;
  for(let i=0;i<7;i++){const xx=x+(i-3)*27+sin(i*1.7+t*4)*11,yy=y-25-65*t-i%3*18;const r=3+(i%3)*1.7;if(water){g.strokeStyle='#f4ffff';g.lineWidth=1.8;g.beginPath();g.arc(xx,yy,r+4,0,2*PI);g.stroke()}else if(magical){g.fillStyle=i%2?'#e4c4ff':'#fff2ac';g.beginPath();g.moveTo(xx,yy-r*2);g.lineTo(xx+r*.5,yy-r*.5);g.lineTo(xx+r*2,yy);g.lineTo(xx+r*.5,yy+r*.5);g.lineTo(xx,yy+r*2);g.lineTo(xx-r*.5,yy+r*.5);g.lineTo(xx-r*2,yy);g.lineTo(xx-r*.5,yy-r*.5);g.closePath();g.fill()}else{g.fillStyle=i%2?'#f7b3c6':'#e88fb0';g.beginPath();g.moveTo(xx,yy+r);g.bezierCurveTo(xx-r*3,yy-r,xx-r,yy-r*3,xx,yy-r);g.bezierCurveTo(xx+r,yy-r*3,xx+r*3,yy-r,xx,yy+r);g.fill()}}
  g.restore();
 }
 // The sprite IDs below were checked against the actual atlas poses, rather
 // than assuming that all colours, breeds and age stages face the same way.
 const leftFacingRanges=[[9,11],[25,36],[65,67],[170,173],[185,193],[206,213],[222,225],[260,274],[287,301],[305,309]];
 const leftFacingSingles=new Set([175,239,241,249,259]);
 function facing(spriteId){return leftFacingSingles.has(spriteId)||leftFacingRanges.some(([a,b])=>spriteId>=a&&spriteId<=b)?'left':'right'}
 // Original PNG atlases with a faint semitransparent rectangular matte.
 // Preserve opaque fur/feathers while removing the low-alpha backdrop.
 function matteAlpha(alpha,low,high){return Math.max(0,Math.min(255,Math.round((alpha-low)*255/(high-low))))}
 return {profile,motion,toy,particles,facing,matteAlpha};
})();

