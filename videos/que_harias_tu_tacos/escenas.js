// Ficción original. Cámara desde los ojos del protagonista en todos los planos.
// La ciudad, el humo y los destellos quedan inmóviles durante cada pausa.
// La cámara y las manos siguen moviéndose. No hay planos externos del protagonista.

function tacoForma(pts, color, borde=null, grosor=3) {
  g.beginPath();g.moveTo(pts[0][0],pts[0][1]);
  for(const p of pts.slice(1))g.lineTo(p[0],p[1]);
  g.closePath();g.fillStyle=color;g.fill();
  if(borde){g.strokeStyle=borde;g.lineWidth=grosor;g.stroke()}
}

function tacoCielo(t) {
  grad('#11162e','#52303e');
  glow(175,590,520,'255,143,63',.38);
  glow(980,680,400,'68,148,211',.22);
  for(let i=0;i<65;i++){
    const x=rnd(i+300)*1080,y=rnd(i+420)*570;
    ell(x,y,1+rnd(i+30)*2,1+rnd(i+30)*2,'rgba(255,230,197,.52)');
  }
}

function tacoLampara(x,y,s) {
  g.save();g.translate(x,y);g.scale(s,s);
  glow(0,0,270,'255,176,79',.45);
  line(0,20,0,560,14,'#242331');
  line(-3,30,-3,540,3,'#6b5860');
  rr(-43,-35,86,70,12,'#272436','#86705e',5);
  rr(-31,-25,62,50,9,'#ffd18a');
  tacoForma([[-52,-35],[0,-65],[52,-35]],'#362a37');
  g.restore();
}

function tacoPuesto() {
  // Fachada en perspectiva y letrero propio del puesto.
  tacoForma([[-100,495],[367,610],[367,1055],[-100,1250]],'#53333a','#241d32',7);
  tacoForma([[0,740],[344,765],[344,972],[0,1100]],'#8c4934','#3d2630',6);
  tacoForma([[0,809],[340,821],[340,938],[0,1030]],'#312b36');
  // Trompo de pastor detrás del mostrador.
  g.save();g.translate(102,881);
  glow(0,0,115,'255,116,44',.42);
  line(0,-92,0,86,8,'#bdb1a2');
  for(let i=0;i<9;i++){
    const w=32+Math.sin(i/8*Math.PI)*28;
    ell(0,-65+i*15,w,13,i%2?'#aa492c':'#ce6434');
    line(-w*.65,-66+i*15,w*.35,-68+i*15,3,'#ed9861');
  }
  ell(0,-78,24,9,'#e8a243');g.restore();
  tacoForma([[-90,986],[348,924],[369,960],[-90,1061]],'#b86a3e','#492b34',5);
  tacoForma([[-90,1061],[369,960],[369,1035],[-90,1225]],'#653849','#382437',5);
  // Franjas del toldo.
  tacoForma([[-95,477],[382,601],[355,718],[-95,651]],'#d2884e','#3c2635',6);
  for(let i=0;i<12;i++){
    const x=-95+i*40, y=477+(x+95)*.26;
    tacoForma([[x,y],[x+21,y+5.5],[x+4,y+119],[x-16,y+116]],'#a8423d');
  }
  g.save();g.translate(156,599);g.rotate(.20);
  rr(-176,-47,352,94,14,'#532f35','#f0b66d',5);
  txt('DON JUAN',0,-7,43,'#ffe2a3','900');
  txt('TACOS AL PASTOR',0,29,20,'#ffbd81','800');g.restore();
}

function tacoCalle(w,desvio=0) {
  tacoCielo(w);
  const vx=620+desvio,vy=735;
  tacoForma([[0,vy],[1080,vy],[1320,1950],[-240,1950]],'#292839');
  tacoForma([[0,860],[vx,vy],[260,1920],[-100,1920]],'#55404a');
  tacoForma([[vx,vy],[1080,830],[1250,1920],[1020,1920]],'#443947');
  // Juntas de pavimento que convergen al fondo.
  for(let i=0;i<9;i++){
    const x=-480+i*255;
    line(vx,vy,x,1920,3,'rgba(173,135,132,.25)');
  }
  for(let i=1;i<8;i++){
    const y=vy+Math.pow(i/7,1.65)*1100;
    line(0,y,1080,y,3,'rgba(154,122,125,.19)');
  }
  // Edificios de fondo y ventanas iluminadas.
  for(let i=0;i<5;i++){
    const x=360+i*92,top=590-rnd(i+75)*115;
    rr(x,top,88,180+(735-top),3,i%2?'#302c40':'#383148');
    for(let j=0;j<3;j++)for(let k=0;k<2;k++){
      if(rnd(i*9+j*2+k+50)>.28)
        rr(x+13+k*36,top+24+j*42,18,22,3,'#ab7558');
    }
  }
  tacoForma([[845,455],[1110,330],[1110,1030],[845,845]],'#343045','#26243a',6);
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const x=873+j*72,y=505+i*97-j*32;
    tacoForma([[x,y],[x+38,y-17],[x+38,y+34],[x,y+48]],(i+j)%3?'#645269':'#e9a46d','#27283a',4);
  }
  tacoPuesto();
  tacoLampara(408,630,.42);
  tacoLampara(969,552,.66);
  // Reflejos en el suelo.
  for(let i=0;i<14;i++){
    const x=75+rnd(i+82)*950,y=840+rnd(i+97)*650;
    line(x,y,x+12+rnd(i+8)*35,y-3,2,'rgba(238,161,91,.16)');
  }
}

