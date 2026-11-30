(function(){
var d=document.documentElement,k='amr-theme',t;
try{t=localStorage.getItem(k);}catch(e){}
if(t!=='nvidia'&&t!=='warm')t=(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)?'nvidia':'warm';
d.setAttribute('data-theme',t);
document.addEventListener('DOMContentLoaded',function(){
var s=document.createElement('style');
s.textContent='.tt{font:600 13px/1 var(--sans);border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:99px;padding:9px 14px;cursor:pointer;white-space:nowrap;margin-left:8px}.tt:hover{border-color:var(--acc)}';
document.head.appendChild(s);
var b=document.createElement('button');b.className='tt';b.type='button';b.setAttribute('aria-label','Switch colour theme');
function lab(){b.textContent=d.getAttribute('data-theme')==='nvidia'?'☀ Warm':'◐ Dark';}
b.onclick=function(){var n=d.getAttribute('data-theme')==='nvidia'?'warm':'nvidia';d.setAttribute('data-theme',n);try{localStorage.setItem(k,n);}catch(e){}lab();};
lab();
var w=document.querySelector('nav .wrap');
if(w){var m=document.getElementById('menu');m?w.insertBefore(b,m):w.appendChild(b);}
});
})();
