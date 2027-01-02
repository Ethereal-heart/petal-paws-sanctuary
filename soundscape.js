/* Separate original sanctuary cues and softly mixed, zone-aware ambience. */
const SanctuarySound=(()=>{
 const cues=['leaf','seed','dog','cat','bird','graze','meat','water','nectar'].map(x=>'feed-'+x).concat(['coin','star','success','magic','discovery','baby','oops','brush','groom-stroke','scrub','liquid','dig','build-start','build-done','shell']);
 const loops=['woodland','petalveil','water','aviary'];
 const make=(name,loop=false)=>{const a=new Audio('assets/audio/sanctuary/'+name+'.mp3');a.preload='none';a.loop=loop;return a};
 const sounds=Object.fromEntries(cues.map(n=>[n,make(n)])),amb=Object.fromEntries(loops.map(n=>[n,make('amb-'+n,true)]));
 let cfg={unlocked:false,enabled:true,volume:80,ambientEnabled:true,ambientVolume:35,zone:'woodland',hidden:false};
 let channels={},last={},activeLoop='',pendingLoop='';
 function sync(next){
  cfg={...cfg,...next};
  if(!cfg.enabled||cfg.hidden||!cfg.unlocked){Object.values(sounds).forEach(a=>a.pause());channels={};last={}}
  else for(const a of Object.values(sounds))a.volume=Math.min(1,cfg.volume/100*.7);
  const target=cfg.unlocked&&cfg.ambientEnabled&&cfg.ambientVolume>0&&!cfg.hidden&&amb[cfg.zone]?cfg.zone:'';
  for(const [name,a] of Object.entries(amb)){a.volume=cfg.ambientVolume/100*.34;if(name!==target)a.pause()}
  if(target!==activeLoop){activeLoop=target;pendingLoop=''}
  if(target&&amb[target].paused&&pendingLoop!==target){const a=amb[target];pendingLoop=target;a.play().catch(()=>{}).finally(()=>{if(pendingLoop===target)pendingLoop='';if(activeLoop!==target)a.pause()})}
 }
 function play(name,{channel='event',gap=0,volume=1,rate=1}={}){
  const a=sounds[name],now=Date.now();if(!a||!cfg.enabled||!cfg.unlocked||cfg.hidden||cfg.volume<=0||now-(last[channel]||0)<gap)return false;
  last[channel]=now;const old=channels[channel];if(old)old.pause();channels[channel]=a;
  a.currentTime=0;a.volume=Math.min(1,cfg.volume/100*.7*volume);a.playbackRate=rate;a.play().catch(()=>{});return true;
 }
 function feedCue(type,food){if(["linedSeahorse","tigerTailSeahorse","pygmySeahorse","blueWhale","humpbackWhale","beluga","spermWhale","bottlenoseDolphin","commonDolphin","orca","greatWhiteShark","hammerheadShark","whaleShark","blacktipReefShark"].includes(type))return 'feed-water';if(["goose","swan","pelican","seagull","shoebill","kiwi","woodpecker","hummingbird","blueTit","greatTit","longTailedTit","robin","sparrow","goldfinch"].includes(type))return ["pelican","shoebill","seagull"].includes(type)?"feed-water":type==="hummingbird"?"feed-nectar":"feed-bird";
  if(type==='sheep')return 'feed-graze';if(["springerSpaniel","cockerSpaniel","bulldog"].includes(type))return 'feed-dog';if(["poisonDartFrog","bullfrog","whitesTreeFrog","redEyedTreeFrog"].includes(type))return 'feed-water';if(type==='owl')return 'feed-meat';if(["macaw","africanGrey","amazonParrot"].includes(type))return 'feed-bird';
  if(type==='duck')return 'feed-bird';if(['pig','minipig','cow','goat','llama','alpaca'].includes(type))return 'feed-graze';
  if(["emperorPenguin","gentooPenguin","africanPenguin","littlePenguin","flamingo"].includes(type))return 'feed-water';if(type==='peafowl')return 'feed-bird';if(["galapagosTortoise","aldabraTortoise","kangaroo","sloth"].includes(type))return 'feed-graze';if(type==='squirrel'&&food==='seeds')return 'feed-seed';if(type==='raccoon'&&food==='meat')return 'feed-meat';
  if(type==='seaTurtle')return 'feed-water';if(type==='redPanda')return 'feed-graze';if(['cheetah','lynx','fennec','meerkat'].includes(type)&&food==='meat')return 'feed-meat';
  if(["ballPython","cornSnake","boaConstrictor","hognose","kingSnake","nileCrocodile","saltwaterCrocodile"].includes(type)&&['meat','fish'].includes(food))return 'feed-meat';
  if(['bird','budgie','cockatoo'].includes(type))return 'feed-bird';
  if(['narwhal','axolotl','seal','bunseal','axobun','hippo'].includes(type)&&['fish','waterplants','aquatic','worms'].includes(food))return 'feed-water';
  if(food==='nectar'||['butterfly','ladybug'].includes(type))return 'feed-nectar';
  if(['pomacorn','dachshund','dog','husky','wolf',"dalmatian","pug","staffy","collie","chihuahua","poodle","germanShepherd","goldenRetriever","labrador","cavalier","lapphund","saintBernard","newfoundland","corgi","cardiganCorgi"].includes(type))return 'feed-dog';
  if(['bengal','ragdoll','mainecoon','housecat',"siamese","persian","scottishFold","devonRex"].includes(type))return 'feed-cat';
  if(['mouse','rat','gerbil','hamster'].includes(type)||food==='seeds')return 'feed-seed';
  if(['elephant','asianElephant','horse','zebra','giraffe','rhino','hippo','deer','panda','koala'].includes(type))return 'feed-graze';
  if(['tiger','lion','leopard','fox','polar','forestbear'].includes(type)&&['meat','fish'].includes(food))return 'feed-meat';
  return 'feed-leaf';
 }
 return {sync,play,feedCue};
})();

