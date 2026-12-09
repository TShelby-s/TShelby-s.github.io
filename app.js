(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,body=document.body;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let lang='uk';
const L=(uk,en)=>lang==='en'?en:uk;

/* ---------- i18n ---------- */
const store=new Map();
function emify(s){if(s.includes('<em'))return s;const w=s.split(' ');return w.length<3?s:w.slice(0,-2).join(' ')+' <em>'+w.slice(-2).join(' ')+'</em>'}
function buildH1(t){const w=t.split(' ');return w.map((x,i)=>`<span class="wl"><span style="--w:${i}">${i===w.length-1?'<em>'+x+'</em>':x}</span></span>`).join(' ')}
function setLang(l){
  lang=l;root.lang=l;
  $$('[data-en]').forEach(el=>{
    if(!store.has(el))store.set(el,el.innerHTML);
    let v=l==='en'?el.dataset.en:store.get(el);
    if(l==='en'){if(el.id==='h1')v=buildH1(v);else if(el.classList.contains('h2'))v=emify(v)}
    if(l==='uk'&&el.id==='h1')v=store.get(el);
    el.innerHTML=v;
  });
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
  document.title=L('Андрій: сайти для малого бізнесу, Київ','Andrii: websites for small business, Kyiv');
  const AM={'Андрій, на початок':'Andrii, back to top','Головне':'Main','Мова / Language':'Language','Готовий сайт стоматологічної клініки, демо-проєкт':'Finished website of a dental clinic, demo project','Сайт стоматології на Нивках, головний екран':'Nyvky dental clinic site, home screen','Концепт сторінки запису для майстра манікюру, бордова':'Concept of a booking page for a nail master, burgundy','Концепт сторінки запису для майстра манікюру, світла':'Concept of a booking page for a nail master, light','Приклади':'Examples','Новий вигляд прайсу':'New look of the price list','Порцеляна':'Porcelain','Чорнило':'Ink','М’ята':'Mint','Олива':'Olive','Мобільна версія сайту, прокручується':'Mobile version of the site, scrollable','Мобільна версія сайту стоматології':'Mobile version of the dental clinic site','Тип бізнесу':'Business type','Готовий сайт приватної клініки, концепт':'Finished website of a private clinic, concept','Ліра: концепт сайту приватної клініки, головний екран':'Lira: concept of a private clinic website, home screen','Концепт сторінки запису для майстра манікюру, темна версія':'Concept of a booking page for a nail master, dark version','Футер':'Footer'};
  $$('[alt],[aria-label],[title]').forEach(el=>['alt','aria-label','title'].forEach(a=>{const k='o'+a.replace('-','');const o=el.dataset[k]||(el.hasAttribute(a)?el.getAttribute(a):null);if(o==null)return;if(AM[o]||el.dataset[k]){el.dataset[k]=o;el.setAttribute(a,l==='en'&&AM[o]?AM[o]:o)}}));
  $('#baR').setAttribute('aria-label',L('Порівняння: було і стало','Compare: before and after'));
  $('#burger').setAttribute('aria-label',L('Меню','Menu'));$('#ovX').setAttribute('aria-label',L('Закрити','Close'));
  $('#up').setAttribute('aria-label',L('Нагору','Back to top'));$('#copyMail').setAttribute('aria-label',L('Скопіювати пошту','Copy email'));
  $$('.hero__foot .scroll').forEach(a=>a.setAttribute('aria-label',L('Вниз','Down')));
  $$('[data-en-aria]').forEach(el=>{if(!el.dataset.uaAria)el.dataset.uaAria=el.getAttribute('aria-label');el.setAttribute('aria-label',l==='en'?el.dataset.enAria:el.dataset.uaAria)});
  if(window.__themeLab)window.__themeLab();buildMarquee();renderEst();if(window.__qbUpd)window.__qbUpd();renderText(true);if(!$('#ov').hidden)renderCase(openKey);
  $('#pbDone').textContent='';
  try{localStorage.setItem('lang',l)}catch(e){}
}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
$$('.hero .wl>span').forEach((s,i)=>s.style.setProperty('--w',i));
$$('.hero .rise').forEach((r,i)=>r.style.setProperty('--r',i+1));

/* ---------- marquee ---------- */
function buildMarquee(){
  const items=L(['Лендінги','Сайти для бізнесу','Сторінки запису для майстрів','Редизайн застарілих сайтів','Калькулятори вартості','Онлайн-запис','Заявки в Telegram','Українська й англійська версії'],['Landing pages','Business websites','Booking pages for masters','Redesign of outdated sites','Cost calculators','Online booking','Requests to Telegram','Ukrainian and English versions']);
  const one=items.map(t=>`<span>${t}</span><b>◆</b>`).join('');
  $('#marq').innerHTML=one+one+one+one;
}

/* ---------- preloader ---------- */
const pre=$('#pre');
function ready(){root.classList.add('is-ready');setTimeout(()=>pre.classList.add('is-gone'),1000)}
(function(){
  if(reduce){pre.classList.add('is-gone');root.classList.add('is-ready');return}
  const num=$('#preNum'),bar=$('#preBar'),t0=performance.now(),min=1500;let ok=false,shown=0;
  const img=$('#lensSite');
  Promise.all([document.fonts?document.fonts.ready:0,img.decode?img.decode().catch(()=>0):0]).then(()=>ok=true);setTimeout(()=>ok=true,4000);
  (function tick(n){
    const p=Math.min(1,(n-t0)/min);let v=Math.round(100*(1-Math.pow(1-p,2.4)));if(!ok)v=Math.min(v,94);if(v>shown)shown=v;
    num.textContent=shown;bar.style.transform=`scaleX(${shown/100})`;
    if(shown<100)requestAnimationFrame(tick);else setTimeout(()=>{pre.classList.add('is-out');setTimeout(ready,380)},260);
  })(t0);
})();

/* ---------- Kyiv time ---------- */
{const f=new Intl.DateTimeFormat('uk-UA',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Kyiv',hour12:false});const t=$('#kyivTime');const u=()=>t.textContent=f.format(new Date());u();setInterval(u,15000)}

/* ---------- toast ---------- */
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('is-on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('is-on'),2200)}

/* ---------- smooth scroll ---------- */
let locked=false,target=scrollY,cur=scrollY,running=false;
const maxS=()=>document.documentElement.scrollHeight-innerHeight;
function loop(){cur+=(target-cur)*.12;if(Math.abs(target-cur)<.4){cur=target;running=false}window.scrollTo(0,cur);if(running)requestAnimationFrame(loop)}
function goTo(y){y=clamp(y,0,maxS());if(reduce||!fine){window.scrollTo({top:y,behavior:reduce?'auto':'smooth'});return}target=y;if(!running){cur=scrollY;running=true;requestAnimationFrame(loop)}}
if(fine&&!reduce){
  addEventListener('wheel',e=>{if(locked||e.ctrlKey||e.defaultPrevented)return;if(e.target.closest('.phone__screen,.ov__in,textarea,.works__track'))return;
    e.preventDefault();if(!running){cur=scrollY;target=scrollY}target=clamp(target+e.deltaY*(e.deltaMode===1?32:1),0,maxS());if(!running){running=true;requestAnimationFrame(loop)}},{passive:false});
  addEventListener('scroll',()=>{if(!running){target=cur=scrollY}},{passive:true});
}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const id=a.getAttribute('href');if(id.length<2)return;const el=$(id);if(!el)return;e.preventDefault();
  closeMenu();let y=el.getBoundingClientRect().top+scrollY;if(id==='#works')y=$('#works').offsetTop;goTo(y-(id==='#works'||id==='#top'?0:0));history.replaceState(null,'',id)});
$('#up').addEventListener('click',()=>goTo(0));

/* ---------- scroll-linked ---------- */
const hd=$('#hd'),prog=$('#prog'),works=$('#works'),track=$('#wTrack');
let dist=0,lastY=0,tick=false;
function measure(){if(innerWidth>900){dist=Math.max(0,track.scrollWidth-innerWidth);works.style.height=(innerHeight+dist)+'px'}else{dist=0;works.style.height='';track.style.transform=''}}
function onScroll(){
  tick=false;const y=scrollY,m=maxS();
  prog.style.transform=`scaleX(${m>0?y/m:0})`;
  hd.classList.toggle('is-solid',y>20);
  hd.classList.toggle('is-hide',y>lastY&&y>500&&!$('#burger[aria-expanded=true]')&&!locked);lastY=y;
  if(dist>0){const p=clamp((y-works.offsetTop)/dist,0,1);track.style.transform=`translate3d(${-p*dist}px,0,0)`}
  const mid=y+innerHeight*.4;let cur2=null;$$('main>section[id]').forEach(s=>{if(s.offsetTop<=mid)cur2=s.id});$$('.nav a').forEach(a=>a.classList.toggle('is-cur',a.getAttribute('href')==='#'+cur2));if(window.__navInd)window.__navInd();
}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(onScroll)}},{passive:true});
addEventListener('resize',()=>{measure();onScroll()});
addEventListener('load',()=>{measure();onScroll()});measure();onScroll();

