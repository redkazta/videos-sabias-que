// POV de comedia. Un banco de hielo funciona dentro del refrigerador.
function rfPol(p,c,b=null,w=4){
  g.beginPath();g.moveTo(...p[0]);for(const q of p.slice(1))g.lineTo(...q);
  g.closePath();g.fillStyle=c;g.fill();if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke()}
}
function rfHielo(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  rfPol([[-47,-17],[0,-44],[47,-19],[0,10]],'#d8fbff','#7ebfcf',4);
  rfPol([[-47,-17],[0,10],[0,62],[-47,29]],'#7bd1e5','#4c9fb9',4);
  rfPol([[0,10],[47,-19],[47,29],[0,62]],'#a7ebf3','#4c9fb9',4);
  line(-31,0,-13,11,5,'#e6ffff');g.restore();
}
function rfPinguino(x,y,s,t,corbata=true){
  g.save();g.translate(x,y+Math.sin(t*3+x)*3*s);g.scale(s,s);
  ell(0,124,83,18,'rgba(21,81,111,.24)');
  ell(-36,113,33,15,'#f4aa54',-.2);ell(36,113,33,15,'#f4aa54',.2);
  ell(0,22,68,98,'#334865');ell(0,32,46,74,'#e9f4e8');
  ell(-62,28,18,62,'#385271',-.36);ell(62,28,18,62,'#385271',.36);
  ell(0,-63,62,58,'#334865');
  for(const k of [-1,1]){
    ell(k*23,-68,19,23,'#f4f4e9');ell(k*20,-67,8,11,'#25354d');
  }
  rfPol([[-18,-45],[18,-45],[0,-29]],'#e8a24d','#bb763e',3);
  if(corbata){
    rfPol([[-24,-12],[0,4],[24,-12],[15,9],[-15,9]],'#f9dfac');
    rfPol([[-9,0],[9,0],[13,48],[0,62],[-13,48]],'#e77165','#a94748',3);
  }
  g.restore();
}
function rfCocina(t,nieve){
  grad('#f6e7ce','#e3af86');
  rr(0,330,1080,660,0,'#b6d9d0');
  for(let i=0;i<6;i++)line(i*220,330,i*220,990,4,'#83b0ad');
  for(let i=0;i<4;i++)line(0,330+i*220,1080,330+i*220,4,'#83b0ad');
  rr(0,980,1080,940,0,'#ba805f');
  for(let i=0;i<7;i++)line(540,980,-350+i*300,1920,4,'#97644e');
  if(nieve>0)for(let i=0;i<Math.floor(100*nieve);i++){
    const x=rnd(i+31)*1080,y=(rnd(i+86)*1900+t*80)%1900;
    ell(x,y,3+rnd(i+4)*7,3+rnd(i+4)*7,'rgba(246,255,255,.87)');
  }
}
function rfPuerta(abre){
  // Marco visto desde los ojos al abrir el refri.
  rr(-70,195,1220,1150,60,'#e9f1e6','#9cb9bb',14);
  rr(48,275,984,1000,34,'#9cced5','#688f9f',10);
  g.save();g.beginPath();g.roundRect(70,295,940,950,24);g.clip();
  grad('#b2e9ea','#64aaba');
  glow(540,350,500,'222,255,245',.65);
  rfPol([[70,970],[540,700],[1010,970],[1010,1245],[70,1245]],'#8ec2c9');
  for(let i=-3;i<5;i++)line(540,700,540+i*260,1245,3,'rgba(55,124,145,.36)');
  rfPol([[70,295],[540,495],[1010,295]],'#d4f0e9');
  rfPol([[70,295],[540,495],[540,700],[70,970]],'#b4dce0');
  rfPol([[1010,295],[540,495],[540,700],[1010,970]],'#a4cbd5');
  g.restore();
  rr(32,300,28,925,12,'#eef6eb','#a7c2c0',4);
  rr(1020,300,28,925,12,'#eef6eb','#a7c2c0',4);
  if(abre<1){
    g.save();g.translate(-1000*abre,0);
    rr(35,260,1010,990,35,'#dae9df','#93afae',10);
    rr(850,565,70,310,30,'#78939d','#577885',5);g.restore();
  }
}
function rfTarjeta(x,y,s){
  g.save();g.translate(x,y);g.rotate(-.13);g.scale(s,s);
  rr(-140,-85,280,170,22,'#4a829e','#30576f',6);
  rr(-114,-48,58,44,8,'#efcf80');
  txt('VERANO',20,34,34,'#e5fbf1','900');
  glow(100,-55,65,'255,237,156',.35);g.restore();
}
function rfVaso(x,y,s,n){
  g.save();g.translate(x,y);g.scale(s,s);
  rfPol([[-75,-105],[75,-105],[58,115],[-58,115]],'rgba(173,231,236,.46)','#548b9b',6);
  for(let i=0;i<Math.min(n,10);i++){
    const xx=-37+(i%3)*36,yy=70-Math.floor(i/3)*44;
    rfHielo(xx,yy,.42);
  }
  ell(0,-105,75,16,'rgba(224,255,255,.55)');g.restore();
}
function rfMano(x,y,s){
  g.save();g.translate(x,y);g.scale(s,s);
  rfPol([[-60,80],[70,70],[230,520],[-20,550]],'#628aaa','#355874',7);
  g.beginPath();g.moveTo(-55,90);g.quadraticCurveTo(-80,25,-47,-10);
  g.lineTo(-8,-55);g.quadraticCurveTo(12,-66,24,-48);
  g.lineTo(7,-14);g.lineTo(40,-34);g.quadraticCurveTo(65,-36,69,-13);
  g.lineTo(47,40);g.lineTo(56,82);g.closePath();
  g.fillStyle='#cf916e';g.fill();g.strokeStyle='#885c49';g.lineWidth=5;g.stroke();g.restore();
}
function escena(t){
  const k=SC(t),p=PR(k,t);
  rfCocina(t,k>=10?.8:0);
  const q=k===0?.8:k===1?p:1;
  rfPuerta(q);
  if(k>=2){
    const x=k===2?mix(910,580,p):580;
    rfPinguino(x,780,.72,t);
    if(k>=3)for(let i=0;i<3;i++)rfPinguino(135+i*98,840+i*35,.42,t+i);
    if(k>=4){
      rr(330,850,565,195,24,'#6dabbc','#457e97',7);
      rr(350,843,525,50,17,'#c6e9e4','#6a9eaa',5);
      rr(508,847,120,18,8,'#43778c');
      rfPinguino(700,735,.62,t);
    }
    if(k===5){
      rfMano(mix(820,568,p),mix(1190,900,p),1);
      rfHielo(mix(790,550,p),mix(1110,855,p),.9);
    }
    if(k>=6&&k<=8){
      for(let i=0;i<10;i++){
        const a=k===6?ss(i*.055,i*.055+.3,p):1;
        if(a>0)rfHielo(455+(i%5)*70,1010-Math.floor(i/5)*65,.55*a);
      }
    }
    if(k>=7){
      rfMano(825,1170,1);if(k!==11)rfVaso(730,1035,.85,k===7?6:10);
    }
    if(k>=8){
      g.save();g.translate(k===8?mix(1000,875,p):875,695);
      rfPinguino(0,0,.82,t+2);
      rr(-49,-88,98,26,10,'#d89b54','#a46e3c',4);
      g.restore();
    }
    if(k>=10){
      for(let i=0;i<45;i++){
        const x=rnd(i+220)*1080,y=(rnd(i+75)*1100+t*70)%1100;
        ell(x,y,4,4,'#f2ffff');
      }
      if(k===11)rfVaso(mix(730,310,p),1040,.85,10);
    }
    if(k>=12)rfTarjeta(mix(850,570,p),900,.95);
  }
  if(k>=10){
    const q=k===10?p:1;
    for(let i=0;i<45;i++){
      const x=rnd(i+360)*1080,y=(rnd(i+185)*1300+t*95)%1300;
      ell(x,y,3+q*3,3+q*3,'rgba(245,255,255,.85)');
    }
  }
  if(k===2)pill('TURNO DEL BANCO',C0(k),t);
  if(k===6)chip('¡DIEZ CUBITOS!',540,410,'#27637e','#e6ffff',C0(k),t,37);
  if(k===9)pill('TASA DE CONGELACIÓN',C0(k),t);
  if(k>=14)pill(k===14?'¿ACEPTAS LA TARJETA?':'COMENTA TU DECISIÓN',C0(k),t);
  g.globalAlpha=1;
}
function finalAnimado(d,L){
  rfCocina(d,.5);rfPuerta(1);rfPinguino(700,760,.95,d);
  rfMano(825,1170,1);rfTarjeta(570,900,.95);
  rr(140,420,800,175,28,'#27637e','#b9f6f5',5);
  txt('¿ACEPTAS LA TARJETA?',540,480,46,'#edffff','900');
  txt('COMENTA TU DECISIÓN',540,545,32,'#ffe3a4','800');
  const f=ss(L-.35,L,d);if(f){g.fillStyle='rgba(18,67,93,'+f+')';g.fillRect(0,0,1080,1920)}
}
