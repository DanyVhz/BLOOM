(()=>{
const stage=$('main'),fig=$('figure'),brand=$('main section'),head=$('header'),intro=$('#explore'),book=$('#botany'),ribbon=satin($('#thread')),wash=$('#wash');
const specimens=$('.flowers').children,pages=[...document.querySelectorAll('article')],tabs=[...document.querySelectorAll('.tabs button')];
const sample=[
 [356,162,140,106,'El pliegue','#e9c2c1',-13],
 [844,150,130,100,'Los pétalos','#f7eccb',12],
 [334,436,110,109,'La espiral','#c4d0b1',-17]
];
const stops=[1.54,2.50,3.54];
const clamp=v=>Math.min(1,Math.max(0,v)),lerp=(a,b,t)=>a+(b-a)*t;
function ease(v,a,b){let t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
let w,h,fw,fx,fy,compact,max,active=-1,tick=0,mode=false;
const salon=$('#salon'),plates=[];
const list=[
 ['Lazo','burdeos','Calas de perfil escultural, guisantes de olor marfil y un lazo de satén.',68,'#f5eddf','#57162a'],
 ['Pura','seda','Peonías rosas en distintos puntos de apertura, envueltas en papel de seda.',76,'#ebc4c6','#531829'],
 ['Luz de','ámbar','Ranúnculos en tonos de albaricoque y cobre, con tallos a distintas alturas.',58,'#302128','#ffdfb6']
,['Rosé','','Rosas de jardín, ranúnculos y guisantes de olor en tonos empolvados.',72,'#ecd1cb','#501929'],
 ['Nocturne','','Calas, dalias y ranúnculos en tonos de cereza negra.',88,'#441421','#fff1d9'],
 ['Lumière','','Anémonas marfil, tulipanes dobles y follaje ligero.',78,'#e4e6d2','#293c2c']
];
const CUSTOM=-1;
list.push(
 ['Bruma','','Espuelas azules, guisantes lilas y hojas de eucalipto plateado.',69],
 ['Fuego','','Tulipanes coral y amapolas, reunidos con una cinta bermellón.',64],
 ['Domingo','','Margaritas blancas, mimosa y espigas finas en un ramo de campo.',48],
 ['Jade','','Hortensias verdes, anturios de porcelana y amaranto colgante.',86],
 ['Carmín','','Peonías frambuesa y cosmos bajo un arco de orquídeas.',94],
 ['Espiga','','Trigo rubio, flores secas y pequeñas colas de liebre.',54]
);
let current=0,chosen=0,size=0;
const points=[5.32,5.87,6.42,6.97,7.52,8.06,11,12,13,14,15,16],bag=new Map(memory.read("bag",[])),price=(i,j)=>list[i][3]+j*24;
function choice(i){
 chosen=i;memory.write('choice',i);$('#print').classList.remove('custom');
 const picture=$('#print');
 picture.hidden=!i;picture.classList.toggle('trio',i>=3);$('#defaultGift').hidden=!!i;
 if(i){const source=plates[i-1].firstElementChild;if(i>=3&&i<=5)garden.trio().then(()=>{if(chosen===i)picture.src=source.src});else picture.src=source.src||source.dataset.src;picture.alt=source.alt}
 $('#again').textContent='Cambiar ramo · '+list[i].slice(0,2).join(' ');
}

function refresh(){

 $('#measure').textContent='Diámetro aproximado de '+(size?45:32)+' cm';
 $('#sheetAdd').textContent='Añadir a la cesta — '+price(current,size)+' €';
 sheetSizes.forEach((b,i)=>b.setAttribute('aria-pressed',i===size));
}
const custom=new Map(memory.read("custom",[]));
for(const [k,item] of [...custom])if(k<100){const id=Math.max(99,...custom.keys())+1;custom.set(id,item);custom.delete(k);bag.set(id,bag.get(k)||1);bag.delete(k)}
const enter=()=>{menu.close();jump(9.65)};
$('#startAt').onclick=$('#make').onclick=$('nav button:last-child').onclick=enter;
$('#atBack').onclick=()=>jump(4.55);
$('#atSkip').onclick=async()=>{await mount();saveArt();jump(10.8)};
function saveArt(){
 restored=true;$('#defaultGift').hidden=true;
 chosen=CUSTOM;memory.write('choice',CUSTOM);const picture=$('#print');
 picture.classList.remove('trio');picture.classList.add('custom');picture.src=atelier.image();picture.alt='Tu composición floral';picture.hidden=false;
 $('#again').textContent='Modificar mi ramo ↖';
}
// El borrador se guarda en cada cambio. La imagen se codifica solo para la dedicatoria.
atelier.changed=atelier.save=()=>{chosen=CUSTOM;restored=false;memory.write('choice',CUSTOM)};
atelier.done=()=>{saveArt();jump(10.8)};
atelier.order=()=>{
 atelier.save();const key=Math.max(99,...custom.keys())+1;
 custom.set(key,{title:atelier.description(),value:atelier.cost(),draft:atelier.snapshot()});
 bag.set(key,1);cart();showMenu(3)
};
const sheet=$('#sheet'),sheetSizes=[...document.querySelectorAll('#sheetSizes button')];
let alternate=true;
function productImage(){
 const img=$('#detailPhoto img');
 img.parentElement.classList.toggle('signatureCrop',current===0);
 img.src=current===1&&alternate?'assets/peonias.jpg':current?plates[current-1].firstElementChild.src:$('.zoom img:last-child').src;
 img.alt=list[current].slice(0,2).join(' ');
 img.style.objectFit=current>=3?'contain':'cover';
 $('#swap').textContent=alternate?'Ver detalle ↗':'Volver ↗';
 img.style.scale=(!alternate?1.6:1);
 img.style.transformOrigin=current?'50% 50%':'45% 28%'
}
$('#swap').onclick=()=>{alternate=!alternate;productImage()};
async function openProduct(i){
 current=i;size=0;if(i>=3&&i<=5)await garden.trio();if(current!==i||sheet.open)return;
 alternate=true;$('#sheetTitle').textContent=list[current].slice(0,2).join(' ');$('#sheetDesc').textContent=list[current][2];
 $('#edition').textContent='Colección    /    '+String(order.indexOf(i)+1).padStart(2,'0')+' de 12';
 $('#keep').textContent=i===11?'Mantén las flores secas sin agua, lejos de la humedad y del sol directo.':'Renueva el agua y recorta las puntas cada dos o tres días. Evita el sol directo.';
 sheet.querySelectorAll('details').forEach(d=>d.open=false);
 refresh();productImage();sheet.showModal();sheet.scrollTop=0
};

sheetSizes.forEach((b,i)=>b.onclick=()=>{size=i;refresh();productImage()});
const checkout=$('#checkout'),purchase=$('#purchase'),receipt=$('#receipt');
let subtotal=0;
function quote(){
 $('#destination').hidden=!Number($('#service').value);
 $('#amount').textContent='Total · '+(subtotal+Number($('#service').value))+' €'
}
$('#service').onchange=quote;
function pay(){
 menu.close();purchase.hidden=false;receipt.hidden=true;
 $('#review').textContent=[...document.querySelectorAll('#bag .line')].map(e=>e.childNodes[e.childNodes.length-2].textContent).join(' / ');
 const date=new Date();date.setDate(date.getDate()+1);
 $('#date').value=$('#date').min=[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
 quote();checkout.showModal();checkout.scrollTop=0
}
purchase.onsubmit=e=>{
 e.preventDefault();purchase.hidden=true;receipt.hidden=false;
 $('#receipt p').textContent=$('#amount').textContent+' · '+$('#service').selectedOptions[0].textContent+' · '+$('#date').value.split('-').reverse().join('/')+' · '+$('#time').value+(Number($('#service').value)?' · '+$('#destination select').value:'');
 bag.clear();custom.clear();cart();checkout.scrollTop=0;$('#receipt button').focus()
};
$('#footbag').onclick=()=>showMenu(3);
const destinations={inicio:0,cala:1.54,guisante:2.5,zarcillos:3.54,'lazo-burdeos':5.32,'pura-seda':5.87,'luz-de-ambar':6.42,rose:6.97,nocturne:7.52,lumiere:8.06,bruma:11,fuego:12,domingo:13,jade:14,carmin:15,espiga:16,paletas:'#palettes',casa:'#rooms',mesa:4.12,lenguaje:4.55,regalo:'#unwrap',atelier:9.65,tarjeta:10.8,campana:'#campaign',cuidados:'#care',estudio:'#studio'};
function navigate(name){
 if(!Object.hasOwn(destinations,name))return;const target=destinations[name];
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 if(typeof target==='string')$(target).scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
 else jump(target)
}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>navigate(b.dataset.go));
$('#directory').onclick=()=>showMenu(-1);
addEventListener('hashchange',()=>navigate(location.hash.slice(1)));
addEventListener('load',()=>{
 const selected=chosen===CUSTOM?CUSTOM:memory.read('choice',0);
 if(selected===CUSTOM){chosen=CUSTOM;}else if(selected>=3&&selected<=5){garden.trio();choice(selected)}else if(list[selected])choice(selected);
 cart();const start=location.hash.slice(1);if(Object.hasOwn(destinations,start)){const target=destinations[start];if(typeof target==='string')$(target).scrollIntoView({behavior:'instant'});else navigate(start)}
});

function cart(){
 const area=$('#bag');area.replaceChildren();
 let count=0,total=0;
 function control(title,action,label){
  const b=document.createElement('button');b.textContent=title;b.onclick=action;b.setAttribute('aria-label',label||title);return b
 }
 for(const [key,n] of bag){
  const i=Math.floor(key/2),j=key%2,cost=n*(custom.get(key)?.value??price(i,j)),title=custom.get(key)?.title??list[i].slice(0,2).join(' ')+' · '+sheetSizes[j].firstChild.textContent.trim();
  count+=n;total+=cost;
  const row=document.createElement('div');row.className='line';
  row.append(control('−',()=>{if(n===1){bag.delete(key);custom.delete(key)}else bag.set(key,n-1);cart()},'Quitar '+title),n+' × '+title+' · '+cost+' €',control('+',()=>{bag.set(key,n+1);cart()},'Añadir '+title));
  area.append(row);
  if(custom.has(key)){
   const thumb=new Image(),draft=custom.get(key).draft;
   thumb.width=55;thumb.alt='Ramo a medida';row.prepend(thumb);
   const watcher=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){watcher.disconnect();Promise.all([flora.prepare(),botanicalSet.load()]).then(()=>{if(thumb.isConnected)thumb.src=atelier.render(draft)})}});
   watcher.observe(thumb)
  }
 }
 const sum=document.createElement('p');sum.textContent=count?'Total  '+total+' € · Simulación sin pago':'Tu cesta está vacía.';area.append(sum);
 subtotal=total;
 memory.write('bag',[...bag]);memory.write('custom',[...custom]);
 if(count){const go=control('Tramitar pedido →',pay);go.className='primary';area.append(go)}
 const more=control('Ver los ramos →',()=>{menu.close();jump(4.55)});more.className='detail';area.append(more);
 for(const b of [chapters[3],$('header>button'),$('#basket')])b.textContent='Cesta ('+count+')';
}
$('#basket').onclick=()=>showMenu(3);
$('#sheetAdd').onclick=()=>{sheet.close();const key=current*2+size;bag.set(key,(bag.get(key)||0)+1);choice(current);cart();showMenu(3)};
$('.cta').onclick=()=>jump(4.55);
$('#season button').onclick=()=>{menu.close();jump(points[0])};
$('#again').onclick=()=>jump(chosen===CUSTOM?9.65:4.55);
$('#choose').onclick=()=>{sheet.close();choice(current);jump(10.8)};
$('#expand').onclick=()=>{
 const photo=$('#detailPhoto img');
 $('#portrait img').src=photo.src;$('#portrait img').alt=photo.alt;$('#portrait').showModal()
};
$('#portrait').onclick=()=>$('#portrait').close();
const shelf=$('#shelf'),order=[3,6,4,8,9,7,5,10,11,0,1,2],labels=['Te quiero','Gracias','Te echo de menos','Perdóname','Celebremos','Porque sí'],match=[4,8,6,3,7,9];
const photos=['assets/firma.webp','assets/seda.jpg','assets/ambar.jpg',null,null,null,'assets/bruma.webp','assets/fuego.webp','assets/domingo.webp','assets/jade.webp','assets/carmin.webp','assets/espiga.webp'];
const cards=list.map(([a,b,desc,cost],i)=>{
 const btn=document.createElement('button');
 btn.className='bouquet b'+i;btn.innerHTML='<span class="picture"><img decoding="async" loading="lazy" alt=""><span class="catalogNo">Nº '+String(order.indexOf(i)+1).padStart(2,'0')+'</span><span class="see" aria-hidden="true">↗</span></span><span class="title">'+a+' <em>'+b+'</em><small>Desde '+cost+' €</small></span><span class="recipe">'+desc+'</span>';
 const img=btn.querySelector('img');img.alt=[a,b].join(" ").trim();if(photos[i])img.src=photos[i];
 if(i)plates.push(btn.firstElementChild);
 btn.onclick=()=>openProduct(i);return btn
});
function populate(first){
 const sorted=first===null?order:[first,...order.filter(i=>i!==first)];
 shelf.replaceChildren(...sorted.map(i=>cards[i]));shelf.scrollLeft=0;
 salon.classList.remove('entered');if(!reduced.matches&&salon.getBoundingClientRect().top<innerHeight)sorted.forEach((v,i)=>cards[v].animate([{opacity:.32,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:480,delay:i*40,easing:'cubic-bezier(.2,.72,.26,1)'}));
 $('#counter').textContent=first===null?'12 ramos de autor':'Nuestra sugerencia · '+list[first].slice(0,2).join(' ');
 edges()
}
function edges(){
 $('#prev').disabled=shelf.scrollLeft<2;
 $('#next').disabled=shelf.scrollLeft>=shelf.scrollWidth-shelf.clientWidth-2
}
shelf.onscroll=edges;
for(const [id,d] of [['#prev',-1],['#next',1]])$(id).onclick=()=>shelf.scrollBy({left:d*(shelf.children[1].offsetLeft-shelf.children[0].offsetLeft),behavior:reduced.matches?'instant':'smooth'});
['Todos',...labels].forEach((label,i)=>{
 const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',!i);
 b.onclick=()=>{for(const other of $('#words').children)other.setAttribute('aria-pressed',b===other);populate(i?match[i-1]:null)};
 $('#words').append(b)
});
populate(null);
document.querySelectorAll('[data-roses]').forEach(el=>el.onclick=()=>openProduct(Number(el.dataset.roses)));
const expandAll=$('#expandAll');
expandAll.onclick=()=>{
 const grid=salon.classList.toggle('expanded');
 expandAll.setAttribute('aria-expanded',grid);expandAll.textContent=grid?'Volver al carrusel ↑':'Ver los 12 ramos ↓';
 $('#prev').hidden=$('#next').hidden=grid;shelf.scrollLeft=0;edges();
 if(!grid)salon.scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
};
$('#applyMix').onclick=async()=>{await mount();atelier.mix(blends[blendIndex].stems);jump(9.65)};
function resize(){
 w=stage.clientWidth;h=stage.clientHeight;compact=w/h<=1.2;
 fw=fig.offsetWidth;fx=fig.offsetLeft;fy=fig.offsetTop-(compact?0:fig.offsetHeight*.5);
 max=$('#journey').offsetHeight-h;
 render(true);
}
function jump(p){
 const name=Object.keys(destinations).find(n=>destinations[n]===p);
 if(name)try{history.replaceState(null,'','#'+name)}catch{}
 const behavior=reduced.matches?'instant':'smooth';
 if(p<=3.54){window.scrollTo({top:max*p/3.54,behavior});return}
 if(p===4.12){garden.open();return}
 if(points.includes(p)){openProduct(points.indexOf(p));return}
 const target=p===9.65?$('#atelier'):p===10.8?$('#unwrap'):salon;
 if(p===9.65)mount();
 if(p===10.8)restoreGift();
 target.scrollIntoView({behavior:Math.abs(target.getBoundingClientRect().top)>innerHeight*2?'instant':behavior})
}
intro.onclick=()=>jump(stops[0]);
$('#back').onclick=()=>jump(0);
$('#whole').onclick=view;
tabs.forEach((b,i)=>b.onclick=()=>jump(stops[i]));
const arrows=document.querySelectorAll('.controls>button');
arrows[0].onclick=()=>jump(active>0?stops[active-1]:0);
arrows[1].onclick=()=>jump(active<2?stops[active+1]:4.55);
$('#loupe button').onclick=()=>{
 view();
 const [x,y,a,b]=sample[active],img=large.firstElementChild;
 const k=Math.max(img.clientHeight/756,img.clientWidth/1344);
 img.style.transformOrigin=(img.clientWidth/2+(x+a/2-672)*k)+'px '+((img.clientHeight-k*756)/2+(y+b/2)*k)+'px';
 large.setAttribute('aria-pressed','true');large.setAttribute('aria-label','Reducir detalle');
};
function change(i){
 if(active===i)return;
 active=i;
 tabs.forEach((tab,j)=>{
  tab.setAttribute('aria-current',String(i===j));pages[j].setAttribute('aria-hidden',String(i!==j))
 });
 const [x,y,a,b,label,color]=sample[i],img=$('#loupe img');
 wash.style.backgroundColor=color;
 img.style.left=(50-745*(x+a/2)/1344)+'%';
 img.style.top=(50-745*.79*(y+b/2)/1344)+'%';
 img.style.transformOrigin=((x+a/2)/1344*100)+'% '+((y+b/2)/756*100)+'%';
 $('#loupe em').textContent=label;
 arrows[1].textContent=i===2?'↓':'→';
 arrows[1].setAttribute('aria-label',i===2?'Ver la colección':'Siguiente');
}
const garden=jardin(jump);
let lastRaw=-1,restored=false;
function mount(){atelier.mount();return Promise.all([botanicalSet.load(),flora.prepare()])}
window.restoreBloomGift=restoreGift;
function restoreGift(){
 if(chosen===CUSTOM&&!restored){restored=true;Promise.all([flora.prepare(),botanicalSet.load()]).then(()=>{if(chosen===CUSTOM)saveArt()})}
}
$("#unwrap").addEventListener("click",restoreGift,true);
$("#unwrap").addEventListener("focusin",restoreGift);
const nearby=new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  if(e.target===salon)garden.trio();
  if(e.target.id==='atelier')mount();
  if(e.target.id==='unwrap')restoreGift();
  e.target.classList.add('present')
 }
},{rootMargin:'350px'});
[salon,$('#atelier'),$('#unwrap')].forEach(el=>nearby.observe(el));
function render(force=false){
 tick=0;
 const top=scrollY,raw=clamp(top/max)*3.54;
 stage.inert=top>=max+h;
 if(lastRaw===raw&&force!==true)return;
 lastRaw=raw;
 if(raw>.001&&top<max+h)flora.flowers();
 garden.paint(raw);
 const p=reduced.matches?(raw<.72?0:raw<2?1.54:raw<3?2.50:3.54):raw;
 const push=ease(p,0,.94),split=ease(p,.64,1.42),turn=ease(p,1.75,2.41)+ease(p,2.77,3.38);
 const s=1+push*(compact?.51:.62)+split*.22;
 const scale=fw/660,ax=fx+fw/2,ay=fy+scale*300;
 const dx=(w*.49-ax)*push,dy=(h*.42-ay)*push;
 fig.style.transformOrigin='50% 39.68254%';
 fig.style.transform=(compact?'':'translateY(-50%) ')+'translate3d('+dx+'px,'+dy+'px,0) scale('+s+')';
 fig.style.opacity=1-ease(p,.68,1.13);
 brand.style.transform='translate(-50%,-50%) translate('+push*(compact?0:w*.26)+'px,'+push*h*(compact?.32:.09)+'px) scale('+(1+push*1.52)+')';
 brand.classList.toggle('departing',p>.01);
 brand.style.setProperty('--labels',1-ease(p,.02,.28));
 brand.style.opacity=1-ease(p,.45,.93);
 head.style.opacity=1-ease(p,.02,.4);
 intro.style.visibility=p>.09?'hidden':'visible';
 const ready=p>=1.32;
 if(ready!==mode){
  mode=ready;book.classList.toggle('ready',ready);
  const focus=document.activeElement;
  const transfer=ready?intro===focus||brand.contains(focus)||fig.contains(focus):book.contains(focus);
  for(const el of [brand,head,fig,intro])el.inert=ready;
  book.inert=!ready;
  if(transfer)(ready?$('#back'):intro).focus({preventScroll:true});
 }
 head.inert=p>=.4;brand.inert=p>=.28;fig.inert=p>.55;
 wash.style.opacity=split*.65;
 book.style.opacity=ease(p,1.16,1.49);
 change(Math.round(turn));
 const knotX=ax+dx,knotY=ay+dy+205*scale*s;
 ribbon(w,h,knotX,knotY,reduced.matches?0:ease(p,.065,1.28),ease(p,.97,1.44),turn,compact);
 for(let j=0;j<3;j++){
  const [x,y,a,b,,,rot]=sample[j],flower=specimens[j],rel=j-turn;
  const startX=ax+dx+(x+a/2-672)*s*scale,startY=ay+dy+(y+b/2-300)*s*scale;
  const sw=flower.naturalWidth||flower.width||a,sh=flower.naturalHeight||flower.height||b;
  const far=clamp(Math.abs(rel));
  const size=lerp(scale*s,Math.min(w*(compact?.45:.24)/sw,h*(compact?.355:.57)/sh)*(1-far*.52),split);
  const fan=ease(p,.70,1.08)*(1-ease(p,1.08,1.51));
  const targetX=w*(compact?.286:.513)+rel*w*(compact?.81:.47);
  const targetY=h*(compact?.32:.487)+Math.sin(rel*2)*h*.27;
  const cx=lerp(lerp(startX,targetX,split),w*([.50,.19,.81])[j],fan),cy=lerp(lerp(startY,targetY,split),h*([.4,.51,.55])[j],fan);
  const fanSize=lerp(size,Math.min(w*(compact?.275:.165)/sw,h*.42/sh),fan);
  flower.style.transform='translate3d('+cx+'px,'+cy+'px,0) rotate('+(split*(rot+rel*22))+'deg) scale('+fanSize+') translate(-50%,-50%)';
  flower.style.opacity=ease(p,.70,1.04)*(1-ease(far,.32,1)*ease(p,1.09,1.44));
  pages[j].style.opacity=1-ease(far,.14,.5);
  pages[j].style.transform='translateY(-50%) translateY('+(rel*(compact?45:75))+'px)';
 }
 // Los tallos secundarios siguen arcos distintos y vuelven al mismo punto al invertir el scroll.
 flora.fan.forEach((img,j)=>{
  const t=ease(p,.58+.027*j,1.56),alpha=ease(p,.56+j*.024,.89)*(1-ease(p,1.04,1.43));
  img.style.opacity=alpha;if(!alpha)return;
  const angle=[-2.23,-.88,2.56,.63,1.44][j];
  const rad=t*(.84+.07*(j%3)),bend=Math.sin(t*Math.PI)*.13;
  const X=ax+dx+Math.cos(angle+bend)*w*(.08+rad);
  const Y=ay+dy+Math.sin(angle+bend)*h*(.04+rad);
  const k=Math.min(h*.00165,w*.0021)*(1+.25*Math.sin(t*Math.PI));
  img.style.transform='translate3d('+X+'px,'+Y+'px,0) rotate('+(Math.cos(angle)*(24+110*t))+'deg) scale('+k+') translate(-50%,-50%)'
 });
 $('.controls').style.setProperty('--reading',clamp((p-1.42)/2.16));
 $('#loupe').style.transform='translateY(-50%) scale('+(1-.25*Math.sin(turn*Math.PI)**2)+')';
}
book.inert=true;
addEventListener('resize',edges);
function request(){if(!tick)tick=requestAnimationFrame(render)}
addEventListener('herbarium',()=>render(true));addEventListener('scroll',request,{passive:true});addEventListener('resize',resize);
reduced.addEventListener('change',resize);resize();
})();
