
/* enhanced-bundle.js
   VIP Ultimate: single-file enhancement layer (injects CSS + JS).
   Usage: include <script src="enhanced-bundle.js" defer></script> just before </body>
   This file intentionally DOES NOT modify your original HTML; it only injects layers and listeners.
*/

/* ---------- INJECT CSS ---------- */
(function(){
  const css = `
  /* VIP Ultimate Enhancement Layer (injected) */
  :root {
    --vip-accent: #00C6FF;
    --vip-purple: #6B00B6;
    --vip-pink: #FF3FAF;
    --vip-gold: #D4AF37;
    --vip-glass: rgba(255,255,255,0.02);
  }
  /* global smoothing */
  html,body { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
  /* cinematic intro overlay */
  .vip-cinematic-overlay{
    position:fixed;inset:0;z-index:9999;pointer-events:none;
    display:flex;align-items:center;justify-content:center;
    background:radial-gradient(ellipse at center, rgba(10,8,18,0.98) 0%, rgba(5,4,10,0.0) 45%);
    transition: opacity 1s cubic-bezier(.2,.9,.3,1);
    opacity:1;
  }
  .vip-cinematic-overlay.hidden{ opacity:0; pointer-events:none; }
  .vip-cinematic-inner{
    text-align:center;color:white;max-width:900px;padding:30px;
    transform:translateY(0); animation:vipIntro 1.6s cubic-bezier(.2,.9,.3,1) forwards;
  }
  .vip-intro-title{
    font-size: clamp(18px, 6vw, 48px);
    font-weight:900; letter-spacing: -1px;
    background: linear-gradient(90deg,var(--vip-accent),var(--vip-purple),var(--vip-pink)); -webkit-background-clip:text; -webkit-text-fill-color:transparent;
    filter: drop-shadow(0 6px 30px rgba(0,198,255,0.12));
  }
  .vip-intro-sub{ margin-top:10px; color: rgba(255,255,255,0.75); font-weight:500; font-size:clamp(12px,2.3vw,18px) }

  @keyframes vipIntro { from{ transform: translateY(12px) scale(.98); opacity:0 } to{ transform:none; opacity:1 } }

  /* starfield canvas sits behind everything */
  #vip-starfield-canvas{
    position:fixed;left:0;top:0;width:100%;height:100%;z-index: -9998;pointer-events:none;mix-blend-mode:screen;
    filter: blur(0.6px) contrast(1.05) saturate(1.1);
  }

  /* nebula layers */
  .vip-nebula {
    position:fixed;inset: -10% -10% -10% -10%;z-index:-9997;pointer-events:none;mix-blend-mode:screen;
    background:
      radial-gradient(circle at 10% 15%, rgba(107,0,182,0.14) 0%, transparent 18%),
      radial-gradient(circle at 80% 75%, rgba(255,63,175,0.10) 0%, transparent 20%),
      radial-gradient(circle at 60% 25%, rgba(0,198,255,0.08) 0%, transparent 22%);
    opacity:0.95; filter: blur(40px) saturate(1.2);
    transform: scale(1.02);
    animation: slowDrift 40s linear infinite;
  }
  @keyframes slowDrift { 0%{ transform: translateY(0) scale(1.02)} 50%{ transform: translateY(-6%) scale(1.03)} 100%{ transform: translateY(0) scale(1.02)} }

  /* subtle vignette and bloom */
  .vip-vignette {
    position:fixed;inset:0;z-index:-9996;pointer-events:none;background: radial-gradient(ellipse at center, rgba(255,255,255,0.02) 0%, rgba(0,0,0,0.45) 65% );
    mix-blend-mode:multiply;opacity:0.8;
  }

  /* mouse-follow spotlight */
  .vip-spotlight {
    position:fixed; left:0; top:0; width:300px; height:300px; pointer-events:none; z-index:9997;
    background: radial-gradient(circle at 40% 35%, rgba(255,255,255,0.12) 0%, rgba(0,198,255,0.06) 10%, rgba(0,0,0,0) 40%);
    border-radius:50%; transform: translate(-50%,-50%); mix-blend-mode:screen; transition: width .35s ease, height .35s ease, opacity .35s ease;
    opacity:0;
  }

  /* subtle UI polish for interactive elements (non-destructive) */
  button, .start-btn, .nav-btn, .vip-btn, .back-btn, .next-btn, .feedback-btn {
    transition: transform .28s cubic-bezier(.2,.9,.3,1), box-shadow .28s, filter .28s;
    will-change: transform, box-shadow;
  }
  button:hover, .start-btn:hover, .nav-btn:hover, .vip-btn:hover, .back-btn:hover, .next-btn:hover, .feedback-btn:hover {
    transform: translateY(-6px) scale(1.02);
    filter: saturate(1.05) brightness(1.02);
  }

  /* energetic pulse for buttons when clicked */
  .vip-click-pulse {
    position: absolute; border-radius: 999px; pointer-events:none; transform: translate(-50%,-50%); mix-blend-mode:screen; opacity: 0.9;
    animation: vipPulse 600ms forwards;
  }
  @keyframes vipPulse { from{ transform: scale(.2); opacity:0.9 } to{ transform: scale(2.6); opacity:0 } }

  /* performance-friendly reduce-motion support */
  @media (prefers-reduced-motion: reduce) {
    .vip-nebula, #vip-starfield-canvas, .vip-spotlight { display:none !important; }
    .vip-cinematic-overlay { display:none !important; }
  }

  /* small helper for "glow" on titles/cards */
  .vip-glow-boost { text-shadow: 0 8px 40px rgba(0,198,255,0.14); filter: drop-shadow(0 8px 28px rgba(0,198,255,0.06)); }
  `;
  const style = document.createElement('style');
  style.setAttribute('data-vip-enhancement','true');
  style.appendChild(document.createTextNode(css));
  document.head.appendChild(style);
})();

