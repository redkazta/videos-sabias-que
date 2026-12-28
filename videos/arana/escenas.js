function escena(t){
  const k=SC(t), p=PR(k,t);
  if(k<=1 || k<10){
    noche(t,'#0a0718','#2a1a45');
    cam(1.02+.05*p,540,900,()=>{ for(let i=0;i<6;i++)for(let j=0;j<6;j++)line(340+i*80,500+j*60,340+i*80,560+j*60,2,'rgba(220,230,255,.4)'); for(let i=0;i<6;i++)for(let j=0;j<6;j++)line(340+i*80,500+j*60,420+i*80,500+j*60,2,'rgba(220,230,255,.4)'); heart(540,760,.7+0.05*Math.sin(t*8),'#e8283c'); });
    if(k<=1) pill(CFG.gancho,-1,t);
  }
  else if(k<14){
    noche(t,'#150a1f','#2e132a');
    cam(1.03+.05*p,540,980,()=>{ guy({m:mix(-.3,-.7,p),worry:1.1,lit:.45}); });
    if(k==10) hit(t,C0(10));
  }
  else {
    noche(t,'#1a0a18','#4a1a2e');
    cam(1.04+.07*p,540,960,()=>{ guy({m:-.8,worry:1.2,lit:.45}); });
    fadeOut(t);
  }
}
