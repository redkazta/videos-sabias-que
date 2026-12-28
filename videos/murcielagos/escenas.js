function escena(t){
  const k=SC(t), p=PR(k,t);
  if(k<=1 || k<10){
    sky(t,'#050718','#1a1640');
    cam(1.02+.05*p,540,900,()=>{ motes(t,30,'#bfeaff',.3); moth(540,780,1.6,t*3,.4+.4*Math.sin(t*6)); });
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
