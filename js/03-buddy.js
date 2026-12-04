// فلوسي وين راحت — «فلوس»، السلسلة والمستويات، الأصوات
// ---------- buddy «فلوس» ----------
const MOUTH={sleep:'<ellipse cx="60" cy="85" rx="5" ry="4" fill="#7a1f3d"/>',wow:'<ellipse cx="60" cy="85" rx="7" ry="8" fill="#7a1f3d"/>',happy:'<path d="M47 80 Q60 93 73 80" fill="none" stroke="#3a1236" stroke-width="3.4" stroke-linecap="round"/>',party:'<path d="M46 79 Q60 99 74 79 Z" fill="#7a1f3d"/><path d="M53 87 Q60 92 67 87" fill="#ff8fa3"/>',
 ok:'<path d="M51 83 Q60 88 69 83" fill="none" stroke="#3a1236" stroke-width="3.2" stroke-linecap="round"/>',worried:'<path d="M48 86 Q53 81 58 86 Q63 91 68 86 Q71 83 73 85" fill="none" stroke="#3a1236" stroke-width="3" stroke-linecap="round"/>',
 sad:'<path d="M48 89 Q60 78 72 89" fill="none" stroke="#3a1236" stroke-width="3.4" stroke-linecap="round"/>'};
function occasion(){const d=new Date(),M=d.getMonth()+1,D=d.getDate();let hm=0,hd=0;try{const f=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{month:'numeric',day:'numeric'}).formatToParts(d);hm=+f.find(x=>x.type==='month').value;hd=+f.find(x=>x.type==='day').value}catch(e){}
  if(hm===10&&hd<=3)return['eid','عيدكم مبارك! لا تنسى عيادي الصغار من بند «أخرى»'];
  if(hm===12&&hd>=9&&hd<=13)return['eid','عيد أضحى مبارك! انتبه لمصاريف العيد'];
  if(hm===9)return['ramadan','رمضان كريم! انتبه لمصاريف الفطور والغبقات'];
  if((M===11&&D>=28)||(M===12&&D<=5))return['national','عيد اتحاد سعيد! دام عزك يا وطن'];
  if((M===12&&D===31)||(M===1&&D<=2))return['newyear','سنة جديدة سعيدة! خلها سنة التوفير'];
  if(S.salary){const P=period(0);if(payDates(P).some(x=>ymd(x.dt)===ymd(P.today)))return['payday','يوم الراتب! حوّش أول شي قبل لا تصرف']}
  return null}
function outfit(o){if(!o)return'';
  if(o==='national')return'<path d="M8 80 Q60 102 112 80 L112 88 Q60 110 8 88Z" fill="#00732f"/><path d="M8 88 Q60 110 112 88 L112 94 Q60 116 8 94Z" fill="#fff"/><g transform="translate(98 6)"><rect x="0" y="0" width="2.5" height="40" fill="#7a5a3a"/><rect x="2.5" y="1" width="8" height="18" fill="#ff0000"/><rect x="10.5" y="1" width="16" height="6" fill="#00732f"/><rect x="10.5" y="7" width="16" height="6" fill="#fff"/><rect x="10.5" y="13" width="16" height="6" fill="#000"/></g>';
  if(o==='ramadan')return'<g transform="translate(96 2)"><path d="M10 0 V6" stroke="#ffd23f" stroke-width="2"/><rect x="2" y="6" width="16" height="22" rx="5" fill="#ffd23f" stroke="#b86e00" stroke-width="2"/><rect x="6" y="11" width="8" height="12" rx="3" fill="#fff3a6"/></g><path d="M14 12 A10 10 0 1 0 26 26 A8 8 0 1 1 14 12Z" fill="#ffd23f"/>';
  if(o==='eid'||o==='newyear')return'<path d="M48 26 L60 -4 L72 26 Z" fill="#c3a6ff"/><path d="M52 16 L68 16 M50 22 L70 22" stroke="#fff" stroke-width="2.5"/><circle cx="60" cy="-4" r="4" fill="#ffd23f"/><circle cx="20" cy="20" r="2.5" fill="#4cc9f0"/><circle cx="104" cy="14" r="2.5" fill="#ff8fc7"/><circle cx="96" cy="30" r="2" fill="#ffd23f"/>';
  if(o==='payday')return'<g><rect x="29" y="58" width="26" height="16" rx="7" fill="#1a1030"/><rect x="65" y="58" width="26" height="16" rx="7" fill="#1a1030"/><path d="M55 64 H65" stroke="#1a1030" stroke-width="3"/><path d="M33 61 L42 61" stroke="#fff" stroke-width="2" opacity=".6"/></g>';
  return''}
