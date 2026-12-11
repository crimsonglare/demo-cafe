/* Smooth desktop wheel scrolling without replacing the native page scroller.
   Touch, trackpads with fine deltas, keyboard, scrollbar dragging and nested controls stay native. */
(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), fine=matchMedia('(pointer: fine)');
 let frame=0,target=0,last=0,expected=0;
 const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;target=scrollY;};
 const max=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
 function tick(now){const dt=Math.min(40,now-last||16);last=now;const y=scrollY;target=Math.max(0,Math.min(max(),target));const diff=target-y;expected=Math.abs(diff)<1.2?target:y+diff*(1-Math.exp(-dt/85));window.scrollTo({top:expected,behavior:'instant'});if(Math.abs(diff)<1.2){frame=0;return}frame=requestAnimationFrame(tick)}
 function nested(e){for(const el of e.composedPath()){if(!(el instanceof HTMLElement))continue;if(el.matches('input,textarea,select,[contenteditable],dialog,.chatbox,.filterrow,.navlinks'))return true;if(el===document.body||el===document.documentElement)break;const cs=getComputedStyle(el);if(/auto|scroll/.test(cs.overflowY)&&el.scrollHeight>el.clientHeight+1)return true}return false}
 window.addEventListener('wheel',e=>{if(!fine.matches||reduced.matches||e.ctrlKey||e.shiftKey||e.defaultPrevented||!e.cancelable||Math.abs(e.deltaX)>Math.abs(e.deltaY)||nested(e)||document.querySelector('dialog[open]')){stop();return}let dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);if(!dy||Math.abs(dy)<18){stop();return}const y=scrollY,m=max();if((dy<0&&y<=0)||(dy>0&&y>=m-1)){stop();return}e.preventDefault();if(!frame){target=y;last=performance.now();expected=y;frame=requestAnimationFrame(tick)}target=Math.max(0,Math.min(m,target+dy));},{passive:false});
 window.addEventListener('scroll',()=>{if(frame&&Math.abs(scrollY-expected)>3)stop()},{passive:true});
 for(const event of ['pointerdown','touchstart','keydown','hashchange','resize','pagehide'])window.addEventListener(event,stop,{passive:true});reduced.addEventListener('change',stop);
 // Only use cross-document transitions when the browser supports them; otherwise normal navigation.
})();
