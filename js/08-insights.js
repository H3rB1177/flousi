// فلوسي وين راحت — الصحة المالية والتوقع والأوسمة
// ---------- insights ----------
const DAYN=['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
const exIn=(Q)=>S.ex.filter(x=>x.d>=Q.S&&x.d<Q.E);
const sum=l=>l.reduce((a,x)=>a+x.a,0);
const saveCat=()=>S.cats.find(c=>c.n==='توفير');
const isSave=x=>{const c=saveCat();return c&&x.c===c.id};
function avgMonthly(){const t=[1,2,3].map(k=>sum(exIn(period(-k)).filter(x=>!isSave(x)))).filter(v=>v>0);
  if(t.length)return t.reduce((a,v)=>a+v,0)/t.length;const b=S.cats.filter(c=>c.n!=='توفير').reduce((a,c)=>a+c.b,0);return b||S.salary*.7}
function noSpend(P){const days=new Set(exIn(P).filter(x=>!isSave(x)).map(x=>x.d));let cnt=0,streak=0;const t=P.today;
  const first=S.start||S.ex.reduce((m,x)=>x.d<m?x.d:m,'9999'),st=parse(first>P.S?(first==='9999'?ymd(t):first):P.S);
  for(let d=new Date(st);d<t&&d<P.e;d.setDate(d.getDate()+1)){if(!days.has(ymd(d))){cnt++;streak++}else streak=0}return{cnt,streak}}
function health(){const P=period(0),n=Math.round((P.e-P.s)/864e5),el=Math.max(1,Math.round((P.today-P.s)/864e5)+1),L=exIn(P);
  const spent=sum(L.filter(x=>!isSave(x))),PD=payDates(P),recv=Math.max(1,PD.filter(x=>x.dt<=P.today).reduce((a,x)=>a+x.a,0));
  const r=spent/Math.max(1,(S.salary-(saveCat()?saveCat().b:0))*el/n),pace=r<=1?1:r>=1.5?0:(1.5-r)/.5;
  const sv=sum(L.filter(isSave))+(S.goals||[]).reduce((a,g)=>a+(g.hist||[]).filter(h=>h.d>=P.S&&h.d<P.E&&!h.logged).length*0,0),rate=sv/recv,save=Math.min(1,rate/.2);
  const inst=(S.debts||[]).filter(d=>d.dir!=='in'&&left(d)>0).reduce((a,d)=>a+(+d.inst||0),0)+(S.bills||[]).reduce((a,b)=>a+(+b.a||0),0)*0,dr=inst/Math.max(1,S.salary),debt=dr<=.15?1:dr>=.45?0:(.45-dr)/.3;
  const em=(S.goals||[]).find(g=>g.em),emr=em?Math.min(1,(em.saved||0)/(3*avgMonthly())):0;
  const by={};L.forEach(x=>by[x.c]=(by[x.c]||0)+x.a);const over=S.cats.filter(c=>c.b>0&&(by[c.id]||0)>c.b).length,disc=Math.max(0,1-over*.3);
  const parts=[['سرعة الصرف',30,pace,'تصرف أسرع من المعدل. خفف المصاريف اليومية لين الراتب الجاي.'],['التوفير',25,save,`توفيرك ${Math.round(rate*100)}% من اللي استلمته. حاول توصل 20%، حتى لو مبلغ صغير كل دفعة.`],
    ['عبء الديون',20,debt,`أقساطك ${Math.round(dr*100)}% من راتبك. الأفضل تكون أقل من 15%، فركّز على سداد أصغر دين أول.`],['صندوق الطوارئ',15,emr,em?`صندوق الطوارئ مكتمل ${Math.round(emr*100)}%. كمّل لين 3 شهور مصاريف.`:'ما عندك صندوق طوارئ. سوّه من صفحة الأهداف وحط فيه شوي كل شهر.'],['الالتزام بالميزانية',10,disc,over?`${over} بند زايد عن ميزانيته. راجع البنود أو عدّل الميزانية.`:'ملتزم بميزانية البنود.']];
  const score=Math.round(parts.reduce((a,p)=>a+p[1]*p[2],0));return{score,parts,tips:parts.slice().sort((a,b)=>a[2]-b[2]).filter(p=>p[2]<.9).slice(0,3).map(p=>p[3]),rate,dr,emr}}
const scoreWord=s=>s>=80?'ممتازة':s>=60?'زينة':s>=40?'متوسطة':'تحتاج اهتمام';
const scoreCol=s=>s>=80?'#5fd3b5':s>=60?'#c8f169':s>=40?'#f4c27a':'#ff6f59';
function wScore(compact){const H=health(),R=50,C=2*Math.PI*R,col=scoreCol(H.score);
  return`<div class="panel"><div class="ph"><h2>صحتك المالية</h2>${compact?'<button data-go="reports">التفاصيل</button>':''}</div><div class="score">
   <div class="sring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="${R}" fill="none" style="stroke:var(--line)" stroke-width="12"/><circle cx="60" cy="60" r="${R}" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${H.score/100*C} ${C}"/></svg><b>${H.score}<small>${scoreWord(H.score)}</small></b></div>
   <div>${compact?`<ul class="tips">${(H.tips.slice(0,1).map(t=>`<li>${esc(t)}</li>`).join(''))||'<li>ماشي زين، كمّل كذا</li>'}</ul>`:`<div class="parts">${H.parts.map(p=>`<div><span>${p[0]}</span><div class="bar"><i style="width:${p[2]*100}%;background:${scoreCol(p[2]*100)}"></i></div><em>${Math.round(p[1]*p[2])}/${p[1]}</em></div>`).join('')}</div>`}</div></div>
   ${compact?'':`<ul class="tips">${H.tips.map(t=>`<li>${esc(t)}</li>`).join('')||'<li>كل شي ممتاز، كمّل كذا</li>'}</ul>`}</div>`}
function wForecast(){const P=period(0),n=Math.round((P.e-P.s)/864e5),el=Math.max(1,Math.round((P.today-P.s)/864e5)+1),L=exIn(P),spent=sum(L);
  const proj=el>=3?spent/el*n:Math.max(spent,S.cats.reduce((a,c)=>a+c.b,0)),endLeft=S.salary-proj;
  const hist=[5,4,3,2,1,0].map(k=>{const Q=period(-k);return{k,lab:k?MON[Q.s.getMonth()]+' '+Q.s.getDate():'هالشهر',v:sum(exIn(Q))}}).filter(x=>x.v>0||x.k===0);const mx=Math.max(1,S.salary,...hist.map(x=>x.v));
  const prev=exIn(period(-1)),pb={},cb={};prev.forEach(x=>pb[x.c]=(pb[x.c]||0)+x.a);L.forEach(x=>cb[x.c]=(cb[x.c]||0)+x.a);
  const mv=prev.length?S.cats.map(c=>({n:c.n,d:(cb[c.id]||0)-(pb[c.id]||0)})).filter(x=>x.d!==0).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,3):[];
  return`<div class="panel"><h2>التوقع ومقارنة الشهور</h2>
   <div class="fc">على هالمعدل بتصرف تقريباً <b>${fmt(proj)}</b> درهم هالشهر، و${endLeft>=0?`بيبقى معك <b style="color:light-dark(#0b7a5e,#5fd3b5)">${fmt(endLeft)}</b> درهم`:`بتتعدّى راتبك بـ <b style="color:var(--coral)">${fmt(-endLeft)}</b> درهم`} آخر الشهر.</div>
   <div class="cmp">${hist.map(x=>`<div><span>${x.lab}</span><div class="bar"><i style="width:${x.v/mx*100}%;background:${x.k?'var(--mut)':x.v>S.salary?'var(--coral)':'var(--acc)'}"></i></div><b>${fmt(x.v)}</b></div>`).join('')}</div>
   ${mv.length?`<p class="note" style="margin:14px 0 6px">أكبر تغيير عن الشهر اللي فات:</p><ul class="split" style="margin:0">${mv.map(x=>`<li><span>${esc(x.n)}</span><b style="color:${x.d>0?'var(--coral)':'light-dark(#0b7a5e,#5fd3b5)'}">${x.d>0?'+':'−'}${fmt(Math.abs(x.d))}</b></li>`).join('')}</ul>`:''}</div>`}
