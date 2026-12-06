(function(){
var T=window.TRACKS,X=window.TXT,a=document.getElementById('player'),now=document.getElementById('now'),list=document.getElementById('list'),tg=document.getElementById('toggle');
var sel='all',idx=0,pl=[],started=false;
function build(){if(sel!=='all'){pl=T.filter(function(t){return t.chan===sel});return}
var o=['quran','lessons','stories','motivation'].map(function(c){return T.filter(function(t){return t.chan===c})});pl=[];
for(var i=0;o.some(function(b){return i<b.length});i++)o.forEach(function(b){if(i<b.length)pl.push(b[i])})}
function render(){list.innerHTML='';pl.forEach(function(t,i){var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=(i+1)+'. '+t.title;b.onclick=function(){go(i)};li.appendChild(b);list.appendChild(li)})}
function go(i){idx=(i+pl.length)%pl.length;started=true;a.src=pl[idx].file;now.textContent=X.now+' '+pl[idx].title;a.play().catch(function(){})}
document.querySelectorAll('[data-chan]').forEach(function(b){b.onclick=function(){sel=b.getAttribute('data-chan');document.querySelectorAll('[data-chan]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});build();render();go(0)}});
document.getElementById('next').onclick=function(){go(idx+1)};document.getElementById('prev').onclick=function(){go(idx-1)};
tg.onclick=function(){if(!started){go(idx);return}if(a.paused)a.play();else a.pause()};
a.addEventListener('play',function(){tg.textContent=X.pause});a.addEventListener('pause',function(){tg.textContent=X.play});
a.addEventListener('ended',function(){go(idx+1)});
a.addEventListener('error',function(){if(started){now.textContent=X.now+' '+pl[idx].title+' '+X.err;setTimeout(function(){go(idx+1)},1200)}});
build();render();
})();
