(()=>{
'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
let lang='uk';
const L=(u,e)=>lang==='en'?e:u;
const SHADES=[
 ['Кислота','Acid','#d9ff3d'],['Вишня','Cherry','#8b1a2b'],['Молочний','Milk','#ece0d6'],['Хром','Chrome','#b9bdc6'],
 ['Графіт','Graphite','#2b2b33'],['Пудра','Powder','#d98c8c'],['Лаванда','Lavender','#b9a6ff'],['Теракота','Terracotta','#c5603a']];
const DESIGNS=[
 ['Френч','French','Прозорий нюд і біла лінія','Sheer nude with a white tip','french'],
 ['Хром','Chrome','Дзеркальна втирка на гелі','Mirror powder over gel','chrome'],
 ['Кошаче око','Cat eye','Магнітний гель, світла смуга','Magnetic gel, a light band','cat'],
 ['Матовий графіт','Matte graphite','Однотонне матове покриття','A flat matte colour','matte'],
 ['Омбре','Ombre','М’який перехід кольору','A soft colour fade','ombre'],
 ['Мінімал','Minimal','Нюд і тонка лінія','Nude with a single thin line','min']];
const NW=[74,78,80,76,70],NH=[96,128,142,130,104],NX=[14,106,200,296,386],NY=[70,26,0,20,58];
function nailSet(kind,c,id){
  let defs='',out='';const skin='#dcb9a5';
  NW.forEach((w,i)=>{
    const x=NX[i],y=NY[i],h=NH[i],r=w/2,gid=id+i;
    const p=`M${x},${y+h} L${x},${y+r+10} C${x},${y+12} ${x+r*.55},${y} ${x+r},${y} C${x+w-r*.55},${y} ${x+w},${y+12} ${x+w},${y+r+10} L${x+w},${y+h} Z`;
    defs+=`<clipPath id="c${gid}"><path d="${p}"/></clipPath>`;
    let fill=c,extra='';
    if(kind==='chrome'){defs+=`<linearGradient id="g${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f5f8"/><stop offset=".45" stop-color="#9aa0ae"/><stop offset=".6" stop-color="#e3e5ec"/><stop offset="1" stop-color="#8a90a0"/></linearGradient>`;fill=`url(#g${gid})`}
    if(kind==='ombre'){defs+=`<linearGradient id="g${gid}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e9c9bd"/><stop offset="1" stop-color="#c1486b"/></linearGradient>`;fill=`url(#g${gid})`}
    if(kind==='french'){fill='#ead3c8';extra=`<rect x="${x-2}" y="${y-2}" width="${w+4}" height="${h*.3}" fill="#fbf8f2" transform="rotate(0)"/>`}
    if(kind==='cat'){fill='#2a1f33';extra=`<path d="M${x-8},${y+h*.7} L${x+w+8},${y+h*.18}" stroke="#d9c8ff" stroke-width="${w*.2}" opacity=".85"/>`}
    if(kind==='matte'){fill='#2b2b33'}
    if(kind==='min'){fill='#e9d3c6';extra=`<path d="M${x+6},${y+h*.55} L${x+w-6},${y+h*.55}" stroke="#12140f" stroke-width="2"/>`}
    const shine=(kind==='matte')?'':`<rect x="${x+w*.22}" y="${y+12}" width="${w*.12}" height="${h*.5}" rx="${w*.06}" fill="#fff" opacity=".28"/>`;
    out+=`<rect x="${x-7}" y="${y+h*.35}" width="${w+14}" height="${230-y-h*.35}" rx="${(w+14)/2}" fill="${skin}"/><g clip-path="url(#c${gid})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>${extra}${shine}</g><path d="M${x},${y+h-2} L${x+w},${y+h-2}" stroke="rgba(255,255,255,.14)" stroke-width="2"/>`;
  });
  return `<svg viewBox="0 0 480 230" aria-hidden="true"><defs>${defs}</defs>${out}</svg>`;
}
/* hero */
let shade=0;
function drawHero(){
  $('#heroNails').innerHTML=nailSet('solid',SHADES[shade][2],'h');
  $('#shadeName').textContent=L(SHADES[shade][0],SHADES[shade][1]);
  $('#shadeName').style.color=SHADES[shade][2]==='#2b2b33'?'#f1eee6':SHADES[shade][2];
}
function drawStrips(){
  $('#strips').innerHTML=SHADES.map((s,i)=>`<button class="strip" type="button" role="radio" aria-checked="${i===shade}" data-i="${i}" aria-label="${L(s[0],s[1])}"><i style="--c:${s[2]}"></i><span>${L(s[0],s[1])}</span></button>`).join('');
}
$('#strips').addEventListener('click',e=>{const b=e.target.closest('.strip');if(!b)return;shade=+b.dataset.i;drawStrips();drawHero();$$('.strip')[shade].focus()});
$('#strips').addEventListener('keydown',e=>{if(!/Arrow/.test(e.key))return;e.preventDefault();shade=(shade+(/Right|Down/.test(e.key)?1:-1)+SHADES.length)%SHADES.length;drawStrips();drawHero();$$('.strip')[shade].focus()});
/* gallery */
function drawGal(){
  $('#gal').innerHTML=DESIGNS.map((d,i)=>`<li>${nailSet(d[4],SHADES[[0,3,6,4,5,2][i]][2],'g'+i)}<h3>${L(d[0],d[1])}</h3><p>${L(d[2],d[3])}</p></li>`).join('');
}
/* booking */
const SV=[['Манікюр з покриттям','Manicure with gel polish','700'],['Манікюр без покриття','Manicure without polish','450'],['Нарощування гелем','Gel extensions','1100'],['Корекція нарощування','Extension correction','800'],['Педикюр з покриттям','Pedicure with polish','950'],['Дизайн (додатково)','Nail design (add-on)','від 30 за ніготь']];
const st={s:0,d:0,t:null,n:''};
const DAYS=[];{const b=new Date();for(let i=1;i<=7;i++){const d=new Date(b);d.setDate(b.getDate()+i);DAYS.push(d)}}
const SLOTS=['10:00','11:30','13:00','14:30','16:00','17:30','19:00'],SUN=['11:00','12:30','14:00','15:30'];
function free(di,ti,n){const d=DAYS[di];const h=(d.getDate()*7+ti*5+d.getMonth()*3)%7;return h!==0&&h!==3||ti===0}
function slotsOf(di){return DAYS[di].getDay()===0?SUN:SLOTS}
function fmtDay(d){const loc=lang==='en'?'en-GB':'uk-UA';return{w:d.toLocaleDateString(loc,{weekday:'short'}),n:d.getDate(),m:d.toLocaleDateString(loc,{month:'long'}),full:d.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'})}}
function drawBook(){
  $('#bkSvc').innerHTML=SV.map((s,i)=>`<button class="opt" type="button" aria-pressed="${i===st.s}" data-i="${i}">${L(s[0],s[1])}<small>${/^\d+$/.test(s[2])?s[2]+L(' грн',' UAH'):L(s[2],'from 30 UAH per nail')}</small></button>`).join('');
  $('#bkDays').innerHTML=DAYS.map((d,i)=>{const f=fmtDay(d);return `<button class="opt" type="button" aria-pressed="${i===st.d}" data-i="${i}">${f.w}<small>${f.n}</small></button>`}).join('');
  drawTimes();msg();
}
function drawTimes(){
  const sl=slotsOf(st.d);
  if(st.t&&!sl.includes(st.t))st.t=null;
  $('#bkTimes').innerHTML=sl.map((t,i)=>{const ok=free(st.d,i);return `<button class="opt" type="button" aria-pressed="${t===st.t}" data-t="${t}" ${ok?'':'disabled'}>${t}</button>`}).join('');
}
function msg(){
  const f=fmtDay(DAYS[st.d]),name=st.n.trim(),s=SV[st.s];
  const t=st.t||L('час не обрано','time not chosen');
  const m=L(`Заявка в «Лакмус» (демо). Послуга: ${s[0]}. День: ${f.full}. Час: ${t}.${name?' Ім’я: '+name+'.':''}`,`Request to Lakmus (demo). Service: ${s[1]}. Day: ${f.full}. Time: ${t}.${name?' Name: '+name+'.':''}`);
  $('#bkMsg').textContent=m;
  $('#bkGo').href='https://t.me/Andrew_Tsh?text='+encodeURIComponent(m);
  const n=[1,2,3,4];$$('.bsteps li').forEach((li,i)=>{li.classList.toggle('is-done',i<(st.t?3:2)&&i<3);li.classList.toggle('is-on',i===(st.t?3:2))});
}
$('#bkSvc').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;st.s=+b.dataset.i;drawBook()});
$('#bkDays').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b)return;st.d=+b.dataset.i;st.t=null;drawBook()});
$('#bkTimes').addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;st.t=b.dataset.t;drawTimes();msg()});
$('#bkName').addEventListener('input',e=>{st.n=e.target.value;msg()});
$$('.pick').forEach(b=>b.addEventListener('click',()=>{st.s=+b.dataset.i;drawBook();$('#book').scrollIntoView({behavior:'smooth'})}));
/* language */
function setLang(l){
  lang=l;document.documentElement.lang=l==='en'?'en':'uk';
  $$('[data-en]').forEach(el=>{if(el.dataset.ua==null)el.dataset.ua=el.innerHTML;el.innerHTML=l==='en'?el.dataset.en:el.dataset.ua});
  $$('[data-en-aria]').forEach(el=>{if(el.dataset.uaAria==null)el.dataset.uaAria=el.getAttribute('aria-label');el.setAttribute('aria-label',l==='en'?el.dataset.enAria:el.dataset.uaAria)});
  $$('[data-en-ph]').forEach(el=>{if(el.dataset.uaPh==null)el.dataset.uaPh=el.placeholder;el.placeholder=l==='en'?el.dataset.enPh:el.dataset.uaPh});
  document.title=l==='en'?'Lakmus: nail studio website concept':'Лакмус: концепт сайту нігтьової студії';
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  drawStrips();drawHero();drawGal();drawBook();
  try{localStorage.setItem('lk-lang',l)}catch(e){}
}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));
let init='uk';try{init=localStorage.getItem('lk-lang')||'uk'}catch(e){}
const q=new URLSearchParams(location.search).get('lang');if(q==='en'||q==='uk')init=q;
setLang(init);
{const dk=$('.dock'),bk=$('#book'),ft=$('.ft');if(dk&&'IntersectionObserver' in window){const st={};const io=new IntersectionObserver(es=>{es.forEach(e=>st[e.target.id||'ft']=e.isIntersecting);dk.classList.toggle('is-off',!!(st.book||st.ft))},{threshold:.15});io.observe(bk);io.observe(ft)}}
})();