function wWeekly(){const t=new Date();t.setHours(0,0,0,0);const days=[...Array(7)].map((_,i)=>{const d=new Date(t);d.setDate(t.getDate()-6+i);const k=ymd(d);return{d,v:sum(S.ex.filter(x=>x.d===k&&!isSave(x)))}});
  const tot=days.reduce((a,x)=>a+x.v,0),lw=(()=>{let s=0;for(let i=7;i<14;i++){const d=new Date(t);d.setDate(t.getDate()-i);s+=sum(S.ex.filter(x=>x.d===ymd(d)&&!isSave(x)))}return s})(),mx=Math.max(1,...days.map(x=>x.v));
  return`<div class="panel"><h2>ملخصك الأسبوعي</h2><p class="note" style="margin:0">آخر 7 أيام: <b class="num" style="color:var(--ink)">${fmt(tot)}</b> درهم${lw?` · ${tot>lw?'أكثر':'أقل'} من الأسبوع اللي قبله بـ ${fmt(Math.abs(tot-lw))}`:''}</p>
   <div class="week">${days.map(x=>`<i class="${x.v?'':'z'}" style="height:${Math.max(4,x.v/mx*100)}%" title="${fmt(x.v)}"></i>`).join('')}</div><div class="wl">${days.map(x=>`<span>${DAYN[x.d.getDay()]}</span>`).join('')}</div>
   ${advOK?'<button class="pri" data-ask="weekly">تحليل المستشار لأسبوعك</button>':''}</div>`}