function buddySVG(m,size,noOutfit){const occ=noOutfit?null:occasion();const sleepy=m==='sleep';const brows=m==='worried'||m==='sad'?'<path d="M34 58 L48 62 M86 58 L72 62" stroke="#3a1236" stroke-width="3" stroke-linecap="round"/>':m==='party'?'<path d="M34 59 Q41 54 48 58 M72 58 Q79 54 86 59" stroke="#3a1236" stroke-width="3" fill="none" stroke-linecap="round"/>':'';
 return`<svg viewBox="0 0 120 100" aria-hidden="true"><defs>${document.body.classList.contains('lux')?'<linearGradient id="bdB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e2a8"/><stop offset=".5" stop-color="#d4a94f"/><stop offset="1" stop-color="#9a6a12"/></linearGradient>':'<linearGradient id="bdB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb347"/><stop offset=".55" stop-color="#ff6b6b"/><stop offset="1" stop-color="#e83e8c"/></linearGradient>'}</defs>
 <rect x="26" y="4" width="50" height="30" rx="6" fill="#4cc9f0" transform="rotate(-12 51 19)"/><rect x="50" y="2" width="48" height="30" rx="6" fill="#b8f35d" transform="rotate(10 74 17)"/>
 ${m==='party'?'<path d="M56 2 L64 -14 L72 2 Z" fill="#ffd23f" transform="translate(-2 14) rotate(-8 64 0)"/>':''}
 <rect x="8" y="24" width="104" height="72" rx="24" fill="url(#bdB)"/><rect x="8" y="24" width="104" height="24" rx="22" fill="#fff" opacity=".22"/>
 <ellipse cx="30" cy="80" rx="8" ry="5" fill="#ff8fc7" opacity=".85"/><ellipse cx="90" cy="80" rx="8" ry="5" fill="#ff8fc7" opacity=".85"/>
 ${sleepy?'<path d="M33 67 Q42 72 51 67 M69 67 Q78 72 87 67" stroke="#3a1236" stroke-width="3.2" fill="none" stroke-linecap="round"/><g class="zzz" font-family="sans-serif" font-weight="700" fill="#fff"><text x="96" y="20" font-size="14">z</text><text x="104" y="8" font-size="11">z</text><text x="110" y="-2" font-size="8">z</text></g>':''}<g class="eyes" ${sleepy?'style="display:none"':''}><circle cx="42" cy="66" r="10" fill="#fff"/><circle cx="78" cy="66" r="10" fill="#fff"/><circle cx="${m==='sad'?42:44}" cy="${m==='sad'?69:67}" r="5" fill="#2d1b4e"/><circle cx="${m==='sad'?78:80}" cy="${m==='sad'?69:67}" r="5" fill="#2d1b4e"/><circle cx="46" cy="64" r="1.8" fill="#fff"/><circle cx="82" cy="64" r="1.8" fill="#fff"/></g>
 ${brows}${MOUTH[m]||MOUTH.ok}<circle cx="104" cy="40" r="7" fill="#ffd23f" stroke="#e08a00" stroke-width="2"/>${outfit(occ&&occ[0])}</svg>`.replace('<svg viewBox="0 0 120 100"','<svg viewBox="0 -16 120 116"'+(size?` width="${size}" height="${size*.97}"`:''))}