/* ---------- menu ---------- */
const burger=$('#burger'),menu=$('#menu');
function closeMenu(){burger.setAttribute('aria-expanded','false');menu.hidden=true;if(!locked)body.style.overflow=''}
burger.addEventListener('click',()=>{const o=burger.getAttribute('aria-expanded')!=='true';burger.setAttribute('aria-expanded',o);menu.hidden=!o;body.style.overflow=o?'hidden':''});

/* ---------- hero lens ---------- */
{
  const sh=$('#lensSheet'),tog=$('#lensTog');let tx=.5,ty=.5,x=.5,y=.5,hover=false,t=0,dragging=false;
  function set(){const r=sh.getBoundingClientRect();sh.style.setProperty('--lx',(x*r.width)+'px');sh.style.setProperty('--ly',(y*r.height)+'px')}
  function pos(e){const r=sh.getBoundingClientRect();tx=clamp((e.clientX-r.left)/r.width,0,1);ty=clamp((e.clientY-r.top)/r.height,0,1)}
  sh.addEventListener('pointerenter',e=>{hover=true;pos(e)});sh.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!dragging)return;pos(e)});
  sh.addEventListener('pointerleave',()=>{hover=false;dragging=false});
  sh.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){dragging=true;hover=true;pos(e)}});
  sh.addEventListener('pointerup',()=>{dragging=false;hover=false});sh.addEventListener('pointercancel',()=>{dragging=false;hover=false});
  let last=performance.now();
  (function f(n){const dt=(n-last)/1000;last=n;
    if(!hover&&!reduce){t+=dt;tx=.5+.26*Math.sin(t*.55);ty=.5+.22*Math.sin(t*.85+1)}
    const k=hover?.2:.06;x+=(tx-x)*k;y+=(ty-y)*k;set();requestAnimationFrame(f)})(last);
  tog.addEventListener('click',()=>{const on=tog.getAttribute('aria-checked')!=='true';tog.setAttribute('aria-checked',on);sh.classList.toggle('is-full',on)});
  if(reduce){tx=ty=x=y=.5}
}