function wChallenge(){const P=period(0),ns=noSpend(P),tg=(S.ch&&S.ch.t)||8,pc=Math.min(100,ns.cnt/tg*100);
  return`<div class="panel"><div class="ph"><h2>تحدي هالشهر</h2><button id="chBtn">تعديل</button></div>
   <p style="margin:0 0 6px;font-size:17px;font-weight:600">${tg} أيام بدون صرف</p><div class="bar" style="height:14px"><i style="width:${pc}%;background:${pc>=100?'#5fd3b5':'var(--acc)'}"></i></div>
   <div class="left">${pc>=100?'✓ خلصت التحدي!':ns.cnt+' من '+tg+' يوم'} · سلسلتك الحالية: ${ns.streak} ${ns.streak===1?'يوم':'أيام'} بدون صرف</div>
   <p class="note" style="margin:10px 0 0">اليوم يحسب «بدون صرف» إذا ما سجلت فيه مصروف (التوفير ما يحسب).</p></div>`}
const BICON=(c,p)=>`<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="${c}"/><g fill="none" stroke="#10201b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${p}</g></svg>`;
function badges(){const H=health(),allP=[0,1,2].map(k=>period(-k)),G=S.goals||[],D=S.debts||[];
  const anyNo=k=>allP.some(P=>noSpend(P).cnt>=k);
  const lastOk=(()=>{const Q=period(-1),L=exIn(Q);if(!L.length)return false;const b={};L.forEach(x=>b[x.c]=(b[x.c]||0)+x.a);return!S.cats.some(c=>c.b>0&&(b[c.id]||0)>c.b)})();
  return[['بداية موفقة','أول مصروف',S.ex.length>0,'#c8f169','<path d="M14 23l6 6 11-13"/>'],['منظّم','30 مصروف',S.ex.length>=30,'#7cc6fe','<path d="M14 15h16M14 22h16M14 29h10"/>'],
   ['يوم بلا صرف','يوم كامل',anyNo(1),'#f4c27a','<circle cx="22" cy="22" r="7"/><path d="M17 27l10-10"/>'],['أسبوع حديد','7 أيام بدون صرف',anyNo(7),'#ff9bc2','<path d="M15 30l7-16 7 16M18 24h8"/>'],
   ['ملتزم','شهر بدون تجاوز',lastOk,'#5fd3b5','<path d="M22 12l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>'],['موفّر','وفّرت 20%',H.rate>=.2,'#c3a6ff','<rect x="13" y="17" width="18" height="14" rx="3"/><path d="M18 17v-3h8v3"/>'],
   ['حققت حلم','أول هدف مكتمل',G.some(g=>gLeft(g)===0&&g.target>0),'#ffd84d','<path d="M16 13h12v6a6 6 0 0 1-12 0zM22 25v6M17 31h10"/>'],['متحرر','سددت دين كامل',D.some(d=>d.dir!=='in'&&left(d)===0&&d.total>0),'#a3b1ff','<path d="M15 22h14M22 15v14"/><circle cx="22" cy="22" r="9"/>'],
   ['جاهز للطوارئ','صندوق طوارئ مكتمل',G.some(g=>g.em&&gLeft(g)===0),'#7cc6fe','<path d="M22 12l9 4v6c0 6-4 9-9 11-5-2-9-5-9-11v-6z"/>'],['وطني','احتفلت بعيد الاتحاد',(S.natl||[]).length>0,'#00843d','<path d="M15 13v20"/><path d="M15 14h16v10H15"/>'],['صحة ممتازة','80 وفوق',H.score>=80,'#5fd3b5','<path d="M22 31s-9-5-9-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6-9 11-9 11z"/>']]}
