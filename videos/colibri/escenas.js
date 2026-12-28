function escena(t){
  const k=SC(t), p=PR(k,t);
  if(k<=1 || k<10){
    day(t);
    cam(1.02+.05*p,540,900,()=>{ glow(540,830,340,'255,220,120',.55); bird(540+Math.sin(t*4)*36,820,1.25,t,{c:'#3f9c7a',d:'#2c7a5e',fly:1}); heart(540,470,.55+0.07*Math.sin(t*14),'#e8283c'); });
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