/* ---------- INJECT DOM LAYERS ---------- */
(function(){
  // Nebula layer
  const neb = document.createElement('div');
  neb.className = 'vip-nebula';
  neb.setAttribute('aria-hidden','true');
  document.body.appendChild(neb);

  // vignette
  const vgn = document.createElement('div');
  vgn.className = 'vip-vignette';
  vgn.setAttribute('aria-hidden','true');
  document.body.appendChild(vgn);

  // starfield canvas
  const canvas = document.createElement('canvas');
  canvas.id = 'vip-starfield-canvas';
  canvas.setAttribute('aria-hidden','true');
  document.body.appendChild(canvas);

  // spotlight
  const spotlight = document.createElement('div');
  spotlight.className = 'vip-spotlight';
  spotlight.setAttribute('aria-hidden','true');
  document.body.appendChild(spotlight);

  // cinematic overlay
  const overlay = document.createElement('div');
  overlay.className = 'vip-cinematic-overlay';
  overlay.innerHTML = '<div class="vip-cinematic-inner"><div class="vip-intro-title">Bienvenue — Expérience VIP</div><div class="vip-intro-sub">Chargement des effets et calibration du vaisseau spatial...</div></div>';
  document.body.appendChild(overlay);

  // remove overlay after intro sequence
  setTimeout(()=>{ overlay.classList.add('hidden'); setTimeout(()=>overlay.remove(),1200); }, 2100);
})();

