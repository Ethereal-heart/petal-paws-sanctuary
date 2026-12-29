/* Petal Paws Sanctuary opening storybook. No save data is written here. */
const SanctuaryIntro=(()=>{
  let dialog=null, stage=null, layers=[], speech=null, title=null, skip=null, proceed=null, progress=null, timer=null, raf=0, started=0, active=false, done=null, previousFocus=null, ctx=null, lastStep=-1;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const css=`
    #sanctuaryCinema{width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:#14251f;color:#fff8eb;overflow:hidden;position:fixed;inset:0;font-family:Georgia,serif}
    #sanctuaryCinema::backdrop{background:#14251f}
    #sanctuaryCinema[open]{display:grid;place-items:center}
    .pp-film-frame{position:relative;width:min(100vw,calc(100vh * var(--film-ratio,1.8)));aspect-ratio:var(--film-ratio,1.8);overflow:hidden;isolation:isolate;background:radial-gradient(ellipse,#b7c99b,#3f6b50);box-shadow:0 0 80px #0007}
    .pp-film-art{position:absolute;inset:-1px;background-repeat:no-repeat;background-size:100% 300%;background-position:center 0%;opacity:0;transform:scale(1.045);transition:opacity 1.15s ease;will-change:transform,opacity}
    .pp-film-art.on{opacity:1;animation:pp-film-drift 8s ease-in-out both}
    @keyframes pp-film-drift{from{transform:scale(1.05) translateY(0)}to{transform:scale(1.12) translateY(1.3%)}}
    .pp-film-frame::after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 70px 10px #25301855;pointer-events:none;z-index:2}
    .pp-film-glints{position:absolute;inset:0;pointer-events:none;z-index:3;overflow:hidden}
    .pp-film-glints i{position:absolute;width:7px;height:7px;background:#fff4c3;border-radius:65% 15% 65% 15%;box-shadow:0 0 12px #ffefb1;opacity:0;animation:pp-film-float 7s linear infinite}
    @keyframes pp-film-float{0%{transform:translate(0,-30px) rotate(0);opacity:0}20%{opacity:.75}80%{opacity:.65}100%{transform:translate(65px,160px) rotate(130deg);opacity:0}}
    .pp-film-speech{position:absolute;z-index:4;left:6%;top:20%;max-width:44%;margin:0;padding:clamp(12px,2.3vw,32px);border:2px solid #c8a78f;border-radius:24px;background:#fff8e6f5;box-shadow:0 8px 28px #443e3340;color:#765044;font:700 clamp(16px,2.6vw,38px)/1.3 Georgia,serif;text-align:center;opacity:0;transform:translateY(8px);transition:opacity .7s,transform .7s}
    .pp-film-speech::after{content:"";position:absolute;right:-10px;bottom:20%;width:19px;height:19px;background:#fff8e6;border-top:2px solid #c8a78f;border-right:2px solid #c8a78f;transform:rotate(45deg)}
    .pp-film-speech.show{opacity:1;transform:translateY(0)}
    .pp-film-title{position:absolute;inset:0;z-index:5;display:grid;place-content:center;text-align:center;gap:12px;opacity:0;pointer-events:none;transition:opacity 1s;background:linear-gradient(90deg,#1a2f25b0,#23382855,#1a2f25b0);text-shadow:0 3px 15px #263323}
    .pp-film-title.show{opacity:1;pointer-events:auto}
    .pp-film-title h1{margin:0;font:700 clamp(38px,7vw,105px)/.98 Georgia,serif;letter-spacing:-.045em;color:#fff3d9}
    .pp-film-title p{font:600 clamp(12px,2vw,25px)/1.2 Georgia,serif;text-transform:uppercase;letter-spacing:.26em;margin:0;color:#f9d4d8}
    .pp-film-title .pp-film-petal{color:#f3a9c3;font-size:clamp(26px,4vw,54px);line-height:1}
    .pp-film-control{cursor:pointer;border:1px solid #f3dabb;border-radius:100px;background:#fff4e4ee;color:#745043;padding:12px 22px;font:700 15px/1.2 Georgia,serif;box-shadow:0 4px 18px #182c2338}
    .pp-film-control:hover,.pp-film-control:focus-visible{background:#f5d0db;outline:2px solid #fff4e6;outline-offset:3px}
    .pp-film-skip{position:absolute;z-index:7;top:max(18px,env(safe-area-inset-top));right:max(18px,env(safe-area-inset-right))}
    .pp-film-title button{justify-self:center;margin-top:16px;background:#f2bad1}
    .pp-film-track{position:absolute;z-index:7;bottom:max(17px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(240px,48vw);height:4px;background:#fff4e64a;border-radius:5px;overflow:hidden;pointer-events:none}
    .pp-film-track i{display:block;width:100%;height:100%;background:#ffd7df;transform-origin:left;transform:scaleX(0)}
    @media(max-aspect-ratio:4/5){.pp-film-frame{width:100vw;aspect-ratio:var(--film-ratio,1.8)}.pp-film-speech{max-width:46%;font-size:clamp(13px,3.7vw,22px);padding:9px;top:14%;border-radius:15px}.pp-film-speech::after{width:12px;height:12px;right:-7px}.pp-film-title{gap:4px}.pp-film-title h1{font-size:clamp(26px,8vw,48px)}.pp-film-title button{margin-top:5px;padding:7px 18px;font-size:13px}.pp-film-title .pp-film-petal{font-size:22px}}
    @media(prefers-reduced-motion:reduce){.pp-film-art.on,.pp-film-glints i{animation:none!important}.pp-film-art,.pp-film-title,.pp-film-speech{transition:none!important}}
  `;
  function make(){
    if(dialog)return;
    const style=document.createElement('style');style.textContent=css;document.head.append(style);
    dialog=document.createElement('dialog');dialog.id='sanctuaryCinema';dialog.setAttribute('aria-label','Petal Paws Sanctuary opening cinematic');
    dialog.innerHTML='<div class="pp-film-frame"><div class="pp-film-art"></div><div class="pp-film-art"></div><div class="pp-film-glints" aria-hidden="true"></div><p class="pp-film-speech" aria-hidden="true">You thinking what I’m thinking?</p><div class="pp-film-title" aria-hidden="true"><div class="pp-film-petal" aria-hidden="true">✿</div><h1>Petal Paws</h1><p>Sanctuary</p><button type="button" class="pp-film-control pp-film-continue" disabled>Enter the sanctuary</button></div></div><button type="button" class="pp-film-control pp-film-skip">Skip intro</button><div class="pp-film-track" aria-hidden="true"><i></i></div>';
    document.body.append(dialog);
    stage=dialog.querySelector('.pp-film-frame');layers=[...dialog.querySelectorAll('.pp-film-art')];speech=dialog.querySelector('.pp-film-speech');title=dialog.querySelector('.pp-film-title');skip=dialog.querySelector('.pp-film-skip');proceed=dialog.querySelector('.pp-film-continue');progress=dialog.querySelector('.pp-film-track i');
    const glints=dialog.querySelector('.pp-film-glints');for(let i=0;i<14;i++){const p=document.createElement('i');p.style.cssText='left:'+((i*37+11)%100)+'%;top:'+((i*23+8)%85)+'%;animation-delay:-'+(i*.68)+'s;animation-duration:'+(6+i%4)+'s';glints.append(p)}
    skip.addEventListener('click',finish);proceed.addEventListener('click',finish);
    dialog.addEventListener('cancel',e=>{e.preventDefault();finish()});dialog.addEventListener('close',()=>{if(active)finish()});
  }
  function stepSound(volume){
    if(!ctx||ctx.state!=='running'||document.hidden||!volume)return;
    try{const dur=.19,buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*dur),ctx.sampleRate),samples=buf.getChannelData(0);for(let i=0;i<samples.length;i++){const t=i/samples.length;samples[i]=(Math.random()*2-1)*Math.sin(Math.PI*t)*Math.exp(-t*2.9)}
      const source=ctx.createBufferSource(),low=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buf;low.type='lowpass';low.frequency.value=850;gain.gain.value=volume*.16;source.connect(low).connect(gain).connect(ctx.destination);source.start();source.onended=()=>{source.disconnect();low.disconnect();gain.disconnect()}
    }catch{}
  }
  function finish(){
    if(!active)return;active=false;cancelAnimationFrame(raf);clearTimeout(timer);if(ctx){ctx.close().catch(()=>{});ctx=null}
    if(dialog.open)dialog.close();const callback=done;done=null;try{callback?.()}finally{if(previousFocus?.isConnected&&!previousFocus.hidden)previousFocus.focus({preventScroll:true});previousFocus=null}
  }
  function start(callback,options={}){
    if(active)return false;
    make();const art=window.PetalPawsIntroArt;
    if(!art){callback?.();return false}
    done=callback;active=true;previousFocus=document.activeElement;lastStep=-1;layers.forEach(el=>{el.classList.remove('on');el.style.backgroundImage='url("'+art.url+'")'});stage.style.setProperty('--film-ratio',art.ratio||1.8);speech.classList.remove('show');speech.setAttribute('aria-hidden','true');title.classList.remove('show');title.setAttribute('aria-hidden','true');proceed.disabled=true;progress.style.transform='scaleX(0)';
    if(options.sound&&options.volume>0){try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){ctx=new AC();ctx.resume().catch(()=>{})}}catch{}}
    try{dialog.showModal()}catch{finish();return false}
    skip.focus({preventScroll:true});
    const frames=art.positions||['0%','50%','100%'];let frame=-1;
    function showFrame(n){if(frame===n)return;const next=layers[n%2];next.style.backgroundPosition='center '+frames[n];next.classList.add('on');if(frame>=0)layers[frame%2].classList.remove('on');frame=n}
    const begin=()=>{if(!active)return;clearTimeout(timer);started=performance.now();showFrame(0);const duration=21000;function tick(now){if(!active)return;const elapsed=now-started;progress.style.transform='scaleX('+Math.min(1,elapsed/duration)+')';
      if(elapsed>=5100)showFrame(elapsed>=10100?2:1);
      if(elapsed>=11100&&elapsed<16400&&!speech.classList.contains('show')){speech.classList.add('show');speech.setAttribute('aria-hidden','false')}
      if(elapsed>=16400&&!title.classList.contains('show')){speech.classList.remove('show');speech.setAttribute('aria-hidden','true');title.classList.add('show');title.setAttribute('aria-hidden','false');proceed.disabled=false}
      if(elapsed<9300&&options.sound&&Math.floor(elapsed/635)!==lastStep){lastStep=Math.floor(elapsed/635);stepSound((options.volume||0)/100)}
      if(elapsed>=duration){finish();return}raf=requestAnimationFrame(tick)}raf=requestAnimationFrame(tick);timer=setTimeout(finish,duration+1200)};
    const img=new Image();img.onload=()=>{if(active)begin()};img.onerror=finish;img.src=art.url;if(img.complete&&img.naturalWidth){img.onload=null;begin()}else timer=setTimeout(finish,6000);
    return true;
  }
  return {start,isPlaying:()=>active};
})();