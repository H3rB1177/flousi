// فلوسي وين راحت — تحدي الأسبوع، سنتك مع فلوس، عيد الاتحاد
// ---------- weekly challenge ----------
const FOODW=['مطعم','مطاعم','طلبات','ديليفرو','كيتا','نون فود','ماك','برجر','بيتزا','شاورما','كافيه','كوفي','ستاربكس','talabat','deliveroo','starbucks'];
function weekRange(){const t=new Date();t.setHours(0,0,0,0);const s=new Date(t);s.setDate(t.getDate()-((t.getDay()+6)%7));const e=new Date(s);e.setDate(s.getDate()+7);return{s,e,S:ymd(s),E:ymd(e),t,key:ymd(s)}}
const WCH=[
 {id:'nofood',t:'أسبوع بدون مطاعم وتوصيل',d:'لا مطاعم ولا طلبات ولا كافيهات لين نهاية الأسبوع',calc:(L,W)=>{const bad=L.some(x=>FOODW.some(w=>(x.t||'').toLowerCase().includes(w.toLowerCase())));const days=Math.round((W.t-W.s)/864e5)+1;return{p:bad?0:days/7,txt:bad?'انكسر التحدي هالأسبوع، المرة الجاية أقوى':`${days} من 7 أيام بدون مطاعم`,fail:bad}}},
 {id:'save200',t:'وفّر 200 درهم هالأسبوع',d:'حوّش 200 درهم لأهدافك أو في بند التوفير',calc:L=>{const v=sum(L.filter(isSave));return{p:v/200,txt:`حوّشت ${fmt(v)} من 200`}}},
 {id:'nospend3',t:'3 أيام بدون صرف',d:'اختار 3 أيام هالأسبوع وما تصرف فيها ولا درهم',calc:(L,W)=>{const days=new Set(L.filter(x=>!isSave(x)).map(x=>x.d));let c=0;for(let d=new Date(W.s);d<W.t;d.setDate(d.getDate()+1))if(!days.has(ymd(d)))c++;return{p:c/3,txt:`${c} من 3 أيام`}}},
 {id:'under',t:'خلك تحت حدك اليومي 5 أيام',d:'كل يوم تصرف أقل من المعدل اليومي لراتبك',calc:(L,W)=>{const avg=S.salary/30;let c=0;for(let d=new Date(W.s);d<=W.t;d.setDate(d.getDate()+1)){const k=ymd(d);if(sum(L.filter(x=>x.d===k&&!isSave(x)))<=avg)c++}return{p:c/5,txt:`${c} من 5 أيام`}}},
 {id:'logdaily',t:'افتح التطبيق كل يوم',d:'افتح «فلوسي» 7 أيام ورا بعض وسجّل مصاريفك',calc:(L,W)=>{const o=new Set(S.opens||[]);let c=0;for(let d=new Date(W.s);d<=W.t;d.setDate(d.getDate()+1))if(o.has(ymd(d)))c++;return{p:c/7,txt:`${c} من 7 أيام`}}}];
function curChal(){const W=weekRange(),seed=Math.floor(W.s.getTime()/6048e5);S.wc=S.wc||{};const off=S.wc.k===W.key?(S.wc.o||0):0;return{W,c:WCH[(seed+off)%WCH.length]}}
function wWeekChal(){const{W,c}=curChal(),L=S.ex.filter(x=>x.d>=W.S&&x.d<W.E),r=c.calc(L,W),pc=Math.max(0,Math.min(1,r.p)),done=pc>=1,left=Math.round((W.e-W.t)/864e5);
  S.wcDone=S.wcDone||[];if(done&&!S.wcDone.includes(W.key)){S.wcDone.push(W.key);setTimeout(()=>{confetti(90);toast('مبروك! خلصت تحدي الأسبوع (+150 نقطة)',null)},500);save(1)}
  return`<div class="panel"><div class="ph"><h2>تحدي الأسبوع</h2>${done?'':'<button id="wcSkip">غيّر التحدي</button>'}</div>
   <p style="margin:0;font-size:18px;font-weight:700">${c.t}</p><p class="note" style="margin:4px 0 8px">${c.d}</p>
   <div class="xp" style="height:14px"><i style="width:${Math.round(pc*100)}%;${r.fail?'background:var(--coral)':''}"></i></div>
   <div class="left">${done?'✓ خلصته! أخذت 150 نقطة':r.txt} · ${left>1?'باقي '+left+' أيام':'آخر يوم!'}</div>
   <p class="note" style="margin:8px 0 0">خلصت ${(S.wcDone||[]).length} ${(S.wcDone||[]).length===1?'تحدي':'تحديات'} لين الحين</p></div>`}