/* ---------- STARFIELD & PARTICLES ---------- */
(function(){
  const canvas = document.getElementById('vip-starfield-canvas');
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  let DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = Math.floor(w * DPR);
  canvas.height = Math.floor(h * DPR);
  canvas.style.width = w + 'px';
  canvas.style.height = h + 'px';
  ctx.scale(DPR, DPR);

  let stars = [];
  const STAR_COUNT = Math.round((w*h)/22000); // density
  for(let i=0;i<STAR_COUNT;i++){
    stars.push({
      x: Math.random()*w,
      y: Math.random()*h,
      z: Math.random()*1,
      r: (Math.random()*1.4)+0.3,
      hue: Math.random()*360,
      alpha: 0.6 + Math.random()*0.4,
      vx: (Math.random()-0.5)*0.06,
      vy: (Math.random()-0.5)*0.06
    });
  }

  // drifting clouds (light blobs) for parallax - kept simple
  const clouds = [];
  for(let i=0;i<8;i++){
    clouds.push({
      x: Math.random()*w, y: Math.random()*h,
      sx: (Math.random()*0.3)+0.05, sy: (Math.random()*0.2)+0.02,
      size: (Math.random()*400)+200,
      hue: [190,280,330][Math.floor(Math.random()*3)]
    });
  }

  let t = 0;
  function draw(){
    t+=0.016;
    ctx.clearRect(0,0,w,h);

    // soft additive cloud layer
    clouds.forEach(c=>{
      const grd = ctx.createRadialGradient(c.x, c.y, c.size*0.05, c.x, c.y, c.size);
      grd.addColorStop(0, 'rgba(255,255,255,0.02)');
      grd.addColorStop(0.2, `hsla(${c.hue},80%,60%,0.06)`);
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.size, 0, Math.PI*2);
      ctx.fill();
      // drift
      c.x += Math.sin(t*c.sx)*0.15;
      c.y += Math.cos(t*c.sy)*0.08;
      if(c.x < -c.size) c.x = w + c.size;
      if(c.x > w + c.size) c.x = -c.size;
    });

    // stars
    for(let s of stars){
      // parallax by z
      const px = s.x + Math.sin(t*0.05 + s.z*10)*s.z*6;
      const py = s.y + Math.cos(t*0.05 + s.z*10)*s.z*6;
      const size = s.r * (0.6 + s.z*1.4);
      ctx.beginPath();
      const hue = 190 + (s.z*120); // bluish to pinkish
      ctx.fillStyle = `rgba(200,230,255,${s.alpha})`;
      ctx.arc(px, py, size, 0, Math.PI*2);
      ctx.fill();
      // tiny twinkle
      const tw = Math.sin(t*3 + s.x*0.01)*0.25 + 0.75;
      ctx.globalAlpha = 0.6 * tw;
      ctx.fill();
      ctx.globalAlpha = 1;
      // slight drift
      s.x += s.vx;
      s.y += s.vy;
      if(s.x < 0) s.x = w;
      if(s.x > w) s.x = 0;
      if(s.y < 0) s.y = h;
      if(s.y > h) s.y = 0;
    }

    requestAnimationFrame(draw);
  }
  draw();

  // responsiveness
  let resizeTimeout;
  window.addEventListener('resize', ()=> {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(()=> {
      w = canvas.width = innerWidth;
      h = canvas.height = innerHeight;
      DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      canvas.width = Math.floor(w * DPR);
      canvas.height = Math.floor(h * DPR);
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      ctx.setTransform(1,0,0,1,0,0); ctx.scale(DPR, DPR);
    }, 120);
  });
})();

/* ---------- MOUSE INTERACTIONS & PARALLAX ---------- */
(function(){
  const spotlight = document.querySelector('.vip-spotlight');
  let last = {x:innerWidth/2, y: innerHeight/2};
  let visible = false;
  const fadeInSpotlight = ()=> { spotlight.style.opacity = 1; visible=true; }
  const fadeOutSpotlight = ()=> { spotlight.style.opacity = 0; visible=false; }

  function onMove(e){
    const x = e.clientX || (e.touches && e.touches[0].clientX) || last.x;
    const y = e.clientY || (e.touches && e.touches[0].clientY) || last.y;
    last.x = x; last.y = y;
    spotlight.style.left = x + 'px';
    spotlight.style.top = y + 'px';
    // compute speed to grow/shrink spotlight
    if(!visible) fadeInSpotlight();
    // parallax for nebula subtle transform
    const neb = document.querySelector('.vip-nebula');
    if(neb){
      const nx = (x - innerWidth/2) * 0.02;
      const ny = (y - innerHeight/2) * 0.02;
      neb.style.transform = `translate(${nx}px, ${ny}px) scale(1.02)`;
    }
  }
  window.addEventListener('mousemove', onMove, {passive:true});
  window.addEventListener('touchmove', onMove, {passive:true});

  window.addEventListener('mouseleave', ()=>{ fadeOutSpotlight(); });
  window.addEventListener('blur', ()=>{ fadeOutSpotlight(); });

  // interactive click pulse for buttons
  document.addEventListener('pointerdown', (ev)=>{
    const el = ev.target;
    const rect = (el.getBoundingClientRect && el.getBoundingClientRect()) || null;
    if(rect){
      const pulse = document.createElement('div');
      pulse.className = 'vip-click-pulse';
      pulse.style.left = (ev.clientX) + 'px';
      pulse.style.top = (ev.clientY) + 'px';
      pulse.style.width = '12px';
      pulse.style.height = '12px';
      pulse.style.background = 'radial-gradient(circle, rgba(255,255,255,0.85), rgba(0,198,255,0.25))';
      document.body.appendChild(pulse);
      setTimeout(()=> pulse.remove(), 650);
    }
  }, {passive:true});

})();

