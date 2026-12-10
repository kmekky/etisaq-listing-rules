(function(){
var DATA=[{ar:"قواعد القيد",en:"Listing rules",v:90.1},{ar:"الإجراءات التنفيذية",en:"Executive procedures",v:95.5}];
var T={ar:{cap:"معامل الاتساق لكل مشروع — الرقم من صفحة المشروع نفسها",after:"بعد تنفيذ التوصيات"},
       en:{cap:"Consistency coefficient per project — the figure comes from each project's own page",after:"After the recommendations"},
       fr:{cap:"Coefficient de cohérence par projet — le chiffre vient de la page du projet",after:"Après les recommandations"}};
function lang(){var l=document.documentElement.getAttribute('lang')||'ar';return T[l]?l:'ar'}
function render(){
 var el=document.getElementById('coefSummary');if(!el)return;
 var c=T[lang()],ar=lang()==='ar';
 var h='<div style="font-size:.78em;color:#3c5548;margin-bottom:8px">'+c.cap+'</div><div style="display:flex;gap:10px;flex-wrap:wrap">';
 DATA.forEach(function(d){
  h+='<div style="flex:1 1 210px;min-width:180px;background:#fff;border:1px solid #cfdad2;border-radius:12px;padding:10px 14px">'
   +'<div style="font-size:.82em;color:#3c5548">'+(ar?d.ar:d.en)+'</div>'
   +'<div style="font-size:1.6em;font-weight:700;color:#28583b;line-height:1.2" dir="ltr">'+d.v.toFixed(1)+'%</div>'
   +'<div style="font-size:.74em;color:#3c5548">'+c.after+': 100%</div></div>';
 });
 h+='</div>';
 el.innerHTML=h;
 el.setAttribute('dir',ar?'rtl':'ltr');
}
function mount(){
 if(!document.getElementById('coefSummary')){
  var el=document.createElement('div');el.id='coefSummary';
  el.style.cssText='max-width:1080px;margin:10px auto 4px;padding:12px 14px;background:#f5f5f0;border:1px solid #cfdad2;border-radius:14px;font-family:inherit';
  var nav=document.querySelector('nav.tabs');
  if(nav&&nav.parentNode)nav.parentNode.insertBefore(el,nav);else{var sb=document.querySelector('.shell-bar');if(sb&&sb.parentNode)sb.parentNode.insertBefore(el,sb.nextSibling);else document.body.insertBefore(el,document.body.firstChild)}
 }
 render();
 try{new MutationObserver(function(){render()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']})}catch(e){}
 document.addEventListener('click',function(e){var lb=e.target.closest?e.target.closest('[data-l],[data-lang],.lang-seg button'):null;if(lb)setTimeout(render,150)},true);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})();
