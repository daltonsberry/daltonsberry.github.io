(()=>{const c=document.createElement("canvas");c.id="bgfx";c.setAttribute("aria-hidden","true");document.body.prepend(c);
const x=c.getContext("2d");
const still=matchMedia("(prefers-reduced-motion: reduce)").matches;
let W,H,N=[],raf=0;
const COL=["126,231,135","88,166,255"];
const init=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  const n=Math.round(Math.min(70,Math.max(24,W*H/22000)));let s=7;const r=()=>(s=s*16807%2147483647)/2147483647;
  N=Array.from({length:n},()=>({x:r()*W,y:r()*H,vx:(r()-.5)*.18,vy:(r()-.5)*.18,c:COL[r()<.5?0:1],r:1+r()*1.6}))};
const frame=()=>{x.clearRect(0,0,W,H);const L=140;
  for(let i=0;i<N.length;i++){const a=N[i];
    if(!still){a.x+=a.vx;a.y+=a.vy;if(a.x<-20)a.x=W+20;if(a.x>W+20)a.x=-20;if(a.y<-20)a.y=H+20;if(a.y>H+20)a.y=-20}
    for(let j=i+1;j<N.length;j++){const b=N[j],dx=a.x-b.x,dy=a.y-b.y,dd=dx*dx+dy*dy;if(dd<L*L){x.strokeStyle=`rgba(${a.c},${(1-Math.sqrt(dd)/L)*.22})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
    x.fillStyle=`rgba(${a.c},.55)`;x.beginPath();x.arc(a.x,a.y,a.r,0,6.283);x.fill()}
  if(!still&&!document.hidden)raf=requestAnimationFrame(frame)};
init();frame();
addEventListener("resize",()=>{cancelAnimationFrame(raf);init();frame()});
document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(raf);if(!document.hidden)frame()});
})();