function tacoHumo(w) {
  g.save();g.lineCap='round';
  for(let i=0;i<7;i++){
    const x=85+i*24,y=819-i*8;
    const a=Math.sin(w*.9+i)*18;
    g.beginPath();g.moveTo(x,y);
    g.bezierCurveTo(x-35+a,y-46,x+45-a,y-94,x+12+a,y-153);
    g.strokeStyle='rgba(255,223,189,'+(.10+(i%3)*.025)+')';
    g.lineWidth=12+i*2;g.stroke();
  }
  g.restore();
}

function tacoPersonaLejana(x,y,s,tono) {
  // Figura anónima en silueta, sin detalles de armas.
  g.save();g.translate(x,y);g.scale(s,s);
  ell(0,-134,30,36,'#282638');
  g.beginPath();g.moveTo(-27,-100);
  g.quadraticCurveTo(-63,-90,-68,-12);g.lineTo(-52,38);
  g.lineTo(-34,9);g.lineTo(-43,101);g.lineTo(-20,101);
  g.lineTo(-2,28);g.lineTo(15,101);g.lineTo(40,101);
  g.lineTo(32,4);g.lineTo(51,27);g.lineTo(66,5);
  g.quadraticCurveTo(63,-80,27,-100);g.closePath();
  g.fillStyle=tono;g.fill();g.strokeStyle='#695367';g.lineWidth=4;g.stroke();
  line(-18,-94,0,-58,4,'#635365');line(18,-94,0,-58,4,'#635365');
  // Objetos oscuros apenas visibles a distancia, sin detalles.
  tacoForma([[45,3],[72,0],[81,13],[56,19]],'#171a2b','#554858',3);
  g.restore();
}

function tacoGrupo(q) {
  g.save();g.translate(0,0);
  const pts=[[700,831,.82],[810,835,1.0],[932,847,.88]];
  for(const[x,y,s]of pts){
    ell(x,y+108*s,55*s,12*s,'rgba(15,16,31,.5)');
    tacoPersonaLejana(x,y,s,'#272536');
  }
  g.restore();
}

function tacoBala(x,y,s,freeze) {
  g.save();g.translate(x,y);g.scale(s,s);
  if(freeze){
    glow(0,0,150,'92,218,255',.38);
    g.setLineDash([6,12]);
    g.beginPath();g.ellipse(0,0,89,45,0,0,Math.PI*2);
    g.strokeStyle='rgba(132,225,255,.7)';g.lineWidth=3;g.stroke();g.setLineDash([]);
  }
  const m=g.createLinearGradient(0,-22,0,22);
  m.addColorStop(0,'#f0f4ff');m.addColorStop(.42,'#a3b1c8');
  m.addColorStop(.65,'#718098');m.addColorStop(1,'#414b67');
  g.beginPath();g.moveTo(-62,0);g.quadraticCurveTo(-35,-23,-5,-23);
  g.lineTo(40,-23);g.quadraticCurveTo(52,0,40,23);
  g.lineTo(-5,23);g.quadraticCurveTo(-35,23,-62,0);
  g.fillStyle=m;g.fill();g.strokeStyle='#d5e8f2';g.lineWidth=3;g.stroke();
  line(27,-19,27,19,3,'#64758e');
  if(!freeze){
    for(let i=0;i<3;i++)line(57+i*20,-10+i*10,86+i*25,-10+i*10,3,'#ffc878');
  }
  g.restore();
}

