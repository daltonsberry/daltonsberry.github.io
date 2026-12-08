/* Background node network. The cursor joins the network: nearby nodes link to it and ease aside. */
(()=>{
const c=document.createElement("canvas");c.id="bgfx";c.setAttribute("aria-hidden","true");document.body.prepend(c);
const x=c.getContext("2d");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
const COL=["126,231,135","121,192,255"];
const M={x:-9999,y:-9999,on:false,a:0};
let W,H,N=[],raf=0;
const init=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  const n=Math.round(Math.min(70,Math.max(24,W*H/22000)));let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
  N=Array.from({length:n},()=>({x:r()*W,y:r()*H,vx:(r()-.5)*.18,vy:(r()-.5)*.18,c:COL[r()<.5?0:1],r:1+r()*1.6,ox:0,oy:0}))};
const R=200,PUSH=30,L=140;
const frame=()=>{
  x.clearRect(0,0,W,H);
  M.a+=((M.on?1:0)-M.a)*.08;
  for(const a of N){
    if(!still){a.x+=a.vx;a.y+=a.vy;if(a.x<-20)a.x=W+20;if(a.x>W+20)a.x=-20;if(a.y<-20)a.y=H+20;if(a.y>H+20)a.y=-20}
    let tx=0,ty=0;
    if(M.a>.01){const dx=a.x-M.x,dy=a.y-M.y,d=Math.hypot(dx,dy);if(d<R&&d>.1){const f=(1-d/R)**2*PUSH*M.a;tx=dx/d*f;ty=dy/d*f}}
    a.ox+=(tx-a.ox)*.12;a.oy+=(ty-a.oy)*.12;a.px=a.x+a.ox;a.py=a.y+a.oy;
  }
  for(let i=0;i<N.length;i++){const a=N[i];
    for(let j=i+1;j<N.length;j++){const b=N[j],dx=a.px-b.px,dy=a.py-b.py,dd=dx*dx+dy*dy;if(dd<L*L){x.strokeStyle=`rgba(${a.c},${(1-Math.sqrt(dd)/L)*.22})`;x.lineWidth=1;x.beginPath();x.moveTo(a.px,a.py);x.lineTo(b.px,b.py);x.stroke()}}
    if(M.a>.01){const d=Math.hypot(a.px-M.x,a.py-M.y);if(d<R+40){x.strokeStyle=`rgba(${a.c},${(1-d/(R+40))*.9*M.a})`;x.beginPath();x.moveTo(a.px,a.py);x.lineTo(M.x,M.y);x.stroke()}}
    x.fillStyle=`rgba(${a.c},.55)`;x.beginPath();x.arc(a.px,a.py,a.r,0,6.283);x.fill()}
  if(M.a>.01){x.fillStyle=`rgba(126,231,135,${.8*M.a})`;x.beginPath();x.arc(M.x,M.y,2.4,0,6.283);x.fill()}
  if(!document.hidden&&(!still||M.a>.01))raf=requestAnimationFrame(frame)};
const kick=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)};
init();frame();
addEventListener("resize",()=>{init();kick()});
document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden)frame()});
if(!still){
  addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;M.x=e.clientX;M.y=e.clientY;M.on=true},{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>{M.on=false});
  addEventListener("blur",()=>{M.on=false});
}
})();
