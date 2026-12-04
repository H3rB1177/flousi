// فلوسي وين راحت — النسخة الاحتياطية والديون
// ---------- backup ----------
function bkData(){const o=JSON.parse(JSON.stringify(S));return JSON.stringify({app:'flousi',v:1,at:new Date().toISOString(),data:o})}
async function bkExport(){const txt=bkData(),name='flousi-backup-'+ymd(new Date())+'.json';S.bkAt=ymd(new Date());save();
  const inClaude=!!(window.claude&&window.claude.use);
  if(!inClaude){try{const f=new File([txt],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'نسخة فلوسي'});toast('تم حفظ النسخة',null);return}}catch(e){if(e&&e.name==='AbortError')return}
    try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=name;document.body.append(a);a.click();a.remove();toast('نزلت النسخة في ملفاتك',null);return}catch(e){}}
  sheet(`<h2>نسختك الاحتياطية</h2><p class="note" style="margin:0 0 8px">انسخ هذا النص واحفظه في الملاحظات أو أرسله لنفسك. تقدر ترجعه بعدين من «استرجع نسخة»، حتى في النسخة الثانية من التطبيق.</p><textarea id="bkT" rows="7" readonly style="width:100%;font:13px/1.4 monospace;direction:ltr;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)"></textarea><div class="btns"><button type="button" id="close">إغلاق</button><button type="button" class="pri" style="margin:0" id="bkCopy">انسخ</button></div>`);$('bkT').value=txt}
function bkImportSheet(){sheet(`<h2>استرجع نسخة</h2><p class="note" style="margin:0 0 8px">اختار ملف النسخة، أو الصق نصها. انتبه: بياناتك الحالية بتنستبدل بالنسخة.</p>
  <label class="btn qtools" style="display:block"><span style="display:flex;justify-content:center;min-height:48px;align-items:center;border:1px dashed var(--line);border-radius:12px;cursor:pointer">اختار ملف النسخة<input type="file" id="bkFile" accept="application/json,.json,text/plain" style="display:none"></span></label>
  <textarea id="bkP" rows="5" placeholder="أو الصق نص النسخة هني" style="width:100%;margin-top:10px;font:13px/1.4 monospace;direction:ltr;padding:10px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)"></textarea>
  <div class="btns"><button type="button" id="close">إلغاء</button><button type="button" class="pri" style="margin:0" id="bkGo">استرجع</button></div>`)}
function bkApply(txt){let o;try{o=JSON.parse(txt)}catch(e){toast('الملف مو نسخة صحيحة',null);return}const d=o&&o.app==='flousi'&&o.data?o.data:o;
  if(!d||typeof d!=='object'||!Array.isArray(d.ex)||!Array.isArray(d.cats)){toast('الملف مو نسخة من «فلوسي»',null);return}
  const snap=JSON.stringify(S);S=clean(d);save();closeSheet();render();toast('رجعت بياناتك: '+S.ex.length+' مصروف',()=>{S=JSON.parse(snap)});confetti(40)}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='bkOut'){closeSheet();setTimeout(bkExport,60)}
  if(t.id==='bkIn'){bkImportSheet()}
  if(t.id==='bkCopy'){navigator.clipboard.writeText($('bkT').value).then(()=>{t.textContent='✓ انتسخ'},()=>{$('bkT').select();t.textContent='حددته لك، انسخه'})}
  if(t.id==='bkGo'){const v=$('bkP').value.trim();if(v)bkApply(v);else toast('اختار ملف أو الصق النص',null)}});
document.addEventListener('change',e=>{if(e.target.id==='bkFile'&&e.target.files[0]){e.target.files[0].text().then(bkApply)}});
// ---------- voice «فلوس» ----------
let TTS=null,speaking=false;
const voiceOK=()=>!!(TTS||('speechSynthesis' in window));
function arVoice(){const vs=speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang)),hq=v=>/enhanced|premium|محسّن|محسن|ممتاز/i.test(v.name+' '+v.voiceURI),mar=v=>/mariam|maryam|مريم/i.test(v.name);return vs.find(v=>mar(v)&&hq(v))||vs.find(hq)||vs.find(mar)||vs.find(v=>/^ar[-_](AE|SA)/i.test(v.lang))||vs.find(v=>/^ar/i.test(v.lang))||null}
function sayIt(text){text=String(text||'').replace(/[«»]/g,'').slice(0,1900);if(!text)return;
  if(TTS){TTS.speak(text,{voice:'airy',language:'ar'}).catch(e=>{if(e&&e.code==='not_granted'){TTS=null;render()}else if(e&&e.code!=='stopped')webSay(text)});return}
  webSay(text)}