/* ---------- case overlay ---------- */
const CASES={
 clinic:{img:'img/clinic-hero.webp',kind:'wide',
  tag:['Концепт · не діючий проєкт','Concept · not a live project'],title:['Ліра — концепт сайту приватної клініки','Lira: a concept of a private clinic website'],
  lead:['Власний концепт: сайт вигаданої приватної клініки «Ліра» з цінами, етапами лікування, онлайн-записом і калькулятором вартості на одній сторінці. Назва й контакти вигадані.','My own concept: a website for a fictional private clinic, Lira, with prices, treatment steps, online booking and a cost calculator on one page. The name and contacts are fictional.'],
  task:['Показати відвідувачу вартість до візиту і спростити запис. Сайт має виглядати як приватна клініка: спокійно, дорого, зрозуміло.','Show the visitor the cost before the visit and make booking simple. The site should feel like a private clinic: calm, refined, clear.'],
  done:[['Калькулятор вартості з живою сумою за прайсом','Cost calculator with a live total from the price list'],['Онлайн-запис: ім’я, телефон, що турбує, зручний день','Online booking: name, phone, concern, preferred day'],['Блок кроків лікування','A block of treatment steps'],['Прайс: 123 послуги в 7 групах','Price list: 123 services in 7 groups'],['Адаптив: компʼютер, планшет, телефон','Responsive: desktop, tablet, phone']],
  gives:[['Ціна зрозуміла ще до візиту','The price is clear before the visit'],['Запис за кілька дотиків з телефона','Booking in a few taps from a phone'],['Сайт чесно каже: точну суму лікар називає після огляду','The site says plainly: the exact sum is named after the exam']],
  views:['img/clinic-services.webp','img/clinic-calc.webp','img/clinic-book.webp','img/clinic-m1.webp','img/clinic-m2.webp']},
 nailA:{img:'img/concept-a-full.jpg',kind:'phone',
  tag:['Концепт · не діючий проєкт','Concept · not a live project'],title:['Сторінка запису для майстра манікюру','Booking page for a nail master'],
  lead:['Сторінка онлайн-запису для майстра манікюру: послуги, ціни й вільні віконця на одному екрані. Клієнтка записується сама, без переписки в директі. Це темна версія концепту.','An online booking page for a nail master: services, prices and free slots on one screen. The client books herself, with no back-and-forth in DMs. This is the dark version of the concept.'],
  task:['Дати майстру одну сторінку, на яку можна відправити клієнта: послуги, ціни й запис.','Give a master one page to send a client to: services, prices and booking.'],
  done:[['Палітра покриттів, яку можна обрати','A palette of colours to choose from'],['Прайс з короткими поясненнями','Price list with short notes'],['Кнопка запису в Telegram','A booking button to Telegram'],['Версія для телефона','Phone version']],
  gives:[['Клієнт одразу бачить ціни й варіанти','The client sees prices and options at once'],['Майстру не треба щоразу пояснювати те саме','The master does not repeat the same answers']],views:[]},
 nailC:{img:'img/concept-c-full.jpg',kind:'phone',
  tag:['Концепт · не діючий проєкт','Concept · not a live project'],title:['Те саме завдання, світла версія','The same task, a light version'],
  lead:['Та сама сторінка запису для майстра манікюру, але в світлому стилі: клієнтка обирає день і час у кілька дотиків. Так одне завдання виглядає в іншому напрямку. Концепт, не діючий проєкт.','The same booking page for a nail master in a light style: the client picks a day and a time in a couple of taps. This is how one task looks in a different direction. A concept, not a live project.'],
  task:['Спростити вибір: день, час і колір у кількох дотиках.','Make choosing simple: day, time and colour in a few taps.'],
  done:[['Вибір дня й часу','Day and time picker'],['Сітка кольорів покриття','A grid of colour swatches'],['Прайс і кнопка запису','Prices and a booking button'],['Версія для телефона','Phone version']],
  gives:[['Запис без довгого листування','Booking without a long chat'],['Зрозуміла дата в кнопці підтвердження','The date is clear in the confirm button']],views:[]}
};
const ov=$('#ov'),ovIn=$('#ovIn'),ovBody=$('#ovBody'),ovX=$('#ovX');let openKey=null,opener=null,anim=null;
function renderCase(k){
  const c=CASES[k];if(!c)return;const i=lang==='en'?1:0;
  const hero=c.kind==='phone'?`<div class="cs__hero cs__hero--ph"><div class="cs__phone"><img src="${c.img}" alt="" loading="lazy"></div></div>`:`<div class="cs__hero"><img src="${c.img}" alt="${c.title[i]}"></div>`;
  ovBody.innerHTML=`<p class="cs__tag">${c.tag[i]}</p><h2 class="cs__h" id="ovT">${c.title[i]}</h2><p class="cs__lead">${c.lead[i]}</p>${hero}
  <div class="cs__cols"><div><h4>${L('Завдання','The task')}</h4><p>${c.task[i]}</p></div><div><h4>${L('Що зроблено','What was built')}</h4><ul>${c.done.map(d=>`<li>${d[i]}</li>`).join('')}</ul></div><div><h4>${L('Що це дає','What it gives')}</h4><ul>${c.gives.map(d=>`<li>${d[i]}</li>`).join('')}</ul></div></div>
  ${c.views.length?`<div class="cs__views">${c.views.map(v=>`<figure><img src="${v}" alt="" loading="lazy"></figure>`).join('')}</div>`:''}
  <div class="cs__cta"><p>${L('Хочете подібне для свого бізнесу?','Want something like this for your business?')}</p><button class="btn btn--ink btn--m" type="button" id="ovGo">${L('Оцінити проєкт','Estimate a project')}</button></div>`;
  $('#ovGo').addEventListener('click',()=>{closeCase(true)});
}
function inset(r){return `inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 16px)`}
function openCase(k,btn){
  openKey=k;opener=btn;renderCase(k);locked=true;running=false;
  const sbw=innerWidth-root.clientWidth;body.style.overflow='hidden';body.style.paddingRight=sbw+'px';
  ov.hidden=false;ovIn.scrollTop=0;
  const r=btn.querySelector('.wc__img')?btn.querySelector('.wc__img').getBoundingClientRect():btn.getBoundingClientRect();
  if(anim)anim.cancel();
  if(!reduce){anim=ovIn.animate([{clipPath:inset(r)},{clipPath:'inset(0px 0px 0px 0px round 0px)'}],{duration:650,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'});
   ov.animate([{opacity:0},{opacity:1}],{duration:300,fill:'both'})}
  ovX.focus({preventScroll:true});
}
function closeCase(goEst){
  if(ov.hidden)return;
  const done=()=>{ov.hidden=true;body.style.overflow='';body.style.paddingRight='';locked=false;if(anim){anim.cancel();anim=null}
    if(goEst){setTimeout(()=>goTo($('#estimate').getBoundingClientRect().top+scrollY),50)}else if(opener)opener.focus({preventScroll:true})};
  if(reduce||!anim){done();return}
  anim.reverse();anim.onfinish=done;
}
$$('[data-case]').forEach(b=>b.addEventListener('click',()=>openCase(b.dataset.case,b)));
ovX.addEventListener('click',()=>closeCase());
document.addEventListener('keydown',e=>{
  if(ov.hidden)return;
  if(e.key==='Escape'){closeCase();return}
  if(e.key==='Tab'){const f=$$('button,a[href],input',ov).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}
});

/* ---------- playground tabs ---------- */
{
  const tabs=$$('#tabs [role=tab]');
  function sel(t,focus){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=$('#'+x.getAttribute('aria-controls'));p.hidden=!on;p.classList.toggle('is-on',on)});if(focus)t.focus();if(t.id==='t-phone')phoneAuto()}
  tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{const k=e.key;const v=innerWidth>1100;
    let n=null;if(k==='ArrowDown'||k==='ArrowRight')n=(i+1)%tabs.length;if(k==='ArrowUp'||k==='ArrowLeft')n=(i-1+tabs.length)%tabs.length;if(k==='Home')n=0;if(k==='End')n=tabs.length-1;
    if(n!==null){e.preventDefault();sel(tabs[n],true)}})});
}
/* before/after */
{const ba=$('#ba'),r=$('#baR');const set=()=>ba.style.setProperty('--p',r.value+'%');r.addEventListener('input',set);set();
 if(!reduce){let done=0;new IntersectionObserver((es,io)=>{if(es[0].isIntersecting&&!done){done=1;const s=performance.now();(function f(n){const p=Math.min(1,(n-s)/1500),e=1-Math.pow(1-p,3);r.value=50+Math.sin(e*Math.PI*2)*28*(1-e);set();if(p<1)requestAnimationFrame(f);else{r.value=50;set()}})(s);io.disconnect()}},{threshold:.7}).observe(ba)}}
