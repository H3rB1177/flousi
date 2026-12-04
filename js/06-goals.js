// فلوسي وين راحت — الأهداف والفواتير والتنبيهات
// ---------- goals ----------
const GC=['#7cc6fe','#c3a6ff','#f4c27a','#5fd3b5','#ff9bc2','#c8f169'];
const gLeft=g=>Math.max(0,(+g.target||0)-(+g.saved||0));
function monthsTo(d){if(!d)return 0;const t=new Date(),x=parse(d);return Math.max(1,(x.getFullYear()-t.getFullYear())*12+x.getMonth()-t.getMonth())}
function goalPanel(compact){const G=S.goals||[];
  const cards=G.map(g=>{const pc=g.target?Math.min(1,(g.saved||0)/g.target):0,R=34,C=2*Math.PI*R,done=gLeft(g)===0,m=monthsTo(g.date);
    return`<div class="goal ${done?'done':''}"><div class="gring"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="${R}" fill="none" style="stroke:var(--line)" stroke-width="9"/><circle cx="42" cy="42" r="${R}" fill="none" stroke="${g.c}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${pc*C} ${C}"/></svg><b>${Math.round(pc*100)}%</b></div>
     <div><h3>${esc(g.n)}</h3><p class="num">${fmt(g.saved||0)} من ${fmt(g.target)} درهم</p><p>${done?'✓ وصلت هدفك!':g.date?'تحتاج '+fmt(gLeft(g)/m)+' درهم بالشهر لين '+nice(parse(g.date)):'باقي '+fmt(gLeft(g))+' درهم'}</p>
     <div class="gb">${done?'':`<button data-gadd="${g.id}" class="send">+ حوّشت</button>`}<button data-goal="${g.id}">تعديل</button></div></div></div>`}).join('');
  if(compact&&!G.length)return`<div class="panel"><div class="ph"><h2>أهدافك</h2><button id="addGoal">+ هدف</button></div><div class="empty">حط هدف تحوّش له، مثل سماعة أو سفرة</div></div>`;
  const tot=G.reduce((a,g)=>a+(+g.saved||0),0);
  return`<div class="panel"><div class="ph"><h2>${compact?'أهدافك':'أهدافك'}</h2><button id="addGoal">+ هدف</button></div>${G.length?`<p class="note" style="margin:0 0 12px">حوّشت لأهدافك ${fmt(tot)} درهم</p>`:''}
   <div class="goals">${cards||'<div class="empty">ما عندك أهداف للحين. اضغط «+ هدف» وحط شي تبي تحوّش له، مثل سماعة أو سفرة أو سيارة.</div>'}</div></div>`}
const goalOf=id=>(S.goals||[]).find(g=>g.id===id);
function ensureCat(name,color){let c=S.cats.find(c=>c.n===name);if(!c){c={id:uid(),n:name,b:0,c:color||COLORS[S.cats.length%COLORS.length]};S.cats.push(c)}return c}
function goalAdd(g,a,date,log){g.saved=(+g.saved||0)+a;(g.hist=g.hist||[]).push({d:date,a});if(log&&a>0){const c=ensureCat('توفير','#5fd3b5');S.ex.push({id:uid(),c:c.id,a,t:'حصالة: '+g.n,d:date,ts:Date.now()})}}
function goalSheet(g){sheet(`<form id="goalF" data-id="${g?g.id:''}"><h2>${g?'تعديل الهدف':'هدف جديد'}</h2>
  <label class="f" for="gn">شو تبي تشتري أو تحوّش له؟</label><input id="gn" maxlength="40" placeholder="مثلاً: سماعة، سفرة، سيارة" value="${g?esc(g.n):''}">
  <div class="row2"><div><label class="f" for="gt">المبلغ المطلوب</label><input id="gt" class="num" inputmode="decimal" value="${g?g.target:''}"></div><div><label class="f" for="gs">حوّشت لين الحين</label><input id="gs" class="num" inputmode="decimal" value="${g?g.saved||0:0}"></div></div>
  <label class="f" for="gd">متى تبيه؟ (اختياري)</label><input id="gd" type="date" value="${g&&g.date?g.date:''}">
  <div class="btns">${g?`<button type="button" class="del" data-rmgoal="${g.id}">حذف</button>`:''}<button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حفظ</button></div></form>`)}
function gAddSheet(g){sheet(`<form id="gaddF" data-id="${g.id}"><h2>حوّشت لـ ${esc(g.n)}</h2><p class="note" style="margin:0">باقي ${fmt(gLeft(g))} درهم</p>
  <label class="f" for="ga">المبلغ</label><input id="ga" class="amt num" inputmode="decimal" placeholder="0">
  <label class="chk"><input type="checkbox" id="glog" checked> اخصمها من راتبي (بند توفير)</label>
  <div class="btns"><button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حوّشت</button></div></form>`)}