function tacoPausa(x,y,q,t,opacidad=1) {
  if(opacidad<=0)return;
  g.save();g.translate(x,y);g.globalAlpha=opacidad;
  const r=110+q*440;
  glow(0,0,r*1.35,'97,173,255',.18);
  for(let j=0;j<3;j++){
    const a=r*(.67+j*.15);
    g.beginPath();g.ellipse(0,0,a,a*.56,0,0,Math.PI*2);
    g.strokeStyle=j===1?'rgba(255,203,118,.8)':'rgba(117,214,255,.65)';
    g.lineWidth=j===1?5:3;g.stroke();
  }
  for(let i=0;i<48;i++){
    const a=i*Math.PI/24;
    const r1=r*.82,r2=r*(i%4===0?.94:.87);
    line(Math.cos(a)*r1,Math.sin(a)*r1*.56,
         Math.cos(a)*r2,Math.sin(a)*r2*.56,i%4===0?4:2,'#9edcff');
  }
  for(let i=0;i<26;i++){
    const a=rnd(i+14)*Math.PI*2,d=r*(.9+rnd(i+78)*.35);
    ell(Math.cos(a)*d,Math.sin(a)*d*.65,3,3,'#ffe3a6');
  }
  g.restore();
}

function tacoTortilla(x,y,s,mordida=0,rot=0) {
  g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  if(mordida>0){
    // Borde irregular que deja visible el relleno después de cada mordida.
    const d=mordida>1?48:88;
    g.beginPath();g.moveTo(-210,-150);g.lineTo(d,-150);g.lineTo(d,-82);
    g.quadraticCurveTo(d-14,-57,d+17,-46);
    g.quadraticCurveTo(d+5,-20,d+37,-10);
    g.quadraticCurveTo(d+26,12,190,22);
    g.lineTo(210,160);g.lineTo(-210,160);g.closePath();g.clip();
  }
  // Tortilla doblada, borde tostado y relleno de pastor.
  g.beginPath();g.moveTo(-174,-8);
  g.bezierCurveTo(-144,100,80,139,170,5);
  g.quadraticCurveTo(90,-36,-10,-35);g.closePath();
  g.fillStyle='#e3a65d';g.fill();g.strokeStyle='#78432c';g.lineWidth=7;g.stroke();
  g.beginPath();g.moveTo(-168,-12);g.quadraticCurveTo(-95,-85,5,-64);
  g.quadraticCurveTo(110,-84,170,-3);g.quadraticCurveTo(20,54,-168,-12);
  g.fillStyle='#bf6a39';g.fill();
  for(let i=0;i<38;i++){
    const xx=-143+rnd(i+4)*285, yy=-43+rnd(i+82)*60;
    g.save();g.translate(xx,yy);g.rotate(rnd(i+71)*2);
    rr(-14,-10,28,20,5,i%3?'#a94125':'#d7632e','#70331f',2);g.restore();
  }
  for(let i=0;i<18;i++){
    const xx=-128+rnd(i+212)*253,yy=-51+rnd(i+239)*66;
    g.save();g.translate(xx,yy);g.rotate(rnd(i+90)*6);
    if(i%3===0)rr(-10,-8,20,16,4,'#f6b84d');
    else if(i%3===1)rr(-8,-6,16,12,3,'#f6e4c8');
    else{ell(0,0,15,6,'#458750',.5);ell(8,-4,9,4,'#68a15b',-.5)}
    g.restore();
  }
  g.beginPath();g.moveTo(-174,-8);g.quadraticCurveTo(-80,37,6,34);
  g.quadraticCurveTo(115,30,170,-3);g.bezierCurveTo(110,122,-81,139,-174,-8);
  g.fillStyle='#e9b76d';g.fill();g.strokeStyle='#9b6034';g.lineWidth=5;g.stroke();
  for(let i=0;i<23;i++){
    const xx=-105+rnd(i+14)*207,yy=43+rnd(i+45)*36;
    ell(xx,yy,4+rnd(i+3)*9,2+rnd(i+5)*4,'rgba(139,77,37,.48)',rnd(i+7));
  }
  g.restore();
}

function tacoCharola(x,y,s,cuatro=false) {
  g.save();g.translate(x,y);g.scale(s,s);
  tacoForma([[-255,-87],[212,-98],[285,120],[-207,139]],'#6b7584','#293443',7);
  tacoForma([[-238,-78],[198,-86],[258,101],[-194,116]],'#a6a6a3','#d0c4ae',4);
  tacoForma([[-220,-66],[186,-72],[230,84],[-182,98]],'#d4ba86');
  if(cuatro){
    for(const [xx,yy]of[[-108,-36],[93,-36],[-76,35],[126,35]])
      tacoTortilla(xx,yy,.37,0,-.08);
  }else{
    for(const [xx,yy]of[[-108,-36],[93,-36],[-33,38]])
      tacoTortilla(xx,yy,.39,0,-.08);
    ell(127,44,32,22,'#6e9c48',-.3);
    ell(127,41,25,15,'#a6c66d',-.3);
  }
  g.restore();
}

