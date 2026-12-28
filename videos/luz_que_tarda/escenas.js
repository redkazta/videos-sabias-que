// La luz que tarda. Diagrama ilustrativo, sin escala.
// Fuentes del dato: NASA, Time Travel: Observing Cosmic History
// https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/time-travel-observing-cosmic-history/
// ESA, Travelling back in time
// https://www.esa.int/ga/articles/about-us/directorates/science/planck/travelling-back-in-time

function luzSol(x,y,r,t) {
  glow(x,y,r*2.8,'255,161,65',.6);
  g.save();g.translate(x,y);
  for(let i=0;i<36;i++){
    const a=i*Math.PI/18+t*.025;
    line(Math.cos(a)*r*1.08,Math.sin(a)*r*1.08,
      Math.cos(a)*r*(1.18+.14*rnd(i)),Math.sin(a)*r*(1.18+.14*rnd(i)),Math.max(2,r*.018),'#f7b75c');
  }
  const c=g.createRadialGradient(-r*.3,-r*.35,0,0,0,r);
  c.addColorStop(0,'#fff9ce');c.addColorStop(.6,'#ffc765');c.addColorStop(1,'#f27c38');
  ell(0,0,r,r,c);
  g.save();g.beginPath();g.arc(0,0,r,0,7);g.clip();
  for(let i=0;i<32;i++){
    const a=rnd(i+18)*6.283, d=Math.sqrt(rnd(i+54))*r;
    ell(Math.cos(a)*d,Math.sin(a)*d,r*(.035+.07*rnd(i+9)),r*.035,'rgba(239,111,47,.23)',a);
  }
  g.restore();g.restore();
}

function luzTrayecto(x1,y1,x2,y2,q,t,n=5) {
  g.save();
  g.setLineDash([14,14]);line(x1,y1,x2,y2,4,'rgba(255,220,150,.38)');g.setLineDash([]);
  for(let i=0;i<n;i++){
    const u=cl(q-(n-1-i)*.07);
    if(u<=0)continue;
    const x=mix(x1,x2,u),y=mix(y1,y2,u);
    glow(x,y,48,'255,205,100',.7);
    ell(x,y,9,9,'#fff2b3');
  }
  g.restore();
}

function luzReloj(x,y,r,q) {
  g.save();g.translate(x,y);
  ell(0,0,r+9,r+9,'#253856');ell(0,0,r,r,'#101b32');
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30-Math.PI/2, s=i%5? .92:.83;
    line(Math.cos(a)*r*s,Math.sin(a)*r*s,Math.cos(a)*r*.97,Math.sin(a)*r*.97,i%5?2:5,'#b8c8dd');
  }
  const a=q*Math.PI*2-Math.PI/2;
  line(0,0,Math.cos(a)*r*.71,Math.sin(a)*r*.71,7,'#ffd379');
  ell(0,0,9,9,'#fff1bc');g.restore();
}

function luzPersona(x,y,s,flip=1) {
  g.save();g.translate(x,y);g.scale(s*flip,s);
  ell(0,-125,48,56,'#20243c');
  g.beginPath();g.moveTo(-42,-82);g.quadraticCurveTo(-100,-52,-106,86);
  g.lineTo(-72,120);g.lineTo(-55,18);g.lineTo(-51,155);
  g.lineTo(-58,280);g.lineTo(-14,280);g.lineTo(0,139);
  g.lineTo(17,280);g.lineTo(60,280);g.lineTo(49,135);
  g.lineTo(52,16);g.lineTo(80,100);g.lineTo(108,84);
  g.quadraticCurveTo(97,-58,42,-82);g.closePath();
  g.fillStyle='#252940';g.fill();g.strokeStyle='#61708d';g.lineWidth=4;g.stroke();
  g.restore();
}

