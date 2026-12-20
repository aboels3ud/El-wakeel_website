/* ===== مؤسسة الوكيل: منطق الموقع =====
   ملاحظة: لا تحتاج لتعديل هذا الملف. التعديل يكون في config.js و products.js */

/* تجميع البيانات من الملفات الاخرى */
var DATA={items:PRODUCTS,faq:FAQ,why:WHY,t:{},cfg:CONFIG};

/* اللغة والوضع المحفوظان في متصفح الزائر */
var lang='ar',cur='all',root=document.documentElement;
try{lang=localStorage.getItem('wk_l')||'ar';var th=localStorage.getItem('wk_t');if(th)root.setAttribute('data-theme',th)}catch(e){}
/* تنظيف النص قبل عرضه */
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function f(i){return document.getElementById(i)}
/* جلب النص باللغة الحالية */
function tx(k,l){l=l||lang;var o=DATA.t[k];if(o&&o[l])return o[l];return TX[k][l=='ar'?0:1]}
/* جلب حقل المنتج باللغة الحالية */
function lg(o,k){return lang=='en'&&o[k+'_en']?o[k+'_en']:(o[k]||'')}
/* بناء رابط واتساب */
function wa(t){var p=CONFIG.phone.replace(/\D/g,'');if(p[0]=='0')p='2'+p;return 'https://wa.me/'+p+'?text='+encodeURIComponent(t)}
/* رسم كل الموقع (النصوص والمنتجات والاسئلة) */
function rAll(){
root.lang=lang;root.dir=lang=='ar'?'rtl':'ltr';document.title=tx('ptitle');
f('lg').textContent=lang=='ar'?'EN':'ع';
document.querySelectorAll('[data-k]').forEach(function(e){e.textContent=tx(e.getAttribute('data-k'))});
document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa(tx(a.getAttribute('data-wa')));a.target='_blank';a.rel='noopener'});
var ph=CONFIG.phone;f('tel').href='tel:'+ph;f('tel').textContent=tx('call')+': '+ph;f('fph').textContent=ph;
var cs=[];DATA.items.forEach(function(p){if(cs.indexOf(p.c)<0)cs.push(p.c)});
f('cats').innerHTML=['all'].concat(cs).map(function(c){var it=DATA.items.filter(function(p){return p.c==c})[0];var nm=c=='all'?tx('all'):(it?lg(it,'c'):c);return '<button class="'+(c==cur?'on':'')+'" data-c="'+esc(c)+'">'+esc(nm)+'</button>'}).join('');
f('grid').innerHTML=DATA.items.map(function(p,i){return [p,i]}).filter(function(x){return cur=='all'||x[0].c==cur}).map(function(x){var p=x[0];var im=p.imgs&&p.imgs[0]?'<img src="'+esc(p.imgs[0])+'" alt="'+esc(lg(p,'n'))+'">':(ART[p.c]||'🔧');
return '<div class="card pc" data-i="'+x[1]+'"><div class="pi">'+im+'</div><div class="tag">'+esc(lg(p,'c'))+'</div><h3>'+esc(lg(p,'n'))+'</h3>'+(lg(p,'d')?'<p>'+esc(lg(p,'d').slice(0,70))+'</p>':'')+(p.p?'<b>'+esc(p.p)+'</b><br>':'')+'<a class="btn" style="margin-top:8px;padding:6px 16px;font-size:14px" href="'+wa((lang=='ar'?'مرحبًا، أريد الاستفسار عن: ':'Hello, I am asking about: ')+lg(p,'n'))+'" target="_blank" rel="noopener">'+esc(tx('order'))+'</a></div>'}).join('');
f('whyL').innerHTML=DATA.why.map(function(w){return '<div class="card"><div class="ic">'+esc(w.ic)+'</div><h3>'+esc(lg(w,'t'))+'</h3><p>'+esc(lg(w,'d'))+'</p></div>'}).join('');
f('faqL').innerHTML=DATA.faq.map(function(q){return '<details><summary>'+esc(lg(q,'q'))+'</summary><p>'+esc(lg(q,'a'))+'</p></details>'}).join('')}
/* فتح نافذة تفاصيل المنتج */
function openP(i){var p=DATA.items[i],im=p.imgs||[];
f('mbody').innerHTML=(im.length?'<img id="mi" src="'+esc(im[0])+'" alt=""><div class="gl">'+im.map(function(u){return '<img data-th="'+esc(u)+'" src="'+esc(u)+'" alt="">'}).join('')+'</div>':'<div class="pi">'+(ART[p.c]||'🔧')+'</div>')+'<div class="tag">'+esc(lg(p,'c'))+'</div><h2>'+esc(lg(p,'n'))+'</h2>'+(p.pn?'<p><b>'+esc(tx('pn'))+':</b> '+esc(p.pn)+'</p>':'')+(lg(p,'d')?'<p>'+esc(lg(p,'d'))+'</p>':'')+(lg(p,'x')?'<p style="white-space:pre-line;color:var(--mu)">'+esc(lg(p,'x'))+'</p>':'')+(p.p?'<h3>'+esc(p.p)+'</h3>':'')+'<a class="btn" target="_blank" rel="noopener" href="'+wa((lang=='ar'?'مرحبًا، أريد الاستفسار عن: ':'Hello, I am asking about: ')+lg(p,'n'))+'">'+esc(tx('order'))+'</a>';f('md').style.display='block'}
/* اغلاق النافذة وتبديل الصور */
f('md').onclick=function(e){var t=e.target;if(t.id=='md'||t.id=='mx')f('md').style.display='none';if(t.dataset.th)f('mi').src=t.dataset.th};
f('cats').onclick=function(e){var c=e.target.getAttribute('data-c');if(c){cur=c;rAll()}};
f('grid').onclick=function(e){if(e.target.closest('a'))return;var c=e.target.closest('.pc');if(c)openP(+c.dataset.i)};
/* زر اللغة */
f('lg').onclick=function(){lang=lang=='ar'?'en':'ar';try{localStorage.setItem('wk_l',lang)}catch(e){}rAll()};
/* زر الوضع النهاري/الليلي */
f('th').onclick=function(){var d=root.getAttribute('data-theme')=='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme:dark)').matches);var n=d?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('wk_t',n)}catch(e){}};
/* قائمة الموبايل */
f('mb').onclick=function(){f('nv').classList.toggle('open')};
f('nv').onclick=function(){f('nv').classList.remove('open')};
/* اختصار: Esc يغلق النافذة */
document.addEventListener('keydown',function(e){if(e.key=='Escape'){f('md').style.display='none'}});
/* تشغيل الموقع */
rAll();