function tacoManoIzq(x,y,s) {
  g.save();g.translate(x,y);g.scale(s,s);
  tacoForma([[-350,590],[-195,570],[-64,130],[-168,95]],'#24354b','#111d30',6);
  tacoForma([[-168,95],[-64,130],[-47,93],[-151,57]],'#52718b');
  g.beginPath();g.moveTo(-145,75);g.quadraticCurveTo(-142,25,-105,4);
  g.lineTo(-64,-13);g.quadraticCurveTo(-39,-21,-32,-6);
  g.quadraticCurveTo(-25,10,-53,23);g.lineTo(-77,47);
  g.lineTo(-44,67);g.quadraticCurveTo(-20,83,-40,99);
  g.lineTo(-96,116);g.closePath();
  g.fillStyle='#b77550';g.fill();g.strokeStyle='#57392e';g.lineWidth=5;g.stroke();
  g.restore();
}

function tacoManoDer(x,y,s,rot=0) {
  g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);
  tacoForma([[105,121],[199,85],[440,512],[284,559]],'#25344b','#121e30',7);
  tacoForma([[105,121],[199,85],[217,123],[130,161]],'#59748a');
  g.beginPath();g.moveTo(117,119);
  g.quadraticCurveTo(82,113,40,82);g.lineTo(-24,45);
  g.quadraticCurveTo(-51,27,-37,8);g.quadraticCurveTo(-24,-3,0,12);
  g.lineTo(42,36);g.lineTo(11,4);
  g.quadraticCurveTo(-7,-18,9,-29);g.quadraticCurveTo(24,-37,43,-19);
  g.lineTo(83,13);g.quadraticCurveTo(123,36,154,83);g.lineTo(181,100);
  g.closePath();
  const c=g.createLinearGradient(-20,0,170,135);
  c.addColorStop(0,'#e3a479');c.addColorStop(.5,'#c6865d');c.addColorStop(1,'#9e5f43');
  g.fillStyle=c;g.fill();g.strokeStyle='#614034';g.lineWidth=5;g.stroke();
  ell(14,-17,12,7,'#efb694',.6);
  line(68,61,92,74,3,'#a7684b');
  g.restore();
}

function tacoVistaManos(t,q,mordida,cuatro,run=0,vista=-1) {
  const bob=run*Math.sin(t*13)*13;
  if(vista===3||vista===4){
    // Mirada hacia abajo al recibir la orden.
    tacoManoIzq(330,1120,1.45);
    tacoManoDer(730,1150,1.12,.17);
    tacoCharola(520,1055,1.32,true);
    return;
  }
  const tx=225-run*18,ty=1160+bob*.6;
  tacoManoIzq(tx,ty,1);
  tacoCharola(tx+22,ty-32,.82,cuatro);
  const x=mix(825,505,q)+run*Math.sin(t*6)*14;
  const y=mix(1115,855,q)+bob;
  const s=1+.42*q;
  g.save();g.translate(x,y);g.scale(s,s);
  tacoManoDer(30,15,1.03,-.05+run*Math.sin(t*8)*.03);
  tacoTortilla(0,0,1,mordida,-.17+run*Math.sin(t*8)*.035);
  g.save();g.rotate(-.17);
  g.beginPath();g.moveTo(118,100);g.quadraticCurveTo(80,66,64,36);
  g.quadraticCurveTo(54,15,67,7);g.quadraticCurveTo(80,0,92,18);
  g.lineTo(142,64);g.lineTo(158,83);g.closePath();
  g.fillStyle='#ca8a61';g.fill();g.strokeStyle='#614034';g.lineWidth=4;g.stroke();
  ell(75,22,9,13,'#edb08a',-.4);g.restore();g.restore();
}

function tacoViñeta() {
  const a=g.createRadialGradient(540,900,410,540,900,1090);
  a.addColorStop(0,'rgba(10,12,27,0)');a.addColorStop(1,'rgba(10,12,27,.56)');
  g.fillStyle=a;g.fillRect(0,0,1080,1920);
}

