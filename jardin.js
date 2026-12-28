const botanicalSet=(()=>{
 const names=['Rosa','Ranúnculo','Anémona','Tulipán','Guisante lila','Eucalipto','Espuela','Amapola','Margarita','Hortensia','Peonía','Mimosa'];
 const pieces=[];
 function crop(img,x,y,w,h,cut=false){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');g.drawImage(img,x,y,w,h,0,0,w,h);
  if(cut){
   const b=g.getImageData(0,0,w,h),a=b.data;
   for(let j=0;j<a.length;j+=4){
    const value=255-Math.min(a[j],a[j+1],a[j+2]);
    const v=Math.max(0,Math.min(1,(value-8)/18)),alpha=v*v*(3-2*v);
    a[j+3]=255*alpha;
    if(alpha>0&&alpha<1)for(let k=0;k<3;k++)a[j+k]=255-(255-a[j+k])/(.2+.8*alpha);
   }
   g.putImageData(b,0,0)
  }
  return c
 }
 function image(src){const img=new Image();img.src=src;return img.decode().then(()=>img)}
 let pending;
 function load(){return pending??=Promise.all([image('assets/tallos.webp'),image('assets/silvestres.webp')]).then(([img,second])=>{
  [[24,14,261,558,142],[301,14,257,558,130],[576,14,265,558,123],[24,576,260,563,133],[293,576,268,563,139],[579,576,257,563,120],[48,12,270,694,136],[370,38,343,670,168],[718,39,346,668,157],[12,740,349,674,177],[365,739,346,675,172],[715,731,339,684,155]].forEach(([x,y,w,h,base],i)=>{
    const stem=crop(i<6?img:second,x,y,w,h,true);stem.base=base;
    pieces.push(stem);
    const icon=document.createElement('canvas');icon.width=156;icon.height=156;
    icon.getContext('2d').drawImage(stem,0,0,w,w,0,0,156,156);
    document.querySelectorAll('#stems img')[i+3].src=icon.toDataURL()
  })
  window.dispatchEvent(new Event('materials'))
 })}
 return {names,load,pieces,image,crop}
})();
function jardin(jump){
 const {names,load,pieces,image,crop}=botanicalSet,root=$('#garden'),field=$('#field'),board=$('#tabletop');
 const notes=['Ternura · para un amor que empieza','Admiración · por lo que haces','Esperanza · para los nuevos comienzos','Alegría · por las pequeñas victorias','Recuerdo · incluso en la distancia','Calma · un momento para respirar','Ligereza · para levantar el ánimo','Energía · para celebrar un cambio','Sencillez · por estar ahí','Gratitud · por abrirme tu casa','Cariño · porque sí','Luz · para alegrarte la mañana'];
 let catalogue,setup,selected=0,bundled=false,z=2,petals;
 const shots=[3,4,5].map(i=>$('.b'+i+' img'));
 function trio(){
  return catalogue??=image('assets/trio.webp').then(img=>Promise.all([0,1,2].map(j=>{
   const el=shots[j];el.src=crop(img,j*557+2,91,553,763).toDataURL('image/webp',.94);return el.decode()
  })))
 }
 const clamp=x=>Math.min(1,Math.max(0,x));
 function choose(i){
  selected=i;
  const kind=models[i].kind;$('#species').textContent=names[kind];$('#meaning').textContent=notes[kind];
  models.forEach((m,j)=>m.el.setAttribute('aria-pressed',j===i))
 }
 const models=[],air=[];
 function draw(m){m.el.style.left=m.x+'%';m.el.style.top=m.y+'%';m.el.style.transform='translate(-50%,-50%) rotate('+m.r+'deg)'}
 function layout(tie,random=false){
  bundled=tie;
  const small=field.clientWidth<field.clientHeight*1.35;
  models.forEach((m,i)=>{
   cancelAnimationFrame(m.frame);m.el.classList.add('glide');
   const a=[-21,14,-10,17,-16,19][i];
   m.x=tie?50+(i-2.5)*(small?4:3):small?19+31*(i%3):10+16*i;
   m.y=tie?49+Math.sin(i*4)*6:small?27+45*Math.floor(i/3):50+(i%2?7:-6);
   m.r=tie?(i-2.5)*12:a+(random?Math.random()*40-20:0);
   if(random&&!tie){m.x+=Math.random()*8-4;m.y+=Math.random()*9-4}
   draw(m)
  });
  field.classList.toggle('bundle',tie);$('#gather').textContent=tie?'Seguir en el atelier ↗':'Reunir el ramo ↗'
 }
 function arrange(){
  pieces.slice(0,6).forEach((piece,i)=>{
   const el=document.createElement('button');el.setAttribute('aria-label',names[i]);el.append(piece);field.append(el);
   const m={el,kind:i};models.push(m);let drag;
   el.onclick=()=>choose(i);
   el.onpointerdown=e=>{
    if(e.button)return;
    cancelAnimationFrame(m.frame);el.classList.remove('glide');el.style.zIndex=++z;
    el.setPointerCapture(e.pointerId);choose(i);
    drag={rect:field.getBoundingClientRect(),x:e.clientX,y:e.clientY,vx:0,vy:0}
   };
   el.onpointermove=e=>{
    if(!drag)return;
    const d=drag;d.vx=100*(e.clientX-d.x)/d.rect.width;d.vy=100*(e.clientY-d.y)/d.rect.height;
    d.x=e.clientX;d.y=e.clientY;move(d.vx,d.vy)
   };
   function move(x,y){m.moved=true;m.x=Math.max(9,Math.min(91,m.x+x));m.y=Math.max(21,Math.min(79,m.y+y));draw(m)}
   el.onpointercancel=()=>drag=null;
   el.onpointerup=()=>{
    if(!drag)return;let {vx,vy}=drag;drag=null;
    function coast(){
     if(reduced.matches||!root.open||Math.abs(vx)+Math.abs(vy)<.03)return;
     move(vx*=.76,vy*=.76);m.frame=requestAnimationFrame(coast)
    }coast()
   };
   el.onkeydown=e=>{
    const v={ArrowUp:[0,-4],ArrowDown:[0,4],ArrowLeft:[-4,0],ArrowRight:[4,0]}[e.key];if(!v)return;
    e.preventDefault();choose(i);move(...v)
   }
  });
  choose(0);layout(false);
  new ResizeObserver(()=>{if(field.clientWidth&&!models.some(m=>m.moved))layout(bundled)}).observe(field)
 }
 $('#changeFlower').onclick=()=>{
  const m=models[selected];if(!m)return;
  m.kind=(m.kind+6)%12;
  m.el.replaceChildren(pieces[m.kind]);m.el.setAttribute('aria-label',names[m.kind]);choose(selected);
  if(!reduced.matches)m.el.firstChild.animate([{opacity:.3,scale:.92},{opacity:1,scale:1}],{duration:420,easing:'ease-out'})
 };
 $('#scatter').onclick=()=>layout(false,true);
 $('#gather').onclick=()=>{
  if(!models.length)return;
  if(!bundled)return layout(true);
  root.close();atelier.compose(models.map(m=>[520+(m.x-50)*16,300+(m.y-49)*11]),models.map(m=>m.kind+3));jump(9.65)
 };
 for(const [id,delta] of [['#cw',15],['#ccw',-15]])$(id).onclick=()=>{const m=models[selected];if(m){m.r+=delta;draw(m)}};
 function petalsIn(){
  return petals??=image('assets/petalos.webp').then(img=>{
   [0,1,2,3,6,7,8,10].map(i=>[(i%4)*336,Math.floor(i/4)*252,336,252]).forEach((c,j)=>{
    const p=crop(img,...c,true);p.className='petal';p.setAttribute('aria-hidden','true');
    p.style.setProperty('--j',j);p.style.left=[4,27,73,90,38,59,15,80][j]+'%';p.style.top=[28,75,24,71,74,78,66,74][j]+'%';
    board.append(p);
    if(j<4){
     const petal=p.cloneNode();petal.className='farewell';petal.getContext('2d').drawImage(p,0,0);
     petal.style.left=[17,74,25,81][j]+'%';petal.style.top=[31,22,47,45][j]+'%';
     petal.style.setProperty('--sway',j%2?'55%':'-55%');$('#parcel').append(petal)
    }
    if(j<4){
     const leaf=p.cloneNode();leaf.className='air';leaf.getContext('2d').drawImage(p,0,0);
     $('main').append(leaf);air.push(leaf)
    }
   })
  })
 }
 function paint(t){
  if(t>0&&t<1.6&&!reduced.matches)petalsIn();
  if(t<1.75||air.some(p=>p.style.opacity>0))air.forEach((p,j)=>{
   const v=reduced.matches?0:clamp((t-.05-j*.08)/1.22);
   p.style.opacity=v>0&&v<1?Math.sin(v*Math.PI):0;
   if(v<=0||v>=1)return;
   const small=innerWidth/innerHeight<=1.2;
   p.style.left=((small?49:68)+[-14,7,12,-4][j])+'%';
   p.style.top=((small?58:36)+[0,-8,3,14][j])+'%';
   p.style.transform='translate('+([-51,24,33,-29][j]*v)+'vw,'+((v*v*54-15*v)+Math.sin(v*6+j)*7)+'vh) rotate('+(v*(j%2?247:-194))+'deg) scale('+(1+v*1.1)+')'
  });
 }
 $('#leave').onclick=()=>root.close();
 function open(){
  root.showModal();petalsIn();setup??=load().then(arrange)
 }
 new IntersectionObserver(([e],observer)=>{if(e.isIntersecting&&!reduced.matches){petalsIn();observer.disconnect()}},{rootMargin:'180px'}).observe($('#unwrap'));
 return {trio,open,paint}
}
addEventListener('DOMContentLoaded',()=>{
 const box=$('#parcel'),open=$('#openBox');
 function display(active){
  box.classList.toggle('opened',active);$('#write').textContent=$('#message').value.trim()?'Editar tarjeta ↗':'Escribir dedicatoria ↗';
  const title=active?'Cerrar el regalo':'Abrir el regalo';
  box.setAttribute('aria-label',title);box.setAttribute('aria-expanded',active);open.textContent=title;
  const text=$('#message').value.trim(),recipient=$('#to').value.trim(),from=$('#from').value.trim();
  $('#unwrapText').textContent=active?[recipient?'Para '+recipient:'',text||'Hoy me acordé de ti.',from?'— '+from:''].filter(Boolean).join('\n'):'Escribe unas palabras y descarga la tarjeta con la foto de tu ramo.';
 }
 box.onclick=open.onclick=()=>display(!box.classList.contains('opened'));
 $('#paper').addEventListener('close',()=>display(true));
 new MutationObserver(()=>display(false)).observe($('#print'),{attributes:true,attributeFilter:['src','hidden']});
 display(false)
});