/* mini calculator */
{const tot=$('#pcTotal'),cnt=$('#pcCount');let shown=0,raf=0;
 const go=to=>{cancelAnimationFrame(raf);if(reduce){shown=to;tot.textContent=to.toLocaleString('uk-UA');return}const from=shown,t0=performance.now();const st=t=>{const p=Math.min(1,(t-t0)/320),e=1-Math.pow(1-p,3);shown=from+(to-from)*e;tot.textContent=Math.round(shown).toLocaleString('uk-UA');if(p<1)raf=requestAnimationFrame(st);else shown=to};raf=requestAnimationFrame(st)};
 let n=0;$('#pcalc').addEventListener('change',()=>{let t=0;n=0;$$('#pcalc input:checked').forEach(i=>{t+=+i.dataset.p;n++});go(t);cnt.textContent=n?L('Обрано послуг: '+n,'Services selected: '+n):L('Нічого не обрано','Nothing selected')})}
/* booking */
$('#pbGo').addEventListener('click',()=>{const d=$('#pbook input[name=pd]:checked').nextElementSibling.textContent,t=$('#pbook input[name=pt]:checked').value;$('#pbDone').textContent=L(`Готово: ${d}, ${t}. Це демо, нічого не надіслано.`,`Done: ${d}, ${t}. This is a demo, nothing was sent.`)});
/* theme switcher */
{const m=$('#mini');$$('input[name=th]').forEach(i=>i.addEventListener('change',()=>m.dataset.th=i.value));$$('input[name=tf]').forEach(i=>i.addEventListener('change',()=>m.dataset.tf=i.value));$$('input[name=tr]').forEach(i=>i.addEventListener('change',()=>m.style.setProperty('--m-r',i.value+'px')));m.style.setProperty('--m-r','10px')}
/* phone auto scroll */
let phoneT=0;function phoneAuto(){if(reduce)return;const sc=$('#phoneScr');let stop=false,acc=sc.scrollTop,last=0;const halt=()=>{stop=true};['wheel','touchstart','pointerdown','keydown'].forEach(e=>sc.addEventListener(e,halt,{once:true,passive:true}));
  (function f(n){if(stop||$('#p-phone').hidden)return;const dt=Math.min(40,n-(last||n));last=n;acc+=dt*.05;if(acc>=sc.scrollHeight-sc.clientHeight)acc=0;sc.scrollTop=acc;requestAnimationFrame(f)})(performance.now())}
