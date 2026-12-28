// Cada paleta enlaza un estudio botánico con una composición que se puede editar.
const blends=[
 {name:'Bruma de abril',wash:'#dedce5',ink:'#3b3246',colors:['#a299cc','#ead9eb','#6b826b'],stems:[9,7,8,9,7,8,9,7],story:'Deja que las espuelas marquen la altura. Los guisantes llenan los huecos sin tapar la línea de las ramas.'},
 {name:'Sol de patio',wash:'#f1e4c4',ink:'#51391a',colors:['#f5bf33','#fffbed','#879249'],stems:[14,11,8,11,14,11,8,11,14],story:'Reparte la mimosa en tres puntos y deja que las margaritas asomen a distintas alturas. Se verá ligero incluso en una mesa pequeña.'},
 {name:'Tinta y pétalo',wash:'#ecd2d0',ink:'#521429',colors:['#a90c4b','#5b1827','#fbafa8'],stems:[13,4,3,13,4,3,13],story:'Una peonía abierta en el centro y ranúnculos más oscuros alrededor. Las rosas rebajan el contraste entre los dos tonos.'},
 {name:'Cal y hoja',wash:'#dce1ce',ink:'#303d2c',colors:['#b9cc70','#f6efd9','#456555'],stems:[12,5,8,5,12,8,5,8],story:'Empieza con dos hortensias y separa sus cabezas con anémonas. Deja una rama de eucalipto más larga a un lado.'},
 {name:'Último sol',wash:'#f1d7c7',ink:'#60251b',colors:['#e34f27','#eebba2','#ffc63f'],stems:[10,6,14,6,10,6,14],story:'Combina las amapolas con tulipanes claros. Un toque de mimosa a cada lado les da luz sin competir con el rojo.'}
];
let blendIndex=0;
(()=>{
 const root=$('#palettes'),strip=$('#tones'),plate=$('#specimens');
 const tabs=blends.map((blend,i)=>{
  const btn=document.createElement('button');btn.setAttribute('aria-label',blend.name);btn.title=blend.name;
  for(const color of blend.colors){const swatch=document.createElement('span');swatch.style.background=color;btn.append(swatch)}
  btn.onclick=()=>select(i);strip.append(btn);return btn
 });
 let ready=false;
 function select(index){
  blendIndex=index;
  const line=blends[index],kinds=[...new Set(line.stems)];
  root.style.setProperty('--wash',line.wash);root.style.setProperty('--ink',line.ink);
  tabs.forEach((el,j)=>el.setAttribute('aria-pressed',index===j));
  $('#leafNo').textContent='0'+(index+1)+' de 05';
  $('#toneName').textContent=line.name;$('#toneStory').textContent=line.story;
  const formula=kinds.map(k=>[line.stems.filter(x=>x===k).length,botanicalSet.names[k-3]]);
  $('#formula').textContent=formula.map(([n,v])=>n+' × '+v).join('   ·   ');
  $('#specimenCaption').textContent='Fig. 0'+(index+1)+'   /   '+line.name;
  if(!ready)return;
  plate.replaceChildren();
  [1,0,2].forEach((slot,i)=>{
   const src=botanicalSet.pieces[kinds[slot]-3],copy=src.cloneNode();
   copy.getContext('2d').drawImage(src,0,0);plate.append(copy);
   if(!reduced.matches)copy.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:700,delay:i*65,easing:'cubic-bezier(.15,.7,.25,1)',fill:'backwards'})
  });
 }
 select(0);
 new IntersectionObserver(([entry],observer)=>{
  if(!entry.isIntersecting)return;observer.disconnect();
  botanicalSet.load().then(()=>{ready=true;select(blendIndex)})
 },{rootMargin:'500px'}).observe(root)
})();