/* ---------- SMART ENHANCEMENTS FOR EXISTING ELEMENTS ---------- */
(function(){
  // add subtle glow classes to major headings and buttons found in page
  const candidateSelectors = ['h1','h2','.card-title','.modal-title','.article-title','button','.start-btn','.vip-btn','.nav-btn'];
  candidateSelectors.forEach(sel=>{
    document.querySelectorAll(sel).forEach(el=>{
      el.classList.add('vip-glow-boost');
    });
  });

  // when board/cards are revealed by original code, enhance their appear animation
  const observer = new MutationObserver(muts=>{
    muts.forEach(m=>{
      if(m.addedNodes && m.addedNodes.length){
        m.addedNodes.forEach(node=>{
          if(node.nodeType===1 && node.classList && (node.classList.contains('card') || node.classList.contains('board') || node.classList.contains('modal'))){
            node.classList.add('vip-glow-boost');
          }
        });
      }
    });
  });
  observer.observe(document.body, { childList:true, subtree:true });

  // gentle scroll-linked parallax for elements with .centered or .stage
  const parallaxTargets = Array.from(document.querySelectorAll('.centered, .stage, .comprehensive-article, .advanced-section, .vip-section, .the-end-section'));
  function onScroll(){
    const st = window.scrollY || window.pageYOffset;
    parallaxTargets.forEach((el,i)=>{
      if(!el._vipBase) el._vipBase = el.getBoundingClientRect().top + st;
      const offset = (st - el._vipBase) * (0.03 + (i%5)*0.005);
      el.style.transform = `translateY(${offset}px)`;
    });
    // progress indicator for pages: update progress bar if exists
    const progress = document.querySelector('.progress-bar');
    if(progress){
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (st / docH) * 100 : 0;
      progress.style.width = pct + '%';
    }
  }
  window.addEventListener('scroll', onScroll, {passive:true});

  // small accessibility improvement: focus-visible glow
  document.addEventListener('focusin', (e)=>{ if(e.target) e.target.classList && e.target.classList.add('vip-glow-boost'); });
  document.addEventListener('focusout', (e)=>{ if(e.target) e.target.classList && e.target.classList.remove('vip-glow-boost'); });

})();

/* ---------- PERFORMANCE CONSIDERATIONS ---------- */
// disable heavy enhancement on low-end devices
(function(){
  const isMobile = /Mobi|Android/i.test(navigator.userAgent);
  const mem = navigator.deviceMemory || 4;
  if(isMobile || mem < 1.5){
    // reduce canvas drawing frequency and hide heavy layers
    const canvas = document.getElementById('vip-starfield-canvas');
    if(canvas) canvas.style.filter = 'blur(1px) saturate(0.9)';
    const neb = document.querySelector('.vip-nebula');
    if(neb) neb.style.display = 'none';
  }
})();

/* ---------- CLEAN-UP HOOK (for dev) ---------- */
// window.vipEnhancementDestroy() can be called to remove all injected things
(function(){
  window.vipEnhancementDestroy = function(){
    // remove style
    const s = document.querySelector('style[data-vip-enhancement]');
    if(s) s.remove();
    // remove elements
    ['.vip-nebula','.vip-vignette','#vip-starfield-canvas','.vip-spotlight','.vip-cinematic-overlay'].forEach(sel=>{
      document.querySelectorAll(sel).forEach(n=>n.remove());
    });
    // remove classes
    document.querySelectorAll('.vip-glow-boost').forEach(n=> n.classList.remove('vip-glow-boost'));
    // remove listeners (best-effort)
    window.removeEventListener('mousemove', ()=>{});
    window.removeEventListener('touchmove', ()=>{});
    window.removeEventListener('scroll', ()=>{});
  };
})();
