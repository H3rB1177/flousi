// فلوسي وين راحت — التسجيل السريع وتشغيل التطبيق
// ---------- quick entry ----------
const KW={'أكل':['قهوة','كوفي','كافيه','شاي','كرك','مطعم','غدا','غداء','عشا','عشاء','ريوق','فطور','بقالة','كارفور','لولو','سبينيس','طلبات','ديليفرو','نون فود','كيتا','ماك','برجر','بيتزا','شاورما','سوبرماركت','خضار','لحم','عصير','حلويات','ماء','starbucks','carrefour','lulu','talabat','deliveroo','careem food'],
 'مواصلات':['بترول','بنزين','ديزل','تاكسي','اوبر','أوبر','كريم','سالك','باركن','موقف','مواقف','مترو','باص','غسيل سيارة','adnoc','enoc','eppco','uber','careem','salik','rta'],
 'فواتير':['كهرباء','ماي','مويه','ديوا','سيوا','فيوا','نت','انترنت','إنترنت','اتصالات','دو','جوال','رصيد','فاتورة','اشتراك','نتفلكس','شاهد','dewa','etisalat','e&','du','netflix','spotify','icloud'],
 'إيجار':['ايجار','إيجار','سكن','شقة'],
 'شخصية':['ملابس','حلاق','صالون','عطر','عطور','نون','امازون','أمازون','شي ان','جيم','نادي','نظارة','جزمة','هدية','amazon','noon','shein'],
 'توفير':['توفير','حصالة','ادخار']};
const normN=s=>String(s).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫]/g,'.');
function guessCat(note){const n=String(note||'').trim().toLowerCase();if(n){const prev=S.ex.slice().reverse().find(x=>(x.t||'').trim().toLowerCase()===n&&x.c);if(prev&&catOf(prev.c))return prev.c;
  for(const[k,ws] of Object.entries(KW))if(ws.some(w=>n.includes(w.toLowerCase()))){const c=S.cats.find(c=>c.n.includes(k));if(c)return c.id}}
  const o=S.cats.find(c=>c.n==='أخرى');return o?o.id:(S.cats[0]||{}).id||null}
function localParse(t){const s=normN(t).replace(/(درهم|دراهم|aed|dhs|dh|د\.إ)/gi,' ');const nums=s.match(/\d+(?:[.,]\d+)?/g)||[];if(nums.length!==1)return null;
  const a=parseFloat(nums[0].replace(',','.'));if(!(a>0))return null;const note=s.replace(nums[0],' ').replace(/\s+/g,' ').replace(/^(صرفت|دفعت|اشتريت|سجل|سجّل)\s*/,'').replace(/\s*(على|في|ب|بـ)\s*$/,'').trim();
  return{a,t:note.replace(/^(على|في)\s+/,'').slice(0,60),c:guessCat(note)}}
function favs(){const since=ymd(new Date(Date.now()-90*864e5)),m={};S.ex.filter(x=>x.d>=since&&!isSave(x)).forEach(x=>{const k=(x.t||'')+'|'+x.a+'|'+x.c;m[k]=(m[k]||0)+1});
  return Object.entries(m).filter(([,n])=>n>=2).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k])=>{const[t,a,c]=k.split('|');return{t,a:+a,c}})}
