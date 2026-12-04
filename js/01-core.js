// فلوسي وين راحت — الحالة والحفظ والرسم الرئيسي
const COLORS=['#c8f169','#7cc6fe','#f4c27a','#c3a6ff','#5fd3b5','#ff9bc2','#ffd84d','#a3b1ff'];
const DEF=[['إيجار وسكن',30],['فواتير',10],['أكل وبقالة',15],['مواصلات',10],['توفير',20],['مصاريف شخصية',10],['أخرى',5]];
const MON=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const LS='salary-app-v1';
let dict=null,imgOK=false,qPending=[],advOK=false,sample=null,turns=[],actl=null;
let S={salary:0,payday:1,cats:[],ex:[]},off=0,selCat=null,ref=null,busy=false,dirty=false,timer=null,undoFn=null,status='';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('en-US');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const dim=(y,m)=>new Date(y,m+1,0).getDate();
const at=(y,m)=>{const t=new Date(y,m,1);return new Date(t.getFullYear(),t.getMonth(),Math.min(S.payday,dim(t.getFullYear(),t.getMonth())))};
function period(o){const t=new Date();t.setHours(0,0,0,0);let y=t.getFullYear(),m=t.getMonth();if(t<at(y,m))m--;const s=at(y,m+o),e=at(y,m+o+1);return{s,e,S:ymd(s),E:ymd(e),today:t}}
const pays=()=>S.pays&&S.pays.length?S.pays:[{d:S.payday,a:S.salary}];
function payDates(P){return pays().map((p,i)=>{for(const k of[0,1]){const y=P.s.getFullYear(),m=P.s.getMonth()+k,t=new Date(y,m,1),d=new Date(t.getFullYear(),t.getMonth(),Math.min(p.d,dim(t.getFullYear(),t.getMonth())));if(d>=P.s&&d<P.e)return{i,a:p.a,day:p.d,dt:d}}return null}).filter(Boolean).sort((x,y)=>x.dt-y.dt)}
function setPays(list){list=list.filter(p=>p.a>0);S.pays=list;S.salary=list.reduce((s,p)=>s+p.a,0);S.payday=list[0].d}
function payFields(){const ps=pays(),two=ps.length>1,p1=ps[0]||{d:1,a:''},p2=ps[1]||{d:15,a:''};
 return`<label class="f">كيف ينزل راتبك؟</label><div class="seg"><label><input type="radio" name="pm" value="1" ${two?'':'checked'}><span>دفعة وحدة</span></label><label><input type="radio" name="pm" value="2" ${two?'checked':''}><span>دفعتين</span></label></div>
 <div class="row2"><div><label class="f" for="a1"><span class="p2l" ${two?'':'hidden'}>الدفعة الأولى: </span>المبلغ (درهم)</label><input id="a1" class="amt num" inputmode="decimal" placeholder="مثلاً 6000" value="${p1.a||''}"></div><div><label class="f" for="d1">يوم نزولها</label><input id="d1" type="number" min="1" max="31" inputmode="numeric" value="${p1.d}"></div></div>
 <div class="row2 p2" ${two?'':'hidden'}><div><label class="f" for="a2">الدفعة الثانية: المبلغ (درهم)</label><input id="a2" class="amt num" inputmode="decimal" placeholder="مثلاً 6000" value="${p2.a||''}"></div><div><label class="f" for="d2">يوم نزولها</label><input id="d2" type="number" min="1" max="31" inputmode="numeric" value="${p2.d}"></div></div>`}
function readPays(f){const two=(f.querySelector('input[name=pm]:checked')||{}).value==='2',dd=id=>Math.min(31,Math.max(1,parseInt($(id).value)||1));
 const l=[{d:dd('d1'),a:num($('a1').value)}];if(two)l.push({d:dd('d2'),a:num($('a2').value)});
 for(const [i,p] of l.entries())if(!(p.a>0)){$(i?'a2':'a1').focus();return null}
 if(two&&l[0].d===l[1].d){$('d2').focus();return null}return l}
