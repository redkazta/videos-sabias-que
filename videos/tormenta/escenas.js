function escena(t){
  const k=SC(t), p=PR(k,t);
  if(k<=1 || k<10){
    sky(t,'#0a0a1a','#2a1a45',120);
    cam(1.02+.05*p,540,900,()=>{ rays(540,300,16,1400,t*.05,'#fff',.12); line(540,300,520+Math.sin(t*9)*20,1500,34,'#ffe066'); glow(540,760,380,'255,240,160',.5); });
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
