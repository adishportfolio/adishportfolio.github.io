document.documentElement.classList.add('js');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}})},{threshold:.06});
document.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transitionDelay=(i%3)*70+'ms';observer.observe(el)});
const progress=document.getElementById('progress');let ticking=false;
function update(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max?scrollY/max*100:0)+'%';ticking=false}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});update();
const stage=document.querySelector('.character-stage');
document.querySelector('.hero').addEventListener('pointermove',e=>{if(reduce.matches||document.body.classList.contains('paused')||e.pointerType==='touch')return;const r=stage.getBoundingClientRect();stage.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*10+'px');stage.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*8+'px')});
const motion=document.getElementById('motion');motion.addEventListener('click',()=>{const paused=document.body.classList.toggle('paused');motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?'Resume animations':'Pause animations');motion.textContent=paused?'▶':'Ⅱ';if(paused){stage.style.setProperty('--mx','0px');stage.style.setProperty('--my','0px')}});
