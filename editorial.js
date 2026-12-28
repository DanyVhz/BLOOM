(()=>{
const mark=$('h1 svg');
for(const selector of ['.signature']){
 const clone=mark.cloneNode(true);
 clone.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));
 const el=$(selector);el.setAttribute('aria-label','BLOOM');el.replaceChildren(clone)
}
const observer=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('in',e.isIntersecting)),{threshold:.12});
document.querySelectorAll('#after>div,footer').forEach(el=>observer.observe(el));
const handle=e=>{
 if(document.querySelector('dialog[open]')||e.target.matches('input,textarea,select,canvas'))return;
 
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
 const key=e.key==='ArrowRight';
 const target=$('#salon').contains(e.target)?$(key?'#next':'#prev'):$('#botany').contains(e.target)?$(key?'.controls>button:last-child':'.controls>button:first-child'):null;
 if(target){e.preventDefault();target.click()}
 }
};
document.addEventListener('keydown',handle)
})();
(()=>{
const fabric=$('.flowers'),lens=$('#loupe');
function cue(){
 const selected=$('.tabs button[aria-current="true"]');
 if(!selected)return;
 const i=[...document.querySelectorAll('.tabs button')].indexOf(selected);
 fabric.dataset.specimen=i;
 if(!reduced.matches&&$('#botany').classList.contains('ready'))lens.animate([{opacity:.64},{opacity:1}],{duration:420,easing:'ease-out'})
}
new MutationObserver(cue).observe($('.tabs'),{attributes:true,subtree:true,attributeFilter:['aria-current']});
cue();
const fade=new IntersectionObserver(([entry])=>zoom.classList.toggle('rest',!entry.isIntersecting));
fade.observe(zoom);
})();
(()=>{
 const once=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('entered');once.unobserve(e.target)
 }),{threshold:.12});
 once.observe($('#campaign'));once.observe($('#salon'))
})();

// La entrada nunca bloquea los controles. Se salta si se abre un enlace profundo.
if(!location.hash&&!reduced.matches){
 const veil=document.createElement('div');veil.id='veil';veil.setAttribute('aria-hidden','true');
 veil.innerHTML='<img alt="" src="assets/monograma.svg">';
 document.body.append(veil);
 const finish=()=>veil.remove();
 veil.addEventListener('animationend',e=>{if(e.target===veil)finish()});
 for(const type of ['pointerdown','keydown','scroll'])window.addEventListener(type,finish,{once:true,passive:true});
 setTimeout(finish,1450);
}