const nice=d=>d.getDate()+' '+MON[d.getMonth()];
const catOf=id=>S.cats.find(c=>c.id===id);
// تنظيف أي بيانات داخلة (من الجوال، نسخة احتياطية، أو السحابة) عشان ما تكسر التطبيق ولا تشغّل كود
const HEXC=/^#[0-9a-f]{6}$/i,DAY=/^\d{4}-\d{2}-\d{2}$/;
function clean(d){d=Object.assign({salary:0,payday:1,cats:[],ex:[]},d&&typeof d==='object'?d:{});const str=(v,n)=>String(v??'').slice(0,n||60),arr=v=>Array.isArray(v)?v.filter(x=>x&&typeof x==='object'):[];
  d.salary=+d.salary||0;d.payday=Math.min(31,Math.max(1,parseInt(d.payday)||1));
  d.cats=arr(d.cats).map(c=>({...c,id:str(c.id,40),n:str(c.n,30),b:+c.b||0,c:HEXC.test(c.c)?c.c:'#9cb0a9'}));
  d.ex=arr(d.ex).map(x=>({...x,id:str(x.id,40),c:x.c==null?null:str(x.c,40),a:+x.a||0,t:str(x.t),d:DAY.test(x.d)?x.d:ymd(new Date()),ts:+x.ts||0}));
  ['inc','goals','debts','bills'].forEach(k=>{if(d[k]!=null)d[k]=arr(d[k]).map(o=>({...o,id:str(o.id,40),n:o.n==null?o.n:str(o.n,40),t:o.t==null?o.t:str(o.t),c:o.c==null?o.c:(k==='goals'?(HEXC.test(o.c)?o.c:'#7cc6fe'):str(o.c,40)),a:o.a==null?o.a:+o.a||0,d:o.d==null?o.d:(DAY.test(o.d)?o.d:ymd(new Date()))}))});
  if(d.pays!=null)d.pays=arr(d.pays).map(p=>({d:Math.min(31,Math.max(1,parseInt(p.d)||1)),a:+p.a||0})).filter(p=>p.a>0);
  return d}
try{const l=JSON.parse(localStorage.getItem(LS)||'null');if(l&&typeof l==='object')S=clean(l)}catch(e){}

let quotaWarned=0;
function save(quiet){
  if(!quiet)S.savedAt=Date.now();
  try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){if(!quotaWarned){quotaWarned=1;setTimeout(()=>toast('ذاكرة الجوال ممتلئة! سوّ نسخة احتياطية من ⚙️ الحين',null),300)}}
  if(!quiet&&window.cloudSave)window.cloudSave();
  if(!ref)return;clearTimeout(timer);timer=setTimeout(flush,700);
}
async function flush(){
  if(busy){dirty=true;return}busy=true;setSt('يحفظ…');
  try{await ref.set(JSON.parse(JSON.stringify(S)));setSt('محفوظ')}catch(e){setSt('ما انحفظ، بنحاول مرة ثانية');dirty=true;await new Promise(r=>setTimeout(r,2500))}
  busy=false;if(dirty){dirty=false;flush()}
}
function setSt(t){status=t;const el=$('st');if(el)el.textContent=t}

