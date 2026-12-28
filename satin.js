// Proyección de una tira de satén sobre una curva cúbica por tramos.
// Solo se dibuja cuando cambia el desplazamiento o el tamaño de pantalla.
function satin(canvas){
 const c=canvas.getContext('2d'),sin=Math.sin,cos=Math.cos,pi=Math.PI;
 let W,H,visible=false,previous;
 return function draw(w,h,x,y,length,unwind,turn,compact){
  if(!length&&!visible)return;
  const stamp=[w,h,x,y,length,unwind,turn].join('/');
  if(previous===stamp)return;
  previous=stamp;visible=!!length;
  const res=Math.min(devicePixelRatio,1.15,Math.sqrt(1050000/(w*h)));
  if(W!==w||H!==h){W=w;H=h;canvas.width=Math.ceil(w*res);canvas.height=Math.ceil(h*res);c.setTransform(res,0,0,res,0,0)}
  c.clearRect(0,0,w,h);
  if(!length)return;
  const baseline=compact?.49:.785, k=unwind;
  const Y=(z)=>h*(z*(1-k)+baseline*k);
  const u=x*(1-k)+w*1.14*k, v=y*(1-k)+h*(baseline+.025*turn)*k;
  const curves=[[u,v,u-.028*w,v+h*.235,w*.505,Y(.59),w*.36,Y(.806)],
  [w*.36,Y(.806),w*.16,Y(1.05)+h*.13*k,w*.075,Y(.636)-h*.092*k,w*.247,Y(.735)-h*.054*k],
  [w*.247,Y(.735)-h*.054*k,w*.39,Y(.84)+h*.022*k,w*.036,Y(.875),-w*.1,Y(.965)]];
  function point(t){
    const j=Math.min(2,Math.floor(t*3)),a=t*3-j,b=1-a,q=curves[j];
    const axis=i=>b*b*b*q[i]+3*b*b*a*q[i+2]+3*b*a*a*q[i+4]+a*a*a*q[i+6];
    const z=sin(t*12-.8+turn*.42)*Math.sin(pi*t)*.115;
    return [(axis(0)-w*.5)/(1-z)+w*.5,(axis(1)-h*.5)/(1-z)+h*.5,z];
  }
  const thick=Math.min(w*.021,h*.038)*(1-.86*k);
  const count=Math.ceil((compact?68:104)*length);
  let prev;
  for(let i=0;i<=count;i++){
   const t=i/count*length, [a,b,z]=point(t), [a2,b2]=point(t+.0003);
   const angle=Math.atan2(b2-b,a2-a),twist=t*10.4+sin(t*12+turn)*.61-.5;
   const half=thick*(.05+.47*Math.abs(cos(twist)))*(1+z*2)*Math.min(1,t*21+.24);
   const nx=-sin(angle)*half,ny=cos(angle)*half;
   const edges=[a+nx,b+ny,a-nx,b-ny];
   if(prev){
    const L=.47+.24*sin(twist*2)+.18*cos(angle*2)+.24*z;
    if(k>.82){
     c.fillStyle=c.strokeStyle='hsl(346 55% '+(15+L*31)+'%)';
    }else{
    const g=c.createLinearGradient(...edges);
    for(const [offset,light] of [[0,18],[.055,5],[.30,1],[.63,9],[.95,-3],[1,15]])
      g.addColorStop(offset,'hsl(346 55% '+(13+L*31+light)+'%)');
    c.fillStyle=c.strokeStyle=g;}c.lineWidth=1;
    c.beginPath();c.moveTo(prev[0],prev[1]);c.lineTo(...edges.slice(0,2));c.lineTo(...edges.slice(2));c.lineTo(prev[2],prev[3]);c.closePath();c.fill();c.stroke();
   }
   prev=edges;
  }
 };
}