document.addEventListener('click',e=>{if(e.target.closest('#wcSkip')){const W=weekRange();S.wc=S.wc&&S.wc.k===W.key?{k:W.key,o:(S.wc.o||0)+1}:{k:W.key,o:1};save();render();sfx('pop')}});
// ---------- yearly wrapped ----------
const WBG=['linear-gradient(160deg,#3b1d8f,#e83e8c)','linear-gradient(160deg,#0b2f5a,#1fb58f)','linear-gradient(160deg,#ff8a3d,#e83e8c)','linear-gradient(160deg,#6a2be0,#4cc9f0)','linear-gradient(160deg,#00473d,#b8f35d)','linear-gradient(160deg,#8a2f5b,#ffd23f)','linear-gradient(160deg,#1e1352,#ff6b6b)','linear-gradient(160deg,#3b1d8f,#ffd23f)'];
function persona(top){const n=(top||'');if(/أكل|مطعم/.test(n))return['عاشق الأكل','بطنك يحكم، بس فلوسك تستاهل تشبع بعد'];if(/مواصلات/.test(n))return['ابن الشارع','سيارتك تعرف الإمارات كلها'];if(/شخصية/.test(n))return['ملك الكشخة','الأناقة لها ثمن، وأنت دافعه'];if(/إيجار|سكن/.test(n))return['رب البيت','بيتك أولويتك، وهذا شي يحسب لك'];if(/فواتير/.test(n))return['ملتزم بالفواتير','ولا فاتورة تفلت منك'];if(/توفير/.test(n))return['الموفّر الحكيم','أنت من النوع اللي يفكر في بكرة'];return['المتوازن','موزّع فلوسك بحكمة']}
function wrappedSlides(){const y=new Date().getFullYear(),Y=String(y),L=S.ex.filter(x=>x.d.startsWith(Y)),sp=L.filter(x=>!isSave(x)),tot=sum(sp);
  if(!L.length)return[{bg:0,h:`<div>${buddySVG('ok',120,true)}</div><h3>سنتك مع فلوس</h3><p>ما سجلت مصاريف كفاية للحين. سجّل كم يوم وارجع لي، بسوي لك تقرير يستاهل</p>`}];
  const bc={};sp.forEach(x=>{const c=catOf(x.c),n=c?c.n:'بدون بند';bc[n]=(bc[n]||0)+x.a});const cats=Object.entries(bc).sort((a,b)=>b[1]-a[1]);const top=cats[0]||['',0];
  const bd={};sp.forEach(x=>bd[x.d]=(bd[x.d]||0)+x.a);const big=Object.entries(bd).sort((a,b)=>b[1]-a[1])[0];
  const nt={};sp.forEach(x=>{const k=(x.t||'').trim();if(k)nt[k]=(nt[k]||0)+1});const fav=Object.entries(nt).sort((a,b)=>b[1]-a[1])[0];
  const bm={};sp.forEach(x=>{const m=+x.d.slice(5,7);bm[m]=(bm[m]||0)+x.a});const ms=Object.entries(bm).sort((a,b)=>a[1]-b[1]);
  const saved=sum(L.filter(isSave));const gdone=(S.goals||[]).filter(g=>gLeft(g)===0&&g.target>0).length;
  const ns=[0,1,2,3,4,5,6,7,8,9,10,11].reduce((a,k)=>{const Q=period(-k);return Q.S.startsWith(Y)||Q.E.startsWith(Y)?a+noSpend(Q).cnt:a},0);
  const X=xpInfo(),pr=persona(top[0]),mx=cats.length?cats[0][1]:1;
  const s=[{bg:0,h:`<div>${buddySVG('party',130,true)}</div><span class="pill">${Y}</span><h3>سنتك مع «فلوس»</h3><p>جهّزت لك ملخص سنتك مع الفلوس. جاهز؟</p>`},
   {bg:1,h:`<span class="k">هالسنة صرفت</span><div class="v">${fmt(tot)}<small> درهم</small></div><p>على ${fmt(sp.length)} مصروف سجلته بنفسك. هذا التزام يستاهل تصفيق</p>`},
   {bg:2,h:`<span class="k">أكثر شي صرفت عليه</span><h3>${esc(top[0])}</h3><div class="v">${tot?Math.round(top[1]/tot*100):0}<small>%</small></div><div class="bars2">${cats.slice(0,4).map(([n,v])=>`<div><span>${esc(n)}</span><i style="width:${v/mx*100}%"></i><b>${fmt(v)}</b></div>`).join('')}</div>`},
   big?{bg:3,h:`<span class="k">أغلى يوم عندك</span><h3>${nice(parse(big[0]))}</h3><div class="v">${fmt(big[1])}<small> درهم</small></div><p>${big[1]>S.salary*.2?'يوم تاريخي! نتمنى كان يستاهل':'حتى أغلى يوم ما كان مبالغ فيه، زين'}</p>`}:null,
   fav?{bg:4,h:`<span class="k">مكانك المفضل</span><h3>«${esc(fav[0])}»</h3><div class="v">${fav[1]}<small> مرة</small></div><p>${fav[1]>20?'أعتقد يعرفونك بالاسم هناك':'تحبه وما تبالغ فيه'}</p>`}:null,
   ms.length>1?{bg:5,h:`<span class="k">أوفر شهر</span><h3>${MON[+ms[0][0]-1]}</h3><p>صرفت فيه ${fmt(ms[0][1])} بس</p><span class="k" style="margin-top:14px">وأغلى شهر</span><h3>${MON[+ms[ms.length-1][0]-1]}</h3><p>${fmt(ms[ms.length-1][1])} درهم</p>`}:null,
   {bg:6,h:`<span class="k">حوّشت هالسنة</span><div class="v">${fmt(saved)}<small> درهم</small></div><p>${gdone?`وحققت ${gdone} ${gdone===1?'هدف':'أهداف'}!`:'والسنة الجاية نحقق أهدافك سوا'} · ${ns} يوم بدون صرف</p>`},
   {bg:7,h:`<div>${buddySVG('happy',110,true)}</div><span class="k">شخصيتك المالية</span><h3>${pr[0]}</h3><p>${pr[1]}</p><span class="pill">مستوى ${X.lv+1}: ${X.title}</span><button class="wrapBtn" id="wcopy" style="max-width:300px;margin-top:10px">انسخ ملخصي</button>`}].filter(Boolean);
  s.txt=`سنتي ${Y} مع «فلوسي وين راحت»: صرفت ${fmt(tot)} درهم، أكثر شي على ${top[0]}، وحوّشت ${fmt(saved)} درهم. شخصيتي المالية: ${pr[0]}`;return s}
