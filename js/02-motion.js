// فلوسي وين راحت — الحركات: عدّ الأرقام، الدوائر، العملة، القصاصات
// ---------- motion ----------
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let lastAnimPage=null,prevNums={},lastExCount=-1,justAdded=0;
const ease=t=>1-Math.pow(1-t,3);
function countUp(root){if(!root)return;root.querySelectorAll('.big,.kf b,.daily b,.mini b,.sring b,.dbox b').forEach((el,i)=>{const tn=[...el.childNodes].find(n=>n.nodeType===3&&/\d/.test(n.nodeValue));if(!tn)return;
  const target=parseFloat(tn.nodeValue.replace(/[^\d.]/g,''));if(!isFinite(target))return;const key=(root.id||'')+i+el.className,from=prevNums[key]??0;prevNums[key]=target;if(RM||from===target){return}
  const suf=tn.nodeValue.replace(/[\d,.\s]+/,'').trim(),t0=performance.now(),dur=from===0?900:600;
  const step=now=>{const k=Math.min(1,(now-t0)/dur),v=from+(target-from)*ease(k);tn.nodeValue=fmt(v)+(suf?' '+suf:'');if(k<1)requestAnimationFrame(step)};tn.nodeValue=fmt(from)+(suf?' '+suf:'');requestAnimationFrame(step)})}
function drawRings(root){if(RM||!root)return;root.querySelectorAll('.ring svg circle[stroke-dasharray],.gring svg circle[stroke-dasharray],.sring svg circle[stroke-dasharray]').forEach(c=>{const fin=c.getAttribute('stroke-dasharray'),C=fin.split(' ')[1]||'600';
  c.style.transition='none';c.setAttribute('stroke-dasharray','0 '+C);c.getBoundingClientRect();requestAnimationFrame(()=>{c.style.transition='stroke-dasharray 1.1s cubic-bezier(.2,.8,.2,1)';c.setAttribute('stroke-dasharray',fin)})})}
function growBars(root){if(RM||!root)return;root.querySelectorAll('.bar i,.stackb i').forEach((b,i)=>{const w=b.style.width;b.style.transition='none';b.style.width='0';b.getBoundingClientRect();requestAnimationFrame(()=>{b.style.transition=`width .9s cubic-bezier(.2,.8,.2,1) ${Math.min(i,12)*40}ms`;b.style.width=w})})}
function stagger(){document.querySelectorAll('.pg.on .wrap>*,.pg.on .home>*,.pg.on .goals>*,.pg.on .badges>*').forEach((el,i)=>el.style.setProperty('--i',Math.min(i%12,10)))}
function motion(pageChanged){countUp($('hero'));countUp(document.querySelector('.pg.on'));
  if(pageChanged){stagger();drawRings($('hero'));drawRings(document.querySelector('.pg.on'));growBars(document.querySelector('.pg.on'))}
  else document.querySelectorAll('.pg.on .wrap>*,.pg.on .home>*,.pg.on .goals>*,.pg.on .badges>*').forEach(el=>el.style.animation='none');
  if(justAdded&&Date.now()-justAdded<1500){const r=document.querySelector('.pg.on .ex');if(r)r.classList.add('new');justAdded=0}
  const nb=badges().filter(b=>b[2]).length;if(S.nb!=null&&nb>S.nb){setTimeout(()=>{confetti();toast('مبروك! فتحت وسام جديد',null)},400);document.querySelectorAll('.bdg:not(.off)').forEach(b=>{b.style.animation='';b.classList.add('unl')})}if(S.nb!==nb){S.nb=nb;try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}}}
function flyCoin(){if(RM)return;const from=document.activeElement&&document.activeElement.getBoundingClientRect?document.activeElement.getBoundingClientRect():{left:innerWidth/2,top:innerHeight-150,width:0,height:0};
  const ring=document.querySelector('header .ring')||$('appbar');const to=ring.getBoundingClientRect(),c=document.createElement('div');c.className='coin';c.textContent='د';document.body.append(c);
  const x0=from.left+from.width/2-15,y0=from.top+from.height/2-15,x1=to.left+to.width/2-15,y1=Math.max(10,to.top+to.height/2-15);
  const a=c.animate([{transform:`translate(${x0}px,${y0}px) scale(.6)`,opacity:0},{transform:`translate(${(x0+x1)/2}px,${Math.min(y0,y1)-120}px) scale(1.2) rotate(200deg)`,opacity:1,offset:.5},{transform:`translate(${x1}px,${y1}px) scale(.5) rotate(400deg)`,opacity:.2}],{duration:850,easing:'cubic-bezier(.3,.7,.4,1)'});
  c.style.left='0';c.style.top='0';a.onfinish=()=>{c.remove();const r=document.querySelector('header .ring');if(r){r.classList.remove('pulse');void r.offsetWidth;r.classList.add('pulse')}}}
function confetti(n){buddyParty=Date.now();sfx('party');if(RM)return;n=n||70;const cols=document.body.classList.contains('natl')?['#ef3340','#00843d','#ffffff','#111111','#ffd23f']:['#ffd23f','#ff6b6b','#4cc9f0','#b8f35d','#ff8fc7','#c3a6ff','#ff8a3d'];
  for(let i=0;i<n;i++){const d=document.createElement('i');d.className='confetti';const coin=i%6===0;if(coin){d.className='coin';d.textContent='د';d.style.top='-30px'}else d.style.background=cols[i%cols.length];
    d.style.left=Math.random()*innerWidth+'px';document.body.append(d);const dx=(Math.random()-.5)*200,rot=Math.random()*720-360;
    const an=d.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${innerHeight+60}px) rotate(${rot}deg)`,opacity:.9}],{duration:1800+Math.random()*1400,delay:Math.random()*300,easing:'cubic-bezier(.25,.6,.4,1)'});an.onfinish=()=>d.remove()}
  try{navigator.vibrate&&navigator.vibrate([20,40,20])}catch(e){}}