function escena(t) {
  const k=SC(t),p=PR(k,t);
  const congelado=k===2||(k>=6&&k<=9)||k>=12;
  const mundo=congelado? (k===2?1.1: k<=9?6.2:12.2):t;
  const carrera=k===10||k===11||k>=12?1:0;
  const sacudida=carrera*Math.sin(t*12)*.016;
  const esquiva=k===8?Math.sin(p*Math.PI)*.16:0;
  const avance=k<10?0:k===10?.14*p:k===11?.14+.07*p:
    .21+.055*(k-12+p);
  const pan=k===3?-110*p:k===4?-110:k===8?Math.sin(p*Math.PI)*105:
    k===9?75*p:k>=10?55+Math.sin(t*2.6)*15:0;
  g.save();
  g.translate(540,960);
  g.rotate(sacudida-esquiva);
  const zoom=1.10+avance+(k===4?.12:0)+(carrera?.018*Math.sin(t*13):0);
  g.scale(zoom,zoom);g.translate(-540-pan,-960);
  tacoCalle(mundo,pan*.25);tacoHumo(mundo);
  if(k>=9&&k<=13)tacoGrupo(k===10?1:0);
  if(k===2||(k>=6&&k<=9)){
    const b=k===2?1:k===6?ss(.1,.75,p):1;
    if(b>0)tacoBala(k===8?850:615,k===8?720:765,.85*b,true);
  }
  if(congelado){
    for(let i=0;i<32;i++){
      const x=rnd(i+180)*1080,y=560+rnd(i+265)*590;
      ell(x,y,2+rnd(i+12)*3,2+rnd(i+12)*3,'rgba(147,221,255,.65)');
    }
  }
  g.restore();
  if(k===2||k===6||k===12){
    const q=ss(.08,.88,p);
    tacoPausa(540,850,q,t,.85);
    if(k===6)hit(t,C0(6));
  }else if(k===7||k===8||k===9||k===13||k===14||k===15){
    tacoPausa(540,850,1,t,.19);
  }
  if(k===10||k===11){
    // Líneas breves en las orillas refuerzan el avance de la cámara.
    for(let i=0;i<18;i++){
      const lado=i%2?-1:1, u=(rnd(i+640)+t*1.8)%1;
      const x=540+lado*(390+u*210),y=820+u*510;
      line(x,y,x+lado*22,y+50,3,'rgba(255,197,135,'+(.08+.20*u)+')');
    }
  }
  if(k===3){
    // El rebobinado de la presentación se comunica con líneas inversas.
    for(let i=0;i<9;i++){
      const y=470+i*92;
      line(70+((rnd(i)*800+p*250)%800),y,40+((rnd(i)*800+p*250)%800),y,4,'rgba(138,217,255,.45)');
    }
  }
  const acercar=k===1?ss(0,1,p):k===5?ss(.05,.94,p):k===11?ss(.05,.94,p):0;
  const mordida=k===2||k===3||k===4||k===5?0:k>=12?2:k>=6?1:0;
  tacoVistaManos(t,acercar,mordida,k===3||k===4||k===5,carrera,k);
  if(k===4)pill('PUESTO DE DON JUAN',C0(k),t);
  if(k===6)pill('TIEMPO CONGELADO',C0(k)+.18,t);
  if(k===12)pill('OTRA PAUSA',C0(k)+.15,t);
  if(k>=14){
    g.save();
    const a=ss(0,.35,p);
    g.globalAlpha=a;
    rr(180,480,720,105,28,'rgba(25,28,54,.94)','#83d8ff',4);
    txt(k===14?'¿QUÉ HARÍAS TÚ?':'TU COMENTARIO DECIDE',540,532,42,'#fff0bd','900');
    g.restore();
  }
  tacoViñeta();
  g.globalAlpha=1;
}

// Cierre desde los ojos del protagonista. Las tarjetas son una interfaz mágica.
function finalAnimado(d,L) {
  const q=ss(0,.45,d);
  tacoCalle(12.2);tacoHumo(12.2);
  tacoPausa(540,850,1,d,.22);
  tacoVistaManos(d,0,2,false,0);
  g.save();g.globalAlpha=q;
  rr(125,415,830,145,35,'rgba(24,25,48,.96)','#82d8ff',5);
  txt('¿QUÉ HARÍAS TÚ?',540,485,58,'#ffe4a8','900');
  rr(175,592,730,190,30,'rgba(30,28,54,.95)','#e7a75c',4);
  txt('COMENTA TU IDEA',540,650,46,'#fff','900');
  txt('MÁS LIKES = SIGUIENTE VIDEO',540,725,31,'#ffd490','800');
  g.restore();
  const f=ss(L-.35,L-.04,d);
  if(f>0){g.fillStyle='rgba(8,10,25,'+f+')';g.fillRect(0,0,1080,1920)}
  g.globalAlpha=1;
}
