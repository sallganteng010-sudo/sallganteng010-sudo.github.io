(()=>{
const R=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.c').forEach(c=>{const s=document.createElement('span');s.className='sh';c.prepend(s)});
document.querySelectorAll('.btn,#go').forEach(b=>b.addEventListener('pointerdown',e=>{const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='rp';s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;b.appendChild(s);setTimeout(()=>s.remove(),650)}));
if(R)return;
const els=document.querySelectorAll('.hero>div,.hd,.c,.sos a,.pw');
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const t=en.target;t.classList.add('in');io.unobserve(t);setTimeout(()=>{t.classList.remove('rv','in');t.style.transitionDelay=''},1300)}),{threshold:.12});
els.forEach((e,i)=>{e.classList.add('rv');e.style.transitionDelay=(i%6)*80+'ms';io.observe(e)});
document.addEventListener('pointerdown',e=>{for(let i=0;i<12;i++){const s=document.createElement('i'),a=Math.random()*6.28,v=30+Math.random()*55;s.className='spk';s.style.cssText=`left:${e.clientX-3}px;top:${e.clientY-3}px;color:${i%2?'#4FE3F0':'#FF4FD8'};--x:${Math.cos(a)*v}px;--y:${Math.sin(a)*v}px`;document.body.appendChild(s);setTimeout(()=>s.remove(),720)}});
const cv=document.createElement('canvas');cv.id='px';document.body.prepend(cv);
const x=cv.getContext('2d');let W,H,P=[];const m={x:-999,y:-999};
const rs=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';x.setTransform(d,0,0,d,0,0);const n=W<720?40:75;P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4,r:Math.random()*1.8+.6,c:Math.random()<.5?'79,227,240':'255,79,216'}))};
rs();addEventListener('resize',rs);
addEventListener('pointermove',e=>{m.x=e.clientX;m.y=e.clientY});
addEventListener('pointerleave',()=>{m.x=m.y=-999});
(function f(){requestAnimationFrame(f);if(document.hidden)return;x.clearRect(0,0,W,H);
for(const p of P){const dx=m.x-p.x,dy=m.y-p.y,d=Math.hypot(dx,dy);if(d<140){p.vx+=dx/d*.02;p.vy+=dy/d*.02}p.vx*=.99;p.vy*=.99;p.x+=p.vx+(Math.random()-.5)*.05;p.y+=p.vy+(Math.random()-.5)*.05;if(p.x<0)p.x=W;if(p.x>W)p.x=0;if(p.y<0)p.y=H;if(p.y>H)p.y=0;
x.beginPath();x.arc(p.x,p.y,p.r,0,6.28);x.fillStyle=`rgba(${p.c},.9)`;x.fill();x.beginPath();x.arc(p.x,p.y,p.r*3,0,6.28);x.fillStyle=`rgba(${p.c},.08)`;x.fill()}
for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110){x.strokeStyle=`rgba(${a.c},${(1-d/110)*.3})`;x.lineWidth=.6;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
if(m.x>0)for(const p of P){const d=Math.hypot(m.x-p.x,m.y-p.y);if(d<140){x.strokeStyle=`rgba(255,79,216,${(1-d/140)*.5})`;x.beginPath();x.moveTo(m.x,m.y);x.lineTo(p.x,p.y);x.stroke()}}})();
})();