const IC={mic:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
 cam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
 sms:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8"/></svg>',
 list:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>'};
function wQuick(){const F=favs();
  return`<div class="panel"><h2>سجّل بسرعة</h2><form id="qF" class="qrow"><input id="qi" placeholder="مثلاً: قهوة 15" autocomplete="off" enterkeyhint="done">${dict?`<button type="button" class="mic" id="micB" aria-label="تكلم">${IC.mic}</button>`:''}<button class="send" type="submit">سجّل</button></form>
   <div class="qtools"><button type="button" id="smsB">${IC.sms}الصق رسائل البنك</button>${sample&&imgOK?`<label class="btn">${IC.cam}صوّر الفاتورة<input type="file" id="photoI" accept="image/*"></label>`:''}<button type="button" data-go="spend">${IC.list}تسجيل مفصّل</button></div>
   <div id="qBusy" class="busy" hidden></div>
   ${F.length?`<div class="favs" aria-label="مصاريفك المتكررة">${F.map((f,i)=>{const c=catOf(f.c);return`<button data-fav="${i}"><i class="dot" style="background:${c?c.c:'#9cb0a9'}"></i> ${esc(f.t||(c?c.n:''))}<b>${fmt(f.a)}</b></button>`}).join('')}</div>`:'<p class="note" style="margin:10px 0 0">اكتب الشي والمبلغ بأي ترتيب، والبند يتحدد لحاله ويتعلم منك مع الوقت. مصاريفك المتكررة بتطلع هني وتسجلها بضغطة.</p>'}</div>`}
function logQuick(items,msg){flyCoin();sfx('coin');{const P0=period(0),allow0=Math.max(1,(S.salary-sum(exIn(P0))))/Math.max(1,Math.round((P0.e-P0.today)/864e5));if(items.some(it=>+it.a>allow0*1.5))buddyWow=Date.now()}justAdded=Date.now();const snap=JSON.stringify(S),d=ymd(new Date());items.forEach(it=>S.ex.push({id:uid(),c:it.c||null,a:+it.a,t:(it.t||'').slice(0,60),d:it.d||d,ts:Date.now()}));save();render();toast(msg,()=>{S=JSON.parse(snap)})}
async function aiParse(text,images){const B=$('qBusy');if(B){B.hidden=false;B.textContent=images?'أقرأ الفاتورة…':'أقرأ الرسائل…'}
  const cats=S.cats.map(c=>c.n).join('، ');
  const prompt=`استخرج المصاريف من ${images?'صورة الفاتورة/الإيصال المرفقة':'النص التالي (رسائل بنك أو ملاحظات مصاريف من الإمارات)'}.
اليوم ${ymd(new Date())}. البنود المتاحة: ${cats}.
- كل عملية = عنصر. type: "out" للشراء أو الدفع أو السحب أو التحويل الصادر؛ "in" لأي فلوس زادت (إيداع، تحويل وارد، استرجاع مبلغ، كاش باك)؛ "salary" إذا كانت إيداع راتب. تجاهل رموز OTP ورسائل الرصيد المتبقي والإعلانات.
- المبلغ بالدرهم (حوّل العملات الأجنبية تقريباً إذا لزم). ${images?'للفاتورة: سجّلها عنصر واحد بالمجموع النهائي إلا إذا فيها أشياء من بنود مختلفة بوضوح.':''}
- category: اختر واحد من البنود المتاحة بالضبط. note: اسم المحل أو الشي باختصار بالعربي إن أمكن. date: YYYY-MM-DD من الرسالة أو اليوم.
رد فقط بمصفوفة JSON: [{"type":"out","amount":45.5,"category":"…","note":"…","date":"YYYY-MM-DD"}]${text?'\n\nالنص:\n'+text.slice(0,12000):''}`;
  try{const r=await sample.json(prompt,images?{images,modelTier:'default'}:{modelTier:'quick'});const arr=(Array.isArray(r)?r:[]).filter(x=>x.type!=='salary').map(x=>({k:x.type==='in'?'in':'out',a:Number(x.amount),c:(findCat(x.category)||{}).id||guessCat(x.note),t:String(x.note||''),d:/^\d{4}-\d{2}-\d{2}$/.test(String(x.date||''))?String(x.date):ymd(new Date())})).filter(x=>x.a>0);
    if(B)B.hidden=true;if(!arr.length){if(B){B.hidden=false;B.textContent='ما لقيت مصاريف واضحة، جرب مرة ثانية أو سجلها يدوي.'}return}reviewSheet(arr)}
  catch(e){if(B){B.hidden=false;B.textContent={not_granted:'لازم تسمح للتطبيق يستخدم Claude عشان هالميزة.',rate_limited:'وصلت الحد، جرب بعد شوي.',image_rejected:'الصورة ما انقبلت، جرب صورة ثانية.'}[e.code]||'ما قدرت أقرأها، جرب مرة ثانية.'}}}
function localSms(text){return text.split(/\n+/).map(l=>{if(/balance|available|avl\.?\s*bal|رصيد|otp|one.?time|رمز|verification|code|عرض|offer/i.test(l))return null;const m=normN(l).match(/(?:aed|درهم|د\.إ)\s*([\d,]+(?:\.\d+)?)|([\d,]+(?:\.\d+)?)\s*(?:aed|درهم|د\.إ)/i);if(!m)return null;const a=parseFloat((m[1]||m[2]).replace(/,/g,''));const at=l.match(/(?:at|لدى|في|عند)\s+([^\s,]+(?:\s[^\s,]+)?)/i);const note=at?at[1].replace(/[.]+$/,''):'';const isIn=/credited|deposit|received|refund|cashback|إيداع|ايداع|وارد|استرداد|استرجاع|أضيف|اضيف/i.test(l);if(/salary|راتب/i.test(l)&&isIn)return null;return a>0?{k:isIn?'in':'out',a,t:note,c:guessCat(note),d:ymd(new Date())}:null}).filter(Boolean)}
function reviewSheet(arr){qPending=arr;sheet(`<form id="rvF"><h2>راجع قبل لا أسجّل (${arr.length})</h2>${(()=>{const o=sum(arr.filter(x=>x.k!=='in')),n=sum(arr.filter(x=>x.k==='in'));return`<div class="dsum" style="margin:8px 0"><div class="dbox o"><span>صرفت</span><b>${fmt(o)} <span class="cur">درهم</span></b></div><div class="dbox i"><span>زاد عندك</span><b>${fmt(n)} <span class="cur">درهم</span></b></div></div>`})()}<p class="note" style="margin:0">عدّل أي شي غلط، وشيل الصح عن اللي ما تبيه.</p>
  ${arr.map((x,i)=>`<div class="rv"><input type="checkbox" name="rk" value="${i}" checked aria-label="سجّل"><div class="g3"><select data-rk="${i}" style="grid-column:1/-1"><option value="out" ${x.k!=='in'?'selected':''}>صرفت</option><option value="in" ${x.k==='in'?'selected':''}>زاد عندي (دخل)</option></select><input class="num" data-ra="${i}" inputmode="decimal" value="${x.a}"><select data-rc="${i}">${S.cats.map(c=>`<option value="${c.id}" ${c.id===x.c?'selected':''}>${esc(c.n)}</option>`).join('')}</select><input data-rt="${i}" value="${esc(x.t)}" placeholder="ملاحظة"><input type="date" data-rd="${i}" value="${x.d}"></div></div>`).join('')}
  <div class="btns"><button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">سجّل المختار</button></div></form>`)}
document.addEventListener('submit',e=>{const f=e.target;
  if(f.id==='qF'){e.preventDefault();const t=$('qi').value.trim();if(!t){$('qi').focus();return}
    const one=t.length<80&&!/\n/.test(t)?localParse(t):null;
    if(one){const c=catOf(one.c);logQuick([one],'تسجّل '+fmt(one.a)+' درهم في '+(c?c.n:'بدون بند'));setTimeout(()=>{const q=$('qi');if(q)q.focus()},30);return}
    if(sample)aiParse(t);else{const l=localSms(t);if(l.length)reviewSheet(l);else{const B=$('qBusy');B.hidden=false;B.textContent='اكتب الشي والمبلغ، مثل: بترول 60'}}}
  if(f.id==='rvF'){e.preventDefault();const ks=[...f.querySelectorAll('input[name=rk]:checked')].map(x=>+x.value);
    const items=ks.map(i=>({k:f.querySelector(`[data-rk="${i}"]`).value,a:num(f.querySelector(`[data-ra="${i}"]`).value),c:f.querySelector(`[data-rc="${i}"]`).value,t:f.querySelector(`[data-rt="${i}"]`).value.trim(),d:f.querySelector(`[data-rd="${i}"]`).value||ymd(new Date())})).filter(x=>x.a>0);
    closeSheet();if(items.length){const outs=items.filter(x=>x.k!=='in'),ins=items.filter(x=>x.k==='in'),snap=JSON.stringify(S);
      S.inc=S.inc||[];ins.forEach(x=>S.inc.push({id:uid(),a:x.a,t:x.t.slice(0,60),d:x.d}));
      outs.forEach(it=>S.ex.push({id:uid(),c:it.c||null,a:+it.a,t:(it.t||'').slice(0,60),d:it.d,ts:Date.now()}));save();render();
      toast([outs.length?'صرفت '+fmt(sum(outs)):'',ins.length?'زاد '+fmt(sum(ins)):''].filter(Boolean).join(' · ')+' درهم',()=>{S=JSON.parse(snap)})}}
  if(f.id==='smsF'){e.preventDefault();const t=$('smsT').value.trim();closeSheet();if(!t)return;if(sample)aiParse(t);else{const l=localSms(t);if(l.length)reviewSheet(l);else toast('ما لقيت مبالغ في الرسائل',null)}}
});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.dataset.delinc){const snap=JSON.stringify(S);S.inc=(S.inc||[]).filter(x=>x.id!==t.dataset.delinc);save();render();toast('انحذف الدخل',()=>{S=JSON.parse(snap)})}
  if(t.dataset.fav!=null){const f=favs()[+t.dataset.fav];if(f){const c=catOf(f.c);logQuick([{a:f.a,c:f.c,t:f.t}],'تسجّل '+(f.t||(c?c.n:''))+' '+fmt(f.a)+' درهم')}}
  if(t.id==='smsB')sheet(`<form id="smsF"><h2>الصق رسائل البنك</h2><p class="note" style="margin:0 0 8px">انسخ رسائل البنك (مشتريات، سحب، إيداع، تحويل) والصقها هني مرة وحدة، وبطلّع لك كم صرفت وكم زاد عندك عشان تراجعها. رسائل الراتب تنتجاهل لأنه محسوب.</p><textarea id="smsT" rows="7" style="width:100%;font:inherit;font-size:16px;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)" placeholder="Purchase of AED 45.00 with card ending 1234 at CARREFOUR..."></textarea><div class="btns"><button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">طلّع المصاريف</button></div></form>`);
  if(t.id==='micB'&&dict){if(t.classList.contains('on')){dict.stop().catch(()=>{});return}
    dict.start().catch(err=>{t.classList.remove('on');if(err&&err.code==='not_granted'){dict=null;t.remove()}})}
});
document.addEventListener('change',e=>{if(e.target.id==='photoI'&&e.target.files[0]){const f=e.target.files[0];e.target.value='';aiParse('',[f])}});
(async()=>{const C=window.claude;if(!C||!C.use)return;
  try{dict=await C.use('dictation')}catch(e){dict=null}
  if(dict){dict.onPartial(({text})=>{const q=$('qi');if(q)q.placeholder=text||'أسمعك…'});dict.onFinal(({text})=>{const q=$('qi');if(q){q.value=(q.value+' '+text).trim();q.placeholder='مثلاً: قهوة 15'}});
    dict.onState(({state})=>{const b=$('micB');if(b)b.classList.toggle('on',state==='listening')})}
  try{const s=await C.use('sample');if(s){const L=await s.limits().catch(()=>null);imgOK=!!(L&&L.images)}}catch(e){}
  render()})();
