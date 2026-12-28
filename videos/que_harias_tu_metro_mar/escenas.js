// POV submarino. El boleto crea una burbuja respirable alrededor de la mirada.
function mePol(p,c,st=null,w=4){
  g.beginPath();g.moveTo(...p[0]);for(const a of p.slice(1))g.lineTo(...a);
  g.closePath();g.fillStyle=c;g.fill();if(st){g.strokeStyle=st;g.lineWidth=w;g.stroke()}
}
function meFish(x,y,s,t,c='#72d9c4'){
  g.save();g.translate(x,y+Math.sin(t*2)*8*s);g.scale(s,s);
  const q=Math.sin(t*6)*12;
  mePol([[60,0],[135,-55+q],[119,0],[136,52+q]],c,'#174d70',5);
  ell(0,0,78,37,c);ell(-13,15,54,17,'rgba(212,255,235,.55)');
  mePol([[-25,-32],[18,-62],[34,-28]],'#48a9c0');
  mePol([[2,1],[32,25],[-7,19]],'#438cb3');
  ell(-53,-8,10,10,'#effaff');ell(-56,-8,5,6,'#15314e');
  line(-70,9,-58,11,3,'#286681');g.restore();
}
function meWater(t){
  grad('#073454','#087a8e');
  glow(260,300,870,'87,236,232',.38);
  for(let i=0;i<8;i++){
    const x=60+i*160+Math.sin(t*.3+i)*20;
    mePol([[x,0],[x+45,0],[x+320,1300],[x+105,1300]],'rgba(131,245,226,.055)');
  }
  for(let i=0;i<55;i++){
    const x=rnd(i+2)*1080,y=(rnd(i+90)*1800-t*(12+rnd(i+44)*18)+100000)%1800;
    g.beginPath();g.arc(x,y,2+rnd(i+1)*6,0,Math.PI*2);
    g.strokeStyle='rgba(168,249,246,.38)';g.lineWidth=2;g.stroke();
  }
}
function meTrain(t,abierto,estacion=false){
  meWater(t);
  mePol([[0,0],[1080,0],[910,395],[170,395]],'#22364c');
  mePol([[0,0],[170,395],[170,1180],[0,1600]],'#294959');
  mePol([[1080,0],[910,395],[910,1180],[1080,1600]],'#304b61');
  mePol([[0,1600],[170,1180],[910,1180],[1080,1600],[1200,1920],[-120,1920]],'#263748');
  rr(145,365,790,830,40,'#36546a','#162f47',12);
  g.save();g.beginPath();g.roundRect(190,440,700,650,28);g.clip();
  meWater(t);
  if(abierto){
    meFish(255,850,.55,t,'#f3bd6b');
    meFish(780,610,.45,t+2,'#91dfcf');
  }
  g.restore();
  if(!abierto){
    rr(529,430,22,670,8,'#314d63','#567487',4);
    for(const x of [204,858])rr(x,725,17,105,7,'#9eb6ba');
  }else{
    rr(144,425,65,705,12,'#526f7b','#183d54',5);
    rr(871,425,65,705,12,'#526f7b','#183d54',5);
    line(211,1090,870,1090,13,'#b7d6cd');
  }
  rr(260,270,560,74,14,'#101f34','#4e8997',4);
  txt(estacion?'ESTACIÓN · 00':'LÍNEA  •  ?  •  ?',540,307,30,'#8cece0','800');
  for(let i=0;i<5;i++){
    line(540,1180,-250+i*400,1920,3,'rgba(130,187,186,.2)');
    line(0,1250+i*i*21,1080,1250+i*i*21,3,'rgba(130,187,186,.16)');
  }
  for(const x of [-20,940]){
    rr(x,1020,160,260,30,'#357f89','#173c54',8);
    rr(x-18,1220,190,85,22,'#4696a0','#1e5361',6);
  }
}
function meCoral(t){
  meWater(t);
  for(let i=0;i<16;i++){
    const x=rnd(i+25)*1180-50,y=1090+rnd(i+55)*260;
    const c=['#f3a080','#d96d8a','#e5b360','#75c6b1'][i%4];
    const h=55+rnd(i+18)*140;
    line(x,y,x-12,y-h,15,c);
    for(let j=0;j<3;j++){
      const yy=y-h*(.3+j*.22),d=j%2?-1:1;
      line(x-8,yy,x+d*(30+j*10),yy-35,11,c);
      ell(x+d*(30+j*10),yy-35,9,12,c);
    }
  }
  meFish(780,650,.45,t,'#ffd285');
  meFish(300,780,.3,t+2,'#9be0dc');
}
function meTicket(x,y,s,hora=false){
  g.save();g.translate(x,y);g.rotate(-.13);g.scale(s,s);
  rr(-140,-82,280,164,18,'#f9d58b','#986342',6);
  rr(-124,-66,248,132,12,'#f3e7bf','#c19460',3);
  line(-85,-65,-85,66,3,'#b88a58');
  txt(hora?'REGRESO':'ARRECIFE',20,-29,29,'#286273','900');
  txt(hora?'23:59':'BOLETO',20,26,38,'#24445a','900');
  g.restore();
}
function meHand(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  mePol([[-75,100],[60,77],[220,530],[-20,550]],'#324e69','#18334d',7);
  g.beginPath();g.moveTo(-67,110);g.quadraticCurveTo(-86,38,-50,-12);
  g.lineTo(-7,-62);g.quadraticCurveTo(15,-77,29,-59);
  g.lineTo(7,-21);g.lineTo(44,-44);g.quadraticCurveTo(70,-47,74,-24);
  g.lineTo(46,32);g.lineTo(64,87);g.closePath();
  g.fillStyle='#c98e70';g.fill();g.strokeStyle='#784f46';g.lineWidth=5;g.stroke();
  ell(15,-56,12,8,'#e7b393',-.6);g.restore();
}
function escena(t){
  const k=SC(t),p=PR(k,t),open=k>=5;
  g.save();g.translate(540,960);g.scale(1.02+.035*(k===9?p:0),1.02+.035*(k===9?p:0));
  g.translate(-540,-960+(k===9?-40*p:0));
  if(k>=9&&k<=10){
    meCoral(t);
    // Marco de la puerta visto desde el umbral.
    mePol([[0,0],[100,0],[155,1350],[0,1540]],'#31586b','#183c53',8);
    mePol([[1080,0],[1000,0],[945,1350],[1080,1540]],'#31586b','#183c53',8);
    line(150,1350,940,1350,16,'#91b7b6');
  }else if(k>=11){
    meCoral(t);
    g.save();g.translate(140,930);g.scale(1-.4*ss(0,1,p),1-.4*ss(0,1,p));
    rr(-130,-230,260,370,25,'#305669','#8aaeb7',7);
    rr(-93,-185,186,265,16,'#153e59');g.restore();
  }else{
    meTrain(t,open,k>=4);
    if(k<=2){
      const op=k<2?.72:.72*(1-p);
      g.save();g.globalAlpha=op;
      rr(190,440,700,650,28,'#353d59');
      for(let i=0;i<4;i++)line(220+i*155,490,300+i*155,1030,12,'#566079');
      g.restore();
    }
    if(k===3){
      g.save();g.beginPath();g.roundRect(190,440,700,650,28);g.clip();
      meFish(mix(100,850,p),740,2.1,t,'#769baf');g.restore();
    }
    if(k>=6&&k<=8){
      // Membrana transparente en el umbral.
      rr(220,450,640,635,28,'rgba(77,209,211,.11)','#7ad7d9',5);
      for(let i=0;i<5;i++)line(250+i*120,470,310+i*120,1050,2,'rgba(160,249,237,.24)');
    }
    if(k===7||k===8)meFish(mix(740,550,p),800,.75,t,'#f4c56a');
  }
  g.restore();
  if(k===3)pill('UN PEZ ENORME',C0(k),t);
  if(k===4||k===12){
    chip(k===4?'ESTACIÓN DESCONOCIDA':'HORA DE REGRESO',540,395,'#15384d','#aaf5e6',C0(k),t,35);
  }
  if(k===7||k===8||k>=12){
    const q=k===7?0:k===8?p:1;
    meHand(820,1180,1.15);
    meTicket(mix(570,680,q),mix(890,1030,q),.8,k>=12);
  }else if(k>=9){
    glow(540,900,500,'87,221,213',.16);
  }
  if(k===8||k===9){
    g.save();g.globalAlpha=.18+.08*Math.sin(t*4);
    g.beginPath();g.ellipse(540,910,445,570,0,0,Math.PI*2);
    g.strokeStyle='#a4fff0';g.lineWidth=12;g.stroke();g.restore();
  }
  if(k===14||k===15)pill(k===14?'¿REGRESAS O EXPLORAS?':'COMENTA TU DECISIÓN',C0(k),t);
  vineta();g.globalAlpha=1;
}
function finalAnimado(d,L){
  meCoral(d);meHand(820,1180,1.15);meTicket(680,1030,.8,true);
  rr(140,420,800,170,28,'#15384d','#8de6d4',5);
  txt('¿REGRESAS O EXPLORAS?',540,480,49,'#e1fff3','900');
  txt('COMENTA TU DECISIÓN',540,545,32,'#ffd78d','800');
  vineta();const f=ss(L-.35,L,d);if(f){g.fillStyle='rgba(3,25,43,'+f+')';g.fillRect(0,0,1080,1920)}
}