/* text scramble */
const PT=[['Зубна клініка, де ціни відомі до візиту','A dental clinic where prices are known before the visit'],['Манікюр у Києві: оберіть час за хвилину','Manicure in Kyiv: pick a time in a minute'],['Кав’ярня на розі: меню, години і як нас знайти','The corner café: menu, hours and how to find us'],['Автосервіс, де ціну називають до початку роботи','A car service that names the price before the work']];
let ptI=0,ptRaf=0;
function scramble(el,text){cancelAnimationFrame(ptRaf);if(reduce){el.textContent=text;return}const from=el.textContent,len=Math.max(from.length,text.length),t0=performance.now(),dur=900;const gl=lang==='en'?'abcdefghijklmnopqrstuvwxyz':'абвгдежзиклмнопрстуфхцчшщюя';
  (function f(n){const p=Math.min(1,(n-t0)/dur);let o='';for(let i=0;i<len;i++){const rev=p*len*1.15-i;if(i>=text.length){if(rev<0)o+=from[i]||'';continue}if(rev>=1||text[i]===' ')o+=text[i];else if(rev>0)o+=`<span class="ch">${gl[(Math.random()*gl.length)|0]}</span>`;else o+=from[i]&&from[i]!==' '?from[i]:text[i]===' '?' ':gl[(Math.random()*gl.length)|0]}
    el.innerHTML=o;if(p<1)ptRaf=requestAnimationFrame(f);else el.textContent=text})(t0)}
function renderText(instant){const el=$('#ptOut');const t=PT[ptI][lang==='en'?1:0];if(instant){cancelAnimationFrame(ptRaf);el.textContent=t}else scramble(el,t)}
$('#ptChips').addEventListener('click',e=>{const b=e.target.closest('.chipb');if(!b)return;ptI=+b.dataset.i;$$('.chipb').forEach(x=>x.classList.toggle('is-on',x===b));renderText()});

/* ---------- services + faq accordions ---------- */
function accordion(sel,item){$$(sel+' button[aria-expanded]').forEach(b=>b.addEventListener('click',()=>{const li=b.closest(item),open=!li.classList.contains('is-open');$$(sel+' '+item).forEach(o=>{o.classList.remove('is-open');$('button',o).setAttribute('aria-expanded','false')});if(open){li.classList.add('is-open');b.setAttribute('aria-expanded','true')}}))}
accordion('#svc','.svc__i');accordion('#acc','.acc__i');
if(fine){
  const peek=$('#svcPeek'),im=$('img',peek);let px=0,py=0,cx=0,cy=0,on=false,raf=0;
  function f(){cx+=(px-cx)*.16;cy+=(py-cy)*.16;peek.style.transform=`translate(${cx+24}px,${cy-90}px) scale(${on?1:.94})`;if(on||Math.abs(px-cx)>.5)raf=requestAnimationFrame(f)}
  $$('.svc__i').forEach(li=>{li.addEventListener('pointerenter',e=>{if(li.classList.contains('is-open'))return;im.src=li.dataset.img;on=true;px=cx=e.clientX;py=cy=e.clientY;peek.classList.add('is-on');cancelAnimationFrame(raf);f()});
    li.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(li.classList.contains('is-open')){peek.classList.remove('is-on');on=false}});
    li.addEventListener('pointerleave',()=>{on=false;peek.classList.remove('is-on')});li.addEventListener('click',()=>{peek.classList.remove('is-on');on=false})});
}

