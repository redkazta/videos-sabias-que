// POV de terror. La sombra se adelanta y la cámara permanece en los ojos.
function soPol(p,c,st=null,w=3){
  g.beginPath();g.moveTo(...p[0]);for(const a of p.slice(1))g.lineTo(...a);
  g.closePath();g.fillStyle=c;g.fill();if(st){g.strokeStyle=st;g.lineWidth=w;g.stroke()}
}
function soHall(t,on,ang=0){
  grad('#16192b','#51454b');
  const v=540+ang;
  soPol([[0,0],[1080,0],[v,680]],'#242438');
  soPol([[0,0],[v,680],[v,970],[0,1560]],'#343044');
  soPol([[1080,0],[v,680],[v,970],[1080,1560]],'#423746');
  soPol([[0,1560],[v,970],[1080,1560],[1200,1920],[-100,1920]],'#292836');
  soPol([[v-95,680],[v+95,680],[v+95,970],[v-95,970]],'#191c2d','#514357',6);
  for(let i=0;i<8;i++){
    const q=(i+1)/8, z=q*q, y=mix(970,1560,z);
    line(0,y,1080,y,3,'rgba(164,131,133,.23)');
    const lx=mix(v-95,0,z),rx=mix(v+95,1080,z);
    line(lx,mix(680,0,z),lx,y,7,'#635060');
    line(rx,mix(680,0,z),rx,y,7,'#655265');
    line(lx,mix(680,0,z),rx,mix(680,0,z),5,'#514356');
  }
  for(let i=-3;i<6;i++)line(v,970,540+i*260,1920,3,'rgba(180,145,148,.25)');
  for(let i=0;i<3;i++){
    const q=(i+1)/4, x=mix(v-95,0,q*q), y=mix(680,0,q*q), h=270+550*q*q;
    soPol([[x-65*q,y+50*q],[x+6,y+67*q],[x+6,y+h],[x-65*q,y+h+60*q]],'#241f2d','#70505a',4);
    ell(x-12*q,y+h*.55,5*q,5*q,'#d99e69');
  }
  for(let i=0;i<5;i++){
    const q=(i+1)/5, y=mix(680,100,q*q), w=22+100*q*q;
    rr(v-w,y,2*w,18+15*q,12,on?'#ffe2a4':'#494657','#615769',4);
    if(on)glow(v,y+30,w*3,'255,194,107',.38);
  }
  if(!on){g.fillStyle='rgba(6,12,30,.72)';g.fillRect(0,0,1080,1920)}
}
function soSil(x,y,s,phase,point=0){
  g.save();g.translate(x,y);g.scale(s,s);
  const a=Math.sin(phase)*25;
  ell(0,-145,27,33,'#111322');
  soPol([[-23,-110],[-45,-94],[-62-a*.4,-25],[-45,-16],[-25,-63],
    [-24,18],[-34-a*.5,96],[-12-a*.5,99],[3,30],[20+a*.5,98],[43+a*.5,94],
    [27,13],[25,-62],[point?80:48+a*.4,point?-140:-18],
    [point?93:62+a*.4,point?-134:-24],[43,-94],[22,-109]],'#111322');
  g.restore();
}
function soPhone(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  soPol([[40,80],[154,107],[320,510],[153,520]],'#303951','#171e30',7);
  soPol([[24,42],[83,20],[129,113],[65,133]],'#bd7959','#774a40',5);
  rr(-70,-155,140,260,22,'#20263b','#899ab3',7);
  rr(-58,-141,116,230,15,'#c7e8ff');
  glow(0,-170,180,'150,215,255',.65);
  ell(0,-128,22,4,'#6d9ab8');g.restore();
}
function soBeam(q){
  g.save();g.globalAlpha=q*.28;
  soPol([[835,1110],[360,550],[790,460],[930,1100]],'#b6e7ff');g.restore();
}
function soOtraSombra(){
  // El haz ilumina la pared y recorta una segunda silueta vertical.
  soPol([[0,520],[330,710],[340,1090],[0,1410]],'#718293','#96b2c4',4);
  g.save();g.translate(175,1020);g.transform(.85,-.18,0,1.08,0,0);
  soSil(0,0,1.25,0,0);g.restore();
}
function escena(t){
  const k=SC(t),p=PR(k,t),apagado=k>=11;
  const on=k===10?Math.sin(t*35)>-.35:!apagado;
  const paso=k<7?0:k===7?p:k<12?1:1;
  const tilt=k===9?-130*p:k===10?-130:k===11?0:0;
  const avance=k===7?.05*p:k>=8?.05:0;
  g.save();g.translate(540,960+tilt);g.scale(1.02+avance,1.02+avance);
  g.translate(-540,-960);
  soHall(t,on,k>=3&&k<=6?20*Math.sin(t):0);
  if(apagado)soBeam(.9);
  // Sombra futura extendida sobre el piso.
  const mov=k<3?0:k===3?p:k===4?.95+p*.1:k===5?1.05+p*.4:
    k===6?1.45+p*.2:k===7?1.65:k===8?1.65+p*.2:1.85;
  const sx=540+Math.sin(mov*2.8)*90,sy=1130-mov*55;
  g.save();g.translate(sx,sy);g.transform(1,0,-.38,.48,0,0);
  soSil(0,0,1.35,mov*7,k===8||k===9?1:0);g.restore();
  if(k>=13){
    // Una segunda figura se proyecta verticalmente en la pared.
    soOtraSombra();
  }
  if(k<7){
    // La sombra se prolonga hacia la esquina antes de que avancemos.
    g.globalAlpha=.17;line(sx,sy,670,985,13,'#101321');g.globalAlpha=1;
  }
  g.restore();
  if(k===4||k===5) pill(k===4?'TE DETIENES':'LA SOMBRA SIGUE',C0(k),t);
  if(k===7)chip('10 SEGUNDOS',540,405,'#302b43','#ffd49c',C0(k),t,38);
  if(k===9||k===10)glow(540,500,220,'255,199,105',on?.22:0);
  if(apagado)soPhone(860,1160,1.1);
  else if(k>=1&&k<=8){
    // Mano en primer plano cerca de la puerta.
    g.save();g.translate(90,1150+Math.sin(t*2)*5);
    soPol([[-100,320],[40,300],[80,80],[18,55]],'#38415a','#232b42',5);
    ell(47,58,36,57,'#c88c69',-.25);g.restore();
  }
  if(k===14||k===15)pill(k===14?'¿LA SIGUES?':'COMENTA TU DECISIÓN',C0(k),t);
  if(k===11)hit(t,C0(k));
  vineta();
}
function finalAnimado(d,L){
  soHall(0,false);soBeam(.9);soOtraSombra();soPhone(865,1160,1.1);
  rr(150,425,780,170,30,'#25263b','#a2d9ef',5);
  txt('¿LA SIGUES O CIERRAS?',540,490,48,'#e9f7ff','900');
  txt('COMENTA TU DECISIÓN',540,552,32,'#ffd497','800');
  const f=ss(L-.35,L,d);if(f){g.fillStyle='rgba(8,10,25,'+f+')';g.fillRect(0,0,1080,1920)}
}