let buddyIdx=0,buddyParty=0,buddyWoke=0,buddyWow=0;const REACT=['jump','spin','wiggle','squish'];
function greet(){const hr=new Date().getHours();return hr<5?'سهران؟':hr<12?'صباح الخير':hr<18?'مساء الخير':'مساء النور'}
function buddyMsgs(o){const d=fmt(o.allow),t=fmt(o.spT);
  if(!o.n)return['ok',['هلا! أنا «فلوس»، محفظتك. سجّل أول مصروف وخلني أرتب لك الدنيا','اكتب مثلاً «قهوة 15» تحت، وأنا أتكفل بالباقي']];
  if(buddyParty&&Date.now()-buddyParty<6000)return['party',['يا سلام عليك! كذا الشغل','إنجاز جديد! أنا فخور فيك']];
  const hr=new Date().getHours();if(o.cur&&hr<6&&!buddyWoke)return['sleep',['ششش… «فلوس» نايمة. سجّل بهدوء','Zzz… الساعة '+hr+' وأنت صاحي؟ نام عشان ما تتسوق أونلاين']];
  if(buddyWow&&Date.now()-buddyWow<5000)return['wow',['واو! مصروف كبير، متأكد؟','أوه! هذا وايد، ننتبه الباقي من الشهر']];
  const oc=occasion();if(oc&&buddyIdx%3===0)return[o.have<0?'sad':'party',[oc[1]]];
  if(o.have<0)return['sad',[`تعدّيت الراتب بـ ${fmt(-o.have)} درهم… نرتبها سوا؟`,'لا تشيل هم، نشد الحزام لين الراتب الجاي']];
  if(!o.cur)return['ok',['هذا شهر قديم، خلنا نتعلم منه','شوف التقارير عشان تعرف وين راحت']];
  if(o.spT>o.allow&&o.spT>0)return['worried',[`هدّي اللعب! صرفت اليوم ${t} والمسموح ${d}`,`اليوم تعديت حدك بـ ${fmt(o.spT-o.allow)} درهم، بكرة نعوضها`]];
  if(o.spT>o.allow*.8&&o.spT>0)return['ok',[`انتبه، صرفت اليوم ${t} من ${d}`,'قربت توصل حد اليوم، خفف شوي']];
  return['happy',[`ماشي زين! تقدر تصرف ${d} درهم اليوم`,`باقي ${o.dl} ${o.dl===1?'يوم':o.dl<11?'أيام':'يوم'} على الراتب، وأنت ماشي صح`,'فلوسك بأمان معي، كمّل كذا',o.spT?`صرفت اليوم ${t} بس، شاطر`:'ولا درهم اليوم للحين، ما شاء الله']]}
let lastBuddy='';function buddyHTML(o){if(document.body.classList.contains('kids')&&0)return'';const[m,arr]=buddyMsgs(o);const msg=arr[buddyIdx%arr.length];lastBuddy=greet()+'. '+msg;
  const oc2=occasion();return`<div class="buddy${oc2&&oc2[0]==='payday'?' payday':''}" id="buddy" tabindex="0" role="button" aria-label="فلوس يكلمك">${buddySVG(m)}<div class="bub"><b>${greet()}${S.uname?'، '+esc(S.uname):''}</b>${esc(msg)}${voiceOK()?`<button class="spk" id="spkB" aria-label="اسمع «فلوس»"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg></button>`:''}</div></div>`}
