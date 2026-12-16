(() => {
 const intro=document.getElementById('intro'), main=document.getElementById('invitation'), enter=document.getElementById('enterButton');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 // 1. Single tap opens the palace gates; no press-and-hold.
 enter.addEventListener('click',()=>{
  if(intro.classList.contains('opening')) return;
  // A constellation burst radiates from the centre on the single tap.
  if(!reduced){
    const burst=document.createElement('div'); burst.className='constellation-burst'; burst.setAttribute('aria-hidden','true');
    for(let i=0;i<26;i++){const mote=document.createElement('i');mote.style.setProperty('--angle',(i*360/26)+'deg');mote.style.setProperty('--distance',(75+(i%4)*24)+'px');mote.style.setProperty('--delay',(i%5)*18+'ms');burst.appendChild(mote);}
    document.querySelector('.moonlit-stage').appendChild(burst);setTimeout(()=>burst.remove(),1300);
  }
  intro.classList.add('opening');
  setTimeout(()=>{main.classList.add('visible');main.setAttribute('aria-hidden','false');intro.classList.add('gone');document.getElementById('home').scrollIntoView({behavior:reduced?'auto':'smooth'});},reduced?80:1100);
 });
 // 2. Sections gracefully reveal as visitors scroll.
 const items=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{threshold:.14});items.forEach(x=>io.observe(x))}
 else items.forEach(x=>x.classList.add('shown'));
 // 3. Live event countdown.
 const box=document.getElementById('countdown'), target=new Date(box.dataset.date).getTime();
 function tick(){let n=Math.max(0,target-Date.now()),d=Math.floor(n/86400000);n%=86400000;let h=Math.floor(n/3600000);n%=3600000;let m=Math.floor(n/60000);n%=60000;let s=Math.floor(n/1000);
  document.getElementById('days').textContent=String(d).padStart(3,'0');document.getElementById('hours').textContent=String(h).padStart(2,'0');document.getElementById('minutes').textContent=String(m).padStart(2,'0');document.getElementById('seconds').textContent=String(s).padStart(2,'0')}
 tick();setInterval(tick,1000);
 // 4. A personal good-wishes action opens a prewritten WhatsApp message.
 document.getElementById('wishButton').addEventListener('click',()=>{document.getElementById('wishFeedback').textContent='Your good wishes are ready to share.';
  const msg=encodeURIComponent('Congratulations Sneha & Dhanush! Wishing you both a lifetime of happiness.');
  window.open('https://wa.me/?text='+msg,'_blank','noopener,noreferrer')});
 const top=document.getElementById('backTop');window.addEventListener('scroll',()=>top.classList.toggle('show',scrollY>500),{passive:true});
 top.addEventListener('click',()=>window.scrollTo({top:0,behavior:reduced?'auto':'smooth'}));

 // Lavender stardust canvas: responsive and paused when the tab is hidden.
 const canvas=document.getElementById('goldParticles'), ctx=canvas&&canvas.getContext('2d');
 if(ctx&&!reduced){
   let w=0,h=0,raf=0,ps=[];
   const count=matchMedia('(max-width:760px)').matches?22:48;
   function resize(){const dpr=Math.min(devicePixelRatio||1,1.5);w=innerWidth;h=innerHeight;canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);ps=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:.6+Math.random()*1.5,vy:.12+Math.random()*.32,vx:(Math.random()-.5)*.16,a:.18+Math.random()*.42,phase:Math.random()*6.28}));}
   function frame(){ctx.clearRect(0,0,w,h);ps.forEach(p=>{p.phase+=.012;p.x+=p.vx+Math.sin(p.phase)*.1;p.y-=p.vy;if(p.y<-8){p.y=h+8;p.x=Math.random()*w;}const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);g.addColorStop(0,`rgba(226,205,255,${p.a})`);g.addColorStop(1,'rgba(226,205,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*4,0,Math.PI*2);ctx.fill();});raf=requestAnimationFrame(frame);}
   function pause(){cancelAnimationFrame(raf);raf=0;}function resume(){if(!document.hidden&&!raf)frame();}
   resize();frame();addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>document.hidden?pause():resume());
 }

})();
