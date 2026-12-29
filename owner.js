/* Original softly rendered doll sprites, layered and tinted at runtime.
   Hair, eyes, clothing, and skin stay independent; the head and limbs never morph.
   The same assembled still sprite is used in the wardrobe and on the map. */
const OwnerAvatar=(()=>{
 const HAIR={Rose:['#e6a0b4','#ffdae1','#b76c87'],Blonde:['#d8b365','#fff0ba','#9c753f'],Chocolate:['#8b5c42','#cb9b6d','#503428'],Silver:['#b2b5c5','#edf1fb','#74768b'],Lavender:['#b29acf','#e5d7f9','#7862a4'],Black:['#4a414f','#87808e','#2b2633'],Ginger:['#bb633b','#f4bb79','#823f30'],Mint:['#8bbca7','#d4eed7','#507c71'],Auburn:['#9b4e51','#e19b8c','#61343d']};
 const EYES={Blue:'#559ac9',Green:'#69a27c',Brown:'#a26a41',Hazel:'#9eae69',Grey:'#8d9cb3',Violet:'#9b78be',Amber:'#d3a34b',Pink:'#cc7c9e'};
 const SKIN={'Porcelain':['#f9e6d7','#fff4e8','#e6b7a4'],'Peach':['#f2c9ad','#ffe2c6','#cf987d'],'Warm tan':['#d9a47d','#f3c59f','#ae795a'],'Golden':['#b98455','#deae7c','#915a3d'],'Deep':['#8b5942','#bb8966','#603b33'],'Rich deep':['#684435','#9d6f55','#482f2b']};
 const STYLES=['Long waves','Soft bob','Twin tails','High bun','Side braid','Pixie cut','Ponytail','Fringed bob','Side part','Tousled crop','Short curls','Swept undercut'];
 const OUTFITS=['Cottagecore','Gardener','Sakura fairy','Sweet lolita','Gothic','Cosy casual','Explorer','Vintage','Hoodie & trousers','Cardigan & chinos','Utility jacket','Sweater & jeans'];
 const COLOURS={Signature:null,'Petal pink':'#d98fa8','Lavender':'#aa93c5','Sage':'#84a98a','Sky blue':'#87aecf','Cream':'#d9ba8c','Caramel':'#af7853','Midnight':'#57516d'};
 const DEFAULT={hair:'Rose',eyes:'Blue',style:'Long waves',outfit:'Cottagecore',skin:'Porcelain',colour:'Signature',presentation:'Feminine'};
 const MASC_STYLES=['Side part','Tousled crop','Short curls','Swept undercut','Pixie cut'];
 const MASC_OUTFITS=['Hoodie & trousers','Cardigan & chinos','Utility jacket','Sweater & jeans','Gardener','Explorer'];
 const prioritize=(all,preferred)=>[...preferred,...all.filter(x=>!preferred.includes(x))];
 function choices(field,presentation){const isMasc=presentation==='Masculine';return field==='style'?(isMasc?prioritize(STYLES,MASC_STYLES):STYLES):isMasc?prioritize(OUTFITS,MASC_OUTFITS):OUTFITS}
 function preset(look,presentation){if(!['Feminine','Masculine'].includes(presentation))return normalise(look);return normalise({...look,presentation,style:presentation==='Masculine'?'Side part':'Long waves',outfit:presentation==='Masculine'?'Hoodie & trousers':'Cottagecore'})}
 function normalise(s){s=s||{};return {hair:Object.hasOwn(HAIR,s.hair)?s.hair:DEFAULT.hair,eyes:Object.hasOwn(EYES,s.eyes)?s.eyes:DEFAULT.eyes,style:STYLES.includes(s.style)?s.style:DEFAULT.style,outfit:OUTFITS.includes(s.outfit)?s.outfit:DEFAULT.outfit,skin:Object.hasOwn(SKIN,s.skin)?s.skin:DEFAULT.skin,colour:Object.hasOwn(COLOURS,s.colour)?s.colour:DEFAULT.colour,presentation:s.presentation==='Masculine'?'Masculine':'Feminine'}}
 // Pixel bounds and chin/eye landmarks from the two original transparent atlases.
 // Each isolated head uses its face center, not the hair's outer silhouette, so
 // side braids and ponytails keep the face and neck perfectly aligned.
 const HEADS=[
  {rect:[0,5,443,436],cx:227,chin:345,eye:132},
  {rect:[443,24,881,378],cx:669,chin:363,eye:132},
  {rect:[885,43,1330,410],cx:1117,chin:360,eye:132},
  {rect:[1375,0,1730,422],cx:1556,chin:378,eye:126},
  {rect:[8,442,421,887],cx:234,chin:788,eye:133},
  {rect:[449,444,880,813],cx:670,chin:805,eye:138},
  {rect:[887,443,1330,861],cx:1076,chin:818,eye:137},
  {rect:[1330,468,1774,818],cx:1555,chin:803,eye:135},
  {rect:[8,6,435,393],cx:226,chin:361,eye:126},
  {rect:[450,6,879,393],cx:670,chin:361,eye:126},
  {rect:[893,6,1324,393],cx:1114,chin:361,eye:126},
  {rect:[1336,6,1769,393],cx:1558,chin:361,eye:126}
 ];
 // BODY bounds use the grid-cell crop and known center neck top.
 const BODIES=[
  {rect:[34,9,418,435],cx:225,neck:17,feet:427,source:[5,.36,.57]},
  {rect:[481,9,856,437],cx:666,neck:17,feet:429,source:[47,.28,.42]},
  {rect:[920,8,1291,436],cx:1106,neck:32,feet:428,source:[322,.29,.68]},
  {rect:[1364,10,1736,436],cx:1553,neck:17,feet:428,source:[294,.24,.62]},
  {rect:[30,453,420,878],cx:225,neck:461,feet:870,source:[335,.33,.34]},
  {rect:[474,453,862,879],cx:669,neck:461,feet:872,source:[217,.17,.65]},
  {rect:[914,450,1296,879],cx:1108,neck:458,feet:872,source:[27,.38,.46]},
  {rect:[1363,453,1735,879],cx:1553,neck:461,feet:871,source:[10,.38,.61]},
  {rect:[20,441,426,882],cx:222,neck:451,feet:873,source:[60,.14,.43]},
  {rect:[464,441,870,882],cx:665,neck:449,feet:872,source:[222,.16,.57]},
  {rect:[906,441,1313,882],cx:1109,neck:449,feet:873,source:[30,.35,.52]},
  {rect:[1350,441,1759,882],cx:1553,neck:451,feet:873,source:[339,.22,.55]}
 ];
 const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
 function hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,l=(mx+mn)/2;let h=0,s=0;if(d){s=d/(1-Math.abs(2*l-1));if(mx===r)h=((g-b)/d+6)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60}return [h,s,l]}
 function hexHSL(hex){return hsl(...[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)))}
 function rgb(h,s,l){h=((h%360)+360)%360;s=clamp(s);l=clamp(l);const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2;let v=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return v.map(a=>Math.round((a+m)*255))}
 function wrapHue(h){return ((h+180)%360+360)%360-180}
 // Preserve light and shadow from the rendered illustration, not a flat overlay.
 function remap(h,s,l,from,to,weight=1){
  const [fh,fs,fl]=from,[th,ts,tl]=to,dh=wrapHue(h-fh);
  const L=l<=fl?l*(tl/Math.max(.08,fl)):tl+(l-fl)*(1-tl)/Math.max(.08,1-fl);
  return rgb(th+clamp(dh,-24,24)*.35,clamp(ts+(s-fs)*.38,0,.93),clamp(L,0,1)).map((a,i)=>a);
 }
 // Art is stored intact as generated, and these crops are composited only for
 // the game. A connected-alpha flood rejects tiny disconnected atlas fragments.
 const baseParts=new Map(),headCache=new Map(),bodyCache=new Map(),spriteCache=new Map(),pending=new Map();
 function cacheSet(map,key,value,limit){map.set(key,value);while(map.size>limit)map.delete(map.keys().next().value);return value}
 const headImage=new Image(),bodyImage=new Image(),mascImage=new Image();let loaded=0,ready=false,failed=false;
 function done(){loaded++;if(loaded===3){ready=true;for(const [canvas,[look,head]] of pending){if(canvas.isConnected)preview(canvas,look,head)}pending.clear()}}
 function fail(){failed=true;for(const [canvas] of pending)if(canvas.isConnected){const g=canvas.getContext('2d');g.clearRect(0,0,canvas.width,canvas.height);g.fillStyle='#96576c';g.textAlign='center';g.font='13px sans-serif';g.fillText('Art could not load',canvas.width/2,canvas.height/2)}pending.clear()}
 headImage.onload=done;bodyImage.onload=done;mascImage.onload=done;headImage.onerror=fail;bodyImage.onerror=fail;mascImage.onerror=fail;headImage.src='assets/owner-heads.png';bodyImage.src='assets/owner-outfits.png';mascImage.src='assets/owner-masculine.png';
 function sourcePart(kind,index){
  const key=kind+index;if(baseParts.has(key))return baseParts.get(key);
  const meta=(kind==='head'?HEADS:BODIES)[index],image=index>=8?mascImage:(kind==='head'?headImage:bodyImage),[x0,y0,x1,y1]=meta.rect,w=x1-x0,h=y1-y0;
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(image,x0,y0,w,h,0,0,w,h);
  const frame=g.getImageData(0,0,w,h),d=frame.data,N=w*h,mask=new Uint8Array(N),queue=new Int32Array(N);let tip=0,end=0;
  let sx=Math.round(meta.cx-x0),sy=Math.round((kind==='head'?meta.chin-96:meta.neck+160)-y0),seed=clamp(sy,0,h-1)*w+clamp(sx,0,w-1);
  if(d[seed*4+3]<35){seed=0;while(seed<N&&d[seed*4+3]<200)seed++}
  const visit=p=>{if(p>=0&&p<N&&!mask[p]&&d[p*4+3]>34){mask[p]=1;queue[end++]=p}};
  if(seed<N)visit(seed);
  while(tip<end){let i=queue[tip++];if(i%w)visit(i-1);if(i%w<w-1)visit(i+1);if(i>=w)visit(i-w);if(i+w<N)visit(i+w)}
  for(let i=0;i<N;i++){let a=d[i*4+3];if(!a)continue;
   // retain the soft antialias of the main cutout, but remove background speckles
   let connected=mask[i]||i%w&&mask[i-1]||i%w<w-1&&mask[i+1]||i>=w&&mask[i-w]||i+w<N&&mask[i+w];
   d[i*4+3]=connected?Math.round(clamp((a-7)/245)*255):0;
  }
  // A separate per-pixel feature tag allows us to tint only the appropriate
  // part, protecting skin, pupil highlights, lace, shoes, and other details.
  const feature=new Uint8Array(N),cx=meta.cx-x0,chin=(meta.chin||0)-y0;
  for(let i=0;i<N;i++){let p=i*4;if(d[p+3]<10)continue;const [H,S,L]=hsl(d[p],d[p+1],d[p+2]);let x=i%w,y=Math.floor(i/w);
   if(kind==='head'){
    const faceY=chin-104, dx=(x-cx)/126,dy=(y-faceY)/128,inside=dx*dx+dy*dy<1.13;
    if(H>130&&H<210&&S>.075&&L>.08&&y>chin-152&&y<chin-49&&Math.abs(x-cx)<122){feature[i]=2;continue}
    // Smooth warm peach skin lies inside the face. Hair is distinctly rose,
    // including its dark curls; its tint must not bleed onto the cheeks.
    const warm=H>9&&H<55&&S>.16&&L>.31;
    const cheek=inside&&y>chin-68&&y<chin-4&&H>4&&H<35&&S>.22&&L>.48;
    if((inside&&warm||cheek)&&y<chin+3){feature[i]=3;continue}
    if((H>=326||H<=10)&&S>.12&&L>.13){feature[i]=1;continue}
    // Warm brows take hair colour only if above the eye line.
    if(inside&&H>6&&H<35&&S>.22&&L<.54&&y<chin-122&&y>chin-190)feature[i]=1;
   }else{
    const ny=(y+y0-meta.neck)/(meta.feet-meta.neck),nx=(x+x0-meta.cx)/w;
    const warm=H>9&&H<38&&S>.27&&L>.40;
    const skinZone=(Math.abs(nx)<.085&&ny<.10)||(Math.abs(nx)>.27&&ny>.30&&ny<.53)||(Math.abs(nx)<.24&&ny>.715&&ny<.84);
    if(skinZone&&warm){feature[i]=3;continue}
    const hue=(a,b)=>H>=a&&H<=b,pink=H>=330||H<=15;
    // Each outfit's main fabric uses its own colour family. Pale lace, boots,
    // metallic details and highlights are not tinted with the dress fabric.
    let match=false;
    switch(index){
     case 0:match=pink&&S>.20&&L<.86;break;
     case 1:match=hue(34,85)&&S>.12&&L<.69&&ny<.80;break;
     case 2:match=(pink||hue(264,330))&&S>.14&&L<.88;break;
     case 3:match=hue(260,346)&&S>.09&&L<.88;break;
     case 4:match=(H>=283||H<=2)&&S>.11&&L<.74;break;
     case 5:match=ny<.54&&((hue(175,315)&&S>.045)||(S<.14&&L<.86&&L>.24));break;
     case 6:match=hue(12,44)&&S>.20&&L<.74&&ny>.15&&ny<.79;break;
     case 7:match=pink&&S>.17&&L<.82;break;
     case 8:match=hue(42,165)&&S>.075&&L<.79&&ny<.60;break;
     case 9:match=hue(175,260)&&S>.065&&L<.85&&ny<.60;break;
     case 10:match=hue(18,60)&&S>.12&&L<.84&&ny<.57;break;
     case 11:match=(pink||hue(260,345))&&S>.065&&L<.86&&ny<.60;break;
    }
    if(match)feature[i]=4;
   }
  }
  const part={data:d,feature,w,h,meta};baseParts.set(key,part);return part;
 }
 function tintPart(kind,index,look){
  const head=kind==='head',cache=head?headCache:bodyCache,key=head?[index,look.hair,look.eyes,look.skin].join('|'):[index,look.outfit,look.colour,look.skin].join('|');
  if(cache.has(key)){const c=cache.get(key);cache.delete(key);cache.set(key,c);return c}
  const p=sourcePart(kind,index),c=document.createElement('canvas');c.width=p.w;c.height=p.h;const g=c.getContext('2d'),frame=g.createImageData(p.w,p.h),d=frame.data;d.set(p.data);
  const mappings={
   1:look.hair==='Rose'?null:[[355,.37,.60],hexHSL(HAIR[look.hair][0])],
   2:[[165,.28,.36],hexHSL(EYES[look.eyes])],
   3:look.skin==='Porcelain'?null:[[22,.64,.80],hexHSL(SKIN[look.skin][0])],
   4:look.colour==='Signature'?null:[p.meta.source||[5,.36,.60],hexHSL(COLOURS[look.colour])]
  };
  for(let i=0;i<p.feature.length;i++){const tag=p.feature[i],m=mappings[tag];if(!m)continue;const q=i*4,[H,S,L]=hsl(d[q],d[q+1],d[q+2]);let color=remap(H,S,L,...m);
   // blend the eyes' original dark irises/pupil edge; retain true white glints.
   let weight=tag===2?clamp(S/.24,.40,1):1;
   if(tag===1&&S<.20)weight=clamp((S-.10)/.10);
   if(tag===3){weight=clamp((L-.27)/.16);if(H<12)weight*=.88}
   if(tag===4&&S<.14)weight=.72;
   for(let k=0;k<3;k++)d[q+k]=Math.round(d[q+k]*(1-weight)+color[k]*weight);
  }
  g.putImageData(frame,0,0);return cacheSet(cache,key,c,14);
 }
 function headPart(look){let index=STYLES.indexOf(look.style),c=tintPart('head',index,look);return {c,meta:HEADS[index]}}
 function spriteFor(look){
  const key=JSON.stringify(look);if(spriteCache.has(key)){const c=spriteCache.get(key);spriteCache.delete(key);spriteCache.set(key,c);return c}
  const hi=STYLES.indexOf(look.style),bi=OUTFITS.indexOf(look.outfit),hm=HEADS[hi],bm=BODIES[bi],head=tintPart('head',hi,look),body=tintPart('body',bi,look);
  const c=document.createElement('canvas');c.width=520;c.height=550;const g=c.getContext('2d');
  const hs=.84*(132/hm.eye),bs=169/(bm.feet-bm.neck),bodyTop=539-169,chinY=bodyTop+5;
  const bx=260-(bm.cx-bm.rect[0])*bs,by=bodyTop-(bm.neck-bm.rect[1])*bs,hx=260-(hm.cx-hm.rect[0])*hs,hy=chinY-(hm.chin-hm.rect[1])*hs;
  // Behind-the-neck hair stays behind the dress; only soft front locks overlap
  // it naturally at the sides. The neck joins under the chin, no visible gap.
  g.imageSmoothingQuality='high';g.drawImage(head,hx,hy,head.width*hs,head.height*hs);g.drawImage(body,bx,by,body.width*bs,body.height*bs);
  const clipTop=Math.max(0,hy),clipBottom=chinY+1;
  g.save();g.beginPath();g.rect(0,clipTop,c.width,clipBottom-clipTop);g.clip();g.drawImage(head,hx,hy,head.width*hs,head.height*hs);g.restore();
  // Crop only the empty canvas margins to center the whole doll consistently.
  const b=g.getImageData(0,0,c.width,c.height).data;let l=c.width,r=0,t=c.height,bot=0;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(b[(y*c.width+x)*4+3]>25){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);bot=Math.max(bot,y)}
  if(r>l&&bot>t){const cropped=document.createElement('canvas');let left=Math.max(0,l-3),top=Math.max(0,t-3);cropped.width=Math.min(c.width,r+4)-left;cropped.height=Math.min(c.height,bot+4)-top;cropped.getContext('2d').drawImage(c,left,top,cropped.width,cropped.height,0,0,cropped.width,cropped.height);return cacheSet(spriteCache,key,cropped,30)}
  return cacheSet(spriteCache,key,c,30);
 }
 function draw(g,look,x,y,height,step=0,walking=false,flip=false){
  if(!ready||failed)return false;const c=spriteFor(normalise(look)),w=height*c.width/c.height;
  // A gentle whole-sprite float only, like Kanna. No moving facial features or
  // swinging limbs, and never modify the sprite's aspect ratio.
  const bob=walking?Math.abs(Math.sin(step*.65))*1.9:0;g.save();g.translate(x,y-bob);if(flip)g.scale(-1,1);g.drawImage(c,-w/2,-height,w,height);g.restore();return true;
 }
 function preview(canvas,look,head=false){
  const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;g.clearRect(0,0,w,h);if(!ready){if(!failed)pending.set(canvas,[normalise(look),head]);return}
  const l=normalise(look),c=head?headPart(l).c:spriteFor(l),pad=head?5:10,scale=Math.min((w-pad*2)/c.width,(h-pad*2)/c.height);g.imageSmoothingQuality='high';g.drawImage(c,(w-c.width*scale)/2,(h-c.height*scale)/2,c.width*scale,c.height*scale);
 }
 return {HAIR,EYES,SKIN,STYLES,OUTFITS,COLOURS,DEFAULT,normalise,choices,preset,preview,draw};
})();
