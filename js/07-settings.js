// فلوسي وين راحت — المظهر والإعدادات
// ---------- look ----------
function lookSheet(){const u=ui();const seg=(nm,opts,val)=>`<div class="seg">${opts.map(([v,l])=>`<label><input type="radio" name="${nm}" value="${v}" ${val===v?'checked':''}><span>${l}</span></label>`).join('')}</div>`;
  sheet(`<form id="lookF"><h2>المظهر والترتيب</h2>${window.cloudUI?window.cloudUI():''}
  <label class="f">التطبيق لـ</label>${seg('fm',[['adult','الكبار'],['simple','مبسّط'],['kids','الأطفال']],u.fam||'adult')}
  <p class="note" style="margin:6px 0 0">«مبسّط»: أزرار وكلام أكبر وصفحات أقل. «الأطفال»: مصروف بدل راتب، وحصّالة وتحديات وأوسمة.</p>
  <label class="f">اللون</label><div class="sw">${PRESETS.map(([n,m,hh],i)=>`<label><input type="radio" name="pr" value="${i}" ${(PRESETS[i][3]===2?u.lux:!u.lux&&u.main.toLowerCase()===m)?'checked':''}><span><i style="background:${PRESETS[i][3]===2?'linear-gradient(135deg,#1c1917 45%,#e8c77a)':PRESETS[i][3]?'linear-gradient(135deg,#ff8a3d,#e83e8c,#6a2be0)':m};--c2:${hh}"></i>${n}</span></label>`).join('')}</div>
  <label class="f">ثيم المناسبات (عيد الاتحاد، رمضان، العيد)</label>${seg('occ',[['1','شغّال'],['0','مسكّر']],String(u.occ??1))}
  <label class="f">«فلوس» تتكلم بصوت لما تضغط عليها</label>${seg('vc',[['1','إيه'],['0','لا']],String(u.voice??1))}
  <label class="f">الأصوات</label>${seg('snd',[['1','شغّالة'],['0','بدون صوت']],String(u.sound??1))}
  <label class="f">الوضع</label>${seg('md',[['auto','تلقائي'],['light','فاتح'],['dark','داكن']],u.mode)}
  <label class="f">حجم الكلام</label>${seg('sz',[['sm','صغير'],['md','عادي'],['lg','كبير'],['xl','كبير جداً']],u.size)}
  <label class="f">الخط</label>${seg('ft',Object.entries(FONTS).map(([k,v])=>[k,v[0]]),u.font)}
  <label class="f">الزوايا</label>${seg('cr',[['sharp','حادة'],['round','دائرية'],['soft','ناعمة جداً']],u.corners)}
  <label class="f" for="an">اسم التطبيق</label><input id="an" maxlength="24" value="${esc(u.name)}">
  <label class="f" for="sp">أول صفحة تفتح</label><select id="sp">${Object.keys(PAGES).map(k=>`<option value="${k}" ${u.start===k?'selected':''}>${PAGES[k][0]}</option>`).join('')}</select>
  <label class="f">شو يطلع في الرئيسية؟</label><div class="cks">${Object.entries(WIDGETS).map(([k,v])=>`<label><input type="checkbox" name="hw" value="${k}" ${u.home.includes(k)?'checked':''}>${v}</label>`).join('')}</div>
  <p class="note" style="margin-top:12px">تقدر بعد تقول للمستشار: «رتب التطبيق على ذوقي» أو «خله كحلي وخط أكبر».</p>
  <label class="f">نسخة احتياطية لبياناتك</label><div class="btns" style="margin-top:0"><button type="button" id="bkOut">احفظ نسخة</button><button type="button" id="bkIn">استرجع نسخة</button></div><p class="note" style="margin:6px 0 0">آخر نسخة: ${S.bkAt?nice(parse(S.bkAt)):'ما سويت نسخة للحين'}</p>
  ${deskApi?'<button type="button" class="pri" id="instB" style="margin-top:14px">ثبّته كتطبيق على الكمبيوتر</button>':''}<div class="btns"><button type="button" id="copyCsv">انسخ بياناتي</button><button type="button" id="close">إلغاء</button><button class="pri" style="margin:0" type="submit">حفظ</button></div></form>`)}