/* ---------- estimator ---------- */
const BASE={booking:40,landing:150,business:300,redesign:200},ADD=50;
const TYPES=[['booking','Сторінка запису для майстра','Booking page for a master','Одна сторінка: послуги, ціни, запис','One page: services, prices, booking'],['landing','Лендінг','Landing page','Одна пропозиція, одна дія','One offer, one action'],['business','Сайт для бізнесу','Business website','Кілька сторінок, форма, контакти','Several pages, a form, contacts'],['redesign','Редизайн сайту','Website redesign','Новий вигляд застарілого сайту','A new look for an outdated site']];
const FEATS=[['booking','Онлайн-запис','Online booking','Клієнт обирає день і час','The client picks a day and time'],['calc','Калькулятор вартості','Cost calculator','Сума за вашим прайсом','A total from your price list'],['tg','Заявки в Telegram','Requests to Telegram','Заявки приходять вам у месенджер','Requests arrive in your messenger'],['i18n','UA/EN','UA/EN','Дві мови на сайті','Two languages on the site']];
const E={step:0,type:null,vol:5,feats:new Set(),rush:false};
const body_=$('#estBody'),next=$('#estNext'),back=$('#estBack'),sumEl=$('#estSum');let rafN=0;
function round5(n){return Math.round(n/5)*5}
function calc(){let t=BASE[E.type]||0;if(E.type==='business')t+=Math.max(0,E.vol-3)*30;if(E.type==='redesign')t+=Math.max(0,E.vol-3)*25;if(E.type==='landing')t+=Math.max(0,E.vol-6)*15;t+=E.feats.size*ADD;if(E.rush)t*=1.3;return[round5(t),round5(t*1.25+5)]}
const TG='https://t.me/Andrew_Tsh';const tgLink=t=>TG+'?text='+encodeURIComponent(t);
function estMsg(){const[lo,hi]=calc();const tp=TYPES.find(t=>t[0]===E.type);const en=lang==='en',i=en?2:1;const fs=FEATS.filter(f=>E.feats.has(f[0])).map(f=>f[en?2:1]).join(', ');
  const vol=E.type==='booking'?'':(en?', size: '+E.vol+(E.type==='landing'?' blocks':' pages'):', обсяг: '+E.vol+(E.type==='landing'?' блоків':' сторінок'));
  return en?`Hi! I would like to discuss a project: ${tp[i]}${vol}${fs?'; add-ons: '+fs:''}; ${E.rush?'rush':'standard timing'}. The calculator range: $${lo} – $${hi}.`:`Привіт! Хочу обговорити проєкт: ${tp[i]}${vol}${fs?'; додатки: '+fs:''}; ${E.rush?'терміново':'звичайні терміни'}. Орієнтир з калькулятора: $${lo} – $${hi}.`}