function renderSetup(){
  $('hero').innerHTML=`<form class="setup" id="setupF"><div class="sbud">${buddySVG('happy',96)}</div><h2>خلنا نبدأ</h2><p style="margin:0;color:var(--lime)">حط راتبك واليوم اللي ينزل فيه، وبقسمه لك على بنود تقدر تعدلها.</p>
   ${payFields()}
   <button class="pri lime" type="submit">ابدأ</button></form>`;
}

let sheetOpener=null;const BEHIND=()=>document.querySelectorAll('body>header,body>section,body>nav,#fab,#appbar');
function sheet(html){if(!$('sheet').classList.contains('on'))sheetOpener=document.activeElement;$('sbox').innerHTML=html;const t=$('sbox').querySelector('h2');if(t)t.id='sheetT';
  $('sbox').querySelectorAll('.seg,.sw,.cks').forEach(g=>{g.setAttribute('role',g.classList.contains('cks')?'group':'radiogroup');const l=g.previousElementSibling;if(l&&l.classList.contains('f'))g.setAttribute('aria-label',l.textContent.trim())});
  $('sheet').classList.add('on');$('fab').classList.add('open');BEHIND().forEach(e=>e.inert=true);const f=$('sbox').querySelector('input:not([type=radio]):not([type=checkbox]),button');if(f)setTimeout(()=>f.focus(),60)}