// ---------- bills ----------
function billPaid(b,P){return(b.paid||[]).includes(P.S)}
function billPanel(P){P=P||period(0);const B=S.bills||[],tot=B.reduce((a,b)=>a+(+b.a||0),0),unp=B.filter(b=>!billPaid(b,P));
  const rows=B.slice().sort((a,b)=>(a.day||0)-(b.day||0)).map(b=>{const c=catOf(b.c),pd=billPaid(b,P);
    return`<div class="bill"><button class="cat" data-bill="${b.id}"><div class="ch"><strong><i class="dot" style="background:${c?c.c:'#9cb0a9'}"></i>${esc(b.n)}</strong><em class="num">${fmt(b.a)} درهم</em></div><div class="left">${b.day?'كل شهر يوم '+b.day:'كل شهر'}${c?' · '+esc(c.n):''}</div></button>
     ${pd?'<span class="ok">✓ دفعت</span>':`<button class="pb" data-bpay="${b.id}">دفعت</button>`}</div>`}).join('');
  return`<div class="panel" style="margin-bottom:20px"><div class="ph"><h2>الفواتير الثابتة</h2><button id="addBill">+ فاتورة</button></div>
   ${B.length?`<p class="note" style="margin:0 0 4px">كل شهر ${fmt(tot)} درهم · باقي عليك هالشهر ${fmt(unp.reduce((a,b)=>a+(+b.a||0),0))} درهم</p>`:''}
   ${rows||'<div class="empty">حط فواتيرك الثابتة مثل الكهرباء، النت، الجوال، نتفلكس، عشان يذكرك فيها</div>'}</div>`}
const billOf=id=>(S.bills||[]).find(b=>b.id===id);
function billPay(b,date){const P=period(0);b.paid=(b.paid||[]).filter(k=>k>=period(-3).S);if(!b.paid.includes(P.S))b.paid.push(P.S);const c=catOf(b.c)||ensureCat('فواتير');S.ex.push({id:uid(),c:c.id,a:+b.a,t:b.n,d:date||ymd(new Date()),ts:Date.now()})}
function billSheet(b){sheet(`<form id="billF" data-id="${b?b.id:''}"><h2>${b?'تعديل الفاتورة':'فاتورة ثابتة جديدة'}</h2>
  <label class="f" for="bn">الاسم</label><input id="bn" maxlength="40" placeholder="مثلاً: كهرباء، نت، جوال، نتفلكس" value="${b?esc(b.n):''}">
  <div class="row2"><div><label class="f" for="ba">المبلغ الشهري</label><input id="ba" class="num" inputmode="decimal" value="${b?b.a:''}"></div><div><label class="f" for="bd">يوم الدفع</label><input id="bd" type="number" min="1" max="31" value="${b&&b.day?b.day:''}"></div></div>
  <label class="f" for="bc">البند</label><select id="bc">${S.cats.map(c=>`<option value="${c.id}" ${b&&b.c===c.id||(!b&&c.n==='فواتير')?'selected':''}>${esc(c.n)}</option>`).join('')}</select>
  <div class="btns">${b?`<button type="button" class="del" data-rmbill="${b.id}">حذف</button>`:''}<button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حفظ</button></div></form>`)}
// ---------- alerts ----------
function alertsList(P,by){const out=[],t=P.today,soon=day=>{if(!day)return null;for(const k of[0,1]){const x=new Date(t.getFullYear(),t.getMonth()+k,Math.min(day,dim(t.getFullYear(),t.getMonth()+k)));if(x>=t)return Math.round((x-t)/864e5)}return null};
  if(off!==0)return out;
  if(S.ex.length>20&&(!S.bkAt||(Date.now()-parse(S.bkAt))/864e5>30))out.push(['warn','صار لك فترة ما سويت نسخة احتياطية. سوّها من ⚙️']);
  (S.bills||[]).forEach(b=>{if(billPaid(b,P))return;const d=soon(b.day);if(d!==null&&d<=5)out.push(['warn',`فاتورة ${b.n} (${fmt(b.a)} درهم) ${d===0?'اليوم':'بعد '+d+(d===1?' يوم':' أيام')}`])});
  (S.debts||[]).filter(d=>d.dir!=='in'&&left(d)>0&&d.inst&&d.day).forEach(d=>{const paidNow=(d.hist||[]).some(h=>h.d>=P.S&&h.d<P.E);if(paidNow)return;const n=soon(d.day);if(n!==null&&n<=5)out.push(['warn',`قسط ${d.n} (${fmt(d.inst)} درهم) ${n===0?'اليوم':'بعد '+n+(n===1?' يوم':' أيام')}`])});
  S.cats.forEach(c=>{const sp=by[c.id]||0;if(c.b>0&&sp>c.b)out.push(['bad',`بند ${c.n} زايد ${fmt(sp-c.b)} درهم عن الميزانية`]);else if(c.b>0&&sp===c.b)out.push(['warn',`بند ${c.n} خلصت ميزانيته هالشهر`]);else if(c.b>0&&sp>=c.b*.85)out.push(['warn',`بند ${c.n} قرّب يخلص: باقي ${fmt(c.b-sp)} درهم`])});
  const n=Math.round((P.e-P.s)/864e5),el=Math.max(1,Math.round((t-P.s)/864e5)+1),spent=Object.values(by).reduce((a,v)=>a+v,0);
  if(spent>S.salary*(el/n)*1.15&&spent>0)out.push(['bad',`تصرف أسرع من المعدل: صرفت ${Math.round(spent/S.salary*100)}% من راتبك وما مر غير ${Math.round(el/n*100)}% من الشهر`]);
  (S.goals||[]).forEach(g=>{if(gLeft(g)===0)return;if(g.date){const m=monthsTo(g.date);if(m<=1)out.push(['warn',`هدف ${g.n} موعده قريب، باقي ${fmt(gLeft(g))} درهم`])}});
  return out}
function wAlerts(P,by){const a=alertsList(P,by);return`<div class="panel"><h2>تنبيهات</h2><div class="alerts">${a.length?a.slice(0,6).map(([k,t])=>`<div class="al ${k}"><i></i><span>${esc(t)}</span></div>`).join(''):'<div class="al ok"><i></i><span>كل شي تمام، ماشي على الميزانية</span></div>'}</div></div>`}