function nextStep(s){return s===0&&E.type==='booking'?2:s+1}
const prevStep=s=>s===2&&E.type==='booking'?0:s-1;
function renderEst(){
  const s=E.step;$$('#estSteps i').forEach((i,k)=>i.classList.toggle('is-on',k<=s));
  back.style.visibility=s===0?'hidden':'visible';back.textContent=L('Назад','Back');
  let h='';
  if(s===0)h=`<div class="q"><p class="q__k">${L('Питання 1 з 4','Question 1 of 4')}</p><h3 class="q__t">${L('Що потрібно зробити?','What do you need?')}</h3><div class="q__opts">${TYPES.map(t=>`<label class="qo"><input type="radio" name="et" value="${t[0]}" ${E.type===t[0]?'checked':''}><span><b>${L(t[1],t[2])}</b><small>${L(t[3],t[4])}</small></span></label>`).join('')}</div></div>`;
  if(s===1){const lab=E.type==='landing'?L('блоків на сторінці','blocks on the page'):L('сторінок на сайті','pages on the site');const mn=E.type==='landing'?4:3,mx=E.type==='landing'?10:10;if(E.vol<mn)E.vol=mn;
    h=`<div class="q"><p class="q__k">${L('Питання 2 з 4','Question 2 of 4')}</p><h3 class="q__t">${L('Який обсяг?','How big is it?')}</h3><div class="rng"><div class="rng__v" id="volV">${E.vol}</div><p class="cap">${lab}</p><input type="range" id="vol" min="${mn}" max="${mx}" value="${E.vol}" aria-label="${lab}"></div></div>`}
  if(s===2)h=`<div class="q"><p class="q__k">${L('Питання 3 з 4','Question 3 of 4')}</p><h3 class="q__t">${L('Що додати до сайту?','What should be added?')}</h3><div class="q__opts">${FEATS.map(f=>`<label class="qo"><input type="checkbox" name="ef" value="${f[0]}" ${E.feats.has(f[0])?'checked':''}><span><b>${L(f[1],f[2])}</b><small>${L(f[3],f[4])}</small></span></label>`).join('')}</div></div>`;
  if(s===3)h=`<div class="q"><p class="q__k">${L('Питання 4 з 4','Question 4 of 4')}</p><h3 class="q__t">${L('Коли потрібно?','When do you need it?')}</h3><div class="q__opts"><label class="qo"><input type="radio" name="ed" value="0" ${!E.rush?'checked':''}><span><b>${L('Звичайні терміни','Standard timing')}</b><small>${L('Без поспіху, у звичайному графіку','No rush, in the usual schedule')}</small></span></label><label class="qo"><input type="radio" name="ed" value="1" ${E.rush?'checked':''}><span><b>${L('Терміново','Rush')}</b><small>${L('Скорочені терміни, ціна вища','Shorter timing, a higher price')}</small></span></label></div></div>`;
  if(s===4){const[lo,hi]=calc();const tp=TYPES.find(t=>t[0]===E.type);const fs=FEATS.filter(f=>E.feats.has(f[0])).map(f=>L(f[1],f[2])).join(', ')||L('без додатків','none');
    const vol=E.type==='booking'?L('1 сторінка','1 page'):E.type==='landing'?L(E.vol+' блоків',E.vol+' blocks'):L(E.vol+' сторінок',E.vol+' pages');
    h=`<div class="res"><div><p class="q__k">${L('Приблизна вилка','Approximate range')}</p><div class="res__n" id="resN">$0<small>${L('Точна ціна після короткого брифу','The exact price comes after a short brief')}</small></div></div><div><ul><li>${L('Тип','Type')}<b>${L(tp[1],tp[2])}</b></li><li>${L('Обсяг','Size')}<b>${vol}</b></li><li>${L('Додатки','Add-ons')}<b>${fs}</b></li><li>${L('Терміни','Timing')}<b>${E.rush?L('Терміново','Rush'):L('Звичайні','Standard')}</b></li></ul><div class="res__cta"><a class="btn btn--paper btn--m mag" id="estSend" href="${tgLink(estMsg())}" target="_blank" rel="noopener">${L('Написати в Telegram','Message on Telegram')}</a></div></div></div>`;
    setTimeout(()=>{const el=$('#resN');if(!el)return;const sm=el.querySelector('small');cancelAnimationFrame(rafN);const t0=performance.now();const st=n=>{const p=reduce?1:Math.min(1,(n-t0)/1000),e=1-Math.pow(1-p,3);el.firstChild.nodeValue=`$${Math.round(lo*e)} – $${Math.round(hi*e)}`;if(p<1)rafN=requestAnimationFrame(st)};rafN=requestAnimationFrame(st)},0)}
  body_.innerHTML=h;
  next.textContent=s===4?L('Почати знову','Start over'):s===3?L('Показати вилку','Show the range'):L('Далі','Next');
  next.disabled=s===0&&!E.type;next.style.opacity=next.disabled?.4:1;
  sumEl.textContent=s===4?L('Це орієнтир: рамки залежать від змісту','This is a guide: the range depends on content'):L('Крок ','Step ')+(s+1)+L(' з 5',' of 5');
}
body_.addEventListener('change',e=>{const t=e.target;if(t.name==='et'){E.type=t.value;next.disabled=false;next.style.opacity=1}if(t.name==='ef'){t.checked?E.feats.add(t.value):E.feats.delete(t.value)}if(t.name==='ed')E.rush=t.value==='1'});
body_.addEventListener('input',e=>{if(e.target.id==='vol'){E.vol=+e.target.value;$('#volV').textContent=E.vol}});
next.addEventListener('click',()=>{if(E.step===4){E.step=0;E.type=null;E.feats.clear();E.rush=false;E.vol=5}else E.step=nextStep(E.step);renderEst()});
back.addEventListener('click',()=>{E.step=prevStep(E.step);renderEst()});
renderEst();

/* ---------- contact ---------- */
$('#copyMail').addEventListener('click',async()=>{const m='andrewvorkhob@gmail.com';try{await navigator.clipboard.writeText(m)}catch(e){const t=document.createElement('textarea');t.value=m;document.body.appendChild(t);t.select();try{document.execCommand('copy')}catch(_){}t.remove()}toast(L('Пошту скопійовано','Email copied'))});
/* quick brief -> Telegram */
{const BIZ=[['майстер або салон краси','a beauty master or studio'],['клініка або лікар','a clinic or doctor'],['кафе або магазин','a cafe or shop'],['послуги або інше','services or other']],NEED=[['сторінка запису','a booking page'],['лендінг','a landing page'],['сайт для бізнесу','a business website'],['редизайн сайту','a website redesign']],DL=[['без поспіху','no rush'],['за 2–3 тижні','in 2–3 weeks'],['терміново','urgent']];
 const go=$('#qbGo'),form=$('#qb');
 function upd(){const v=n=>+($(`input[name=${n}]:checked`,form)||{value:0}).value,i=lang==='en'?1:0;
  const t=i?`Hi! I run ${BIZ[v('qb1')][1]} and need ${NEED[v('qb2')][1]}. Deadline: ${DL[v('qb3')][1]}.`:`Привіт! Мій бізнес: ${BIZ[v('qb1')][0]}. Потрібно: ${NEED[v('qb2')][0]}. Терміни: ${DL[v('qb3')][0]}.`;go.href=tgLink(t)}
 form.addEventListener('change',upd);upd();window.__qbUpd=upd}

