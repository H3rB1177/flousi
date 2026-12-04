import re
h=open('/home/claude/salary/index.html').read()
def rep(a,b):
    global h
    assert a in h,a[:80]; h=h.replace(a,b,1)
rep('<meta name="viewport" content="width=device-width,initial-scale=1">','''<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#3b1d8f">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="فلوسي">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icon-180.png">''')
h=h.replace('<link rel="artifact-thumbnail" href="thumb.png">\n','<meta property="og:image" content="thumb.png"><meta property="og:title" content="فلوسي وين راحت"><meta property="og:description" content="رتّب راتبك، وحوّش لأحلامك">\n')
h=h.replace(".hero{background:var(--heroBg);color:var(--hInk)}",".hero{background:var(--heroBg);color:var(--hInk);padding-top:calc(20px + env(safe-area-inset-top))!important}",1)
rep("${sample?`<button type=\"button\" id=\"smsB\">${IC.sms}الصق رسائل البنك</button>`:''}","<button type=\"button\" id=\"smsB\">${IC.sms}الصق رسائل البنك</button>")
rep("if(f.id==='smsF'){e.preventDefault();const t=$('smsT').value.trim();closeSheet();if(t)aiParse(t)}","if(f.id==='smsF'){e.preventDefault();const t=$('smsT').value.trim();closeSheet();if(!t)return;if(sample)aiParse(t);else{const l=localSms(t);if(l.length)reviewSheet(l);else toast('ما لقيت مبالغ في الرسائل',null)}}")
h=h.replace("setSt('محفوظ على هذا الجهاز');render();return}","setSt('محفوظ على جوالك');render();return}",1)
rep("\nrender();\n","\nif('serviceWorker' in navigator){const hadSW=!!navigator.serviceWorker.controller;addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadSW&&!window._swReloaded){window._swReloaded=1;location.reload()}})}\nrender();\n")
s=h.index('<section class="band pg" data-pg="advisor"');e=h.index('</section>',s)+len('</section>');h=h[:s]+'<section class="band pg" data-pg="advisor" id="aBand"><div class="wrap" style="max-width:860px"><div class="panel" style="text-align:center;padding:28px 20px"><h2>مستشارك المالي</h2><p style="margin:0 0 16px">المستشار يحتاج Claude عشان يفكر ويحلل، فهو يشتغل في نسخة التطبيق اللي داخل Claude. افتحها من هني، وبياناتك هناك منفصلة عن هالنسخة.</p><a class="pri" style="display:flex;align-items:center;justify-content:center;min-height:52px;border-radius:12px;text-decoration:none" href="https://claude.ai/artifact/FzBdjaFEu6LcNqE9W5wfDa">افتح المستشار في Claude</a></div></div></section>'+h[e:]

s=h.index('// ---------- advisor ----------');e=h.index('let daily=null;')
h=h[:s]+"function ask(){}\nconst findCat=n=>{n=String(n||'').trim();if(!n)return null;return S.cats.find(c=>c.n===n)||S.cats.find(c=>c.n.includes(n)||n.includes(c.n))};\n"+h[e:]
import os
os.makedirs('/home/claude/flousi/css',exist_ok=True);os.makedirs('/home/claude/flousi/js',exist_ok=True)
styles=re.findall(r'<style>(.*?)</style>',h,re.S);assert len(styles)==1
open('/home/claude/flousi/css/app.css','w').write('/* فلوسي وين راحت — التصميم */\n'+styles[0].strip()+'\n')
h=h.replace('<style>'+styles[0]+'</style>','<link rel="stylesheet" href="css/app.css">',1)
scripts=re.findall(r'<script>(.*?)</script>',h,re.S);main=scripts[-1]
open('/home/claude/flousi/js/app.js','w').write('// فلوسي وين راحت — منطق التطبيق\n'+main.strip()+'\n')
i=h.rindex('<script>'+main+'</script>');h=h[:i]+'<script src="js/app.js"></script>'+h[i+len('<script>'+main+'</script>'):]
open('/home/claude/flousi/index.html','w').write(h)

print(len(h))
# ---- split js into modules by section
js=open('/home/claude/flousi/js/app.js').read().split('\n')
assert js[1].strip()=='{' and js[-2].strip()=='}' , (js[1],js[-2])
body=js[2:-2]
groups=[('core','الحالة والحفظ والرسم الرئيسي',None),('motion','الحركات: عدّ الأرقام، الدوائر، العملة، القصاصات','motion'),('buddy','«فلوس»، السلسلة والمستويات، الأصوات','buddy'),
 ('challenges','تحدي الأسبوع، سنتك مع فلوس، عيد الاتحاد','weekly challenge'),('backup','النسخة الاحتياطية والديون','backup'),('goals','الأهداف والفواتير والتنبيهات','goals'),
 ('settings','المظهر والإعدادات','look'),('insights','الصحة المالية والتوقع والأوسمة','insights'),('quick','التسجيل السريع وتشغيل التطبيق','quick entry')]
idx={}
for i,l in enumerate(body):
    if l.startswith('// ---------- '):
        for g in groups[1:]:
            if g[2] and l.startswith('// ---------- '+g[2]):idx[g[0]]=i
order=[g for g in groups if g[0]=='core' or g[0] in idx]
starts=[0]+[idx[g[0]] for g in order[1:]]
import os
for f in os.listdir('/home/claude/flousi/js'):os.remove('/home/claude/flousi/js/'+f)
names=[]
for k,g in enumerate(order):
    a=starts[k];b=starts[k+1] if k+1<len(starts) else len(body)
    open(f'/home/claude/flousi/js/{k+1:02d}-{g[0]}.js','w').write(f'// فلوسي وين راحت — {g[1]}\n'+'\n'.join(body[a:b])+'\n');names.append(f'js/{k+1:02d}-{g[0]}.js')
ih=open('/home/claude/flousi/index.html').read()
open('/home/claude/flousi/js/10-cloud.js','w').write(open('/home/claude/cloud.js').read());names.append('js/10-cloud.js')
ih=ih.replace('<script src="js/app.js"></script>','<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js"></script>\n'+'\n'.join(f'<script src="{n}"></script>' for n in names))
open('/home/claude/flousi/index.html','w').write(ih)

print(names)
# ---- service worker core list + version bump from content hash
import hashlib
sw=open('/home/claude/flousi/sw.js').read()
allf=''.join(open('/home/claude/flousi/'+n).read() for n in names)+open('/home/claude/flousi/index.html').read()+open('/home/claude/flousi/css/app.css').read()
ver=hashlib.sha1(allf.encode()).hexdigest()[:8]
sw=re.sub(r"const C='flousi-[^']+'",f"const C='flousi-{ver}'",sw)
sw=re.sub(r"CORE=\[[^\]]*\]","CORE=['./','index.html','css/app.css',"+",".join(f"'{n}'" for n in names)+",'manifest.webmanifest','icon-192.png','icon-512.png']",sw)
open('/home/claude/flousi/sw.js','w').write(sw)
