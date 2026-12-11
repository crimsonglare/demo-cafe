/* Progressive motion: content remains visible if animation is unsupported or reduced. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const selector='.section-head,.dish-card,.menu-group h2,.menu-item,.moment,.gallery-card,.split-copy,.split>.photo,.split>div:first-child,.banner .wrap,.intro-band>div,.ritual-band .wrap,.pageintro,.booking-layout .summary,#history,.dark .moments article';
 const seen=new WeakSet();
 const animate=(el,delay=0)=>{if(reduced.matches||!el.animate)return;el.animate([{opacity:.15,transform:'translateY(22px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay,easing:'cubic-bezier(.22,.8,.25,1)',fill:'backwards'})};
 const io='IntersectionObserver'in window?new IntersectionObserver(entries=>{let n=0;for(const e of entries){if(e.isIntersecting){io.unobserve(e.target);animate(e.target,Math.min(n++,4)*65)}}},{threshold:.09,rootMargin:'0px 0px -15px 0px'}):null;
 function scan(){document.querySelectorAll(selector).forEach(el=>{if(seen.has(el))return;seen.add(el);if(io&&!reduced.matches)io.observe(el)})}
 scan();let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;scan()})}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});
 // Only animate a booking step when the step changes, not on each date/guest click.
 const booking=document.getElementById('bookingForm');if(booking){let previous=booking.querySelector('h2')?.textContent;new MutationObserver(()=>{const h=booking.querySelector('h2');if(h&&h.textContent!==previous){previous=h.textContent;if(!reduced.matches)booking.animate([{opacity:.5,transform:'translateX(9px)'},{opacity:1,transform:'translateX(0)'}],{duration:320,easing:'ease-out'})}}).observe(booking,{childList:true})}
 const bar=document.createElement('div');bar.className='reading-progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
 let ticking=false;function update(){const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,scrollY/max)):0})`;document.getElementById('header')?.classList.toggle('scrolled',scrollY>36);ticking=false}function queue(){if(!ticking){ticking=true;requestAnimationFrame(update)}}window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);update();
 // Marquee pause is explicit, and independent of the hero pause control.
 const marquee=document.querySelector('.marquee');if(marquee){const toggle=document.createElement('button');toggle.className='marquee-toggle';toggle.type='button';toggle.setAttribute('aria-label','Pause announcement animation');toggle.setAttribute('aria-pressed','false');toggle.textContent='Ⅱ';marquee.removeAttribute('aria-hidden');marquee.querySelector('.marquee-track').setAttribute('aria-hidden','true');marquee.append(toggle);toggle.addEventListener('click',()=>{const on=marquee.classList.toggle('paused');toggle.textContent=on?'▶':'Ⅱ';toggle.setAttribute('aria-pressed',String(on));toggle.setAttribute('aria-label',on?'Play announcement animation':'Pause announcement animation')})}
})();
