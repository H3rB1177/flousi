// فلوسي وين راحت — الحساب والمزامنة أونلاين (Supabase)
const SB_URL='https://bveysyshqolhlkmuzxgi.supabase.co',SB_KEY='sb_publishable_m4RgOyC-cDKj2yfH4PdrDQ_Qy3fLVgj';
let sb=null,sbUser=null,sbT=0,sbBusy=false,sbDirty=false,sbLast=null;
try{if(window.supabase)sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}})}catch(e){sb=null}
async function cloudPull(){if(!sb||!sbUser)return;setSt('يجيب بياناتك…');
  const{data,error}=await sb.from('budgets').select('data,updated_at').eq('user_id',sbUser.id).maybeSingle();
  if(error){setSt('ما قدرت أوصل للسحابة');return}
  if(data&&data.data&&Array.isArray(data.data.ex)){const remoteAt=Date.parse(data.updated_at)||0,localAt=S.savedAt||0;
    if(remoteAt>localAt||!S.salary){S=Object.assign({salary:0,payday:1,cats:[],ex:[]},data.data);try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}render()}else if(localAt>remoteAt)await cloudPush()}
  else if(S.salary)await cloudPush();
  sbLast=new Date();setSt('متزامن أونلاين ✓')}
async function cloudPush(){if(!sb||!sbUser)return;if(sbBusy){sbDirty=true;return}sbBusy=true;setSt('يرفع…');
  const{error}=await sb.from('budgets').upsert({user_id:sbUser.id,data:JSON.parse(JSON.stringify(S)),updated_at:new Date(S.savedAt||Date.now()).toISOString()});
  sbBusy=false;if(error)setSt(navigator.onLine?'ما انرفع، بحاول بعدين':'بدون إنترنت، برفعها لما يرجع');else{sbLast=new Date();setSt('متزامن أونلاين ✓')}
  if(sbDirty){sbDirty=false;cloudPush()}}
window.cloudSave=()=>{if(!sbUser)return;clearTimeout(sbT);sbT=setTimeout(cloudPush,1200)};
window.addEventListener('online',()=>{if(sbUser)cloudPush()});
window.cloudUI=()=>{if(!sb)return'';
  if(sbUser)return`<label class="f">حسابك والمزامنة</label><div class="panel" style="padding:14px;margin-bottom:4px"><b>متصل ✓</b> <span class="note">${esc(sbUser.email||'')}</span><p class="note" style="margin:4px 0 0">بياناتك محفوظة أونلاين وتقدر تفتحها من أي جهاز${sbLast?' · آخر مزامنة '+sbLast.toLocaleTimeString('ar-AE',{hour:'2-digit',minute:'2-digit'}):''}</p><div class="btns" style="margin-top:10px"><button type="button" id="cloudSync">زامن الحين</button><button type="button" id="cloudOut">خروج</button></div></div>`;
  return`<label class="f">حسابك والمزامنة</label><div class="panel" style="padding:14px;margin-bottom:4px"><p class="note" style="margin:0 0 8px">سجّل دخول عشان بياناتك تنحفظ أونلاين وما تضيع، وتفتحها من أي جهاز.</p>
   <input id="cEm" type="email" placeholder="إيميلك" autocomplete="email" style="direction:ltr;text-align:right"><input id="cPw" type="password" placeholder="كلمة سر (6 أحرف أو أكثر)" autocomplete="current-password" style="margin-top:8px;direction:ltr;text-align:right">
   <div class="btns" style="margin-top:10px"><button type="button" id="cloudUp">حساب جديد</button><button type="button" class="pri" style="margin:0" id="cloudIn">دخول</button></div><p class="note" id="cMsg" style="margin:8px 0 0"></p></div>`};
document.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t||!sb)return;const msg=x=>{const m=$('cMsg');if(m)m.textContent=x};
  if(t.id==='cloudIn'||t.id==='cloudUp'){const em=$('cEm').value.trim(),pw=$('cPw').value;if(!em||pw.length<6){msg('اكتب إيميلك وكلمة سر 6 أحرف أو أكثر');return}t.disabled=true;msg('لحظة…');
    const r=t.id==='cloudIn'?await sb.auth.signInWithPassword({email:em,password:pw}):await sb.auth.signUp({email:em,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});t.disabled=false;
    if(r.error){msg(/Invalid login/i.test(r.error.message)?'الإيميل أو كلمة السر غلط':/registered/i.test(r.error.message)?'هالإيميل مسجل، اضغط «دخول»':/confirm/i.test(r.error.message)?'لازم تفعّل حسابك من الإيميل أول':'صار خطأ: '+r.error.message);return}
    if(t.id==='cloudUp'&&!r.data.session){msg('أرسلت لك إيميل تفعيل. افتحه واضغط الرابط، وبعدها ارجع هني واضغط «دخول»');return}
    closeSheet();toast('هلا! بياناتك صارت تنحفظ أونلاين',null)}
  if(t.id==='cloudSync'){t.textContent='…';await cloudPull();t.textContent='✓ تم'}
  if(t.id==='cloudOut'){await sb.auth.signOut();sbUser=null;closeSheet();toast('طلعت من حسابك. بياناتك باقية في الجوال',null);render()}});
if(sb)sb.auth.onAuthStateChange((ev,session)=>{const was=sbUser&&sbUser.id;sbUser=session?session.user:null;if(sbUser&&sbUser.id!==was)setTimeout(cloudPull,50)});
