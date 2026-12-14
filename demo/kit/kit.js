/* Demo kit: menu, forms, helpers */
(function(){
  var nav=document.querySelector('.nav'),b=document.querySelector('.burger');
  if(nav&&b){b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Закрити меню':'Відкрити меню');document.body.style.overflow=o?'hidden':'';});
    nav.querySelectorAll('.nav-links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');b.setAttribute('aria-expanded','false');document.body.style.overflow='';});});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){b.click();b.focus();}});}
  document.querySelectorAll('[data-year]').forEach(function(e){e.textContent=new Date().getFullYear();});
  window.Kit={
    q:function(k){return new URLSearchParams(location.search).get(k);},
    days:function(n,skipSun){var out=[],d=new Date();d.setHours(12);var names=['Нд','Пн','Вт','Ср','Чт','Пт','Сб'];var mon=['січ','лют','бер','квіт','трав','черв','лип','серп','вер','жовт','лист','груд'];while(out.length<n){d.setDate(d.getDate()+1);if(skipSun&&d.getDay()===0)continue;out.push({key:d.toISOString().slice(0,10),label:names[d.getDay()]+', '+d.getDate()+' '+mon[d.getMonth()],dow:d.getDay(),day:d.getDate(),mon:mon[d.getMonth()]});}return out;},
    validate:function(form){var ok=true,first=null;form.querySelectorAll('[data-req]').forEach(function(f){var inp=f.querySelector('input:not([type=radio]),select,textarea'),v;if(inp){v=inp.value.trim();}else{var c=f.querySelector('input:checked');v=c?c.value:'';}var bad=!v;if(!bad&&inp&&inp.dataset.kind==='phone'){bad=v.replace(/\D/g,'').length<9;}if(!bad&&inp&&inp.dataset.kind==='name'){bad=v.length<2;}f.classList.toggle('bad',bad);if(inp)inp.setAttribute('aria-invalid',bad);if(bad){ok=false;if(!first)first=f;}});if(first){var el=first.querySelector('input,select,textarea');el&&el.focus({preventScroll:true});first.scrollIntoView({behavior:'smooth',block:'center'});}return ok;},
    live:function(form){form.addEventListener('input',function(e){var f=e.target.closest('.field');if(f&&f.classList.contains('bad'))f.classList.remove('bad');});form.addEventListener('change',function(e){var f=e.target.closest('.field');if(f)f.classList.remove('bad');});}
  };
})();