let WS=null,wi=0,wt=0;
function wShow(){const d=$('wrapd'),s=WS[wi];d.style.background=WBG[s.bg%WBG.length];$('wslide').innerHTML=s.h;$('wbars').innerHTML=WS.map((_,i)=>`<i class="${i<wi?'done':i===wi?'cur':''}"><b></b></i>`).join('');clearTimeout(wt);wt=setTimeout(()=>wGo(1),5500);sfx('pop');if(wi===WS.length-1)setTimeout(()=>confetti(80),400)}
function wGo(d){wi+=d;if(wi<0)wi=0;if(wi>=WS.length){wClose();return}wShow()}
function wOpen(){WS=wrappedSlides();wi=0;$('wrapd').hidden=false;wShow()}
function wClose(){clearTimeout(wt);$('wrapd').hidden=true}
document.addEventListener('click',e=>{if(e.target.closest('#wrapOpen')){wOpen();return}const d=e.target.closest('#wrapd');if(!d)return;if(e.target.closest('#wclose')){wClose();return}
  if(e.target.closest('#wcopy')){navigator.clipboard.writeText(WS.txt).then(()=>{e.target.textContent='✓ انتسخ'},()=>{});clearTimeout(wt);return}
  const x=e.clientX-d.getBoundingClientRect().left;wGo(x<d.clientWidth/3?1:-1)});
// ---------- national day ----------
const NATN=new Date().getFullYear()-1971;
const FLAG='<svg class="flagw" viewBox="0 0 120 72" aria-hidden="true"><defs><clipPath id="fwc"><path class="fwp" d="M0 6 Q30 0 60 6 T120 6 V66 Q90 72 60 66 T0 66Z"/></clipPath></defs><g clip-path="url(#fwc)"><rect width="120" height="24" y="0" fill="#00843d"/><rect width="120" height="24" y="24" fill="#fff"/><rect width="120" height="24" y="48" fill="#111"/><rect width="32" height="72" fill="#ef3340"/></g></svg>';
function wNatl(){S.natl=S.natl||[];const y=new Date().getFullYear();if(!S.natl.includes(y)){S.natl.push(y);save(1)}
  return`<div class="panel natban"><div class="natfl">${FLAG}</div><div><h3>عيد الاتحاد الـ${NATN}</h3><button class="linkb" id="natBtn" style="color:inherit;padding:0">احتفل مع «فلوس»</button></div><button class="x" id="natX" aria-label="إخفاء">×</button></div>`}
function fireworks(){if(RM)return;const cols=['#ef3340','#00843d','#ffffff','#ffd23f'];for(let b=0;b<5;b++){const cx=40+Math.random()*(Math.min(innerWidth,460)-80)+(innerWidth>460?(innerWidth-460)/2:0),cy=80+Math.random()*innerHeight*.4;
  setTimeout(()=>{for(let i=0;i<26;i++){const d=document.createElement('i');d.className='confetti';d.style.cssText=`left:${cx}px;top:${cy}px;width:6px;height:6px;border-radius:50%;background:${cols[(i+b)%cols.length]};box-shadow:0 0 8px ${cols[(i+b)%cols.length]}`;document.body.append(d);
   const a=i/26*Math.PI*2,r=70+Math.random()*60;const an=d.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r+40}px) scale(.3)`,opacity:0}],{duration:1100+Math.random()*400,easing:'cubic-bezier(.1,.7,.3,1)'});an.onfinish=()=>d.remove()}sfx('pop')},b*260)}}
document.addEventListener('click',e=>{if(e.target.closest('#natX')){S.natlHide=new Date().getFullYear();save(1);render();return}if(e.target.closest('#natBtn')){fireworks();setTimeout(()=>confetti(80),900);buddyParty=Date.now();setTimeout(render,1400)}});
