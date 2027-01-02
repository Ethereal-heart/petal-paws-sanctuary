/* Community postcards: deliberately separate from saves. Only public visual
   information is serialized. A visit never reads or writes the player's save. */
const SanctuaryCommunity=(()=>{
 const MAX_BYTES=2_000_000,MAX_LINK=16000,SESSION_KEY='petal-paws-community-postcard-v1';
 const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
 const cleanText=(x,n=64)=>typeof x==='string'?x.replace(/[\x00-\x1f\x7f]/g,'').trim().slice(0,n):'';
 const integer=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
 const lookFields=['hair','eyes','style','outfit','skin','colour','presentation'];
 const boolFields=['roomy','grand','compact','structureCompact','shopExpanded','mixedSpace'];
 const SONG_BIRDS=['blueTit','greatTit','longTailedTit','robin','sparrow','goldfinch'];
 const SNAKES=['cornSnake','ballPython','boaConstrictor','hognose','kingSnake'];
 const FROGS=['poisonDartFrog','bullfrog','whitesTreeFrog','redEyedTreeFrog'];
 const GIANT_TORTOISES=['galapagosTortoise','aldabraTortoise'];
 const ELEPHANTS=['elephant','asianElephant'];
 const SHARED_COLLECTIONS=[{"key":"rabbit","name":"Rabbit meadow","singular":"rabbit","plural":"rabbits","types":["rabbit","uprightRabbit"]},{"key":"cat","name":"Cat garden","singular":"cat","plural":"cats","types":["housecat","bengal","ragdoll","mainecoon","siamese","persian","scottishFold","devonRex"]},{"key":"smallDog","name":"Small dog garden","singular":"small dog","plural":"small dogs","types":["dog","chihuahua","pug","dachshund","cavalier","corgi","cardiganCorgi","cockerSpaniel"]},{"key":"largeDog","name":"Large dog garden","singular":"large dog","plural":"large dogs","types":["bulldog","staffy","collie","springerSpaniel","dalmatian","poodle","germanShepherd","goldenRetriever","labrador","husky","lapphund","saintBernard","newfoundland"]},{"key":"pig","name":"Pig paddock","singular":"pig","plural":"pigs","types":["pig","minipig"]},{"key":"camelid","name":"Mountain pasture","singular":"camelid","plural":"llamas & alpacas","types":["alpaca","llama"]},{"key":"farm","name":"Farm meadow","singular":"farm animal","plural":"farm animals","types":["goat","sheep","cow"]},{"key":"penguin","name":"Penguin coast","singular":"penguin","plural":"penguins","types":["littlePenguin","africanPenguin","gentooPenguin","emperorPenguin"]},{"key":"parrot","name":"Tropical aviary","singular":"parrot","plural":"parrots","types":["africanGrey","amazonParrot","macaw"]},{"key":"gecko","name":"Tropical vivarium","singular":"gecko","plural":"geckos","types":["crestedGecko","gargoyleGecko","tokayGecko","dayGecko"]},{"key":"croc","name":"Crocodile wetland","singular":"crocodile","plural":"crocodiles","types":["nileCrocodile","saltwaterCrocodile"]},{"key":"deer","name":"Deer woodland","singular":"deer","plural":"deer","types":["muntjac","deer"]}];
 const collectionByType=new Map(SHARED_COLLECTIONS.flatMap(group=>group.types.map(type=>[type,group])));
 const groupsByType=new Map([SONG_BIRDS,SNAKES,FROGS,GIANT_TORTOISES,ELEPHANTS,...SHARED_COLLECTIONS.map(g=>g.types)].flatMap(group=>group.map(type=>[type,group])));
 const sharedCollection=type=>collectionByType.get(type);
 const sharedGroup=type=>groupsByType.get(type);
 const compatibleHome=(homeType,petType)=>homeType===petType||!!sharedGroup(homeType)?.includes(petType);
 const homeAllows=(home,petType)=>compatibleHome(home.type,petType)&&(!home.reservedSpecies||home.reservedSpecies===petType);
 const zone=o=>['petalveil','ocean'].includes(o.zone)?o.zone:'woodland';
 function validate(raw,rules){
  if(!raw||raw.format!=='petal-paws-postcard'||raw.version!==1)throw Error('This is not a sanctuary postcard.');
  const oceanSize=raw.oceanSize??13;
  if(!integer(oceanSize,13,10000)||!integer(raw.size,9,10000)||!integer(raw.magicSize,7,10000)||!integer(raw.level,1,100000)||!Array.isArray(raw.objects)||raw.objects.length>5000||!Array.isArray(raw.pets)||raw.pets.length>3000)throw Error('This sanctuary is too large or the postcard is damaged.');
  const ids=new Set(),homes=new Map(),objects=[],pets=[],petIds=new Set(),counts=new Map();
  for(const o of raw.objects){
   if(!o||!integer(o.id,1,5000)||ids.has(o.id)||!['habitat','decor','structure'].includes(o.kind)||typeof o.type!=='string'||!/^[a-zA-Z][a-zA-Z0-9_]{0,63}$/.test(o.type)||!['woodland','petalveil','ocean'].includes(o.zone)||!integer(o.x,0,(o.zone==='ocean'?oceanSize:o.zone==='petalveil'?raw.magicSize:raw.size)-1)||!integer(o.y,0,(o.zone==='ocean'?oceanSize:o.zone==='petalveil'?raw.magicSize:raw.size)-1)||!integer(o.level,1,5)||!integer(o.rot,0,1))throw Error('This postcard contains an invalid building.');
   if(rules&&!Object.hasOwn(rules[o.kind],o.type))throw Error('This sanctuary uses artwork from a different game version. Please refresh.');
   if(o.zone==='ocean'&&!raw.oceanUnlocked)throw Error('Invalid Coralhaven layout.');
   if(o.zone==='petalveil'&&!raw.magicUnlocked)throw Error('Invalid Petalveil layout.');
   const obj={id:o.id,kind:o.kind,type:o.type,zone:o.zone,x:o.x,y:o.y,level:o.level,rot:o.rot};
   if(o.kind==='habitat'){obj.plotLevel=integer(o.plotLevel,1,5)?o.plotLevel:o.level;obj.scaleLayout=integer(o.scaleLayout,0,100)?o.scaleLayout:0;homes.set(o.id,obj)}
   if(o.kind==='habitat'&&typeof o.reservedSpecies==='string'&&sharedCollection(o.type)?.types.includes(o.reservedSpecies))obj.reservedSpecies=o.reservedSpecies;
   for(const k of boolFields)if(o[k]===true)obj[k]=true;
   ids.add(o.id);objects.push(obj);
  }
  for(const p of raw.pets){
   if(!p||!integer(p.id,1,3000)||petIds.has(p.id)||!homes.has(p.home)||typeof p.type!=='string'||!integer(p.color,0,200)||!['F','M'].includes(p.sex))throw Error('This postcard contains an invalid animal.');
   if(rules&&(!Object.hasOwn(rules.habitat,p.type)||p.color>=rules.habitat[p.type].sprites.length))throw Error('This postcard contains an animal not supported by this version.');
   const home=homes.get(p.home),gem=typeof p.gemForm==='string'&&['bloom','moon','prism','ember','tide','dream'].includes(p.gemForm)?p.gemForm:null;
   const expected=gem?({fox:'gemfox',rabbit:'gemrabbit',axolotl:'gemaxolotl',wolf:'gemwolf',butterfly:'gembutterfly'}[p.type]):p.type;
   if(!homeAllows(home,expected))throw Error('An animal has an invalid habitat.');
   counts.set(p.home,(counts.get(p.home)||0)+1);if(counts.get(p.home)>30)throw Error('A habitat has too many animals.');
   const pet={id:p.id,home:p.home,type:p.type,color:p.color,sex:p.sex,baby:p.baby===true,name:cleanText(p.name,24)||'Little friend'};
   if(gem)pet.gemForm=gem;petIds.add(p.id);pets.push(pet);
  }
  const ownerLook=Object.fromEntries(lookFields.map(k=>[k,cleanText(raw.ownerLook?.[k],40)]));
  return {format:raw.format,version:1,title:cleanText(raw.title)||'A lovely sanctuary',size:raw.size,magicSize:raw.magicSize,magicUnlocked:raw.magicUnlocked===true,oceanSize,oceanUnlocked:raw.oceanUnlocked===true,level:raw.level,ownerLook,objects,pets};
 }
 function capture(s,isBaby,rules){
  const included=s.objects.filter(o=>!o.stored&&!o.construction),map=new Map(included.map((o,i)=>[o.id,i+1]));
  const objects=included.map(o=>{const x={id:map.get(o.id),kind:o.kind,type:o.type,zone:zone(o),x:o.x,y:o.y,rot:o.rot?1:0,level:o.level||1,plotLevel:o.plotLevel,scaleLayout:o.scaleLayout};for(const k of boolFields)x[k]=o[k]===true;if(o.reservedSpecies)x.reservedSpecies=o.reservedSpecies;return x});
  const pets=s.pets.filter(p=>map.has(p.home)&&p.health?.status!=='treating').map((p,i)=>({id:i+1,home:map.get(p.home),type:p.type,color:p.color,sex:p.sex,baby:isBaby(p),name:p.name,gemForm:p.gemForm}));
  return validate({format:'petal-paws-postcard',version:1,title:s.sanctuary,size:s.size,magicSize:s.magicSize,magicUnlocked:s.magicUnlocked,oceanSize:s.oceanSize||13,oceanUnlocked:!!s.oceanUnlocked,level:Math.min(100000,Math.max(1,Math.floor(s.xp/100)+1)),ownerLook:s.ownerLook,objects,pets},rules);
 }
 function b64(bytes){let str='';for(let i=0;i<bytes.length;i+=8192)str+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(str).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')}
 function unb64(s){if(!/^[A-Za-z0-9_-]+$/.test(s)||s.length>MAX_BYTES*2)throw Error('Invalid visit link.');return Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0))}
 async function readLimited(stream){const reader=stream.getReader(),parts=[];let len=0;try{for(;;){const {value,done}=await reader.read();if(done)break;len+=value.length;if(len>MAX_BYTES){await reader.cancel();throw Error('The postcard is too large.')}parts.push(value)}}finally{reader.releaseLock()}const result=new Uint8Array(len);let start=0;for(const p of parts){result.set(p,start);start+=p.length}return result}
 function serialize(snapshot){const raw=JSON.stringify(snapshot);if(encoder.encode(raw).length>MAX_BYTES)throw Error('The postcard is too large.');return raw}
 async function encode(snapshot){const bytes=encoder.encode(serialize(snapshot));if(typeof CompressionStream==='function'){const packed=await readLimited(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip')));return 'g.'+b64(packed)}return 'j.'+b64(bytes)}
 async function decode(token){const mode=token.slice(0,2),bytes=unb64(token.slice(2));if(mode!=='g.'&&mode!=='j.')throw Error('Invalid visit link.');const raw=mode==='g.'?await readLimited(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))):bytes;if(raw.length>MAX_BYTES)throw Error('The postcard is too large.');return validate(JSON.parse(decoder.decode(raw)))}
 const homeURL=()=>{const url=new URL(location.href);url.hash='';url.search='';return url.href};
 let incoming=null,loading=false;
 const isVisitHash=h=>h.startsWith('#visit=')||h==='#visit-local';
 // Pasting a visit URL into an already-open game or clicking Return home can
 // change just the fragment. Reboot in the correct isolated mode.
 window.addEventListener('hashchange',e=>{if(isVisitHash(new URL(e.oldURL).hash)||isVisitHash(new URL(e.newURL).hash))location.reload()});
 async function boot(){
  if(loading)return;loading=true;
  try{
   if(location.hash.startsWith('#visit='))incoming=await decode(location.hash.slice(7));
   else if(location.hash==='#visit-local'){const raw=sessionStorage.getItem(SESSION_KEY);if(!raw||raw.length>MAX_BYTES)throw Error('This postcard is unavailable. Open the original file again.');incoming=validate(JSON.parse(raw))}
   if(incoming)document.body.classList.add('sanctuary-visit');
   const script=document.createElement('script');script.src='game.js?v=marine123';document.body.appendChild(script);
  }catch(e){showError(e)}
 }
 function showError(e){document.body.classList.add('sanctuary-visit');const card=document.getElementById('visitError');card.hidden=false;card.querySelector('p').textContent=e.message||'Unable to open this postcard.';card.querySelector('a').href=homeURL();document.getElementById('visitBanner').hidden=true}
 async function link(snapshot){return homeURL()+'#visit='+await encode(snapshot)}
 function visitFile(snapshot){sessionStorage.setItem(SESSION_KEY,serialize(snapshot));location.href=homeURL()+'#visit-local';location.reload()}
 // A fragment is not sent to the hosting server. Never accept an external URL
 // as a navigation target: copy only its validated visit token to this origin.
 async function visitLink(input){let token=input.trim();if(token.includes('#visit='))token=token.split('#visit=')[1];else if(token.startsWith('visit='))token=token.slice(6);const snapshot=await decode(token);visitFile(snapshot)}
 return {SONG_BIRDS,SNAKES,FROGS,GIANT_TORTOISES,ELEPHANTS,SHARED_COLLECTIONS,sharedCollection,sharedGroup,compatibleHome,homeAllows,validate,capture,encode,decode,serialize,link,visitFile,visitLink,homeURL,boot,showError,MAX_LINK,MAX_BYTES,get incoming(){return incoming}};
})();
