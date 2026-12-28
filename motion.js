const memory={
 read(key,fallback){try{return JSON.parse(localStorage.getItem('bloom14.'+key))??fallback}catch{return fallback}},
 write(key,value){try{localStorage.setItem('bloom14.'+key,JSON.stringify(value))}catch{document.documentElement.dataset.storage='off'}}
};
const preferences=new EventTarget(),systemMotion=matchMedia('(prefers-reduced-motion: reduce)');
let paused=memory.read('paused',false);
function motionPref(){
 preferences.matches=systemMotion.matches||paused;
 document.documentElement.classList.toggle('still',preferences.matches);
 document.getElementById('pause').textContent=systemMotion.matches?'Movimiento reducido del sistema':paused?'Activar movimiento':'Pausar movimiento';
 document.getElementById('pause').disabled=systemMotion.matches;
 preferences.dispatchEvent(new Event('change'));preferences.onchange?.()
}
document.getElementById('pause').onclick=()=>{paused=!paused;memory.write('paused',paused);motionPref()};
systemMotion.addEventListener('change',motionPref);motionPref();
const $ = selector => document.querySelector(selector);
const menu = $('#menu'), viewer = $('#viewer'), zoom = $('.zoom');
const reduced = preferences;
const fine = matchMedia('(hover:hover) and (pointer:fine)');
const chapters = [...menu.querySelectorAll('[aria-controls]')];
function selectChapter(index) {
  chapters.forEach((button,i)=>{
    const selected = i === index;
    button.setAttribute('aria-expanded', selected);
    document.getElementById(button.getAttribute('aria-controls')).hidden = !selected;
  });
}
chapters.forEach((button,i)=>button.onclick=()=>selectChapter(button.getAttribute('aria-expanded')==='true' ? -1 : i));
function showMenu(index){
  selectChapter(index);
  menu.showModal();
  menu.scrollTop=0;
}
document.querySelectorAll('header button').forEach((b,i)=>b.onclick=()=>showMenu(i));

for(const dialog of [menu,viewer]){
  dialog.querySelector('[data-close]').onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog && e.clientX>dialog.getBoundingClientRect().right)dialog.close()};
}
const large=$('.enlarge');
function view(){
  large.setAttribute('aria-pressed','false');
  viewer.showModal();
}
zoom.onclick=view;

large.onclick=e=>{
  const active=large.getAttribute('aria-pressed')==='true';
  const box=large.getBoundingClientRect();
  if(!active)large.firstElementChild.style.transformOrigin=e.detail?(e.clientX-box.left)+'px '+(e.clientY-box.top)+'px':'55% 40%';
  large.setAttribute('aria-pressed',String(!active));
  large.setAttribute('aria-label',active?'Ampliar detalle':'Reducir detalle');
};
viewer.onclose=()=>large.setAttribute('aria-label','Ampliar detalle');
// El fotograma se detiene al alcanzar el objetivo.
let x=0,y=0,tx=0,ty=0,frame=0,last=0;
function move(now){
  const k=reduced.matches?1:1-Math.exp(-Math.min(now-last||16,48)/170);
  last=now;
  x+=(tx-x)*k; y+=(ty-y)*k;
  const done=Math.hypot(tx-x,ty-y)<.16;
  if(done){x=tx;y=ty}
  zoom.style.translate=x+'px '+y*.52+'px';

  frame=done?0:requestAnimationFrame(move);
}
function aim(a,b){
  tx=a;ty=b;
  if(!frame)frame=requestAnimationFrame(move);
}
const home=()=>aim(0,0);
$('main').onpointermove=e=>{
  if(scrollY>0||!fine.matches||reduced.matches||e.pointerType!=='mouse')return;
  aim(8*(e.clientX/innerWidth-.5),12*(e.clientY/innerHeight-.5));
};
$('main').onpointerleave=home;
window.addEventListener('blur',home);
reduced.onchange=home;
fine.onchange=home;
h1Motion();
function h1Motion(){
  $('h1').onpointerenter=()=>{
    if(reduced.matches||!fine.matches)return;
    for(const [i,node] of [$('#o1'),$('#o2')].entries()){
      if(node.getAnimations().some(a=>a.playState==='running'))continue;
      node.animate([{transform:'none'},{transform:'translateX('+(i?-6:6)+'px) rotate('+(i?-9:9)+'deg)',fill:'#77243a'},{transform:'none'}],{duration:940,easing:'ease-in-out'});
    }
  };
}