function closeSheet(){$('sheet').classList.remove('on');$('fab').classList.remove('open');BEHIND().forEach(e=>e.inert=false);if(sheetOpener&&sheetOpener.focus&&document.contains(sheetOpener))sheetOpener.focus();sheetOpener=null}
function toast(msg,fn){{const z=$('tmz');if(z)z.innerHTML=buddySVG(/حذف|انحذف/.test(msg)?'ok':/مبروك|وصلت|خلصت/.test(msg)?'party':'happy',34,true)}$('tmsg').textContent=msg;undoFn=fn;$('undo').style.display=fn?'':'none';$('toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),fn?10000:5000)}
const num=v=>{const n=parseFloat(String(v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,،]/g,''));return isFinite(n)?n:NaN};

document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
  if(f.id==='setupF'){const l=readPays(f);if(!l)return;setPays(l);S.start=S.start||ymd(new Date());const s=S.salary;
    if(!S.cats.length)S.cats=DEF.map(([n,pc],i)=>({id:uid(),n,b:Math.round(s*pc/100),c:COLORS[i%COLORS.length]}));save();render()}
  if(f.id==='addF'){const a=num($('amt').value);if(!(a>0)){$('amt').focus();return}
    const c=(f.querySelector('input[name=c]:checked')||{}).value||null;selCat=c;
    S.ex.push({id:uid(),c,a,t:$('note').value.trim(),d:$('dt').value||ymd(new Date()),ts:Date.now()});save();render();toast('تسجّل '+fmt(a)+' درهم',null);$('amt').focus()}
  if(f.id==='setF'){const l=readPays(f);if(!l)return;setPays(l);off=0;save();closeSheet();render()}
  if(f.id==='catF'){const n=$('cn').value.trim(),b=num($('cb').value);if(!n){$('cn').focus();return}
    const id=f.dataset.id;if(id){const c=catOf(id);c.n=n;c.b=b>0?b:0}else S.cats.push({id:uid(),n,b:b>0?b:0,c:COLORS[S.cats.length%COLORS.length]});save();closeSheet();render()}
});
document.addEventListener('click',e=>{const t=e.target.closest('button,.sheet');if(!t)return;
  if(t.id==='sheet'&&e.target===t)return closeSheet();
  if(t.id==='prev'){off--;render()}
  if(t.id==='next'&&off<0){off++;render()}
  if(t.id==='close')closeSheet();
  if(t.id==='setBtn')sheet(`<form id="setF"><h2>الراتب</h2>${payFields()}<div class="btns"><button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حفظ</button></div></form>`);
  if(t.id==='addCat'||t.dataset.cat){const c=t.dataset.cat?catOf(t.dataset.cat):null;
    sheet(`<form id="catF" data-id="${c?c.id:''}"><h2>${c?'تعديل البند':'بند جديد'}</h2><label class="f" for="cn">اسم البند</label><input id="cn" maxlength="30" value="${c?esc(c.n):''}"><label class="f" for="cb">الميزانية الشهرية (درهم)</label><input id="cb" class="num" inputmode="decimal" value="${c?c.b:''}">
    <div class="btns">${c?`<button type="button" class="del" data-rmcat="${c.id}">حذف</button>`:''}<button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حفظ</button></div></form>`)}
  if(t.dataset.rmcat){const i=S.cats.findIndex(c=>c.id===t.dataset.rmcat),c=S.cats[i];const moved=S.ex.filter(x=>x.c===c.id);
    S.cats.splice(i,1);moved.forEach(x=>x.c=null);save();closeSheet();render();
    toast('انحذف بند '+c.n,()=>{S.cats.splice(i,0,c);moved.forEach(x=>x.c=c.id)})}
  if(t.dataset.del){const i=S.ex.findIndex(x=>x.id===t.dataset.del),x=S.ex[i];S.ex.splice(i,1);save();render();toast('انحذف المصروف',()=>S.ex.splice(i,0,x))}
  if(t.id==='undo'&&undoFn){undoFn();undoFn=null;$('toast').classList.remove('on');save();render()}
});
document.addEventListener('click',e=>{const a=e.target.closest('[data-go]');if(a){e.preventDefault();go(a.dataset.go)}});
document.addEventListener('change',e=>{if(e.target.name==='c')selCat=e.target.value;
  if(e.target.name==='pm'){const f=e.target.form,two=e.target.value==='2';f.querySelectorAll('.p2,.p2l').forEach(x=>x.hidden=!two)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if((e.key==='Enter'||e.key===' ')&&e.target.id==='buddy'){e.preventDefault();e.target.querySelector('svg').dispatchEvent(new MouseEvent('click',{bubbles:true}))}});


function ask(){}
const findCat=n=>{n=String(n||'').trim();if(!n)return null;return S.cats.find(c=>c.n===n)||S.cats.find(c=>c.n.includes(n)||n.includes(c.n))};
let daily=null;
function drawDaily(){const s=$('dchart');if(!s||!daily)return;const W=s.clientWidth,H=s.clientHeight;if(!W)return;
  const{P,inP}=daily,n=Math.round((P.e-P.s)/864e5),v=Array(n).fill(0);
  inP.forEach(x=>{const i=Math.round((parse(x.d)-P.s)/864e5);if(i>=0&&i<n)v[i]+=x.a});
  const avg=S.salary/n,mx=Math.max(avg*1.25,...v),top=8,bot=24,ch=H-top-bot,bw=W/n,cs=getComputedStyle(document.documentElement);
  const y=val=>top+ch-val/mx*ch,ti=P.today.getTime();let o='';
  v.forEach((val,i)=>{const x=W-(i+1)*bw,d=new Date(P.s.getTime()+i*864e5),fut=d.getTime()>ti;
    if(val>0)o+=`<rect style="animation-delay:${i*18}ms" x="${x+bw*.15}" y="${y(val)}" width="${Math.max(1,bw*.7)}" height="${Math.max(2,top+ch-y(val))}" rx="${Math.min(4,bw*.25)}" fill="${val>avg?'var(--coral)':'var(--acc)'}"/>`;
    else if(!fut)o+=`<rect x="${x+bw*.15}" y="${top+ch-2}" width="${Math.max(1,bw*.7)}" height="2" fill="var(--line)"/>`;
    const step=W<520?7:5;if(i%step===0)o+=`<text x="${x+bw/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="var(--mut)">${d.getDate()} ${W<520?'':MON[d.getMonth()].slice(0,3)}</text>`;
    if(d.getTime()===ti)o+=`<line x1="${x+bw/2}" x2="${x+bw/2}" y1="${top}" y2="${top+ch}" stroke="var(--mut)" stroke-width="1" opacity=".35"/>`});
  o+=`<line x1="0" x2="${W}" y1="${y(avg)}" y2="${y(avg)}" stroke="var(--mut)" stroke-width="1.5" stroke-dasharray="5 5"/>`;
  o+=`<line x1="0" x2="${W}" y1="${top+ch}" y2="${top+ch}" stroke="var(--line)"/>`;
  s.innerHTML=o}
const dro=new ResizeObserver(()=>drawDaily());dro.observe(document.body);
const fsOK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled);
function fsToggle(){const d=document,el=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{const r=(el.requestFullscreen||el.webkitRequestFullscreen).call(el);if(r&&r.catch)r.catch(()=>toast('جوالك ما يدعم ملء الشاشة هني',null))}}catch(e){toast('جوالك ما يدعم ملء الشاشة هني',null)}}
document.addEventListener('click',e=>{const t=e.target.closest('#fsBtn');if(t)fsToggle()});
function haptic(){try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest('button,.tabs a');if(t)haptic();
  if(t&&t.id==='fab'){sheet(`<h2>سجّل بسرعة</h2><form id="qF" class="qrow"><input id="qi" placeholder="مثلاً: قهوة 15" autocomplete="off" enterkeyhint="done"><button class="send" type="submit">سجّل</button></form><p class="note" style="margin:10px 0 0">اكتب الشي والمبلغ، والبند يتحدد لحاله.</p><div class="btns"><button type="button" id="close">إغلاق</button></div>`)}
  if(t&&t.id==='instB'&&deskApi){deskApi.install.request().catch(()=>{})}
});
document.addEventListener('submit',e=>{if(e.target.id==='qF'&&$('sheet').classList.contains('on')&&$('sbox').contains(e.target))setTimeout(closeSheet,10)},true);
let abT=0;window.addEventListener('scroll',()=>{cancelAnimationFrame(abT);abT=requestAnimationFrame(()=>{const hd=document.querySelector('header.hero');$('appbar').classList.toggle('on',!!S.salary&&hd&&window.scrollY>hd.offsetHeight-40)})},{passive:true});
function hideSplash(){const s=$('splash');if(s&&!s.classList.contains('off')){s.classList.add('off');setTimeout(()=>s.remove(),650)}}
{const s=$('splash');if(s)s.addEventListener('click',hideSplash)}
setTimeout(hideSplash,matchMedia('(prefers-reduced-motion: reduce)').matches?300:2600);
let deskApi=null;(async()=>{const C=window.claude;if(!C||!C.use)return;try{deskApi=await C.use('desktop');const st=deskApi&&deskApi.install?await deskApi.install.state():null;if(st!=='available')deskApi=null}catch(e){deskApi=null}})();
{const b=$('fsBtn');if(b)b.hidden=!fsOK}
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>render())}catch(e){}
if('serviceWorker' in navigator){const hadSW=!!navigator.serviceWorker.controller;addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadSW&&!window._swReloaded){window._swReloaded=1;location.reload()}})}
render();
(async()=>{
  const C=window.claude;if(!C||!C.use){setSt('محفوظ على جوالك');render();return}
  setSt('جاري التحميل…');render();
  try{
    const [db,user]=await Promise.all([C.use('db'),C.use('user')]);const id=user&&await user.id();
    if(!db||!id){setSt('محفوظ على هذا الجهاز');render();return}
    const r=db.doc('data/users/'+id+'/budget');
    const snap=await Promise.race([r.get(),new Promise((_,j)=>setTimeout(()=>j(new Error('timeout')),10000))]);
    ref=r;
    if(snap.exists){const d=snap.data();S=clean(JSON.parse(JSON.stringify(d)));try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}setSt('محفوظ')}
    else if(S.salary){setSt('');flush()}else setSt('');
    render();
  }catch(e){setSt('ما قدرت أوصل للحفظ، البيانات على هذا الجهاز');render()}
})();
