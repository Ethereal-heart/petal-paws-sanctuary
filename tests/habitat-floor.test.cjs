const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
process.chdir(require('path').resolve(__dirname,'..'));
const storage=new Map(),noop=()=>{};
const makeCtx=()=>new Proxy({}, {get:(t,k)=>k in t?t[k]:k==='measureText'?()=>({width:10}):k==='createLinearGradient'||k==='createRadialGradient'?()=>({addColorStop:noop}):k==='getImageData'||k==='createImageData'?()=>({data:new Uint8ClampedArray(4)}):noop});
const makeEl=()=>({hidden:true,dataset:{},style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},addEventListener:noop,removeEventListener:noop,setAttribute:noop,getAttribute:()=>'',getBoundingClientRect:()=>({width:1050,height:760,left:0,top:0}),getContext:makeCtx,append:noop,appendChild:noop,replaceChildren:noop,remove:noop,focus:noop,select:noop,click:noop,showModal:noop,close:noop,querySelector:()=>makeEl(),querySelectorAll:()=>[],isConnected:true,innerHTML:'',textContent:'',value:'',parentElement:{style:{},setAttribute:noop,classList:{add:noop,remove:noop}},width:100,height:100});
const els=new Map(),document={getElementById:id=>{if(!els.has(id))els.set(id,makeEl());return els.get(id)},querySelectorAll:()=>[],querySelector:()=>null,createElement:makeEl,addEventListener:noop,body:makeEl(),documentElement:makeEl(),hidden:false};
class Img{constructor(){this.complete=false;this.naturalWidth=0}}
class Aud{constructor(src){this.src=src;this.paused=true}addEventListener(){}pause(){}play(){return Promise.resolve()}load(){}}
const ctx=vm.createContext({console,assert,document,Image:Img,Audio:Aud,Math,Date,TextEncoder,TextDecoder,Uint8Array,Uint8ClampedArray,Blob,URL,CompressionStream,DecompressionStream,btoa,atob,performance,location:{href:'https://example.test/game/',hash:'',reload:noop},navigator:{},sessionStorage:{setItem:noop,getItem:()=>null},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},indexedDB:{open:()=>({})},setTimeout:noop,setInterval:noop,clearTimeout:noop,clearInterval:noop,requestAnimationFrame:noop,devicePixelRatio:1,matchMedia:()=>({matches:false,addEventListener:noop}),addEventListener:noop});
ctx.window=ctx;ctx.globalThis=ctx;const run=code=>vm.runInContext(code,ctx);
for(const p of ['owner','staff','care','cleaning','donations','produce','cafe','feeding','cove','soundscape','habitat-layout','paths','levels','portal-effects','playtime','grooming','intro-art','intro','petalveil-friends','community'])run(fs.readFileSync(p+'.js','utf8'));
run(fs.readFileSync('game.js','utf8'));
run(`
let checked=0,placementsChecked=0,worstOverlap=0,oversize=0,normalFoot=0;
for(const type of Object.keys(SPECIES)){
 for(const zone of ['woodland','petalveil','ocean']){
  if(zone==='ocean'&&!OCEAN_TYPES.includes(type))continue;if(zone==='petalveil'&&!SPECIES[type].magical)continue;
  for(let level=1;level<=5;level++){const o=createObj('habitat',type,0,0,{zone,level,plotLevel:level});const [key,index]=habitatImageRef(o);assert(SanctuaryHabitatLayout.isCalibrated(key,index),type+':'+key+':'+index);checked++;
   const [fw,fh]=footprint(o),scale=(fw+fh)/4,rect=NEW_ATLASES[key]?.rects?.[index]||[0,0,500,400],{width,height}=SanctuaryHabitatLayout.dimensions(rect,225*scale,172*scale);
   if(zone==='ocean')continue;
   const count=capacity(o);
   const residents=Array.from({length:count},(_,i)=>{const baby=i===count-1,p={type,color:0,sex:i%2?'F':'M',baby,adultAt:0,parents:baby?['a','b']:null};const [k,j]=animalRef(petSprite(p));let r=NEW_ATLASES[k]?.rects?.[j]||[0,0,1,1];const size=animalWorldSize(p,baby),d=SanctuaryHabitatLayout.dimensions(r,size,size);return {id:''+i,baby,...d}});
   for(const rot of [0,1]){
    const plan=SanctuaryHabitatLayout.safePlan({key,index,width,height,rot,residents});assert.equal(plan.length,count);
    assert.equal(SanctuaryHabitatLayout.safePlan({key,index,width,height,rot,residents}),plan);
    for(let i=0;i<count;i++){
     const r=residents[i],q=plan[i],orig=SanctuaryHabitatLayout.groundRegions(key,index);assert(orig.includes(q.box.region));if(q.box.deficit>0)oversize++;else normalFoot++;
     const [a,b,c,d]=q.box.region;
     for(let phase=0;phase<8;phase++){
      const p=SanctuaryHabitatLayout.safePosition({plan:q,width,height,centerX:0,baseY:height,rot,spriteHeight:r.height,driftX:Math.sin(phase)*12,driftY:Math.cos(phase)*8,lift:0});
      assert(Number.isFinite(p.x)&&Number.isFinite(p.y));assert(p.groundX>=a-1e-9&&p.groundX<=c+1e-9&&p.groundY>=b-1e-9&&p.groundY<=d+1e-9,type+'/'+key);
      assert(Math.abs((rot?-p.x:p.x)/width+.5-p.groundX)<1e-8);
      if(q.box.deficit===0){let halfX=(q.mode==='swim'?r.width*.5:r.width*.38)/width;let halfY=(q.mode==='swim'?r.height*.5:Math.min(r.height*.09,r.width*.12))/height;assert(p.groundX-halfX>=a-1e-8&&p.groundX+halfX<=c+1e-8&&p.groundY-halfY>=b-1e-8&&p.groundY+halfY<=d+1e-8);}
      placementsChecked++;
     }
    }
   }
  }
 }
}
console.log({routes:checked,animatedPositions:placementsChecked,normalFoot,oversize});
assert.equal(oversize,0,'Every current adult and baby baseline profile must fit a clear area.');
const o=createObj('habitat','husky',0,0,{level:4,plotLevel:4});const [fw,fh]=footprint(o);const scale=(fw+fh)/4,room=SanctuaryHabitatLayout.dimensions(NEW_ATLASES.huskyHab.rects[3],225*scale,172*scale);
const residents=[{id:'adult1',width:66,height:91,baby:false},{id:'adult2',width:67,height:91,baby:false},{id:'baby',width:50,height:45,baby:true}];
for(const rot of [0,1]){
 const plan=SanctuaryHabitatLayout.safePlan({key:'huskyHab',index:3,...room,rot,residents});
 for(let i=0;i<plan.length;i++){
  const q=plan[i],p=SanctuaryHabitatLayout.safePosition({plan:q,...room,rot,centerX:0,baseY:room.height,spriteHeight:residents[i].height,driftX:-3});
  assert(p.groundX>=.33&&p.groundX<=.82);
  assert(!(p.groundX<.33&&p.groundY>.48),'never on the stream');
  assert(!(p.groundX>.59&&p.groundX<.69&&p.groundY>.61&&p.groundY<.70),'never on the log steps');
 }
}
// The artwork and scale upgrade must not move or resize existing plots.
const lionAdult={type:'lion',color:0,sex:'M',adultAt:0},lioness={...lionAdult,sex:'F'};
assert.equal(animalWorldSize(lionAdult,false),330);
assert.equal(animalWorldSize(lioness,false),330*.94);
assert.equal(animalWorldSize(lionAdult,true),135);
assert.equal(NEW_ATLASES.lionFamily.file,'lion-family-natural.webp');
assert.equal(atlasSources.get('lionFamily').src,'assets/lion-family-natural.webp');
const lionSpriteIds=new Set();
for(const color of [0,1])for(const sex of ['M','F'])for(const baby of [false,true]){
 const [key,index]=animalRef(petSprite({...lionAdult,color,sex,baby,adultAt:baby?Date.now()+60000:0,parents:baby?['a','b']:null}));
 assert.equal(key,'lionFamily');assert.equal(index,color*3+(baby?2:sex==='F'?1:0));lionSpriteIds.add(index);
}
assert.equal(lionSpriteIds.size,6);
const lionRects=[];
for(let level=1;level<=5;level++){
 const o=createObj('habitat','lion',3,7,{level,plotLevel:level,scaleLayout:SCALE_LAYOUT_VERSION});
 const side=Math.ceil(260*[4.8,5.5,6.3,7.05,7.8][level-1]/108);
 assert.deepEqual(footprint(o),[side,side]);
 const [key,index]=habitatImageRef(o);lionRects.push(key+':'+index);
 assert.equal(key,level===5?'lionSavannaB':'lionSavannaA');
 assert(habitatArt('lion',level,'woodland').includes(NEW_ATLASES[key].file));
 assert.equal(atlasSources.get(key).src,'assets/'+NEW_ATLASES[key].file);
 const room=SanctuaryHabitatLayout.dimensions(NEW_ATLASES[key].rects[index],225*side/2,172*side/2);
 for(let color=0;color<2;color++)for(const group of ['family','adults','males']){
  const residents=Array.from({length:capacity(o)},(_,i)=>{
   const baby=group==='family'&&i===capacity(o)-1,p={...lionAdult,color,sex:group==='males'?'M':i%2?'F':'M',baby,adultAt:baby?Date.now()+60000:0,parents:baby?['a','b']:null};
   const [k,j]=animalRef(petSprite(p)),size=animalWorldSize(p,baby);
   return {id:String(i),baby,...SanctuaryHabitatLayout.dimensions(NEW_ATLASES[k].rects[j],size,size)};
  });
  for(const rot of [0,1]){
   const plan=SanctuaryHabitatLayout.safePlan({key,index,...room,rot,residents});
   assert(plan.every(q=>q.box.deficit===0),'whole pride fits at level '+level);
   let worst=0;
   for(let i=0;i<plan.length;i++)for(let j=0;j<i;j++){
    const a=plan[i],b=plan[j],ox=Math.max(0,Math.min(a.px+a.w/2,b.px+b.w/2)-Math.max(a.px-a.w/2,b.px-b.w/2)),oy=Math.max(0,Math.min(a.py,b.py)-Math.max(a.py-a.h,b.py-b.h));
    worst=Math.max(worst,ox*oy/Math.min(a.w*a.h,b.w*b.h));
   }
   assert(worst<(group==='males'?.25:.18),'Lion pride should not crowd each other at level '+level);
  }
 }
}
assert.equal(new Set(lionRects).size,5);
console.log('PASS: every current habitat has a clearance map; cached plans, full-foot support, rotation, swimming, animation, husky regression and all lion coats, ages and five savannah tiers at capacity.');
`);
