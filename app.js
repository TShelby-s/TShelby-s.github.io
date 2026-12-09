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
function emify(s){return s}
function buildH1(t){const w=t.split(' ');return w.map((x,i)=>`<span class="wl"><span style="--w:${i}">${i===w.length-1?'<em>'+x+'</em>':x}</span></span>`).join(' ')}
const EN_IMG=new Set(['clinic-hero','clinic-services','clinic-prices','clinic-calc','clinic-book','clinic-m1','clinic-m2','clinic-m-full','concept-a','concept-c','concept-a-full','concept-c-full','salon-hero','salon-services','salon-book','salon-gallery','salon-m1','salon-m2']);
function I(s){return lang==='en'?s.replace(/img\/([\w-]+)\.(\w+)$/,(m,n,e)=>EN_IMG.has(n)?`img/${n}-en.${e}`:m):s}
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
  const AM={'Лакмус: концепт сайту нігтьової студії, головний екран':'Lakmus: concept of a nail studio website, first screen','Андрій, на початок':'Andrii, back to top','Головне':'Main','Мова / Language':'Language','Готовий сайт стоматологічної клініки, демо-проєкт':'Finished website of a dental clinic, demo project','Сайт стоматології на Нивках, головний екран':'Nyvky dental clinic site, home screen','Концепт сторінки запису для майстра манікюру, бордова':'Concept of a booking page for a nail master, burgundy','Концепт сторінки запису для майстра манікюру, світла':'Concept of a booking page for a nail master, light','Приклади':'Examples','Новий вигляд прайсу':'New look of the price list','Порцеляна':'Porcelain','Чорнило':'Ink','М’ята':'Mint','Олива':'Olive','Мобільна версія сайту, прокручується':'Mobile version of the site, scrollable','Мобільна версія сайту стоматології':'Mobile version of the dental clinic site','Тип бізнесу':'Business type','Готовий сайт приватної клініки, концепт':'Finished website of a private clinic, concept','Ліра: концепт сайту приватної клініки, головний екран':'Lira: concept of a private clinic website, home screen','Концепт сторінки запису для майстра манікюру, темна версія':'Concept of a booking page for a nail master, dark version','Футер':'Footer'};
  $$('[alt],[aria-label],[title]').forEach(el=>['alt','aria-label','title'].forEach(a=>{const k='o'+a.replace('-','');const o=el.dataset[k]||(el.hasAttribute(a)?el.getAttribute(a):null);if(o==null)return;if(AM[o]||el.dataset[k]){el.dataset[k]=o;el.setAttribute(a,l==='en'&&AM[o]?AM[o]:o)}}));
  $('#baR').setAttribute('aria-label',L('Порівняння: було і стало','Compare: before and after'));
  $('#burger').setAttribute('aria-label',L('Меню','Menu'));$('#ovX').setAttribute('aria-label',L('Закрити','Close'));
  $('#up').setAttribute('aria-label',L('Нагору','Back to top'));$('#copyMail').setAttribute('aria-label',L('Скопіювати пошту','Copy email'));
  $$('.hero__foot .scroll').forEach(a=>a.setAttribute('aria-label',L('Вниз','Down')));
  $$('[data-en-aria]').forEach(el=>{if(!el.dataset.uaAria)el.dataset.uaAria=el.getAttribute('aria-label');el.setAttribute('aria-label',l==='en'?el.dataset.enAria:el.dataset.uaAria)});
  if(window.__themeLab)window.__themeLab();buildMarquee();renderEst();if(window.__qbUpd)window.__qbUpd();if(window.__tgUpd)window.__tgUpd();if(!$('#ov').hidden)renderCase(openKey);
  $('#pbDone').textContent='';
  $$('img[src^="img/"]').forEach(im=>{if(!im.dataset.s0)im.dataset.s0=im.getAttribute('src');im.setAttribute('src',I(im.dataset.s0))});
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
 salon:{img:'img/salon-hero.webp',kind:'wide',live:['demo/salon/index.html','demo/salon/index.html?lang=en'],
  tag:['Концепт · жива сторінка','Concept · live page'],title:['Лакмус: концепт сайту нігтьової студії','Lakmus: a concept of a nail studio website'],
  lead:['Сайт для студії манікюру: послуги зі складом і ціною, вільні віконця й готова заявка в Telegram. Назва, майстри й адреса вигадані.','A website for a nail studio: services with what is included and the price, free slots and a ready Telegram request. The name, masters and address are fictional.'],
  prob:['Студії живуть із записів, а записи губляться: клієнтка питає в месенджері «скільки коштує» і «коли вільно», адміністратор відповідає вручну, і частина людей не дочікується відповіді.','Studios live on bookings and bookings get lost: a client asks in a messenger “how much” and “when are you free”, the administrator answers by hand, and some people do not wait for the reply.'],
  feats:[['Шість послуг у картках: що входить, скільки триває й коштує, від 450 до 1100 грн; дизайн за ніготь.','Six services as cards: what is included, how long it takes and what it costs, from 450 to 1100 UAH; design priced per nail.'],['Запис за чотири вибори: послуга, день, вільний час, ім’я. Заявка складається сама й відкривається в Telegram.','Booking in four choices: service, day, free time, name. The request composes itself and opens in Telegram.'],['Вибір відтінку на наборі нігтів і шість дизайнів із описом: клієнтка уявляє результат до візиту.','A shade picker on a nail set and six designs with descriptions: the client pictures the result before the visit.']],
  chg:['Клієнтка бачить ціну й вільний час без переписки, а студія отримує заявку вже з послугою, днем і часом.','The client sees the price and free time without a chat, and the studio gets a request that already has the service, day and time.'],
  chg2:[['Менше однотипних питань у месенджері: ціни, склад послуг і правила вже на сторінці.','Fewer repeated questions in the messenger: prices, what is included and the rules are already on the page.'],['Правила стерилізації й скасування видно до візиту, тож менше суперечок на місці.','Sterilisation and cancellation rules are visible before the visit, so fewer disputes on the spot.']],
  views:['img/salon-services.webp','img/salon-book.webp','img/salon-gallery.webp','img/salon-m1.webp','img/salon-m2.webp']},
 clinic:{img:'img/clinic-hero.webp',kind:'wide',
  tag:['Концепт','Concept'],title:['Ліра — концепт сайту приватної клініки','Lira: a concept of a private clinic website'],
  lead:['Сайт, на якому пацієнт бачить ціну, склад і тривалість кожної процедури ще до дзвінка. Назва клініки й контакти вигадані.','A website where the patient sees the price, the content and the duration of every procedure before calling. The clinic name and contacts are fictional.'],
  prob:['У багатьох клінік ціни подані як «від» без пояснень або лише «за дзвінком». Пацієнт не розуміє, скільки коштує лікування, і відкладає візит або телефонує тільки щоб дізнатися суму.','Many clinics show prices as “from” with no explanation, or only “by phone”. The patient cannot tell what treatment costs and either postpones the visit or calls only to ask the price.'],
  feats:[['Калькулятор: пацієнт відмічає процедури, сума рахується одразу, під кожною видно, що входить і скільки триває.','Calculator: the patient ticks procedures and the total updates at once, with what is included and how long it takes under each.'],['Картки процедур із ціною за повну процедуру: від консультації за 600 грн до брекет-системи.','Procedure cards with the price of the full procedure: from a 600 UAH consultation to a brace system.'],['Онлайн-запис за кілька дотиків: ім’я, телефон, що турбує, зручний день.','Online booking in a few taps: name, phone, the concern, a convenient day.']],
  chg:['Пацієнт приходить, знаючи орієнтовну суму, і менше сумнівається перед візитом.','The patient arrives knowing the approximate sum and hesitates less before the visit.'],
  chg2:[['Адміністратор рідше відповідає на дзвінки «скільки коштує».','The administrator answers fewer “how much does it cost” calls.'],['Запис можливий у будь-який час, не лише в години роботи адміністратора.','Booking is possible at any time, not only during the administrator’s hours.']],
  views:['img/clinic-services.webp','img/clinic-calc.webp','img/clinic-book.webp','img/clinic-m1.webp','img/clinic-m2.webp']},
 nailA:{img:'img/concept-a-full.jpg',kind:'phone',live:['demo/nails/a.html','demo/nails/a.en.html'],
  tag:['Концепт','Concept'],title:['Сторінка запису для майстра манікюру, темна версія','Booking page for a nail master, dark version'],
  lead:['Сторінка онлайн-запису: послуги, ціни й вільні віконця на одному екрані. Темна версія концепту.','An online booking page: services, prices and free slots on one screen. The dark version of the concept.'],
  prob:['Клієнтка пише в директ «скільки коштує?» і «коли вільно?». Майстер відповідає вручну між клієнтками, і частина записів губиться в переписці.','The client writes in DMs “how much?” and “when are you free?”. The master answers by hand between clients, and some bookings get lost in the chat.'],
  feats:[['Прайс зі складом і тривалістю кожної послуги: від 400 до 1000 грн.','A price list with the content and duration of every service: from 400 to 1000 UAH.'],['Вільні віконця тижня кнопками, одразу під прайсом.','The week’s free slots as buttons, right under the price list.'],['Палітра покриттів із назвами: клієнтка обирає колір до візиту.','A palette of coatings with names: the client chooses a colour before the visit.']],
  chg:['Клієнтка бачить ціну до запису, тож на місці немає неочікуваних питань.','The client sees the price before booking, so there are no surprises on the spot.'],
  chg2:[['Менше переписки в директі: відповіді на типові питання вже на сторінці.','Less back-and-forth in DMs: the answers to common questions are already on the page.'],['Запис можливий цілодобово, а не лише коли майстер відповідає.','Booking is possible round the clock, not only when the master replies.']],views:[]},
 nailC:{img:'img/concept-c-full.jpg',kind:'phone',live:['demo/nails/c.html','demo/nails/c.en.html'],
  tag:['Концепт','Concept'],title:['Сторінка запису для майстра манікюру, світла версія','Booking page for a nail master, light version'],
  lead:['Та сама сторінка запису в світлому стилі: клієнтка обирає день і час у календарі тижня. Це другий напрямок для тієї самої задачі.','The same booking page in a light style: the client picks a day and a time in a week calendar. A second direction for the same task.'],
  prob:['Коли треба вгадувати вільний день, клієнтка питає, а майстер перелічує дати. Один і той самий діалог повторюється з кожною новою клієнткою.','When the client has to guess a free day, she asks and the master lists dates. The same dialogue repeats with every new client.'],
  feats:[['Календар на тиждень: зайняті дні неактивні, вільний обирається одним дотиком.','A week calendar: busy days are inactive, a free one is picked with one tap.'],['Вільний час під обраним днем кнопками.','Free times under the chosen day as buttons.'],['Кнопка підтвердження повторює дату («Записатися на ср, 16 грудня»), щоб помилитися було важко.','The confirm button repeats the date (“Book for Wed, 16 December”), so a mistake is hard to make.']],
  chg:['Клієнтка бачить лише те, що вільно, і не питає «а на п’ятницю є?».','The client sees only what is free and does not ask “is Friday available?”.'],
  chg2:[['Менше помилок із датами: дата видна на самій кнопці.','Fewer date mistakes: the date is visible on the button itself.'],['Майстер обирає стиль, ближчий до своєї аудиторії: темний або світлий.','The master picks the style closer to her audience: dark or light.']],views:[]}
};
const ov=$('#ov'),ovIn=$('#ovIn'),ovBody=$('#ovBody'),ovX=$('#ovX');let openKey=null,opener=null,anim=null;
function liveFrame(c,i){
  const ph=c.kind==='phone',k0=(ph||innerWidth<700)?'ph':'lap';
  return `<div class="cs__dev" data-kind="${k0}"><div class="cs__devh"><h4>${L('Жива сторінка','Live page')}</h4>${ph?'':`<div class="cs__dv" role="group" aria-label="${L('Пристрій','Device')}"><button type="button" data-dv="lap" aria-pressed="${k0==='lap'}">${L('Ноутбук','Laptop')}</button><button type="button" data-dv="ph" aria-pressed="${k0==='ph'}">${L('Телефон','Phone')}</button></div>`}</div><div class="cs__frame"><div class="cs__bar" aria-hidden="true"><i></i><i></i><i></i></div><div class="cs__vp"><iframe src="${c.live[i]}" title="${c.title[i]}" loading="lazy"></iframe></div></div></div>`;
}
function fitDev(){
  const d=$('.cs__dev');if(!d)return;const ph=d.dataset.kind==='ph',fr=$('.cs__frame',d),vp=$('.cs__vp',d),f=$('iframe',d);
  const W=ph?390:1280,H=ph?780:800;fr.style.width=ph?'min(100%,330px)':'100%';
  const cw=vp.clientWidth,s=cw/W;f.style.width=W+'px';f.style.height=H+'px';f.style.transform=`scale(${s})`;vp.style.height=Math.round(H*s)+'px';
}
addEventListener('resize',()=>{if(!$('#ov').hidden)fitDev()});
ovBodyClick();
function ovBodyClick(){document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.cs__dv button');if(!b)return;const d=b.closest('.cs__dev');d.dataset.kind=b.dataset.dv;$$('.cs__dv button',d).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fitDev()})}
function renderCase(k){
  const c=CASES[k];if(!c)return;const i=lang==='en'?1:0;
  const hero=c.kind==='phone'?`<div class="cs__hero cs__hero--ph"><div class="cs__phone"><img src="${I(c.img)}" alt="" loading="lazy"></div></div>`:`<div class="cs__hero"><img src="${I(c.img)}" alt="${c.title[i]}"></div>`;
  ovBody.innerHTML=`<p class="cs__tag">${c.tag[i]}</p><h2 class="cs__h" id="ovT">${c.title[i]}</h2><p class="cs__lead">${c.lead[i]}</p>${c.live?`<a class="btn btn--ink btn--m cs__live" href="${c.live[i]}" target="_blank" rel="noopener">${L('Відкрити живу сторінку','Open the live page')}<span aria-hidden="true"> ↗</span></a>`:''}${hero}
  <div class="cs__cols"><div><h4>${L('Проблема','The problem')}</h4><p>${c.prob[i]}</p></div><div><h4>${L('Що робить сторінка','What the page does')}</h4><ul>${c.feats.map(d=>`<li>${d[i]}</li>`).join('')}</ul></div><div><h4>${L('Що змінюється для бізнесу','What changes for the business')}</h4><p>${c.chg[i]}</p><ul>${c.chg2.map(d=>`<li>${d[i]}</li>`).join('')}</ul></div></div>
  ${c.live?liveFrame(c,i):''}
  ${c.views.length?`<div class="cs__views">${c.views.map(v=>`<figure><img src="${I(v)}" alt="" loading="lazy"></figure>`).join('')}</div>`:''}
  <div class="cs__cta"><p>${L('Хочете подібне для свого бізнесу?','Want something like this for your business?')}</p><button class="btn btn--ink btn--m" type="button" id="ovGo">${L('Оцінити проєкт','Estimate a project')}</button></div>`;
  $('#ovGo').addEventListener('click',()=>{closeCase(true)});
  requestAnimationFrame(fitDev);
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
/* screen width (responsive mini site) */
{const sc=$('#screen');$$('input[name=ts]').forEach(i=>i.addEventListener('change',()=>{sc.dataset.w=i.value}))}
/* telegram request preview */
{const SV=[['Манікюр з покриттям','Gel manicure'],['Педикюр з покриттям','Gel pedicure'],['Нарощування нігтів','Nail extensions']],TM=[['чт 11:00','Thu 11:00'],['пт 13:00','Fri 13:00'],['сб 10:00','Sat 10:00']];
 const out=$('#chatMsg'),nm=$('#gn'),box=$('#ptg');
 function upd(){const i=lang==='en'?1:0,s=SV[+$('input[name=gs]:checked',box).value][i],t=TM[+$('input[name=gt]:checked',box).value][i],n=(nm.value.trim()||L('Клієнтка','Client'));
  out.textContent=i?`New request: ${s}, ${t}. Client: ${n}.`:`Нова заявка: ${s}, ${t}. Клієнтка: ${n}.`}
 box.addEventListener('input',upd);box.addEventListener('change',upd);upd();window.__tgUpd=upd}
/* links that open a playground card */
document.addEventListener('click',e=>{const a=e.target.closest('[data-play]');if(!a)return;const t=$('#t-'+a.dataset.play);if(t)setTimeout(()=>t.click(),50)});

/* ---------- services + faq accordions ---------- */
function accordion(sel,item){$$(sel+' button[aria-expanded]').forEach(b=>b.addEventListener('click',()=>{const li=b.closest(item),open=!li.classList.contains('is-open');$$(sel+' '+item).forEach(o=>{o.classList.remove('is-open');$('button',o).setAttribute('aria-expanded','false')});if(open){li.classList.add('is-open');b.setAttribute('aria-expanded','true')}}))}
accordion('#svc','.svc__i');accordion('#acc','.acc__i');
if(fine){
  const peek=$('#svcPeek'),im=$('img',peek);let px=0,py=0,cx=0,cy=0,on=false,raf=0;
  function f(){cx+=(px-cx)*.16;cy+=(py-cy)*.16;peek.style.transform=`translate(${cx+24}px,${cy-90}px) scale(${on?1:.94})`;if(on||Math.abs(px-cx)>.5)raf=requestAnimationFrame(f)}
  $$('.svc__i').forEach(li=>{li.addEventListener('pointerenter',e=>{if(li.classList.contains('is-open'))return;im.src=I(li.dataset.img);on=true;px=cx=e.clientX;py=cy=e.clientY;peek.classList.add('is-on');cancelAnimationFrame(raf);f()});
    li.addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(li.classList.contains('is-open')){peek.classList.remove('is-on');on=false}});
    li.addEventListener('pointerleave',()=>{on=false;peek.classList.remove('is-on')});li.addEventListener('click',()=>{peek.classList.remove('is-on');on=false})});
}