/* ---------- custom cursor + magnetic ---------- */
if(fine){
  root.classList.add('has-cur');
  const c=$('#cur'),dot=$('.cur__dot'),ring=$('.cur__ring'),lab=$('em',ring);let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;
    const d=e.target.closest('[data-cursor]');
    if(d){lab.textContent=lang==='en'?d.dataset.cursorEn:d.dataset.cursor;c.classList.add('is-label')}else c.classList.remove('is-label');
    c.classList.toggle('is-hot',!d&&!!e.target.closest('a,button,label,input,textarea'))},{passive:true});
  (function f(){rx+=(x-rx)*.2;ry+=(y-ry)*.2;dot.style.transform=`translate(${x}px,${y}px)`;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(f)})();
  if(!reduce)$$('.mag').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
}

/* ---------- theme (View Transitions reveal) ---------- */
{const btn=$('#theme'),meta=document.querySelector('meta[name=theme-color]');
 const lab=d=>btn.setAttribute('aria-label',d?L('Світла тема','Light theme'):L('Темна тема','Dark theme'));
 const apply=d=>{if(d)root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');btn.setAttribute('aria-pressed',String(d));lab(d);if(meta)meta.content=d?'#0b1626':'#eef1f4'};
 apply(root.getAttribute('data-theme')==='dark');window.__themeLab=()=>lab(root.getAttribute('data-theme')==='dark');
 btn.addEventListener('click',()=>{const d=root.getAttribute('data-theme')!=='dark';const set=()=>{apply(d);try{localStorage.setItem('theme',d?'dark':'light')}catch(_){}};
  if(!document.startViewTransition||reduce){set();return}
  const r=btn.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,R=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  let vt;try{vt=document.startViewTransition(set)}catch(_){set();return}
  vt.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:720,easing:'cubic-bezier(.22,1,.36,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})})}

/* ---------- nav: scramble on hover + active-section indicator ---------- */
{const nav=$('.nav'),ind=document.createElement('i');ind.className='nav__ind';nav.appendChild(ind);
 window.__navInd=()=>{const a=$('.nav a.is-cur');if(!a){ind.style.opacity=0;return}ind.style.opacity=1;ind.style.width=(a.offsetWidth-28)+'px';ind.style.transform=`translateX(${a.offsetLeft+14}px)`};
 if(fine&&!reduce)$$('.nav a').forEach(a=>{let raf=0;a.addEventListener('pointerenter',()=>{cancelAnimationFrame(raf);const t=a.textContent,lg=lang,gl=lg==='en'?'abcdefghijklmnopqrstuvwxyz':'абвгдежзиклмнопрстуфхцчшщюя',w=a.getBoundingClientRect().width,t0=performance.now();a.style.minWidth=w+'px';
   (function f(n){const p=Math.min(1,(n-t0)/420);let o='';for(let i=0;i<t.length;i++)o+=(t[i]===' '||p*t.length*1.2>i+1)?t[i]:gl[(Math.random()*gl.length)|0];a.textContent=o;if(p<1)raf=requestAnimationFrame(f);else{if(lang===lg)a.textContent=t;a.style.minWidth=''}})(t0)});
  a.addEventListener('pointerleave',()=>{})})}

/* ---------- easter egg: type "hello" or click the logo five times ---------- */
{let buf='',n=0,tm=0;const fire=()=>{toast(L('Привіт! Рідко хто це знаходить. Напишіть мені слово «hello» в Telegram.','Hi! Few people find this. Send me the word “hello” on Telegram.'));if(reduce)return;
  const lg=$('.logo__m').getBoundingClientRect(),cx=lg.left+lg.width/2,cy=lg.top+lg.height/2;
  for(let i=0;i<26;i++){const d=document.createElement('i');d.className='egg';d.style.left=cx+'px';d.style.top=cy+'px';d.style.background=i%3?'var(--acc)':'var(--ink)';document.body.appendChild(d);
   const a=Math.random()*Math.PI*2,r=60+Math.random()*180;d.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*r}px),calc(-50% + ${Math.sin(a)*r+40}px)) scale(.2)`,opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=()=>d.remove()}};
 addEventListener('keydown',e=>{if(/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName)||e.metaKey||e.ctrlKey||e.key.length>1)return;buf=(buf+e.key.toLowerCase()).slice(-6);if(buf.endsWith('hello')||buf.endsWith('привіт')){buf='';fire()}});
 $('.logo').addEventListener('click',()=>{n++;clearTimeout(tm);tm=setTimeout(()=>n=0,1600);if(n>=5){n=0;fire()}})}

/* init */
buildMarquee();
try{if(localStorage.getItem('lang')==='en')setLang('en')}catch(e){}
})();
