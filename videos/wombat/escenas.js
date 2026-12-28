// Wombat: secciones anatómicas estilizadas, no una reconstrucción clínica.
function wombat(x,y,s,t){
 at(x,y+Math.sin(t*1.5)*5,s,()=>{
  ell(0,0,218,145,'#8c6a57','#2b2d35',10);
  ell(-145,-38,113,102,'#9e7964','#2b2d35',9);
  ell(-190,-130,43,61,'#8c6a57','#2b2d35',8);
  ell(-105,-132,42,59,'#8c6a57','#2b2d35',8);
  ell(-190,-130,21,34,'#d18e84');ell(-105,-132,20,32,'#d18e84');
  ell(-184,-49,14,15,'#fff');ell(-181,-48,7,9,'#141b25');
  ell(-235,-18,24,18,'#33313b');
  for(const xx of[-130,-5,145])line(xx,100,xx-8,158,30,'#765747');
  ell(140,-25,30,22,'#705345');
 });
}
function cube(x,y,s,t,c='#d8a574'){
 at(x,y+Math.sin(t*2)*5,s,()=>{
  poly([[-68,-34],[0,-72],[68,-35],[0,4]],c,'#503c36',8);
  poly([[-68,-34],[0,4],[0,82],[-68,44]],'#b77e5c','#503c36',8);
  poly([[0,4],[68,-35],[68,43],[0,82]],'#8d604d','#503c36',8);
 });
}
function gut(x,y,s,t,highlight=0){
 at(x,y,s,()=>{
  g.save();g.lineCap='round';g.lineJoin='round';
  g.beginPath();g.moveTo(-210,-130);g.bezierCurveTo(-320,-120,-320,110,-205,110);
  g.bezierCurveTo(-90,110,-110,-80,0,-80);g.bezierCurveTo(100,-80,80,110,200,100);
  g.strokeStyle='#784851';g.lineWidth=62;g.stroke();
  g.beginPath();g.moveTo(-210,-130);g.bezierCurveTo(-320,-120,-320,110,-205,110);
  g.bezierCurveTo(-90,110,-110,-80,0,-80);g.bezierCurveTo(100,-80,80,110,200,100);
  g.strokeStyle='#dc9290';g.lineWidth=37;g.stroke();
  g.restore();
  for(let i=0;i<5;i++){const x=-235+i*100,y=120+Math.sin(t*2+i)*5;line(x,y-27,x,y+27,highlight===i?18:10,highlight===i?'#ffe18a':'#a96467')}
 });
}
function measure(x,y,s){
 at(x,y,s,()=>{
  line(-170,80,170,80,12,'#d6e5e8');for(let i=0;i<9;i++){const x=-150+i*38;line(x,80,x,80-(i%2?25:48),5,'#e8f2f4')}
  rr(-190,-100,380,145,22,'#1b3348','#9cc5cf',7);
  line(-130,-30,130,-30,7,'#ffe18a');line(-130,-30,-130,0,6,'#ffe18a');line(130,-30,130,0,6,'#ffe18a');
 });
}
function escena(t){
 const k=SC(t),p=PR(k,t);
 if(k===0){grad('#102233','#39736e');rays(540,900,14,1500,t*.025,'#e7e3c0',.08);wombat(480,1040,1.15,t);cube(790,1110,1.05,t);tag('HECES EN FORMA DE CUBO',540,350,'#fff0a8',M0(0)+.2,t,48)}
 else if(k===1){grad('#142438','#415b66');wombat(430,1030,.9,t);cube(780,1010,.8,t);line(690,1140,850,880,7,'#91d9d5');line(690,880,850,1140,7,'#91d9d5');tag('NO SE CORTA DESPUÉS',540,350,'#fff0a8',M0(1)+.2,t,48)}
 else if(k===2){grad('#102d3b','#37766d');wombat(360,1040,.8,t);gut(690,1000,.9,t,2);tag('SE FORMA ADENTRO',540,350,'#fff0a8',M0(2)+.2,t,48)}
 else if(k===3){grad('#10283a','#315c6b');gut(540,1010,1.05,t,4);const q=ss(M0(3)+.1,M0(3)+.8,t);cube(760+70*q,990,.62,t);tag('EL TRAMO FINAL',540,350,'#fff0a8',M0(3)+.2,t,48)}
 else if(k===4){grad('#14283a','#4a6967');gut(540,1000,1.05,t,2);tag('ZONAS CON RIGIDEZ DISTINTA',540,350,'#fff0a8',M0(4)+.2,t,46)}
 else if(k===5){grad('#162438','#4a6264');gut(540,1000,1.05,t,1);line(240,800,420,800,5,'#a8ecdc');line(660,800,840,800,5,'#ffe18a');tag('UNAS CEDEN MÁS',540,350,'#fff0a8',M0(5)+.2,t,48)}
 else if(k===6){grad('#10283a','#336d6b');gut(540,1000,1.05,t,Math.floor(p*4));cube(340+p*400,1000,.5,t);tag('CONTRACCIONES LENTAS',540,350,'#fff0a8',M0(6)+.2,t,46)}
 else if(k===7){grad('#172337','#3b6263');gut(540,1000,1.05,t,Math.min(4,Math.floor(p*5)));for(let i=0;i<4;i++)line(250+i*180,820,250+i*180,740,7,i%2?'#ffe18a':'#9de4d6');tag('AVANZAN DISTINTO',540,350,'#fff0a8',M0(7)+.2,t,48)}
 else if(k===8){grad('#18283c','#416461');gut(480,1000,.9,t,4);cube(770,950,.85,t);tag('CARAS Y ESQUINAS',540,350,'#fff0a8',M0(8)+.2,t,48)}
 else if(k===9){grad('#10263a','#345d68');gut(370,1010,.72,t,3);measure(740,1010,1.1);tag('MIDIERON EL TEJIDO',540,350,'#fff0a8',M0(9)+.2,t,48)}
 else if(k===10){grad('#112739','#366c68');gut(540,1000,1.03,t,Math.floor(p*4));rr(185,720,710,580,55,'rgba(10,33,47,.18)','#a2d7ce',7);tag('SIMULARON LAS CONTRACCIONES',540,350,'#fff0a8',M0(10)+.2,t,44)}
 else if(k===11){grad('#14283b','#476765');gut(440,1000,.88,t,4);cube(760,970,.83,t);measure(760,1250,.65);tag('EL MODELO FORMÓ ESQUINAS',540,350,'#fff0a8',M0(11)+.2,t,44)}
 else{grad('#132537','#3a5d65');wombat(380,1030,.95,t);cube(720,1020,.72,t);ell(850,780,58,58,'rgba(255,225,138,.12)','#ffe18a',5);tag('EL ORIGEN EVOLUTIVO SIGUE ABIERTO',540,350,'#fff0a8',M0(12)+.2,t,42);fadeOut(t)}
 g.globalAlpha=1;
}