function wBadges(){const B=badges(),got=B.filter(b=>b[2]).length;return`<div class="panel"><h2>أوسمتك <span class="note" style="font-size:15px;font-weight:400">${got} من ${B.length}</span></h2><div class="badges">${B.map(b=>`<div class="bdg ${b[2]?'':'off'}">${BICON(b[3],b[4])}${b[0]}<small>${b[1]}</small></div>`).join('')}</div></div>`}
function emergencyCard(){if((S.goals||[]).some(g=>g.em))return'';const a=avgMonthly();
  return`<div class="panel" style="margin-bottom:20px;border:2px dashed var(--line)"><div class="ph"><h2>صندوق الطوارئ</h2></div><p style="margin:0 0 10px">مبلغ تخليه على جنب للظروف (مرض، سيارة، فقدان شغل). ننصحك تجمع <b>3 إلى 6 شهور</b> من مصاريفك: يعني تقريباً <b class="num">${fmt(a*3)}</b> إلى <b class="num">${fmt(a*6)}</b> درهم.</p>
   <button class="pri" id="mkEm" style="margin:0">سوّ صندوق طوارئ (${fmt(Math.round(a*3/100)*100)} درهم)</button></div>`}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='mkEm'){S.goals=S.goals||[];S.goals.unshift({id:uid(),n:'صندوق الطوارئ',target:Math.round(avgMonthly()*3/100)*100,saved:0,date:'',c:'#7cc6fe',hist:[],em:true});save();render();toast('سويت صندوق الطوارئ',null)}
  if(t.id==='chBtn')sheet(`<form id="chF"><h2>تحدي هالشهر</h2><label class="f" for="cht">كم يوم بدون صرف تبي تتحدى نفسك؟</label><input id="cht" type="number" min="1" max="31" value="${(S.ch&&S.ch.t)||8}"><div class="btns"><button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حفظ</button></div></form>`);
  if(t.dataset.ask==='weekly'){go('advisor');setTimeout(()=>ask('عطني ملخص أسبوعي لآخر 7 أيام: كم صرفت ووين، مقارنة بالأسبوع اللي قبله، شو كان زين وشو أحسّنه، ونصيحة وحدة عملية للأسبوع الجاي.'),50)}
});
document.addEventListener('submit',e=>{if(e.target.id==='chF'){e.preventDefault();const v=Math.min(31,Math.max(1,parseInt($('cht').value)||8));S.ch={t:v};save();closeSheet();render()}});