function escena(t) {
  const k=SC(t),p=PR(k,t),q=ss(0,1,p);
  // Each composition is keyed to a spoken segment.
  sky(t,'#080e24','#192b4a',125);
  if(k===0){
    cam(1.02+.04*q,540,960,()=>{
      luzSol(790,690,95,t);earth(270,1150,125,t);
      luzTrayecto(700,755,365,1065,q,t,4);
    });
    pill('LUZ DE LAS ESTRELLAS',C0(0),t);
  } else if(k===1){
    // Two views of the same source at different emission times.
    line(160,1010,920,1010,5,'#7085a5');
    for(let i=0;i<3;i++)ell(190+i*350,1010,10,10,'#c0d0e9');
    luzSol(280,745,78,t);luzSol(790,745,112,t);
    txt('ANTES',280,1130,48,'#ffdd91');txt('AHORA',790,1130,48,'#c5d9f6');
    line(315,930,755,930,4,'#ffc76d');
    ell(mix(315,755,q),930,12,12,'#fff0b1');
  } else if(k===2){
    luzSol(175,900,80,t);
    luzTrayecto(260,900,935,900,q,t,8);
    for(let i=0;i<4;i++)line(280,760+i*95,390,760+i*95,5,'rgba(255,213,134,.6)');
    txt('LUZ',540,1110,70,'#ffe2a2');
  } else if(k===3){
    luzSol(150,850,46,t);earth(915,850,48,t);
    line(210,850,856,850,3,'#7893b5');
    for(let i=0;i<11;i++)line(220+i*62,860,220+i*62,880+(i%5===0?22:0),3,'#9eb3cf');
    txt('DISTANCIA',540,1040,62,'#d3e4ff');
    cam(1+.025*q,540,960,()=>{});
  } else if(k===4){
    luzSol(350,830,190,t);earth(875,1050,75,t);
    luzTrayecto(535,900,806,1020,q,t,4);
    pill('DEL SOL A LA TIERRA',C0(k),t);
  } else if(k===5){
    luzReloj(540,865,220,q*8/60);
    txt('≈ 8 MIN',540,1170,77,'#ffda87','900');
    glow(540,865,340,'255,195,105',.12*q);
  } else if(k===6){
    earth(540,1080,175,t);
    luzSol(540,615,96,t);
    luzTrayecto(540,730,540,890,q,t,3);
    pill('LA LUZ LLEGA',C0(k),t);
  } else if(k===7){
    // The arriving light carries an earlier view of the Sun.
    rr(125,585,830,610,42,'#101b32','#587092',5);
    luzSol(540,835,155,t);
    luzReloj(800,1070,68,8/60);
    txt('HACE 8 MIN',540,1135,43,'#ffe1a0');
    glow(540,835,240,'255,176,73',.14*q);
  } else if(k===8){
    luzSol(790,690,95,t);
    earth(250,1130,105,t);
    luzTrayecto(705,760,340,1050,q,t,5);
    pill('OTRA ESTRELLA',C0(k),t);
  } else if(k===9){
    // A long path with repeated pulses represents years in transit.
    luzSol(155,845,58,t);
    earth(925,845,58,t);
    luzTrayecto(220,845,860,845,q,t,7);
    for(let i=0;i<4;i++){
      const x=265+i*180;
      line(x,940,x,975,4,'#7089ab');
    }
    txt('AÑOS DE VIAJE',540,1100,59,'#ffdb8d');
  } else if(k===10){
    earth(690,990,200,t);
    luzTrayecto(155,650,510,890,q,t,5);
    glow(510,890,120,'255,215,125',q*.7);
    pill('HASTA LA TIERRA',C0(k),t);
  } else if(k===11){
    for(const [x,y,r] of [[245,690,68],[800,760,85],[520,1130,55]]){
      luzSol(x,y,r,t);
      g.save();g.setLineDash([8,14]);line(x,y+r+20,540,920,3,'rgba(193,214,255,.38)');g.restore();
    }
    ell(540,920,22,22,'#b8dbff');
  } else if(k===12){
    // Three light signals arrive with different travel times.
    for(let i=0;i<3;i++){
      const y=640+i*240;
      rr(130,y-85,820,170,28,'rgba(14,25,48,.8)','#4d6688',3);
      luzSol(220,y,35,t);
      luzTrayecto(270,y,720,y,cl(q*1.35-i*.15),t,3);
      txt(['LUZ RECIENTE','LUZ ANTERIOR','LUZ MÁS ANTIGUA'][i],540,y+58,28,'#c6d8ef');
    }
  } else if(k===13){
    // The emotional turn begins here.
    grad('#11142b','#392744');
    ell(540,1270,800,95,'#222137');
    luzPersona(780,955,.84,-1);
    luzPersona(275,955,.95,1);
    hit(t,C0(k));
  } else if(k===14){
    grad('#11142b','#392744');
    ell(540,1270,800,95,'#222137');
    luzPersona(275,955,.95,1);
    luzTrayecto(715,865,360,865,q,t,4);
    glow(360,865,90,'255,201,116',q*.6);
  } else {
    grad('#11142b','#392744');
    ell(540,1270,800,95,'#222137');
    luzPersona(275,955,.95,1);
    glow(350,865,120,'255,201,116',.65+.15*Math.sin(t*5));
    ell(350,865,11,11,'#fff1ba');
    line(450,1120,790,1120,3,'rgba(202,172,161,.5)');
    fadeOut(t);
  }
  g.globalAlpha=1;
}