function webSay(text){try{if(!('speechSynthesis' in window)){toast('جوالك ما يدعم الصوت هني',null);return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ar-AE';const v=arVoice();if(v)u.voice=v;u.rate=.95;u.pitch=1;speechSynthesis.speak(u)}catch(e){}}
try{if('speechSynthesis' in window){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}}catch(e){}
(async()=>{const C=window.claude;if(!C||!C.use)return;try{TTS=await C.use('tts')}catch(e){TTS=null}if(TTS)render()})();
const DCAT='ديون وأقساط';
const left=d=>Math.max(0,(+d.total||0)-(+d.paid||0));
function debtPanel(){const D=S.debts||[],o=D.filter(d=>d.dir!=='in'),i=D.filter(d=>d.dir==='in');
  const owe=o.reduce((a,d)=>a+left(d),0),owed=i.reduce((a,d)=>a+left(d),0),inst=o.filter(d=>left(d)>0).reduce((a,d)=>a+(+d.inst||0),0);
  const rows=D.slice().sort((a,b)=>(a.dir==='in')-(b.dir==='in')||left(b)-left(a)).map(d=>{const pc=d.total?Math.min(100,(d.paid||0)/d.total*100):0,done=left(d)===0,isIn=d.dir==='in';
    return`<div class="debt"><button class="cat" data-debt="${d.id}"><div class="ch"><strong>${esc(d.n)} <span class="tag ${isIn?'in':''}">${isIn?'لك':'عليك'}</span></strong><em class="num">${fmt(d.paid||0)} من ${fmt(d.total)}</em></div>
     <div class="bar"><i style="width:${pc}%;background:${isIn?'#5fd3b5':'var(--coral)'}"></i></div>
     <div class="left">${done?'✓ خلص':'باقي '+fmt(left(d))+' درهم'}${d.inst&&!done?' · قسط '+fmt(d.inst)+(d.day?' يوم '+d.day:''):''}</div></button>
     ${done?'':`<button class="pb" data-pay="${d.id}">${isIn?'استلمت':'سدّدت'}</button>`}</div>`}).join('');
  return`<div class="panel" style="margin-bottom:20px"><div class="ph"><h2>الديون</h2><button id="addDebt">+ دين</button></div>
   <div class="dsum"><div class="dbox o"><span>عليك</span><b>${fmt(owe)} <span class="cur">درهم</span></b></div><div class="dbox i"><span>لك عند الناس</span><b>${fmt(owed)} <span class="cur">درهم</span></b></div></div>
   ${inst?`<p class="note" style="margin:6px 0 0">أقساطك الشهرية: ${fmt(inst)} درهم</p>`:''}
   ${rows||'<div class="empty">ما فيه ديون مسجلة</div>'}</div>`}
function ensureDebtCat(){let c=S.cats.find(c=>c.n===DCAT);if(!c){c={id:uid(),n:DCAT,b:(S.debts||[]).filter(d=>d.dir!=='in').reduce((a,d)=>a+(+d.inst||0),0),c:'#ff6f59'};S.cats.push(c)}return c}
function debtPay(d,a,date,log){d.paid=Math.min(+d.total,(+d.paid||0)+a);(d.hist=d.hist||[]).push({d:date,a});
  if(log&&d.dir!=='in'){const c=ensureDebtCat();S.ex.push({id:uid(),c:c.id,a,t:'سداد: '+d.n,d:date,ts:Date.now()})}}
const debtOf=id=>(S.debts||[]).find(d=>d.id===id);
function debtSheet(d){sheet(`<form id="debtF" data-id="${d?d.id:''}"><h2>${d?'تعديل الدين':'دين جديد'}</h2>
  <div class="seg"><label><input type="radio" name="dd" value="out" ${!d||d.dir!=='in'?'checked':''}><span>عليّ</span></label><label><input type="radio" name="dd" value="in" ${d&&d.dir==='in'?'checked':''}><span>لي عند غيري</span></label></div>
  <label class="f" for="dn">لمين أو من وين؟</label><input id="dn" maxlength="40" placeholder="مثلاً: قرض البنك، بطاقة ائتمان، أخوي" value="${d?esc(d.n):''}">
  <div class="row2"><div><label class="f" for="dt1">المبلغ الكامل</label><input id="dt1" class="num" inputmode="decimal" value="${d?d.total:''}"></div><div><label class="f" for="dp">المسدّد لين الحين</label><input id="dp" class="num" inputmode="decimal" value="${d?d.paid||0:0}"></div></div>
  <div class="row2"><div><label class="f" for="di">القسط الشهري (اختياري)</label><input id="di" class="num" inputmode="decimal" value="${d&&d.inst?d.inst:''}"></div><div><label class="f" for="dday">يوم القسط (اختياري)</label><input id="dday" type="number" min="1" max="31" value="${d&&d.day?d.day:''}"></div></div>
  <div class="btns">${d?`<button type="button" class="del" data-rmdebt="${d.id}">حذف</button>`:''}<button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حفظ</button></div></form>`)}
function paySheet(d){const isIn=d.dir==='in',def=Math.min(left(d),+d.inst||left(d));
  sheet(`<form id="payF" data-id="${d.id}"><h2>${isIn?'استلمت من':'سدّدت لـ'} ${esc(d.n)}</h2><p class="note" style="margin:0">باقي ${fmt(left(d))} درهم</p>
  <div class="row2"><div><label class="f" for="pa">المبلغ</label><input id="pa" class="amt num" inputmode="decimal" value="${def}"></div><div><label class="f" for="pdt">التاريخ</label><input id="pdt" type="date" value="${ymd(new Date())}"></div></div>
  ${isIn?'':'<label class="chk"><input type="checkbox" id="plog" checked> سجّلها كمصروف من راتبي (بند ديون وأقساط)</label>'}
  <div class="btns"><button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">تأكيد</button></div></form>`)}
document.addEventListener('submit',e=>{const f=e.target;
  if(f.id==='debtF'){e.preventDefault();const n=$('dn').value.trim(),t=num($('dt1').value);if(!n){$('dn').focus();return}if(!(t>0)){$('dt1').focus();return}
    const v={n,dir:(f.querySelector('input[name=dd]:checked')||{}).value==='in'?'in':'out',total:t,paid:Math.max(0,num($('dp').value)||0),inst:num($('di').value)>0?num($('di').value):0,day:parseInt($('dday').value)||0};
    S.debts=S.debts||[];const d=debtOf(f.dataset.id);if(d)Object.assign(d,v);else S.debts.push({id:uid(),...v,hist:[]});save();closeSheet();render()}
  if(f.id==='payF'){e.preventDefault();const d=debtOf(f.dataset.id),a=num($('pa').value);if(!d||!(a>0)){$('pa').focus();return}
    const snap=JSON.stringify(S);debtPay(d,a,$('pdt').value||ymd(new Date()),$('plog')?$('plog').checked:false);save();closeSheet();render();
    toast((d.dir==='in'?'استلمت ':'سدّدت ')+fmt(a)+' درهم',()=>{S=JSON.parse(snap)})}
});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='addDebt')debtSheet(null);
  if(t.dataset.debt)debtSheet(debtOf(t.dataset.debt));
  if(t.dataset.pay)paySheet(debtOf(t.dataset.pay));
  if(t.dataset.rmdebt){const snap=JSON.stringify(S),d=debtOf(t.dataset.rmdebt);S.debts=S.debts.filter(x=>x.id!==d.id);save();closeSheet();render();toast('انحذف دين '+d.n,()=>{S=JSON.parse(snap)})}
});
