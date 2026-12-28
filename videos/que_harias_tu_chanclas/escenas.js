// POV cómico. Las chanclas son taxis y cobran en calcetines.
function ctPol(p,c,b=null,w=4){
  g.beginPath();g.moveTo(...p[0]);for(const q of p.slice(1))g.lineTo(...q);
  g.closePath();g.fillStyle=c;g.fill();if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
}
function ctCiudad(t,viaje){
  grad('#75cce8','#f5cf9c');
  glow(800,380,450,'255,235,164',.6);
  ell(800,380,60,60,'#ffebac');
  const v=540;
  for(let i=0;i<8;i++){
    const x=i*155-55,h=120+rnd(i+20)*210;
    rr(x,750-h,145,h,4,['#e29578','#ad9cc0','#e7ad78'][i%3]);
    for(let j=0;j<3;j++)for(let k=0;k<3;k++)
      rr(x+17+j*39,765-h+k*48,22,28,3,'#f9dfad');
  }
  ctPol([[0,750],[1080,750],[1200,1920],[-100,1920]],'#6c7987');
  ctPol([[0,700],[v,750],[190,1920],[-100,1920]],'#e2b794');
  ctPol([[v,750],[1080,700],[1200,1920],[890,1920]],'#dfb08d');
  for(let i=0;i<10;i++){
    const q=((i/10+viaje*.16)%1),y=750+q*q*1200;
    line(0,y,1080,y,3,'rgba(70,76,90,.23)');
  }
  for(let i=-4;i<=4;i++)line(v,750,540+i*220,1920,3,'rgba(209,203,187,.24)');
  for(let i=0;i<5;i++){
    const z=(i+1)/5,x=540-540*z*z,y=710-170*z*z;
    rr(x-52,y,85,170+140*z,5,'#d7806c','#895a57',5);
    rr(x-37,y+40,52,65,4,'#8dc6ce');
    ctPol([[1080-x-30,y-10],[1150-x,y+10],[1150-x,y+230],[1080-x-30,y+200]],'#b686aa','#805d83',4);
  }
}
function ctPlaya(t,marea){
  grad('#70cbea','#ffe0a3');
  glow(785,380,430,'255,230,140',.7);ell(785,380,62,62,'#ffe9a2');
  rr(0,710,1080,540,0,'#39b8c5');
  for(let i=0;i<13;i++){
    const y=725+i*35,x=(rnd(i+2)*1250+t*22)%1250-90;
    line(x,y,x+50+i*4,y,3,'rgba(226,255,245,.58)');
  }
  const y=1030-marea*85;
  ctPol([[0,y],[180,y-20],[350,y+18],[530,y-15],[760,y+24],[1080,y-10],[1200,1920],[-100,1920]],'#eac68d');
  g.beginPath();g.moveTo(0,y);
  for(let i=0;i<=12;i++)g.lineTo(i*90,y+Math.sin(i*1.5+t*2)*13);
  g.strokeStyle='#ddfff0';g.lineWidth=17;g.stroke();
  for(let i=0;i<40;i++){
    const x=rnd(i+15)*1080,yy=y+60+rnd(i+83)*(1750-y);
    ell(x,yy,3+rnd(i)*5,2,'rgba(157,112,73,.28)');
  }
  for(const x of [45,1035]){
    line(x,1040,x-20,760,17,'#986a4c');
    for(let j=0;j<5;j++){
      const a=j*1.25;
      line(x-20,760,x-20+Math.cos(a)*88,760+Math.sin(a)*42,16,'#50a77a');
    }
  }
}
function ctTaxi(x,y,s,t,luz){
  g.save();g.translate(x,y);g.scale(s,s);
  ell(0,95,100,22,'rgba(38,46,69,.28)');
  rr(-95,-155,190,310,82,'#eaa938','#95652d',7);
  rr(-80,-140,160,276,65,'#ffd56c','#d39636',4);
  for(let i=0;i<6;i++){
    const yy=-95+i*37;
    line(-58,yy,58,yy,3,'rgba(180,116,37,.25)');
  }
  // Faros y parrilla de taxi de la propia sandalia.
  for(const xx of [-46,46]){
    if(luz)glow(xx,-110,70,'255,235,146',.55);
    ell(xx,-110,23,16,'#fff1a8');ell(xx,-110,14,9,'#fff9d8');
  }
  rr(-28,-90,56,14,7,'#6c5942');
  g.beginPath();g.moveTo(-71,5);g.quadraticCurveTo(0,-50,71,5);
  g.lineTo(65,37);g.quadraticCurveTo(0,-8,-65,37);g.closePath();
  g.fillStyle='#ef735c';g.fill();g.strokeStyle='#a64b40';g.lineWidth=6;g.stroke();
  rr(-28,78,56,34,8,'#3a5266','#263e50',4);
  txt('TAXI',0,95,17,'#f7e6b2','900');g.restore();
}
function ctPie(x,y,s,t,calcetin){
  g.save();g.translate(x,y);g.scale(s,s);
  ctPol([[-53,105],[52,105],[135,590],[-38,590]],'#48637c','#314b62',6);
  g.beginPath();g.moveTo(-56,120);g.lineTo(-63,-12);
  g.quadraticCurveTo(-72,-85,-25,-100);
  g.quadraticCurveTo(0,-122,34,-99);
  g.quadraticCurveTo(66,-84,63,-32);g.lineTo(50,123);g.closePath();
  g.fillStyle=calcetin?'#f4eee0':'#c98862';g.fill();
  g.strokeStyle=calcetin?'#b7b3a9':'#8d5941';g.lineWidth=5;g.stroke();
  if(calcetin){
    for(let i=0;i<3;i++)line(-49,48+i*20,48,48+i*20,6,'#e77374');
  }else for(let i=0;i<4;i++)ell(-37+i*22,-78+Math.abs(i-1)*4,10,14,'#e4a47a');
  g.restore();
}
function ctCalcetin(x,y,s,a){
  g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);
  ctPol([[-28,-80],[28,-80],[29,25],[74,40],[80,66],[55,82],[-27,65]],'#f3eadd','#b4a79b',5);
  for(let i=0;i<3;i++)line(-23,-63+i*15,23,-63+i*15,5,'#e8796e');
  g.restore();
}
function escena(t){
  const k=SC(t),p=PR(k,t);
  const beach=k>=6, moving=k===4||k===5||k===6;
  const z=k===4?p:k===5?1+p:k===6?2:0;
  g.save();g.translate(540+Math.sin(t*4)*3*(moving?1:0),960);
  g.scale(1.02,1.02);g.translate(-540,-960);
  if(beach)ctPlaya(t,k>=12?.7+.3*Math.sin(t*3):.1);
  else ctCiudad(t,z);
  g.restore();
  if(k>=5&&k<=6){
    for(let i=0;i<14;i++){
      const x=540+(rnd(i+30)-.5)*1000,y=780+rnd(i+70)*480;
      line(x,y,x+(x-540)*.16,y+40,4,'rgba(255,240,180,.7)');
    }
  }
  const a=moving?Math.sin(t*14)*12:Math.sin(t*2)*3;
  const leftSock=k<8,rightSock=true;
  if(k<13){
    ctTaxi(260,1150+a,1,t,k>=2&&k<=6);
    ctTaxi(815,1150-a,1,t,k>=2&&k<=6);
  }else{
    const q=k===13?p:1,sc=mix(.85,.22,q);
    ctTaxi(mix(260,400,q),mix(1150,810,q),sc,t,true);
    ctTaxi(mix(815,680,q),mix(1150,810,q),sc,t,true);
  }
  ctPie(260,1190+a,1,t,leftSock);
  ctPie(815,1190-a,1,t,rightSock);
  // La correa queda delante del pie.
  if(k<13)for(const[x,y]of[[260,1200+a],[815,1200-a]]){
    g.beginPath();g.moveTo(x-72,y);g.quadraticCurveTo(x,y-63,x+72,y);
    g.lineWidth=24;g.strokeStyle='#ef775e';g.lineCap='round';g.stroke();
    g.lineWidth=5;g.strokeStyle='#ffb28d';g.stroke();
  }
  if(k===3)pill('¡SUBA, JOVEN!',C0(k),t);
  if(k===5)chip('1 PASO = 1 CUADRA',540,420,'#405773','#fff1b5',C0(k),t,34);
  if(k===7||k===11){
    rr(350,520,380,100,24,'#3b5268','#ffd17c',5);
    txt(k===7?'PASAJE · 1 CALCETÍN':'VUELTA · 1 CALCETÍN',540,570,30,'#ffe9aa','900');
  }
  if(k===8||k===9||k===10||k===11||k===12){
    const yy=k===8?mix(1340,850,p):850+Math.sin(t*4)*7;
    ctCalcetin(k===9?240:500,yy,.95,k===9?-.4:.2);
    if(k===9)line(180,960,220,1110,7,'#82654b');
  }
  if(k>=14)pill(k===14?'¿PAGAS O CAMINAS?':'COMENTA TU DECISIÓN',C0(k),t);
  g.globalAlpha=1;
}
function finalAnimado(d,L){
  ctPlaya(d,.8);ctTaxi(400,810,.22,d,true);ctTaxi(680,810,.22,d,true);
  ctPie(260,1190,1,d,false);ctPie(815,1190,1,d,true);
  rr(140,420,800,175,28,'#405773','#ffd17c',5);
  txt('¿PAGAS O CAMINAS?',540,480,48,'#fff0b7','900');
  txt('COMENTA TU DECISIÓN',540,545,32,'#fff','800');
  const f=ss(L-.35,L,d);if(f){g.fillStyle='rgba(33,49,68,'+f+')';g.fillRect(0,0,1080,1920)}
}
