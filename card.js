(()=>{
const paper=$('#paper'),canvas=$('.proof canvas'),ctx=canvas.getContext('2d');
const paperButtons=[...paper.querySelectorAll('fieldset button')];
const bouquet=$('.zoom img:last-child'),logo=$('#back img');
let tone='#f6eee1';
function lines(text,max){
 const result=[];let current='';
 for(const word of text.split(/\s+/)){
   const trial=current?current+' '+word:word;
   if(ctx.measureText(trial).width<=max){current=trial;continue}
   if(current)result.push(current);
   current='';
   for(const letter of word){
     if(ctx.measureText(current+letter).width>max){result.push(current);current=''}
     current+=letter;
   }
 }
 if(current)result.push(current);
 return result;
}
let currentURL,version=0;
function paint(){
 ctx.fillStyle=tone;ctx.fillRect(0,0,1080,1350);
 if(flora.card){ctx.save();ctx.globalCompositeOperation='multiply';ctx.globalAlpha=.48;ctx.drawImage(flora.card,0,0,1080,1350);ctx.restore()}
 ctx.fillStyle='#58182a';ctx.textAlign='left';
 const name=$('#to').value.trim(),from=$('#from').value.trim();
 ctx.font='italic 86px "Instrument Serif",Georgia,serif';
 ctx.fillText(name?'Para '+name:'Para ti',78,147,905);
 let size=49,rows;
 do{
   ctx.font=size+'px "Instrument Serif",Georgia,serif';
   rows=lines($('#message').value.trim()||'Hoy me acordé de ti.',902);
   if(rows.length<=3)break;
   size-=2;
 }while(size>24)
 rows.forEach((line,i)=>ctx.fillText(line,82,233+i*size*1.22));
 ctx.font='italic 45px "Instrument Serif",Georgia,serif';
 ctx.fillText(from?'— '+from:'',82,268+rows.length*size*1.22,872);
 const art=$('#print');
 if(!art.hidden&&art.naturalWidth&&art.classList.contains('custom')){
  ctx.drawImage(art,151,446,778,868);
  
 }else if(!art.hidden&&art.naturalWidth&&art.classList.contains("trio")){
  const w=780*art.naturalWidth/art.naturalHeight;
  ctx.drawImage(art,(1080-w)/2,510,w,780);
  
 }else if(!art.hidden&&art.naturalWidth){
  const height=art.naturalWidth*738/920;
  ctx.drawImage(art,0,(art.naturalHeight-height)/2,art.naturalWidth,height,80,532,920,738);
 }else{
 for(const img of [bouquet])if(img.naturalWidth)ctx.drawImage(img,366,0,940,940,125,490,830,830);
 
 
 }
 ctx.fillStyle='#622039';ctx.font='25px "Instrument Sans",Arial';ctx.textAlign='right';ctx.fillText('B L O O M     /     M A D R I D',1000,1312);
 const key=++version;
 const save=$('#save');
 save.removeAttribute('href');
 canvas.toBlob(blob=>{
  if(key!==version||!blob)return;
  if(currentURL)URL.revokeObjectURL(currentURL);
  currentURL=URL.createObjectURL(blob);
  save.href=currentURL;
 },'image/png');
}
function edit(){
 window.restoreBloomGift?.();flora.prepare().then(paint);
 paper.showModal();paper.scrollTop=0;paint();
 Promise.all([bouquet,logo,...($("#print").hidden?[]:[$("#print")])].map(el=>el.decode())).then(paint).catch(()=>{});
}
$('#write').onclick=edit;
$('#giftCard').onclick=()=>{menu.close();edit()};
paper.oninput=paint;
paperButtons.forEach(b=>b.onclick=()=>{
 paperButtons.forEach(other=>other.setAttribute('aria-pressed',String(other===b)));
 tone=b.style.getPropertyValue('--paper');paint();
});
const lens=$('#loupe button'),macro=$('#loupe img'),field=$('.flowers');
function reset(){macro.style.translate='';field.style.transform=''}
lens.onpointermove=e=>{
 if(!fine.matches||reduced.matches)return;
 const box=lens.getBoundingClientRect();
 const x=(e.clientX-box.left)/box.width-.5,y=(e.clientY-box.top)/box.height-.5;
 macro.style.translate=(-x*19)+'% '+(-y*16)+'%';
};
lens.onpointerleave=reset;
$('main').addEventListener('pointermove',e=>{
 if(!fine.matches||reduced.matches||$('#botany').inert)return;
 const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
 field.style.transform='perspective(1200px) rotateY('+x*14+'deg) rotateX('+(-y*12)+'deg) translate('+x*25+'px,'+y*20+'px)';
});
$('main').addEventListener('pointerleave',reset);
reduced.addEventListener('change',reset);
})();