document.addEventListener('click',e=>{if(e.target.closest('#spkB')){e.stopPropagation();sayIt(lastBuddy);return}const b=e.target.closest('#buddy');if(!b)return;if(new Date().getHours()<6&&!buddyWoke){buddyWoke=1}else buddyIdx++;sfx('pop');render();const nb=$('buddy');if(nb){nb.classList.add(REACT[Math.floor(Math.random()*REACT.length)])}if(ui().voice)sayIt(lastBuddy)});
// ---------- streak & level ----------
function openStreak(){const o=new Set(S.opens||[]);let s=0;const d=new Date();d.setHours(0,0,0,0);while(o.has(ymd(d))){s++;d.setDate(d.getDate()-1)}return s}
const LV=['مبتدئ','منظّم','موفّر صاعد','حارس الميزانية','خبير فلوس','ملك الحصالة','أسطورة الفلوس'];
function xpInfo(){const ns=[0,1,2].reduce((a,k)=>a+noSpend(period(-k)).cnt,0),gc=(S.goals||[]).reduce((a,g)=>a+(g.hist||[]).length,0),bd=badges().filter(b=>b[2]).length;
  const xp=(S.wcDone||[]).length*150+S.ex.length*10+ns*25+gc*30+bd*100+openStreak()*5+(S.opens||[]).length*5;let lv=0;while(xp>=250*(lv+1)*(lv+2)/2)lv++;const base=250*lv*(lv+1)/2,next=250*(lv+1)*(lv+2)/2;return{xp,lv,title:LV[Math.min(lv,LV.length-1)],pc:(xp-base)/(next-base),toNext:next-xp}}
function wStreak(){const s=openStreak(),X=xpInfo(),o=new Set(S.opens||[]),t=new Date();t.setHours(0,0,0,0);
  const wk=[...Array(7)].map((_,i)=>{const d=new Date(t);d.setDate(t.getDate()-6+i);return`<span class="${o.has(ymd(d))?'on':''}"><i></i>${DAYN[d.getDay()].slice(0,2)}</span>`}).join('');
  return`<div class="panel"><h2>السلسلة والمستوى</h2><div class="streak"><div class="flame"><svg viewBox="0 0 80 90" aria-hidden="true"><defs><linearGradient id="flG" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e83e8c"/><stop offset=".5" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ffd23f"/></linearGradient></defs><path d="M40 4C46 22 66 30 66 56A26 26 0 0 1 14 56C14 42 22 36 26 26C30 36 34 38 36 38C34 26 36 14 40 4Z" fill="url(#flG)"/><path d="M40 44C44 52 52 56 52 66A12 12 0 0 1 28 66C28 58 34 54 40 44Z" fill="#fff3a6" opacity=".9"/></svg><b>${s}</b></div>
   <div><div class="lvl"><strong>مستوى ${X.lv+1}: ${X.title}</strong><span>${fmt(X.xp)} نقطة</span></div><div class="xp"><i style="width:${Math.round(X.pc*100)}%"></i></div>
   <div class="left">${s>1?`${s} أيام ورا بعض! لا تكسر السلسلة`:s===1?'بدأت سلسلتك! تعال بكرة عشان تكبر':'افتح التطبيق كل يوم عشان تبني سلسلة'} · باقي ${fmt(X.toNext)} نقطة للمستوى الجاي</div>
   <div class="wk7">${wk}</div></div></div></div>`}
function markOpen(){if(!S.salary)return;const t=ymd(new Date());S.opens=S.opens||[];if(!S.opens.includes(t)){S.opens.push(t);S.opens=S.opens.slice(-120);save(1)}}
// ---------- sound ----------
let AC=null;function sfx(kind){try{if(!ui().sound)return;AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t0=AC.currentTime;
  const seq={coin:[[1318,0,.09],[1760,.08,.22]],pop:[[880,0,.08],[1320,.05,.1]],party:[[784,0,.12],[988,.1,.12],[1175,.2,.12],[1568,.3,.35]]}[kind]||[];
  seq.forEach(([f,st,du])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=kind==='coin'?'triangle':'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t0+st);g.gain.linearRampToValueAtTime(.18,t0+st+.01);g.gain.exponentialRampToValueAtTime(.001,t0+st+du);o.connect(g).connect(AC.destination);o.start(t0+st);o.stop(t0+st+du+.02)})}catch(e){}}
