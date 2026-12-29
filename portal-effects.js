/* Petal Portal: all coordinates are normalized to its original 362px atlas
   cell, allowing the same animation to fit the world sprite and the panel. */
const SanctuaryPortalFX=(()=>{
 const DURATION=1550,clamp=v=>Math.max(0,Math.min(1,v));
 const ease=v=>{v=clamp(v);return v*v*(3-2*v)};
 const intensity=t=>ease(t/.13)*(1-ease((t-.73)/.27));
 const opening=g=>{g.beginPath();g.moveTo(.583,.788);g.lineTo(.585,.652);g.bezierCurveTo(.585,.588,.608,.548,.643,.548);g.bezierCurveTo(.678,.548,.700,.588,.700,.652);g.lineTo(.687,.788);g.closePath()};
 function sparkle(g,x,y,r,alpha,color='#fff9ff'){
  if(alpha<=0)return;g.save();g.globalAlpha*=alpha;g.fillStyle=color;g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x+r*.13,y-r*.13,x+r*.66,y);g.quadraticCurveTo(x+r*.13,y+r*.13,x,y+r);g.quadraticCurveTo(x-r*.13,y+r*.13,x-r*.66,y);g.quadraticCurveTo(x-r*.13,y-r*.13,x,y-r);g.fill();g.restore();
 }
 function behind(g,t,quiet=false){
  if(t<=0||t>=1)return;const a=intensity(t);if(a<=0)return;let phase=quiet?.52:ease(t);
  g.save();opening(g);g.clip();g.globalAlpha*=a;
  // Galaxy depth: dark plum at the rim, lavender and teal at the moving core.
  const cx=.603+.078*phase,cy=.726-.12*phase;
  const nebula=g.createRadialGradient(cx,cy,.006,.643,.671,.135);
  nebula.addColorStop(0,'#f5d8ff');nebula.addColorStop(.18,'#c3a2f3');nebula.addColorStop(.43,'#7553a7');nebula.addColorStop(.76,'#35265d');nebula.addColorStop(1,'#1a234b');g.fillStyle=nebula;g.fillRect(.56,.53,.17,.28);
  g.globalCompositeOperation='screen';
  const haze=g.createRadialGradient(.653,.687,.006,.653,.687,.105);haze.addColorStop(0,'rgba(135,212,248,.64)');haze.addColorStop(.55,'rgba(104,160,234,.24)');haze.addColorStop(1,'transparent');g.fillStyle=haze;g.fillRect(.55,.54,.19,.26);
  // A gently curved diagonal ribbon sweeps from foot to crown.
  const sweep=.785-.26*phase;
  const strand=(offset,width,color,opacity)=>{g.save();g.globalAlpha*=opacity;g.strokeStyle=color;g.lineCap='round';g.lineWidth=width;g.beginPath();g.moveTo(.55,sweep+.052+offset);g.bezierCurveTo(.602,sweep-.015+offset,.671,sweep+.052+offset,.739,sweep-.069+offset);g.stroke();g.restore()};
  strand(.016,.046,'#966de5',.32);strand(.003,.022,'#98d8ff',.55);strand(-.002,.010,'#ffd6fa',.82);strand(-.006,.003,'#fff9ff',.95);
  // Fine, deterministic stars; they drift diagonally with the galaxy ribbon.
  for(let i=0;i<26;i++){
   const seed=(i*37%29)/29,seed2=(i*17%31)/31;
   let x=.585+((seed+phase*.28)%1)*.115,y=.55+((seed2+1-phase*.31)%1)*.235;
   const twinkle=.48+.42*Math.sin(i*2.31+(quiet?0:t*9));
   g.save();g.globalAlpha*=Math.max(.1,twinkle);g.fillStyle=i%3===0?'#b7efff':'#fff3f9';g.beginPath();g.arc(x,y,i%7===0?.0031:.0016,0,Math.PI*2);g.fill();g.restore();
   if(i%7===0)sparkle(g,x,y,.007,Math.max(.15,twinkle),'#fff8ff');
  }
  for(let i=0;i<4;i++){const x=.609+i*.021+.004*Math.sin(phase*5+i),y=.593+(i*3%4)*.043;const twinkle=.55+.35*Math.sin(t*7+i*1.9);sparkle(g,x,y,.010+(i%2)*.003,twinkle,'#fffaff')}
  g.restore();
 }
 function front(g,t,quiet=false){
  if(t<=0||t>=1)return;const a=intensity(t);if(a<=0)return;g.save();g.globalCompositeOperation='screen';g.globalAlpha*=a*.65;
  // Illuminate the engraved stone at the top and the inner rim, not the tree.
  const gem=g.createRadialGradient(.66,.508,.003,.66,.508,.069);gem.addColorStop(0,'#fff4ff');gem.addColorStop(.20,'#dcafff');gem.addColorStop(.55,'rgba(178,105,239,.31)');gem.addColorStop(1,'transparent');g.fillStyle=gem;g.fillRect(.57,.42,.18,.18);
  const rim=g.createRadialGradient(.642,.66,.016,.642,.66,.136);rim.addColorStop(0,'rgba(225,199,255,.28)');rim.addColorStop(.46,'rgba(174,203,255,.20)');rim.addColorStop(1,'transparent');g.fillStyle=rim;g.fillRect(.51,.52,.27,.27);
  const angle=quiet?.7:t*3.9;for(let i=0;i<6;i++){let theta=angle+i*.78,x=.644+Math.cos(theta)*.079,y=.665+Math.sin(theta)*.125;sparkle(g,x,y,.013-(i%3)*.002,.55+.36*Math.sin(t*8+i),'#fff1ff')}
  g.restore();
 }
 return {DURATION,intensity,behind,front};
})();
