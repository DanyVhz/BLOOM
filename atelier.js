// Cada pieza gira sobre el punto donde se ata el ramo.
const atelier=(()=>{
const root=$('#atelier'),canvas=$('#work'),c=canvas.getContext('2d'),imgs=[...document.querySelectorAll('.flowers img')],photo=$('.zoom img:last-child');
const names=['Cala','Guisante de olor','Follaje',...botanicalSet.names],paper=['Marfil','Rosa antiguo','Oliva'],silk=['Burdeos','Champán','Pino'];
const wraps=['#f5e9d8','#ce9998','#83886b'],ribbons=['#93253f','#d3ac75','#36564b'];
const all=q=>[...root.querySelectorAll(q)],steps=all('#steps button'),panes=all('.pane');
let stems=[8,1,6,3,7,5,8,6,3],page=0,p=-1,r=0,seed=0,tied=false,started=-1,newStem=-1,fold=-1,knot=-1,raf=0,tilt=0;
const prices=[7,5,3,6,6,5,5,4,3,6,5,3,8,7,4];
const cost=()=>stems.reduce((sum,i)=>sum+prices[i],12);
const clamp=t=>Math.max(0,Math.min(1,t));
function btn(parent,title,action,label){
 const el=document.createElement('button');el.textContent=title;el.onclick=action;parent.append(el);if(label)el.setAttribute('aria-label',label);return el
}
const counts=[];
names.forEach((name,i)=>{
 const row=document.createElement('div');$('#stems').append(row);
 const thumb=i<3?imgs[i].cloneNode():new Image();thumb.alt='';row.append(thumb);
 const label=document.createElement('span');label.textContent=name;row.append(label);const unit=document.createElement('small');unit.textContent=prices[i]+' €';row.append(unit);
 for(const el of [thumb,label,unit]){el.style.cursor='pointer';el.onclick=()=>row.lastElementChild.click()}
 btn(row,'−',()=>{let n=stems.lastIndexOf(i);if(n>=0&&stems.length>1){stems.splice(n,1);positions.splice(n,1);change()}},'Quitar '+name);
 counts.push(document.createElement('output'));row.append(counts[i]);
 btn(row,'+',()=>{if(stems.length<15){stems.push(i);change(stems.length-1)}},'Añadir '+name);
});
function change(n=-1){
 tied=false;newStem=n;started=n<0?-1:performance.now();knot=-1;update()
}
$('#rearrange').onclick=()=>{positions=[];seed++;stems.push(stems.shift());change(stems.length-1)};
[paper,silk].forEach((list,k)=>list.forEach((name,i)=>{
 const b=btn(panes[k+1],name,()=>{if(k)r=i;else{p=i;fold=performance.now()}change()});
 b.style.setProperty('--swatch',(k?ribbons:wraps)[i])
}));
function step(i){
 page=i;if(i&&p===-1){p=0;fold=performance.now()}update()
}
steps.forEach((b,i)=>b.onclick=()=>step(i));
$('#advance').onclick=()=>{
 if(page<2)return step(page+1);
 if(tied)return api.done();
 tied=true;knot=performance.now();api.save();update()
};
$('#order').onclick=()=>api.order();
let group=1;
const families=['Bosque','Jardín','Suaves','Campo','Color'];
const sets=families.map((name,i)=>btn($('#families'),name,()=>{group=i;palette()}));
function palette(){
 sets.forEach((el,i)=>el.setAttribute('aria-pressed',group===i));
 all('#stems>div').forEach((el,i)=>{el.hidden=Math.floor(i/3)!==group;el.classList.toggle('picked',stems.includes(i))});
 $('#families').hidden=$('.moreStems').hidden=page!==0
}
function mix(items){
 page=0;group=Math.floor(items[0]/3);stems=items.slice();positions=[];p=-1;r=0;seed++;change(stems.length-1)
}
$('#surprise').onclick=()=>mix(blends[(seed+1)%blends.length].stems);
new IntersectionObserver(([entry])=>$('#directory').classList.toggle('overEditor',entry.isIntersecting),{rootMargin:'-15% 0px -35%'}).observe(root);
const ingredients=$('#ingredients');
function rows(){
 const box=$('#recipeRows');box.replaceChildren();
 for(const kind of new Set(stems)){
  const n=stems.filter(k=>k===kind).length,line=document.createElement('div'),icon=new Image();
  icon.alt='';icon.src=all('#stems img')[kind].src;
  const title=document.createElement('span');title.textContent=names[kind];
  const sum=document.createElement('b');sum.textContent=n*prices[kind]+' €';
  line.append(icon,title);
  const dec=btn(line,'−',()=>{group=Math.floor(kind/3);const j=stems.lastIndexOf(kind);stems.splice(j,1);positions.splice(j,1);change();rows()},'Quitar '+names[kind]);
  dec.disabled=stems.length<=1;
  line.append(String(n));
  const inc=btn(line,'+',()=>{group=Math.floor(kind/3);stems.push(kind);change(stems.length-1);rows()},'Añadir '+names[kind]);
  inc.disabled=stems.length>=15;line.append(sum);box.append(line)
 }
 $('#breakdown').textContent='Montaje, papel y lazo · 12 €';
 $('#resume').textContent='Volver al ramo · '+cost()+' €'
}
$('#contents').onclick=()=>{rows();ingredients.showModal()};
$('#resume').onclick=()=>ingredients.close();
function update(){
 palette();
 commit();
 panes.forEach((panel,i)=>{panel.hidden=i!==page;steps[i].setAttribute('aria-pressed',i===page)});
 counts.forEach((o,i)=>{
  const n=stems.filter(j=>j===i).length;o.value=n;o.previousSibling.disabled=!n||stems.length===1;o.nextSibling.disabled=stems.length===15
 });
 all('#papers button').forEach((b,i)=>b.setAttribute('aria-pressed',i===p));
 all('#silks button').forEach((b,i)=>b.setAttribute('aria-pressed',i===r));
 $('#summary').textContent=stems.length+(stems.length===1?' tallo':' tallos')+' · '+cost()+' €';
 $('#advance').textContent=['Envolver →','Elegir cinta →',tied?'Dedicar ↗':'Anudar lazo'][page];
 $('#order').hidden=!tied||page!==2;canvas.style.touchAction=page===0?'none':'pan-y';
 request()
}
function request(){if(!raf)raf=requestAnimationFrame(draw)}
function gradient(x,y,u,v,colors){
 const g=c.createLinearGradient(x,y,u,v);colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));return g
}
function fill(path,color){c.fillStyle=color;c.fill(new Path2D(path))}
function tint(hex,v){
 return 'rgb('+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*v)).join(',')+')'
}
function wrap(back,f){
 const col=wraps[p],g=(a,b,values)=>gradient(a,0,b,0,values.map(v=>tint(col,v)));
 c.save();c.translate(520,730);c.rotate(-.07*(1-f));c.scale(.62+.38*f,.86+.14*f);c.translate(-520,-730);
 if(back){
 fill('M200 390L549 192L840 375L607 792L424 790Z',g(200,830,[1,.72,.56,.81,1.1]))
 }else{
 c.shadowColor='#38200c49';c.shadowBlur=15;c.shadowOffsetY=9;
 fill('M145 428 Q331 475 596 722L661 1022L375 1063L415 752Z',g(145,655,[1.15,.88,1.04,.81,.94,.61]));
 fill('M872 415 Q675 565 425 719L382 1025L608 1080L611 739Z',g(390,867,[.83,1.04,.96,.78,1.12,.88,1.03]));
 c.shadowColor='transparent';
 fill('M872 415L609 738L715 501Z',g(606,842,[.65,.85,1.09]));
 fill('M145 428L415 752L308 503Z',g(159,427,[1,.73,.96]));
 fill('M504 794L438 1038L523 1058Z',g(452,524,[.84,1.04]));
 c.beginPath();c.moveTo(872,415);c.quadraticCurveTo(675,565,425,719);c.lineTo(382,1025);c.lineWidth=2;c.strokeStyle='#fffbec99';c.stroke();
 c.save();c.translate(520,969);c.rotate(.042);c.fillStyle=p===2?'#fff5df':'#592231';c.font='36px "Instrument Serif",Georgia';c.textAlign='center';c.fillText('BLOOM',0,0);c.restore();
 }
 c.restore()
}
// La cinta se ajusta al nudo y se relaja al terminar.
function bow(t){
 const col=ribbons[r];c.save();c.translate(517,748);
 c.shadowColor='#31101c60';c.shadowBlur=4;c.shadowOffsetY=7;
 fill('M-108 -28Q0 -10 103 -32L101 12Q0 35 -104 14Z',gradient(-106,0,105,6,[.42,.84,1.57,.82,.6,1.05,.48].map(v=>tint(col,v))));
 if(t>0&&flora.bows[r]){
  const open=1-(1-t)**3;
  c.rotate((1-open)*-.18-.034);const settle=Math.sin(t*Math.PI*2)*(1-t);c.scale(.08+.92*open+.06*settle,.16+.84*open-.12*settle);
  c.drawImage(flora.bows[r],-232,-91,464,250);c.restore();return
 }
 if(t>0){
 for(let side of [-1,1]){
 c.save();c.scale(side,1);c.rotate(side===1?-.13:.08);
 const a=1-Math.pow(1-t,3);
 c.scale(.16+.84*a,.28+.72*a);
 fill('M0 0 C139 33 60 308 253 294 L230 317 L242 340 C45 320 117 111 -12 12Z',gradient(0,0,103,333,[.43,1.6,.99,.6,1.4,.74,.44,1.3].map(v=>tint(col,v))));
 c.rotate((1-t)*1.24);
 fill('M0 0 C118 -118 224 -121 174 1 Q142 75 0 0Z',gradient(110,-88,143,32,[.67,1.43,.82,.4,.94].map(v=>tint(col,v))));
 fill('M0 0 Q183 27 182 -44 Q212 77 0 0Z',gradient(23,0,184,6,[.46,1.27,.6,1.6].map(v=>tint(col,v))));
 c.restore()
 }
 fill('M-25 -22Q0 -35 24 -19L18 24Q0 34 -21 19Z',gradient(-24,-4,20,7,[.55,1.36,.71,1,.46].map(v=>tint(col,v))))
 }
 c.restore()
}
// Reutilizar la sombra de cada tallo evita aplicar un desenfoque por flor y fotograma.
const layers=new WeakMap();
function shadowed(sprite){
 if(layers.has(sprite))return layers.get(sprite);
 const layer=document.createElement('canvas');
 layer.width=sprite.width+40;layer.height=sprite.height+40;
 const g=layer.getContext('2d');
 g.shadowColor='#38231738';g.shadowBlur=8;g.shadowOffsetX=3;g.shadowOffsetY=7;
 g.drawImage(sprite,20,20);layers.set(sprite,layer);return layer
}
function draw(now,still=false){
 if(!still)raf=0;c.clearRect(0,0,1040,1160);
 const prog=(start,d)=>still||reduced.matches||start<0?1:clamp((now-start)/d);
 const grow=prog(started,720),folded=manualFold??((1-Math.cos(prog(fold,730)*Math.PI))/2),loop=manualBow??prog(knot,940);
 if(p>=0)wrap(true,folded);
 const sorted=stems.map((kind,i)=>{
 const depth=(i*7+seed*3)%11/11,angle=(i+seed)*2.39996+.26,rad=Math.sqrt((i+.6)/stems.length);
 const a=i===newStem?grow:1,fall=(1-a)**3;
 const x=520+Math.sin(angle)*rad*277+tilt*depth*18+fall*84+Math.sin(a*Math.PI)*24;
 const y=276+Math.cos(angle)*rad*141+(kind===2?85:kind===1?52:0)-fall*135+Math.sin(a*2*Math.PI)*(1-a)*12;
 return {kind,x:positions[i]?.[0]??x,y:positions[i]?.[1]??y,depth,i,a}
 }).sort((a,b)=>a.y-b.y);
 handles=sorted;
 for(const {kind,x,y,depth,i,a} of sorted){
 const endX=520+(i%5-2)*13,base=kind===2?0:kind===1?79:66;
 c.save();c.globalAlpha=clamp(a*3);c.translate(x,y);c.rotate(Math.atan2(x-endX,730-y));
 const length=Math.hypot(x-endX,730-y),d=.94+depth*.22,mirror=i%2?1:-1;
 const sprite=kind>=3?botanicalSet.pieces[kind-3]:flora.stems[kind*3+(i+seed)%(kind===2?2:3)];
 if(sprite){
  const k=Math.min((length+82)/sprite.height,(kind>=9?.81:kind>=3?.99:kind===0?2.12:1.78)*d);
  const join=(sprite.height-6)*k-82;
  const bottom=length+(p<0?235+i*37%75:42);
  c.fillStyle=gradient(-8,0,8,0,['#303919','#8e974e','#586329','#353c16']);
  const radius=k*(kind===0?3.6:kind>=3?4.6:1.9);
  c.beginPath();c.moveTo(-radius,join-6);c.quadraticCurveTo(-radius+7,length,-radius,bottom);c.lineTo(radius,bottom-2);c.quadraticCurveTo(radius+7,length,radius,join-6);c.fill();
  c.scale(mirror*k,k);
  c.drawImage(shadowed(sprite),-sprite.base-20,-82/k-20);c.restore();continue
 }
 const start=kind===0?104:kind===1?113:44;
 const offset=mirror*d*(kind===0?-10:kind===1?-2:0);
 const thickness=[6,3,4][kind];
 const stem=gradient(-7,0,8,0,['#303919','#8e974e','#586329','#353c16']);
 c.fillStyle=stem;
 const drop=p<0?233+(i*47)%87:32;
 c.beginPath();c.moveTo(offset-thickness,start);c.quadraticCurveTo(13-thickness,length*.72,-thickness,length+drop);
 c.lineTo(thickness,length+drop);c.quadraticCurveTo(13+thickness,length*.72,offset+thickness,start);c.fill();
 c.scale((i%2?1:-1)*(.94+depth*.22),.96+depth*.18);
 c.shadowColor='#24151a38';c.shadowBlur=12;c.shadowOffsetY=9;
 if(kind===0){c.rotate(-.30);c.drawImage(imgs[kind],-63,-128,192,249)}
 if(kind===1)c.drawImage(imgs[kind],-95,-106,190,235);
 if(kind===2){c.translate(-6,45);c.rotate(-1.35);c.drawImage(imgs[kind],-18,-77,212,141)}
 c.restore()
 }
 if(p>=0)wrap(false,folded);
 if(page===2||tied)bow(manualBow!==null||tied?loop:0);
 if(!still&&page===0&&document.activeElement===canvas&&canvas.matches(':focus-visible')){
  const o=sorted.find(o=>o.i===highlighted)||sorted[0];c.strokeStyle='#711930';c.lineWidth=3;c.beginPath();c.arc(o.x,o.y,120,0,Math.PI*2);c.stroke()
 }
 if(!still&&!drag&&Math.min(grow,folded,loop)<1)request()
}
let positions=[],handles=[],drag=null,past=[],future=[],batch=false,manualFold=null,manualBow=null;
function snapshot(){return JSON.stringify({stems,page,p,r,seed,tied,positions})}
function restore(raw){
 const s=JSON.parse(raw);
 if(!Array.isArray(s.stems)||!s.stems.length||s.stems.length>15||s.stems.some(i=>!Number.isInteger(i)||i<0||i>=names.length))return;
 ({stems,page,p,r,seed,tied,positions}=s);started=knot=fold=-1;newStem=-1
}
try{const old=memory.read('draft');if(old)restore(old)}catch{}
group=Math.floor(stems[0]/3);let previous=snapshot();
function commit(){
 const val=snapshot();
 if(previous!==val){
 if(!batch){past.push(previous);if(past.length>35)past.shift();future=[]}
 previous=val;memory.write('draft',val);api.changed?.()
 }
 $('#undo').disabled=!past.length;$('#redo').disabled=!future.length;
 $('#guide').textContent=page===0&&stems.length===15?'Ya tienes 15 tallos. Quita uno para añadir otro.':tied&&page===2?'Tu ramo está listo para dedicar.':['Añade tallos con + y arrástralos en el ramo.','Elige el tono que enmarcará las flores.','Elige la cinta y tira de ella hacia la derecha o pulsa Anudar.'][page];
}
function rewind(from,to){
 if(!from.length)return;
 to.push(previous);batch=true;restore(from.pop());update();batch=false
}
$('#undo').onclick=()=>rewind(past,future);
$('#redo').onclick=()=>rewind(future,past);
$('#export').onclick=async()=>{await Promise.all([flora.prepare(),botanicalSet.load()]);
 const link=document.createElement('a');link.download='BLOOM-mi-ramo.png';draw(performance.now(),true);link.href=canvas.toDataURL();link.click()
};
function point(e){
 const b=canvas.getBoundingClientRect(),k=Math.min(b.width/1040,b.height/1160);
 return [(e.clientX-b.left-b.width/2)/k+520,(e.clientY-b.top-b.height/2)/k+580]
}
canvas.onpointerdown=e=>{
 if(drag||e.button!==0)return;
 const [x,y]=point(e);
 let hit=handles.map(o=>({...o,d:Math.hypot(o.x-x,o.y-y)})).sort((a,b)=>a.d-b.d)[0];
 if(!page&&(!hit||hit.d>178))return;
 drag={hit,x,y,id:e.pointerId,page};canvas.setPointerCapture(e.pointerId);tilt=0
};
function reposition(i,x,y){
 positions[i]=[Math.min(860,Math.max(180,x)),Math.min(490,Math.max(169,y))];tied=false;started=-1;request()
}
canvas.onpointermove=e=>{
 const [x,y]=point(e);
 if(drag&&drag.id===e.pointerId){
 const {hit,x:ox,y:oy}=drag;
 if(page===0)reposition(hit.i,hit.x+x-ox,hit.y+y-oy);
 else if(page===1)manualFold=clamp(Math.abs(x-ox)/235);
 else manualBow=clamp((x-ox)/240);
 request();return
 }
 if(fine.matches&&!reduced.matches&&page===0){const next=(x-520)/1040;if(Math.abs(next-tilt)>.04){tilt=next;request()}}
};
canvas.onpointerup=canvas.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const complete=e.type==='pointerup';
 if(!complete)restore(previous);
 if(page===2&&manualBow>.58&&complete){tied=true;knot=-1}
 if(page===1&&manualFold>.6&&complete)page=2;
 manualBow=manualFold=drag=null;update();if(tied)api.save()
};
let highlighted=0;
canvas.onkeydown=e=>{
 if(page!==0)return;
 if(e.key==='Enter'||e.key===' '){e.preventDefault();highlighted=(highlighted+1)%stems.length;request();return}
 const [dx,dy]=({ArrowUp:[0,-18],ArrowDown:[0,18],ArrowLeft:[-18,0],ArrowRight:[18,0]})[e.key]||[];
 if(dx===undefined)return;e.preventDefault();const o=handles.find(o=>o.i===highlighted)||handles[0];
 if(o){reposition(o.i,o.x+dx,o.y+dy);update()}
};
canvas.tabIndex=0;canvas.setAttribute('aria-label','Ramo. En Flores usa espacio para seleccionar un tallo y flechas para moverlo.');canvas.onfocus=canvas.onblur=request;
canvas.onpointerleave=()=>{tilt=0;request()};
const api={mix,snapshot,render(raw){const old=snapshot();restore(raw);const result=api.image();restore(old);request();return result},image(){draw(performance.now(),true);return canvas.toDataURL('image/webp',.94)},cost,description:()=>counts.flatMap((o,i)=>Number(o.value)?[names[i]+' × '+o.value]:[]).join(', ')+' · '+paper[p]+' · '+silk[r]};
window.addEventListener('materials',update);
let mounted=false;
api.compose=(coords,flowers)=>{positions=coords;stems=flowers;page=0;group=Math.floor(stems[0]/3);p=-1;seed=0;change()};
api.mount=()=>{if(!mounted){mounted=true;update();flora.prepare();botanicalSet.load()}};
return api
})();