document.addEventListener('submit',e=>{const f=e.target;
  if(f.id==='lookF'){e.preventDefault();const v=n=>(f.querySelector(`input[name=${n}]:checked`)||{}).value;const u=ui(),pr=PRESETS[+v('pr')];
    const home=[...f.querySelectorAll('input[name=hw]:checked')].map(x=>x.value),order=u.home.filter(k=>home.includes(k)).concat(home.filter(k=>!u.home.includes(k)));
    S.ui=Object.assign(u,{hv4:1,lx1:1,lux:pr?(pr[3]===2?1:0):u.lux,picked:1,hv2:1,hv3:1,voice:v('vc')==='0'?0:1,occ:v('occ')==='0'?0:1,sound:v('snd')==='0'?0:1,fam:v('fm')||u.fam,grad:pr?(pr[3]===1?1:0):u.grad,autoLg:(v('fm')&&v('fm')!=='adult'&&u.fam==='adult'&&(v('sz')||u.size)==='md')?1:(v('fm')==='adult'?0:u.autoLg),size:(v('fm')&&v('fm')!=='adult'&&u.fam==='adult'&&(v('sz')||u.size)==='md')?'lg':(v('fm')==='adult'&&u.fam!=='adult'&&u.autoLg&&(v('sz')||u.size)==='lg')?'md':(v('sz')||u.size),main:pr?pr[1]:u.main,hi:pr?pr[2]:u.hi,mode:v('md')||u.mode,font:v('ft')||u.font,corners:v('cr')||u.corners,name:$('an').value.trim()||UIDEF.name,start:$('sp').value,home:order});save();closeSheet();render()}
  if(f.id==='goalF'){e.preventDefault();const n=$('gn').value.trim(),t=num($('gt').value);if(!n){$('gn').focus();return}if(!(t>0)){$('gt').focus();return}
    S.goals=S.goals||[];const g=goalOf(f.dataset.id),v={n,target:t,saved:Math.max(0,num($('gs').value)||0),date:$('gd').value||''};if(g)Object.assign(g,v);else S.goals.push({id:uid(),...v,c:GC[S.goals.length%GC.length],hist:[]});save();closeSheet();render()}
  if(f.id==='gaddF'){e.preventDefault();const g=goalOf(f.dataset.id),a=num($('ga').value);if(!g||!(a>0)){$('ga').focus();return}const snap=JSON.stringify(S);goalAdd(g,a,ymd(new Date()),$('glog').checked);save();closeSheet();render();
    if(gLeft(g)===0)setTimeout(()=>confetti(110),250);toast(gLeft(g)===0?'وصلت هدفك '+g.n+'!':'حوّشت '+fmt(a)+' لـ '+g.n,()=>{S=JSON.parse(snap)})}
  if(f.id==='billF'){e.preventDefault();const n=$('bn').value.trim(),a=num($('ba').value);if(!n){$('bn').focus();return}if(!(a>0)){$('ba').focus();return}
    S.bills=S.bills||[];const b=billOf(f.dataset.id),v={n,a,day:parseInt($('bd').value)||0,c:$('bc').value||null};if(b)Object.assign(b,v);else S.bills.push({id:uid(),...v,paid:[]});save();closeSheet();render()}
});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
  if(t.id==='lookBtn')lookSheet();
  if(t.id==='copyCsv'){const rows=[['التاريخ','البند','المبلغ','ملاحظة']].concat(S.ex.slice().sort((a,b)=>a.d.localeCompare(b.d)).map(x=>[x.d,(catOf(x.c)||{}).n||'بدون بند',x.a,x.t||'']));
    const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');navigator.clipboard.writeText(csv).then(()=>{t.textContent='✓ انتسخت'},()=>{t.textContent='ما قدرت أنسخ'})}
  if(t.id==='addGoal')goalSheet(null);
  if(t.dataset.goal)goalSheet(goalOf(t.dataset.goal));
  if(t.dataset.gadd)gAddSheet(goalOf(t.dataset.gadd));
  if(t.dataset.rmgoal){const snap=JSON.stringify(S),g=goalOf(t.dataset.rmgoal);S.goals=S.goals.filter(x=>x!==g);save();closeSheet();render();toast('انحذف هدف '+g.n,()=>{S=JSON.parse(snap)})}
  if(t.id==='addBill')billSheet(null);
  if(t.dataset.bill)billSheet(billOf(t.dataset.bill));
  if(t.dataset.bpay){const snap=JSON.stringify(S),b=billOf(t.dataset.bpay);billPay(b);save();render();toast('دفعت '+b.n+' '+fmt(b.a)+' درهم',()=>{S=JSON.parse(snap)})}
  if(t.dataset.rmbill){const snap=JSON.stringify(S),b=billOf(t.dataset.rmbill);S.bills=S.bills.filter(x=>x!==b);save();closeSheet();render();toast('انحذفت '+b.n,()=>{S=JSON.parse(snap)})}
});