const PAGES={home:['الرئيسية','<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],spend:['المصاريف','<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 10h18M8 15h3"/>'],goals:['الأهداف','<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>'],debts:['الالتزامات','<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>'],advisor:['المستشار','<path d="M4 5h16v11H9l-5 4z"/><path d="M9 10h6"/>'],reports:['التقارير','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>']};
const WIDGETS={wchal:'تحدي الأسبوع',streak:'السلسلة والمستوى',quick:'تسجيل سريع',badges:'الأوسمة',alerts:'التنبيهات',score:'صحتك المالية',weekly:'ملخصك الأسبوعي',challenge:'التحدي',goals:'الأهداف',bills:'الفواتير الثابتة',add:'سجّل مصروف',recent:'آخر المصاريف',summary:'وين راح راتبك',cats:'البنود',debts:'الديون'};
const PRESETS=[['الفخم','#1c1917','#e8c77a',2],['الشعار','#3b1d8f','#ffe3a3',1],['الأخضر','#00463c','#e6f5c8'],['الكحلي','#0f2a4a','#cfe3ff'],['العنابي','#5c1a2e','#ffd9e2'],['القهوة','#3b2a20','#f3dfc1'],['الأسود','#121212','#e9e9e9'],['الفيروزي','#00525c','#c9f2ee'],['البنفسجي','#3d2466','#e5d9ff'],['الوردي','#8a2f5b','#ffe0ef']];
const FONTS={plex:['عصري','"IBM Plex Sans Arabic"','"Readex Pro"'],cairo:['عريض','"Cairo"','"Cairo"'],tajawal:['ناعم','"Tajawal"','"Tajawal"'],naskh:['كلاسيكي','"Noto Naskh Arabic"','"Noto Naskh Arabic"']};
const UIDEF={lux:1,grad:0,fam:'adult',main:'#3b1d8f',hi:'#ffe3a3',mode:'auto',size:'md',font:'plex',corners:'round',name:'فلوسي وين راحت',tabs:['home','spend','goals','debts','advisor','reports'],start:'home',home:['quick','alerts','streak','recent'],sound:1};
const ui=()=>{const u=Object.assign({},UIDEF,S.ui||{});if(S.ui&&!S.ui.picked&&(!S.ui.main||S.ui.main==='#00463c')){u.main=UIDEF.main;u.hi=UIDEF.hi;u.grad=1}if(!u.name||u.name==='راتبي')u.name=UIDEF.name;if(!u.hv2&&!u.home.includes('streak')){u.home=u.home.slice();u.home.splice(u.home.indexOf('quick')+1,0,'streak')}if(!u.hv3&&!u.home.includes('wchal')){u.home=u.home.slice();u.home.splice(u.home.indexOf('streak')+1,0,'wchal')}if(!u.lx1){u.lux=1;u.grad=0;u.main='#1c1917';u.hi='#e8c77a'}if(u.sound==null)u.sound=1;if(u.voice==null)u.voice=1;if(!u.hv4){u.home=UIDEF.home.slice()}return u};
let page=null;
const lum=hex=>{const m=/^#?([0-9a-f]{6})$/i.exec(hex||'');if(!m)return 0;const n=parseInt(m[1],16),f=c=>{c/=255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4};return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
const GRAD='radial-gradient(circle at 8% 0%,rgba(31,181,143,.55) 0,transparent 42%),radial-gradient(circle at 100% 0%,rgba(255,107,107,.75) 0,transparent 40%),radial-gradient(circle at 70% 120%,rgba(232,62,140,.45) 0,transparent 45%),linear-gradient(135deg,#0b2f5a,#3b1d8f 55%,#6a2be0)';
function applyUI(){const u=ui(),r=document.documentElement.style,light=lum(u.main)>.4;
  r.setProperty('--heroBg',u.grad?GRAD:'var(--g)');r.setProperty('--btn',u.grad?'linear-gradient(135deg,#ff8a3d,#e83e8c)':'var(--acc)');r.setProperty('--btnInk',u.grad?'#fff':'var(--accInk)');
  r.setProperty('--dailyBg',u.grad?'linear-gradient(135deg,#ffd23f,#ff9ac9)':'var(--hi)');r.setProperty('--dailyInk',u.grad?'#2d1b7a':'var(--onHi)');
  r.setProperty('--acc',u.grad?'light-dark(#6a2be0,#c3a6ff)':'light-dark(var(--main),var(--hi))');
  document.body.classList.toggle('lux',!!u.lux);
  const darkNow=u.mode==='dark'||(u.mode==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
  if(u.lux&&!darkNow){r.setProperty('--heroBg','radial-gradient(120% 80% at 85% -10%,rgba(232,199,122,.45) 0,transparent 55%),linear-gradient(165deg,#fffaf0,#f3e7cf 75%)')}
  if(u.lux&&darkNow){r.setProperty('--heroBg','radial-gradient(120% 80% at 85% -10%,rgba(232,199,122,.28) 0,transparent 55%),radial-gradient(90% 60% at 0% 110%,rgba(232,199,122,.12) 0,transparent 60%),linear-gradient(165deg,#292524,#0c0a09 70%)');r.setProperty('--hInk','#faf6ee');r.setProperty('--hSoft','#d9c08a');r.setProperty('--hLine','rgba(232,199,122,.22)')}
  if(u.lux&&!darkNow){r.setProperty('--hInk','#1c1917');r.setProperty('--hSoft','#7a4a05');r.setProperty('--hLine','rgba(161,98,7,.2)')}
  if(u.lux){
    r.setProperty('--btn','linear-gradient(135deg,#f3dc9c,#d4ad5a 60%,#c9a24d)');r.setProperty('--btnInk','#1c1917');r.setProperty('--dailyBg','linear-gradient(135deg,#f6e7bd,#e8c77a)');r.setProperty('--dailyInk','#1c1917');r.setProperty('--acc','light-dark(#a16207,#e8c77a)');r.setProperty('--onHi','#1c1917');r.setProperty('--hfont','"El Messiri"')}
  const occ0=(u.occ??1)&&S.salary&&!u.lux?occasion():null;document.body.classList.toggle('natl',!!(occ0&&occ0[0]==='national'));
  if(occ0&&occ0[0]==='national'){r.setProperty('--heroBg','radial-gradient(circle at 100% 0%,rgba(239,51,64,.55) 0,transparent 40%),radial-gradient(circle at 0% 100%,rgba(255,255,255,.12) 0,transparent 40%),linear-gradient(150deg,#00843d,#0b4d2a 50%,#111 100%)');r.setProperty('--btn','linear-gradient(135deg,#ef3340,#00843d)');r.setProperty('--dailyBg','linear-gradient(135deg,#fff,#d9f5e3)');r.setProperty('--dailyInk','#0b4d2a');r.setProperty('--acc','light-dark(#00843d,#5fd38f)')}
  const fam=u.fam||'adult';document.body.classList.toggle('easy',fam!=='adult');document.body.classList.toggle('kids',fam==='kids');
  r.setProperty('--main',u.main);r.setProperty('--hi',u.hi);r.setProperty('--hInk',light?'#111':'#fff');r.setProperty('--hSoft',light?'rgba(0,0,0,.62)':u.hi);
  r.setProperty('--hLine',light?'rgba(0,0,0,.14)':'rgba(255,255,255,.2)');r.setProperty('--onHi',lum(u.hi)>.4?(light?'#111':u.main):'#fff');
  r.setProperty('--r',u.corners==='sharp'?'6px':u.corners==='soft'?'28px':'18px');const f=FONTS[u.font]||FONTS.plex;r.setProperty('--font',f[1]);r.setProperty('--hfont',f[2]);
  document.body.style.zoom={sm:.92,md:1,lg:1.12,xl:1.24}[u.size]||1;
  if(u.mode==='auto')document.documentElement.removeAttribute('data-theme');else document.documentElement.setAttribute('data-theme',u.mode);
  $('appName').textContent=u.name;document.title=u.name}
function curPage(){const u=ui(),hsh=location.hash.slice(1);return PAGES[hsh]?hsh:(page||u.start||'home')}
function go(pg,scroll){page=pg;try{if(location.hash.slice(1)!==pg)history.replaceState(null,'','#'+pg)}catch(e){}render();if(scroll!==false)window.scrollTo(0,0)}
window.addEventListener('hashchange',()=>{const h2=location.hash.slice(1);if(PAGES[h2]&&h2!==page){page=h2;render();window.scrollTo(0,0)}});

const SEC=[['سجّل بسرعة','#7b2ff7','<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'],['سجّل مصروف','#7b2ff7','<path d="M12 5v14M5 12h14"/>'],['تنبيهات','#ff6b6b','<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>'],
 ['صحتك المالية','#1fb58f','<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>'],['ملخصك الأسبوعي','#2f9fe0','<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>'],
 ['أهدافك','#f4a100','<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>'],['حصّالتي','#f4a100','<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>'],
 ['آخر المصاريف','#e83e8c','<path d="M12 7v5l3 2"/><circle cx="12" cy="12" r="8"/>'],['البنود','#4caf1a','<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'],
 ['المصاريف','#e83e8c','<path d="M4 6h16M4 12h16M4 18h10"/>'],['الدخل الإضافي','#1fb58f','<path d="M12 19V5M6 11l6-6 6 6"/>'],['الديون','#ff6b6b','<path d="M12 3v18M17 7H9.5a3 3 0 0 0 0 6h5a3 3 0 0 1 0 6H6"/>'],
 ['الفواتير الثابتة','#2f9fe0','<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>'],['صندوق الطوارئ','#2f80ed','<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>'],['تحدي','#ff8a3d','<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 3M17 6h3a3 3 0 0 1-3 3"/>'],
 ['أوسمتك','#f4a100','<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>'],['التوقع','#6a2be0','<path d="M4 18l5-6 4 3 7-9"/><path d="M15 6h5v5"/>'],['صرفك يوم بيوم','#1fb58f','<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'],['وين راح','#e83e8c','<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>']];
function decorate(){document.querySelectorAll('.pg.on .empty:not(.mz)').forEach(e=>{e.classList.add('mz');const d=document.createElement('div');d.className='emz';d.innerHTML=buddySVG('ok',64,true);e.prepend(d)});document.querySelectorAll('.pg.on .panel, .pg.on .ahead').forEach(pn=>{const h2=pn.querySelector('h2');if(!h2||h2.classList.contains('dh'))return;const t=h2.textContent.trim(),m=SEC.find(s=>t.startsWith(s[0]));if(!m)return;
  pn.style.setProperty('--tc',m[1]);pn.classList.add('tt');h2.classList.add('dh');const i=document.createElement('span');i.className='hic';i.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${m[2]}</svg>`;h2.prepend(i)});
  if(document.body.classList.contains('kids'))kidWords()}
const KIDW=[['الرواتب','المصاريف'],['راتبك','مصروفك'],['راتبي','مصروفي'],['الراتب','المصروف'],['راتب','مصروف'],['أهدافك','حصّالتي'],['الأهداف','حصّالتي'],['لأهدافك','لحصّالتك'],['هدف جديد','حصّالة جديدة'],['+ هدف','+ حصّالة']];
function kidWords(){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(n.parentElement&&n.parentElement.closest('script,style,textarea,#msgs'))continue;let v=n.nodeValue,o=v;for(const[a,b] of KIDW)v=v.split(a).join(b);if(v!==o)n.nodeValue=v}}
function render(){
  applyUI();markOpen();{const f=$('advFace');if(f&&!f.firstChild)f.innerHTML=buddySVG('happy',60)}const u=ui();page=curPage();if(page==='advisor'&&!advOK)page='home';
  const P=period(off),inP=S.ex.filter(x=>x.d>=P.S&&x.d<P.E);
  const spent=inP.reduce((a,x)=>a+x.a,0);
  $('nav').innerHTML=S.salary&&!['debts','advisor','goals'].includes(page)?`<button id="prev" aria-label="الفترة السابقة">›</button><span>${nice(P.s)} – ${nice(new Date(P.e.getTime()-864e5))}</span><button id="next" aria-label="الفترة التالية" ${off>=0?'disabled style="opacity:.35"':''}>‹</button>`:'';
  document.querySelectorAll('.pg').forEach(s=>s.classList.toggle('on',!!S.salary&&s.dataset.pg===page));
  if(!S.salary){renderSetup();$('tabs').style.display='none';$('fab').hidden=true;return}
  const FT={simple:['home','spend','goals','advisor'],kids:['home','goals','spend']}[u.fam];let tabs;if(FT){tabs=FT.filter(t=>t!=='advisor'||advOK);if(!tabs.includes(page))page='home'}else{tabs=u.tabs.filter(t=>PAGES[t]&&(t!=='advisor'||advOK));Object.keys(PAGES).forEach(t=>{if(!tabs.includes(t)&&(t!=='advisor'||advOK))tabs.push(t)})}
  document.querySelectorAll('.pg').forEach(s=>s.classList.toggle('on',s.dataset.pg===page));
  ({home:'pgHome',spend:'pgSpend',goals:'pgGoals',debts:'pgDebts',reports:'charts'});['pgHome','pgSpend','pgGoals','pgDebts','charts'].forEach(id=>{const k={pgHome:'home',pgSpend:'spend',pgGoals:'goals',pgDebts:'debts',charts:'reports'}[id];if(k!==page)$(id).innerHTML=''});
  $('fab').hidden=page==='home'||page==='advisor'||page==='spend';$('abName').textContent=u.name;
  $('tabs').style.display='';$('tabs').innerHTML=tabs.map(t=>`<a href="#${t}" data-go="${t}" class="${t===page?'on':''}" ${t===page?'aria-current="page"':''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PAGES[t][1]}</svg>${PAGES[t][0]}</a>`).join('');
  // ring
  const R=80,C=2*Math.PI*R;let acc=0,segs='';
  const by={};inP.forEach(x=>by[x.c||'_']=(by[x.c||'_']||0)+x.a);
  const keys=[...S.cats.map(c=>c.id),'_'];
  for(const k of keys){const v=by[k]||0;if(!v)continue;const f=Math.min(v/S.salary,1-acc);if(f<=0)break;const col=k==='_'?'#9cb0a9':catOf(k).c;
    segs+=`<circle cx="100" cy="100" r="${R}" fill="none" stroke="${col}" stroke-width="24" stroke-dasharray="${f*C} ${C}" stroke-dashoffset="${-acc*C}"/>`;acc+=f}
  const cur=off===0,PD=payDates(P),two=PD.length>1;
  const incL=(S.inc||[]).filter(x=>x.d>=P.S&&x.d<P.E&&(!cur||x.d<=ymd(P.today))),incP=incL.reduce((a,x)=>a+x.a,0);
  const recv=cur?PD.filter(x=>x.dt<=P.today).reduce((a,x)=>a+x.a,0):S.salary,have=recv+incP-spent,pend=S.salary-recv;
  const nx=cur?PD.find(x=>x.dt>P.today):null,nxt=nx?nx.dt:P.e,dl=Math.max(1,Math.round((nxt-P.today)/864e5));
  if(cur&&pend>0){const f=pend/S.salary;segs+=`<circle cx="100" cy="100" r="${R}" fill="none" style="stroke:var(--hi)" stroke-opacity=".42" stroke-width="24" stroke-dasharray="${f*C} ${C}" stroke-dashoffset="${-(1-f)*C}"/>`}
  $('abNum').innerHTML=`${have<0?'صرفت زيادة':cur&&pend>0?'معك':'باقي'} <b>${fmt(Math.abs(have))}</b>`;
  if(page!=='home'){
    $('hero').innerHTML=`<div class="mini"><div><span>${have<0?'صرفت زيادة':cur&&pend>0?'معك الحين':'باقي لك'}</span><b class="${have<0?'neg':''}">${fmt(Math.abs(have))}</b></div><div><span>صرفت</span><b>${fmt(spent)}</b></div><div><span>${cur?'باليوم تقدر':'الراتب'}</span><b>${cur?fmt(Math.max(0,have)/dl):fmt(S.salary)}</b></div></div>`;
  }else{
  const todayK=ymd(P.today),spT=cur?sum(inP.filter(x=>x.d===todayK&&!isSave(x))):0,allow=Math.max(0,have+spT)/dl;
  $('hero').innerHTML=buddyHTML({have,spT,allow,dl,cur,n:S.ex.length})+`<div class="hg2">
   <div class="ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="${R}" fill="none" style="stroke:var(--hLine)" stroke-width="24"/>${segs}</svg>
    <div class="c"><small>${have<0?'صرفت زيادة بـ':cur&&pend>0?'معك الحين':'باقي لك'}</small><div class="big num ${have<0?'neg':''}">${fmt(Math.abs(have))}</div><small>درهم</small></div></div>
   <div class="kf">
     <div><span>صرفت</span><b class="num">${fmt(spent)}</b></div>
     <div><span>${cur&&pend>0?'جاية لك':'الراتب'}</span><b class="num">${fmt(cur&&pend>0?pend:S.salary)}</b></div>
     <div><span>${cur?(two&&nx?'الدفعة الجاية بعد':'الراتب الجاي بعد'):'عدد المصاريف'}</span><b class="num">${cur?dl+' <small>'+(dl===1?'يوم':dl<11?'أيام':'يوم')+'</small>':inP.length}</b></div>
   </div></div>
   ${cur?`<div class="daily"><span>تقدر تصرف باليوم <small>لين ${two&&nx?'الدفعة الجاية':'الراتب الجاي'}</small></span><b class="num">${fmt(Math.max(0,have)/dl)} <span class="cur">درهم</span></b></div>`:''}
   ${incP?`<p class="hnote">دخل إضافي هالفترة: <b class="num">${fmt(incP)}</b> درهم</p>`:''}
   <div class="hfoot">${two?PD.map((x,k)=>{const got=!cur||x.dt<=P.today;return`<span class="pchip ${got?'got':''}">${got?'✓':'○'} ${fmt(x.a)} · ${nice(x.dt)}</span>`}).join(''):''}<span class="st" id="st">${esc(status)}</span><button class="linkb" id="setBtn">تعديل الراتب</button></div>`;}
  // pieces
  const used=keys.filter(k=>by[k]).map(k=>({n:k==='_'?'بدون بند':catOf(k).n,c:k==='_'?'#9cb0a9':catOf(k).c,v:by[k]})).sort((a,b)=>b.v-a.v);
  const tot=Math.max(S.salary,spent);
  const wSummary=`<div class="panel"><h2>وين راح راتبك</h2>
    <div class="stackb">${used.map(u=>`<i style="width:${u.v/tot*100}%;background:${u.c}" title="${esc(u.n)}"></i>`).join('')}</div>
    <div class="left">${Math.round(spent/S.salary*100)}% مصروف · ${Math.max(0,100-Math.round(spent/S.salary*100))}% باقي</div>
    <ul class="split">${used.length?used.map(u=>`<li><span><i class="dot" style="background:${u.c}"></i>${esc(u.n)}</span><b>${fmt(u.v)} <small style="color:var(--mut);font-weight:400">${Math.round(u.v/spent*100)}%</small></b></li>`).join(''):'<li><span>ما فيه مصاريف للحين</span></li>'}</ul></div>`;
  if(!selCat||!catOf(selCat))selCat=S.cats[0]?.id||null;
  const planned=S.cats.reduce((a,c)=>a+c.b,0),free=S.salary-planned;
  const catRows=S.cats.map(c=>{const sp=by[c.id]||0,pc=c.b?Math.min(100,sp/c.b*100):(sp?100:0),l=c.b-sp;
    return`<button class="cat" data-cat="${c.id}"><div class="ch"><strong><i class="dot" style="background:${c.c}"></i>${esc(c.n)}</strong><em class="num">${fmt(sp)} من ${fmt(c.b)}</em></div>
    <div class="bar" role="progressbar" aria-label="${esc(c.n)}" aria-valuemin="0" aria-valuemax="${Math.round(c.b)}" aria-valuenow="${Math.round(sp)}"><i style="width:${pc}%;background:${l<0?'var(--coral)':c.c};box-shadow:inset 0 0 0 1px rgba(0,0,0,.18)"></i></div>
    <div class="left ${l<0?'over':''}">${l<0?'زايد '+fmt(-l)+' درهم عن الميزانية':'باقي '+fmt(l)+' درهم'}</div></button>`}).join('')
    +(by._?`<div class="cat"><div class="ch"><strong><i class="dot" style="background:#9cb0a9"></i>بدون بند</strong><em class="num">${fmt(by._)}</em></div></div>`:'');
  const exRow=x=>{const c=catOf(x.c);return`<div class="ex"><i class="dot" style="background:${c?c.c:'#9cb0a9'}"></i><div class="t">${esc(x.t||(c?c.n:'بدون بند'))}${x.t?`<small>${esc(c?c.n:'بدون بند')}</small>`:''}</div><span class="a">${fmt(x.a)}</span><button class="x" data-del="${x.id}" aria-label="حذف">×</button></div>`};
  const sorted=inP.slice().sort((a,b)=>b.d.localeCompare(a.d)||b.ts-a.ts);
  const days={};sorted.forEach(x=>(days[x.d]=days[x.d]||[]).push(x));
  const exList=Object.keys(days).map(d=>`<div class="day">${nice(parse(d))}</div>`+days[d].map(exRow).join('')).join('');
  const wAdd=`<form class="panel" id="addF"><h2>سجّل مصروف</h2>
    <label class="f" for="amt">المبلغ (درهم)</label><input id="amt" class="amt num" inputmode="decimal" placeholder="0" autocomplete="off">
    <label class="f">البند</label><div class="chips">${S.cats.map(c=>`<label class="chip"><input type="radio" name="c" value="${c.id}" ${c.id===selCat?'checked':''}><span><i class="dot" style="background:${c.c}"></i>${esc(c.n)}</span></label>`).join('')}</div>
    <div class="row2"><div><label class="f" for="note">ملاحظة</label><input id="note" placeholder="مثلاً: بقالة" maxlength="60"></div>
    <div><label class="f" for="dt">التاريخ</label><input id="dt" type="date" value="${ymd(new Date())}"></div></div>
    <button class="pri" type="submit">سجّل</button></form>`;
  const wCats=`<div class="panel"><div class="ph"><h2>البنود</h2><button id="addCat">+ بند</button></div>
    <p class="note">${free===0?'الراتب كله موزّع على البنود':free>0?'باقي '+fmt(free)+' درهم من الراتب ما وزعته':'وزّعت أكثر من راتبك بـ '+fmt(-free)+' درهم'}</p>${catRows||'<div class="empty">ما فيه بنود</div>'}</div>`;
  const wRecent=`<div class="panel"><div class="ph"><h2>آخر المصاريف</h2><button data-go="spend">الكل</button></div>${sorted.slice(0,5).map(exRow).join('')||'<div class="empty">ما سجلت شي للحين</div>'}</div>`;
  const W={natl:()=>wNatl(),wchal:()=>wWeekChal(),streak:()=>wStreak(),badges:()=>wBadges(),quick:()=>wQuick(),score:()=>wScore(true),weekly:()=>wWeekly(),challenge:()=>wChallenge(),alerts:()=>wAlerts(P,by),goals:()=>goalPanel(true),bills:()=>billPanel(P),add:()=>wAdd,recent:()=>wRecent,summary:()=>wSummary,cats:()=>wCats,debts:()=>debtPanel()};
  const HM={simple:['quick','streak','wchal','alerts','goals','recent'],kids:['quick','streak','wchal','goals','challenge','badges','recent']}[u.fam]||u.home;
  const HM2=(occasion()||[])[0]==='national'&&(u.occ??1)&&S.natlHide!==new Date().getFullYear()?['natl',...HM]:HM;
  if(page==='home')$('pgHome').innerHTML=(HM2.filter(k=>W[k]).map(k=>W[k]()).join(''))||'<div class="empty">الرئيسية فاضية، رتّبها من زر المظهر</div>';
  if(page==='spend')$('pgSpend').innerHTML=`<div>${wAdd.replace('id="addF"','id="addF" style="margin-bottom:20px"').replace(/id="(amt|note|dt)"/g,'id="$1"')}${wCats}</div><div><div class="panel"><h2>المصاريف</h2>${exList||'<div class="empty">ما سجلت شي في هذي الفترة</div>'}</div>${incL.length?`<div class="panel" style="margin-top:20px"><h2>الدخل الإضافي</h2>${incL.slice().sort((a,b)=>b.d.localeCompare(a.d)).map(x=>`<div class="ex"><i class="dot" style="background:#5fd3b5"></i><div class="t">${esc(x.t||'دخل')}<small>${nice(parse(x.d))}</small></div><span class="a" style="color:light-dark(#0b7a5e,#5fd3b5)">+${fmt(x.a)}</span><button class="x" data-delinc="${x.id}" aria-label="حذف">×</button></div>`).join('')}</div>`:''}</div>`;
  if(page==='spend'&&u.home.includes('add')){}
  if(page==='debts')$('pgDebts').innerHTML=billPanel(P)+debtPanel();
  if(page==='goals')$('pgGoals').innerHTML=emergencyCard()+goalPanel(false)+'<div class="cgrid" style="margin-top:20px">'+wChallenge()+wBadges()+'</div>';
  if(page==='reports'){$('charts').innerHTML=`<div class="panel"><div class="ph"><h2>صرفك يوم بيوم</h2></div>
    <div class="chart"><svg id="dchart" role="img" aria-label="رسم المصروف اليومي"></svg></div>
    <div class="leg"><span><i class="dot" style="background:var(--acc)"></i>يوم عادي</span><span><i class="dot" style="background:var(--coral)"></i>فوق المعدل اليومي</span><span><i style="width:16px;border-top:2px dashed var(--mut)"></i>المعدل اليومي ${fmt(S.salary/Math.round((P.e-P.s)/864e5))} درهم</span></div></div>${wSummary}`;
    daily={P,inP};requestAnimationFrame(drawDaily)}
  if(page==='reports')$('charts').insertAdjacentHTML('afterbegin','<button class="wrapBtn" id="wrapOpen">سنتك مع «فلوس» ✨</button>'+wScore(false)+wForecast());
  decorate();
  {const pc=lastAnimPage!==page;lastAnimPage=page;motion(pc)}
}