/* ---------- estimator ---------- */
const BASE={booking:17,landing:150,business:300,redesign:200},ADD=50;
const TYPES=[['booking','Сторінка запису для майстра','Booking page for a master','Одна сторінка: послуги, ціни, запис','One page: services, prices, booking'],['landing','Лендінг','Landing page','Одна пропозиція, одна дія','One offer, one action'],['business','Сайт для бізнесу','Business website','Кілька сторінок, форма, контакти','Several pages, a form, contacts'],['redesign','Редизайн сайту','Website redesign','Новий вигляд застарілого сайту','A new look for an outdated site']];
const FEATS=[['booking','Онлайн-запис','Online booking','Клієнт обирає день і час','The client picks a day and time'],['calc','Калькулятор вартості','Cost calculator','Сума за вашим прайсом','A total from your price list'],['tg','Заявки в Telegram','Requests to Telegram','Заявки приходять вам у месенджер','Requests arrive in your messenger'],['i18n','UA/EN','UA/EN','Дві мови на сайті','Two languages on the site']];
const E={step:0,type:null,vol:5,feats:new Set(),rush:false};
const body_=$('#estBody'),next=$('#estNext'),back=$('#estBack'),sumEl=$('#estSum');let rafN=0;
function round5(n){return Math.round(n/5)*5}
function calc(){let t=BASE[E.type]||0;if(E.type==='business')t+=Math.max(0,E.vol-3)*30;if(E.type==='redesign')t+=Math.max(0,E.vol-3)*25;if(E.type==='landing')t+=Math.max(0,E.vol-6)*15;t+=E.feats.size*(E.type==="booking"?10:ADD);if(E.rush)t*=1.3;return[round5(t),round5(t*1.25+5)]}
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
  addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;c.classList.add('is-live');
    const d=e.target.closest('[data-cursor]');
    if(d){lab.textContent=lang==='en'?d.dataset.cursorEn:d.dataset.cursor;c.classList.add('is-label')}else c.classList.remove('is-label');c.classList.toggle('is-lens',!!e.target.closest('[data-cursor-kind=lens]'));
    c.classList.toggle('is-hot',!d&&!!e.target.closest('a,button,label,input,textarea,[role=tab]'))},{passive:true});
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
/* ---------- tilt on work cards ---------- */
if(!reduce&&matchMedia('(hover:hover) and (pointer:fine)').matches){
  $$('.wc[data-case]').forEach(c=>{const im=$('.wc__img',c);if(!im)return;
    c.addEventListener('pointermove',e=>{const r=im.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.transform=`perspective(1000px) rotateY(${(x*6).toFixed(2)}deg) rotateX(${(-y*5).toFixed(2)}deg) translateZ(0)`});
    c.addEventListener('pointerleave',()=>{im.style.transform=''});
  });
}
})();
