/* Floor art is painted on a flat unit square, projected onto an exact isometric
   diamond, and cached. The same material is used by the map and shop. */
const SanctuaryPaths=(()=>{
 const styles={
  path:{name:'Sandstone path',cost:8,art:-1,base:'#d8bd83'},
  rosePetalPath:{name:'Rose petal path',cost:10,art:-1,zone:'woodland',base:'#ead2bd'},
  mossCobblePath:{name:'Mossy cobblestone path',cost:12,art:-1,zone:'woodland',base:'#8b976f'},
  honeywoodPath:{name:'Honeywood boardwalk',cost:13,art:-1,zone:'woodland',base:'#a9794e'},
  crystalPath:{name:'Aurora crystal path',cost:20,art:-1,zone:'petalveil',base:'#a890c5',glow:'#c0efff'},
  moonstonePath:{name:'Moonstone stepping path',cost:15,art:-1,zone:'petalveil',base:'#918ba9',glow:'#dfdfff'},
  seashellPath:{name:'Seashell pathway',cost:14,art:-1,zone:'ocean',base:'#d5c6a6'},
  starlightPath:{name:'Starlight pearl path',cost:17,art:-1,zone:'petalveil',base:'#a992bf',glow:'#ffdcfc'}
 };
 const isPath=t=>typeof t==='string'&&Object.prototype.hasOwnProperty.call(styles,t);
 const caches=new Map(),previews=new Map();
 const noise=(s,n)=>{let t=Math.sin(s*84.17+n*42.389)*43758.5453;return t-Math.floor(t)};
 function paint(g,type,seed=0){
  const r=n=>noise(seed+1,n),pick=(arr,n)=>arr[Math.floor(r(n)*arr.length)];
  function poly(pts,fill,stroke,width=.012){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}}
  function oval(x,y,w,h,c,angle=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,angle,0,Math.PI*2);g.fill()}
  function grad(x,y,w,h,a,b){const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,a);q.addColorStop(1,b);return q}
  function rounded(x,y,w,h,rad,fill,stroke){g.beginPath();g.roundRect(x,y,w,h,rad);g.fillStyle=fill;g.fill();if(stroke){g.strokeStyle=stroke;g.lineWidth=.011;g.stroke()}}
  function sparkle(x,y,s,c){poly([[x,y-s],[x+s*.17,y-s*.17],[x+s,y],[x+s*.17,y+s*.17],[x,y+s],[x-s*.17,y+s*.17],[x-s,y],[x-s*.17,y-s*.17]],c)}
  function grain(n,c){for(let i=0;i<n;i++)oval(r(i+210),r(i+410),.008+r(i+590)*.013,.004+r(i+790)*.007,c,r(i+990)*3)}
  g.fillStyle=styles[type].base;g.fillRect(0,0,1,1);g.save();g.beginPath();g.rect(0,0,1,1);g.clip();
  if(type==='path'){
   for(let i=0;i<6;i++)oval(.15+r(i+20)*.7,.15+r(i+40)*.7,.07+r(i+6)*.045,.045,i%2?'#ecd5a2':'#cab383',-.25);
  }else if(type==='rosePetalPath'){
   g.fillStyle=grad(0,0,1,1,'#f2dfcb','#dfbdaf');g.fillRect(0,0,1,1);grain(34,'#b68b7940');
   // Fine, pale paving with individual curved, two-tone fallen petals.
   for(let i=0;i<15;i++){const x=.035+r(i+2)*.93,y=.035+r(i+69)*.93,s=.046+r(i+123)*.029;g.save();g.translate(x,y);g.rotate(r(i+78)*Math.PI*2);g.fillStyle='#a4586d35';g.beginPath();g.ellipse(.008,.018,s,s*.5,0,0,7);g.fill();g.beginPath();g.moveTo(-s,0);g.bezierCurveTo(-s*.4,-s*.85,s*.85,-s*.9,s*.9,-s*.16);g.bezierCurveTo(s*1.1,s*.6,-s*.15,s*.86,-s,0);g.fillStyle=grad(-s,-s,s*2,s*2,pick(['#ffe1e9','#f9b5cd','#ffd0d9','#f2a5b9'],i+87),pick(['#e18caa','#d86e92','#e89ab1'],i+109));g.fill();g.beginPath();g.moveTo(-s*.77,0);g.quadraticCurveTo(-s*.1,-s*.47,s*.35,-s*.47);g.strokeStyle='#fff2ebad';g.lineWidth=.009;g.stroke();g.restore()}
  }else if(type==='mossCobblePath'){
   grain(48,'#6e835254');
   for(let row=0;row<4;row++){for(let col=-1;col<4;col++){const i=row*5+col+1,x=col*.33+(row%2)*.165+.014,y=row*.25+.014,w=.30,h=.222;rounded(x+.009,y+.016,w,h,.053,'#647857');let a=pick(['#ded5c1','#bfc8ad','#d7d3bb','#c5c0ab'],i+15),b=pick(['#a3a38b','#aaa68e','#a1ac94'],i+31);rounded(x,y,w,h,.053,grad(x,y,w,h,a,b),'#8b9176');g.strokeStyle='#f0e8d273';g.lineWidth=.012;g.beginPath();g.moveTo(x+.05,y+.025);g.lineTo(x+w-.06,y+.025);g.stroke()}}
   for(let i=0;i<24;i++)oval(r(i+15),r(i+79),.018+r(i+32)*.025,.013,pick(['#7c9b59','#9ab776','#617d4e'],i+49));
  }else if(type==='honeywoodPath'){
   for(let i=0;i<5;i++){let y=i*.2;g.fillStyle=grad(0,y,0,.2,pick(['#edc48d','#e8ba7d','#eac18a'],i),pick(['#bd8b58','#ce9b65','#d4a36c'],i+18));g.fillRect(0,y+.01,1,.18);g.fillStyle='#8e633e';g.fillRect(0,y+.188,1,.012);g.fillStyle='#ffe1a9a0';g.fillRect(0,y+.016,1,.012);for(let j=0;j<4;j++){let yy=y+.045+r(i*8+j+35)*.1;g.strokeStyle='#96663e45';g.lineWidth=.008;g.beginPath();g.moveTo(.05,yy);g.bezierCurveTo(.3,yy-.017,.55,yy+.025,.95,yy-.004);g.stroke()}for(let x of [.07,.93]){oval(x,y+.1,.017,.017,'#916641');oval(x-.003,y+.095,.009,.009,'#e7bf88')}}
  }else if(type==='seashellPath'){
   // Warm sandy pavers, fan-shaped scallops, tiny pearls and sea-glass accents.
   g.fillStyle=grad(0,0,1,1,'#f2dfbd','#c7bca2');g.fillRect(0,0,1,1);grain(60,'#b2947265');
   const shells=[['#fff3df','#d9a99a'],['#f9d1d7','#c8879b'],['#e9e4fb','#aaa3cc'],['#fff1c7','#c6a482']];
   for(let row=0;row<3;row++)for(let col=0;col<3;col++){
    let i=row*3+col,x=(col+.5)/3+(r(i+20)-.5)*.035,y=(row+.5)/3+(r(i+32)-.5)*.035,k=pick(shells,i+51),a=r(i+70)*Math.PI*2;
    g.save();g.translate(x,y);g.rotate(a);const z=.12+r(i+90)*.02;g.scale(z,z);
    oval(.025,.075,.97,.70,'#9a785045');g.beginPath();g.moveTo(-.20,.74);g.bezierCurveTo(-.44,.58,-1.24,-.28,-.92,-.69);g.bezierCurveTo(-.63,-1.09,-.22,-.83,0,-.97);g.bezierCurveTo(.24,-.83,.67,-1.06,.92,-.69);g.bezierCurveTo(1.24,-.28,.44,.58,.20,.74);g.closePath();
    g.fillStyle=grad(-.4,-.9,.8,1.7,k[0],k[1]);g.fill();g.strokeStyle=k[1];g.lineWidth=.045;g.stroke();
    for(let j=-3;j<=3;j++){g.beginPath();g.moveTo(j*.06,.65);g.quadraticCurveTo(j*.19,-.1,j*.255,-.65+Math.abs(j)*.08);g.lineWidth=.055;g.strokeStyle='#a87c765c';g.stroke();g.translate(.04,0);g.strokeStyle='#fffef4b5';g.stroke();g.translate(-.04,0)}
    rounded(-.28,.60,.56,.19,.08,k[0],k[1]);g.restore();
   }
   for(let i=0;i<8;i++){let x=(i%3+.02)/3+.12,y=(Math.floor(i/3)+.02)/3+.02;oval(x,y,.022,.022,'#b39d8d');oval(x-.004,y-.004,.020,.020,grad(x-.02,y-.02,.04,.04,'#fffdf5','#d1badb'))}
  }else if(type==='crystalPath'){
   // Faceted opal tessellation: four tonal facets for every crystalline paver.
   g.fillStyle=grad(0,0,1,1,'#b9a2d1','#8b7eb6');g.fillRect(0,0,1,1);
   const palettes=[['#d5fcff','#a8dce8','#92b9e1','#e5faff'],['#f9d9ff','#deb4e8','#b897d8','#f4ebff'],['#bdeaf2','#a7d5df','#91b4d4','#e6fbf1'],['#ffd7ee','#e8b9d7','#c1a4d5','#fff2f4']];
   for(let row=0;row<3;row++)for(let col=0;col<3;col++){let i=row*3+col,x=col/3+.012,y=row/3+.012,w=.309,h=.309,k=pick(palettes,i+6);let A=[x+.036,y],B=[x+w-.014,y+.018],C=[x+w,y+h-.036],D=[x+.018,y+h],M=[x+w*(.37+.24*r(i+21)),y+h*(.35+.28*r(i+49))];poly([A,B,C,D],k[1],'#7e76ad',.018);poly([A,B,M],k[0]);poly([B,C,M],k[1]);poly([C,D,M],k[2]);poly([D,A,M],k[3]);g.strokeStyle='#fff8ff9c';g.lineWidth=.012;g.beginPath();g.moveTo(...D);g.lineTo(...A);g.lineTo(...B);g.stroke();if(i%3===seed%3)sparkle(M[0],M[1],.068,'#fffaffcc')}
  }else if(type==='moonstonePath'){
   g.fillStyle=grad(0,0,1,1,'#a69bc4','#8e8dae');g.fillRect(0,0,1,1);grain(30,'#d9d8fc50');
   for(let i=0;i<4;i++){let x=.25+(i%2)*.5,y=.25+Math.floor(i/2)*.5;oval(x+.015,y+.024,.202,.198,'#706d99');oval(x,y,.202,.198,grad(x-.18,y-.18,.36,.36,'#f8f1ff','#b3b9db'));oval(x-.035,y-.04,.125,.099,'#deebff90');g.beginPath();g.arc(x+.005,y-.003,.142,Math.PI*.9,Math.PI*1.6);g.lineWidth=.018;g.strokeStyle='#fffdf5c0';g.stroke();if(i===seed%4)sparkle(x+.055,y-.065,.048,'#fffefd')}
  }else if(type==='starlightPath'){
   g.fillStyle=grad(0,0,1,1,'#d3b5df','#ad90c8');g.fillRect(0,0,1,1);grain(48,'#f5dfff64');
   // Inlaid curved pearl trim and a scattering of gilded constellations.
   for(let i=0;i<5;i++){let v=.10+i*.2;for(let [x,y] of [[v,.045],[v,.955],[.045,v],[.955,v]]){oval(x,y+.007,.023,.023,'#9375af');oval(x,y,.021,.021,grad(x-.02,y-.02,.04,.04,'#fff8f3','#d2b3e0'))}}
   for(let i=0;i<9;i++){let x=.16+r(i+12)*.68,y=.16+r(i+36)*.68,s=.028+r(i+62)*.045;sparkle(x,y,s,i%2?'#ffeab6':'#fff5ff');oval(x,y,.009,.009,'#fffdf7')}
   sparkle(.5,.5,.16,'#f1d9f0a0');sparkle(.5,.5,.105,'#fff2ca');
  }
  g.restore();
 }
 function texture(type,variant=0){
  if(!isPath(type))type='path';variant=((variant%4)+4)%4;let key=type+':'+variant;if(caches.has(key))return caches.get(key);
  const c=document.createElement('canvas');c.width=228;c.height=132;const g=c.getContext('2d');
  // Map (u,v) => ((u-v)*114+114,(u+v)*66), precisely matching the terrain.
  g.setTransform(114,66,-114,66,114,0);paint(g,type,variant);caches.set(key,c);return c;
 }
 function preview(type){if(!previews.has(type))previews.set(type,texture(type,1).toDataURL('image/png'));return previews.get(type)}
 function variant(x,y){return ((x*17+y*23)%4+4)%4}
 return Object.freeze({styles,isPath,texture,preview,variant});
})();
