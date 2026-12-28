// POV de aula. Los trazos de tinta se levantan y el borrador elimina materia.
function diPol(p,c,st=null,w=4){
  g.beginPath();g.moveTo(...p[0]);for(const a of p.slice(1))g.lineTo(...a);
  g.closePath();g.fillStyle=c;g.fill();if(st){g.strokeStyle=st;g.lineWidth=w;g.stroke()}
}
function diAula(t){
  grad('#d2e8e0','#b9c9bc');
  diPol([[0,0],[1080,0],[960,720],[120,720]],'#d3ded2');
  rr(160,340,760,355,20,'#467168','#88634b',15);
  for(let i=0;i<5;i++){
    line(210,410+i*44,550+rnd(i+20)*240,410+i*44,3,'rgba(235,245,217,.38)');
  }
  for(const x of [0,947]){
    rr(x,260,130,440,12,'#688fa5','#557288',6);
    rr(x+12,278,106,398,8,'#b3dfeb');
    line(x+65,280,x+65,670,8,'#688fa5');
  }
  for(let i=0;i<4;i++){
    const x=70+i*275;
    rr(x,747,210,100,25,'#719aa4','#5c7d88',5);
  }
  diPol([[-100,900],[1180,900],[1230,1920],[-150,1920]],'#b57d50','#82583d',8);
  for(let i=0;i<11;i++){
    const y=940+i*90;
    line(-30,y,1120,y+16,3,'rgba(91,55,35,.19)');
  }
}
function diCuaderno(t,temblor=0){
  g.save();g.translate(540+Math.sin(t*32)*temblor,1030);
  g.rotate(-.045+Math.sin(t*26)*temblor*.001);
  rr(-405,-170,810,410,18,'#446681','#29485c',8);
  rr(-393,-174,786,397,15,'#ded5bd','#a69e8b',4);
  rr(-386,-184,772,390,12,'#fff5dd','#c5b99c',4);
  for(let i=0;i<11;i++)line(-355,-145+i*31,356,-145+i*31,2,'#c8d8d4');
  line(-300,-165,-300,192,3,'#dc9f9b');
  for(let i=0;i<12;i++){
    const x=-340+i*61;
    g.beginPath();g.arc(x,-182,11,0,Math.PI*2);
    g.strokeStyle='#788592';g.lineWidth=5;g.stroke();
  }
  g.restore();
}
function diPuerta(q){
  g.save();g.translate(520,1004);g.rotate(-.045);
  g.strokeStyle='#314b79';g.lineWidth=8;
  g.strokeRect(-55,-110,110,160);
  g.fillStyle='#3e5276';g.fillRect(-48,-103,96,147);
  g.save();g.translate(-47,-101);g.scale(Math.max(.08,1-q*.9),1);
  rr(0,0,92,145,3,'#bc8058','#754e3b',5);
  ell(73,75,8,8,'#f4d38b');g.restore();
  if(q>0)glow(0,-25,105,'92,113,255',q*.35);
  g.restore();
}
function diLapiz(x,y,s,a){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
  diPol([[-10,-100],[10,-100],[10,70],[0,105],[-10,70]],'#efb341','#8c6134',4);
  diPol([[-10,70],[10,70],[0,105]],'#d5aa7b');
  diPol([[-4,93],[4,93],[0,105]],'#353d53');
  rr(-10,-117,20,22,5,'#d98188','#995d65',3);
  line(-8,-91,8,-91,6,'#8d9ba0');g.restore();
}
function diDragon(x,y,s,t){
  g.save();g.translate(x,y+Math.sin(t*4)*6);g.scale(s,s);
  // Cola enrollada y cuerpo dibujados con curvas de tinta.
  g.beginPath();g.moveTo(-30,8);
  g.bezierCurveTo(-140,5,-148,-80,-87,-90);
  g.bezierCurveTo(-112,-40,-70,-25,-12,-43);
  g.bezierCurveTo(40,-65,38,-113,63,-130);
  g.lineTo(98,-93);
  g.bezierCurveTo(63,-57,66,17,8,32);
  g.closePath();g.fillStyle='#4a438f';g.fill();g.strokeStyle='#272557';g.lineWidth=7;g.stroke();
  for(let i=0;i<5;i++){
    const xx=-65+i*25,yy=-28-i*15;
    diPol([[xx,yy],[xx-9,yy-32],[xx+18,yy-10]],'#9289d8','#38316b',3);
  }
  ell(77,-120,53,39,'#6256ab',-.15);
  diPol([[52,-142],[43,-184],[70,-148]],'#a69cf1','#30265f',4);
  diPol([[78,-147],[88,-182],[101,-140]],'#a69cf1','#30265f',4);
  ell(94,-128,16,18,'#f7e6af');ell(99,-127,6,12,'#25234d');
  line(105,-100,127,-107,4,'#30265f');
  ell(126,-118,4,4,'#30265f');
  diPol([[9,9],[29,34],[51,32],[39,12]],'#6256ab','#30265f',4);
  g.restore();
}
function diMontana(q,plana=false){
  const y=1050,h=plana?105:105+q*260;
  g.save();g.translate(0,y);
  diPol([[270,0],[420,-h*.55],[505,-h*.30],[620,-h],[810,0]],'#6463a9','#34365e',6);
  diPol([[620,-h],[650,-h*.53],[810,0],[554,0]],'#444584','#34365e',4);
  diPol([[572,-h*.73],[620,-h],[673,-h*.72],[635,-h*.79],[613,-h*.69]],'#dce9e3');
  if(!plana)glow(620,-h,115,'156,143,255',.22);
  g.restore();
}
function diMano(x,y,s,borra=false){
  g.save();g.translate(x,y);g.scale(s,s);
  diPol([[-62,93],[53,71],[240,500],[25,530]],'#6286a8','#3b5874',7);
  g.beginPath();g.moveTo(-58,101);g.quadraticCurveTo(-79,40,-47,-5);
  g.lineTo(-12,-47);g.quadraticCurveTo(8,-66,21,-48);
  g.lineTo(6,-13);g.lineTo(41,-39);g.quadraticCurveTo(63,-43,69,-20);
  g.lineTo(42,45);g.lineTo(52,86);g.closePath();
  g.fillStyle='#cb916b';g.fill();g.strokeStyle='#875a47';g.lineWidth=5;g.stroke();
  if(borra){
    g.save();g.rotate(-.35);
    rr(-35,-66,98,46,10,'#e794a8','#9c5a74',4);g.restore();
  }
  g.restore();
}
function diBorrador(x,y,s){
  g.save();g.translate(x,y);g.rotate(-.3);g.scale(s,s);
  rr(-72,-37,144,74,12,'#e58ca6','#9a5674',5);
  rr(-25,-36,51,72,4,'#678ba8','#49637d',4);g.restore();
}
function diMiradaAbajo(q){
  // Vista de los propios pies y del asiento que se borra.
  rr(0,900,1080,1020,0,'#f9efd8');
  for(let i=0;i<15;i++)line(0,930+i*64,1080,930+i*64,3,'#c4d5d1');
  line(110,900,110,1920,4,'#d49c9b');
  g.save();g.globalAlpha=1-q;
  diPol([[220,1080],[860,1080],[1010,1440],[70,1440]],'#5f8391','#385b6b',12);
  line(150,1410,110,1730,25,'#415a70');
  line(930,1410,970,1730,25,'#415a70');g.restore();
  for(const x of [390,690]){
    diPol([[x-55,1920],[x+50,1920],[x+35,1390],[x-32,1390]],'#425875','#283b54',6);
    rr(x-45,1320,90,125,35,'#d6e3dc','#59717c',6);
    line(x-24,1360,x+24,1360,5,'#78909a');
  }
}
function escena(t){
  const k=SC(t),p=PR(k,t);
  const shake=k===8?Math.sin(t*36)*8:0;
  g.save();g.translate(540+shake,960);g.scale(1.025,1.025);g.translate(-540,-960);
  diAula(t);diCuaderno(t,k===8?8:0);
  if(k>=2&&k<=4)diPuerta(k===3?p:k===4?1:0);
  if(k===4||k===5||k===6||k===7||k===8||k===9){
    const s=k===4?mix(.2,1.15,p):k===5?1.15:.9;
    diDragon(k<6?540:780,k<6?960:820,s,t);
  }
  if(k===6)diMontana(p,true);
  if(k>=7&&k<=10)diMontana(k===7?p:1,false);
  if(k===11){
    g.save();g.globalAlpha=1-p;diMontana(1,false);g.restore();
    for(let i=0;i<18;i++)ell(300+rnd(i+40)*480,900+rnd(i+50)*140,4,4,'#9185c6');
  }
  if(k>=12){
    g.save();g.globalAlpha=k===12?p:1;
    rr(-30,1130,1140,720,6,'#fff5dd','#b7aa90',6);
    for(let i=0;i<12;i++)line(0,1180+i*51,1080,1180+i*51,3,'#c8d8d4');
    g.restore();
    if(k>=13){
      glow(540,1220,280,'255,238,194',.3);
      diPol([[185,1110],[320,1090],[325,1190],[190,1215]],'rgba(97,121,148,.23)','#8c9c9e',3);
    }
  }
  g.restore();
  if(k>=12)diMiradaAbajo(k===12?p:1);
  if(k<=3){
    const q=k===3?p:0;
    diMano(mix(800,570,q),mix(1140,1030,q),1.08);
    diLapiz(mix(790,550,q),mix(1080,975,q),1.2,-.65);
  }else if(k===5||k===6){
    if(k===6)diLapiz(770,850,1,-1.05);
    else{diMano(840,1190,1);diLapiz(mix(780,640,p),mix(1090,890,p),1.1,-.65)}
  }else if(k>=9&&k<=12){
    const q=k===10?p:k===11?1:0;
    diMano(mix(840,570,q),mix(1180,1020,q),1.06,true);
    diBorrador(mix(780,520,q),mix(1100,970,q),1);
  }
  if(k===2)pill('TINTA VIVA',C0(k),t);
  if(k===7||k===12)hit(t,C0(k));
  if(k===14||k===15)pill(k===14?'¿QUÉ DIBUJAS?':'COMENTA TU IDEA',C0(k),t);
  g.globalAlpha=1;
}
function finalAnimado(d,L){
  diAula(d);diCuaderno(d);diMano(800,1170,1);diLapiz(760,1090,1.1,-.6);
  rr(140,420,800,170,28,'#f5ebd5','#7264a9',5);
  txt('¿QUÉ DIBUJAS?',540,480,52,'#433b76','900');
  txt('COMENTA TU IDEA',540,548,34,'#665499','800');
  const f=ss(L-.35,L,d);if(f){g.fillStyle='rgba(38,31,62,'+f+')';g.fillRect(0,0,1080,1920)}
}
