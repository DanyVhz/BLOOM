// Cada recorte se prepara una vez y se reutiliza en la mesa y el herbario.
const flora=(()=>{
 const pool={stems:[],papers:[],bows:[],fan:[]};
 function source(src){const img=new Image();img.src=src;return img.decode().then(()=>img)}
 function cell(img,x,y,w,h,cut){
  const el=document.createElement('canvas');el.width=w;el.height=h;
  const g=el.getContext('2d');g.drawImage(img,x,y,w,h,0,0,w,h);
  if(cut){
   const buffer=g.getImageData(0,0,w,h),d=buffer.data;
   for(let j=0;j<d.length;j+=4){
    const lo=Math.min(d[j],d[j+1],d[j+2]),sat=Math.max(d[j],d[j+1],d[j+2])-lo;
    const whiteFlower=y===256;
    const alpha=whiteFlower?
       (247-lo)/18:
       Math.max((129-lo)/36,Math.min((sat-12)/17,(222-lo)/46));
    const a=Math.max(0,Math.min(1,alpha));
    d[j+3]=255*a;
    if(a>0&&a<1)for(let k=0;k<3;k++)d[j+k]=255-(255-d[j+k])/(.44+.56*a);
   }
   g.putImageData(buffer,0,0)
  }
  return el
 }
 async function load(){
  const plants=await source('assets/botanica.webp');
  const crops=[[122,7,146,246,118],[610,5,120,248,63],[1060,6,160,247,42],[143,256,166,250,86],[571,256,195,250,100],[1015,256,220,250,100],[112,507,218,244,106],[562,507,224,244,110]];
  const stems=crops.map(([x,y,w,h,base])=>Object.assign(cell(plants,x,y,w,h,true),{base}));
  pool.stems=stems;
  function paint(img,n){
   const el=stems[n];img.replaceWith(el);el.setAttribute('aria-hidden','true');return el
  }
  [0,4,6].forEach((n,j)=>{
   paint($('.flowers').children[j],n);
  });
  for(const n of [1,2,3,5,7]){
   const img=stems[n];img.className='sprig';$('.flowers').append(img);pool.fan.push(img)
  }
  window.dispatchEvent(new Event('herbarium'))
 }
 async function wrap(){
  await pool.flowers();
  const silk=await source('assets/materiales.webp');
  [0,4,6].forEach((n,j)=>{
   const thumb=document.querySelectorAll('#stems img')[j];
   thumb.src=pool.stems[n].toDataURL()
  });
  
  const bow=cell(silk,161,22,430,231,true);
  pool.bows=[bow,...[[216,180,123],[64,100,84]].map(rgb=>{
   const el=cell(bow,0,0,430,231),g=el.getContext('2d'),buf=g.getImageData(0,0,430,231),d=buf.data;
   for(let i=0;i<d.length;i+=4){
    const v=(d[i]+d[i+1]*.6)/123;
    rgb.forEach((value,k)=>d[i+k]=v*value+Math.max(0,v-1)*65)
   }
   g.putImageData(buf,0,0);return el
  })];
  pool.card=cell(silk,848,553,241,140);
  const sash=cell(silk,729,46,540,198,true);
  const uri=sash.toDataURL();
  document.querySelectorAll('#silks button').forEach((el,i)=>{
   const icon=new Image();icon.alt='';icon.src=uri;el.append(icon)
  });
  window.dispatchEvent(new Event('materials'))
 }
 let plants,materials;
 pool.flowers=()=>plants??=load().catch(()=>{});
 pool.prepare=()=>materials??=wrap().catch(()=>{});
 return pool
})();
