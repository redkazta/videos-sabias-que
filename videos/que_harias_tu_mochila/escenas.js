// POV de comedia escolar. La mochila se gradúa y califica a su dueño.
function moPol(p,c,b=null,w=4){
  g.beginPath();g.moveTo(...p[0]);for(const q of p.slice(1))g.lineTo(...q);
  g.closePath();g.fillStyle=c;g.fill();if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
}
function moSalon(t){
  grad('#e5e8be','#b7c8c1');
  rr(0,225,1080,735,0,'#e0d9ab');
  rr(178,300,724,370,20,'#527b6b','#8e6745',13);
  for(let i=0;i<4;i++)line(230,388+i*52,510+rnd(i+30)*300,388+i*52,4,'rgba(230,244,208,.42)');
  for(const x of [0,955]){
    rr(x,260,125,440,12,'#7298ac','#527b92',5);
    rr(x+11,278,103,407,7,'#a8dce4');
    line(x+62,278,x+62,685,7,'#7298ac');
  }
  for(let i=0;i<3;i++){
    const x=65+i*335;
    rr(x,785,235,66,20,'#b88761','#835c43',5);
    rr(x+25,720,180,80,19,'#7e9ca3','#537780',5);
  }
  moPol([[0,1050],[1080,1050],[1200,1920],[-120,1920]],'#c08b5e','#845b42',7);
  for(let i=0;i<9;i++)line(0,1080+i*90,1080,1094+i*90,'rgba(112,72,45,.2)');
}
function moSilla(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  line(-88,40,-105,290,19,'#5b7182');line(88,40,105,290,19,'#5b7182');
  rr(-110,-150,220,180,28,'#88a7a7','#57757d',7);
  moPol([[-110,15],[110,15],[143,90],[-143,90]],'#a4bfb8','#57757d',7);
  g.restore();
}
function moBirrete(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  rr(-83,-7,166,58,16,'#413b65','#292543',5);
  moPol([[-138,-12],[0,-61],[138,-12],[0,36]],'#4e4779','#30294e',6);
  line(0,-10,92,4,5,'#f0bd57');line(92,4,96,65,5,'#f0bd57');
  ell(96,69,10,15,'#efb64d');g.restore();
}
function moBolsa(x,y,s,t,cap=true){
  g.save();g.translate(x,y+Math.sin(t*3)*3*s);g.scale(s,s);
  // Correas y asa detrás de la mochila.
  rr(-147,-82,45,218,21,'#a14e55','#783b4d',5);
  rr(102,-82,45,218,21,'#a14e55','#783b4d',5);
  rr(-58,-159,116,56,23,'#bb6265','#773c4b',5);
  rr(-126,-126,252,293,65,'#dd7470','#8e4550',8);
  rr(-109,-108,218,253,51,'#ed9280','#c15c61',5);
  rr(-92,28,184,104,27,'#cb6869','#944756',5);
  line(-71,48,71,48,5,'#843f4d');ell(62,53,7,12,'#f2cb72');
  for(const a of [-1,1]){
    ell(a*42,-40,25,32,'#fff3d9');ell(a*40,-38,11,17,'#40394a');
  }
  g.beginPath();g.moveTo(-28,-1);g.quadraticCurveTo(0,22,28,-1);
  g.strokeStyle='#803f4f';g.lineWidth=7;g.lineCap='round';g.stroke();
  if(cap)moBirrete(0,-128,1);
  g.restore();
}
function moDiploma(x,y,s,firmado=false){
  g.save();g.translate(x,y);g.rotate(-.13);g.scale(s,s);
  rr(-170,-100,340,200,12,'#fff0cb','#c59e65',6);
  rr(-156,-86,312,172,8,null,'#d4b67d',3);
  txt('DIPLOMA',0,-43,38,'#68543f','900');
  txt(firmado?'FIRMAR':'MOCHILA',0,7,26,'#745a45','800');
  line(-105,55,70,55,3,'#ad8d60');
  ell(112,51,22,22,'#e39a4b');g.restore();
}
function moLaptop(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  rr(-142,-155,284,178,14,'#596a88','#34465e',6);
  rr(-125,-138,250,140,7,'#bbdfe0');
  txt('NOTA',0,-100,30,'#355b6d','800');txt('0 / 10',0,-41,48,'#c45858','900');
  moPol([[-142,23],[142,23],[176,84],[-176,84]],'#8796aa','#465a73',5);
  for(let i=0;i<5;i++)line(-115+i*55,34,-125+i*60,62,5,'#596a88');
  g.restore();
}
function moManos(x,y,s,papel=false){
  g.save();g.translate(x,y);g.scale(s,s);
  moPol([[-65,97],[52,76],[230,530],[-25,540]],'#6488a1','#385d75',7);
  g.beginPath();g.moveTo(-60,105);g.quadraticCurveTo(-79,40,-45,-10);
  g.lineTo(-8,-53);g.quadraticCurveTo(10,-72,24,-51);
  g.lineTo(8,-14);g.lineTo(41,-40);g.quadraticCurveTo(62,-46,70,-19);
  g.lineTo(45,39);g.lineTo(55,88);g.closePath();
  g.fillStyle='#cb916b';g.fill();g.strokeStyle='#875a47';g.lineWidth=5;g.stroke();
  if(papel)line(-8,-50,40,-97,9,'#d69642');
  g.restore();
}
function escena(t){
  const k=SC(t),p=PR(k,t);
  moSalon(t);
  moSilla(790,940,.9);
  const silla=k>=6,cap=k>=2;
  if(k===0){
    moBolsa(580,900,1.1,t,true);
  }else if(k<6){
    moBolsa(k===5?mix(210,700,p):205,k===5?mix(1130,865,p):1130,.65,t,cap);
  }else{
    moBolsa(650,835,1.02,t,cap);
  }
  if(k===3||k===4)moDiploma(490,915,.78);
  if(k===4){
    // Aplauso de la maestra como manos al fondo.
    for(const x of [345,405])ell(x+Math.sin(t*15)*7,690,15,27,'#cc946f',-.3);
  }
  if(k>=7&&k<=8){
    for(let i=0;i<4;i++){
      g.save();g.translate(240+i*115,1050-i*26);g.rotate(-.3+i*.15);
      rr(-76,-95,152,190,6,'#fff2d8','#c9ad83',4);
      for(let j=0;j<4;j++)line(-54,-51+j*28,51,-51+j*28,3,'#a4b8b5');
      g.restore();
    }
    moManos(820,1190,1);
  }
  if(k===8){
    // Las correas se acercan a la mirada.
    for(const x of [0,1080])line(x,900,x<500?230:850,1300,35,'#bb6265');
  }
  if(k>=9&&k<=11)moLaptop(480,1000,k===9?.7+.3*p:1);
  if(k===12||k===13){
    moDiploma(480,1040,1.12,true);
    if(k===13){
      line(295,1030,630,1060,11,'#c95354');
      txt('TU NOMBRE',475,1045,25,'#954944','900');
    }
    moManos(810,1210,1,true);
  }
  if(k<=2)moManos(780,1200,1);
  if(k===2)pill('¡SE GRADÚA!',C0(k),t);
  if(k===6)chip('ASIENTO OCUPADO',540,395,'#6d4b72','#ffebad',C0(k),t,34);
  if(k>=14)pill(k===14?'¿LE QUITAS EL BIRRETE?':'COMENTA TU DECISIÓN',C0(k),t);
  g.globalAlpha=1;
}
function finalAnimado(d,L){
  moSalon(d);moSilla(790,940,.9);moBolsa(600,875,1.15,d,true);
  moDiploma(420,1120,.9);
  rr(140,405,800,175,28,'#654b74','#f4ce80',5);
  txt('¿LE QUITAS EL BIRRETE?',540,465,43,'#fff0c3','900');
  txt('COMENTA TU DECISIÓN',540,535,32,'#fff','800');
  const f=ss(L-.35,L,d);if(f){g.fillStyle='rgba(47,39,65,'+f+')';g.fillRect(0,0,1080,1920)}
}
