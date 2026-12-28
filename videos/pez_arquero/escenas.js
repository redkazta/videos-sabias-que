// Una sola pieza: continuidad de superficie, presa y pez en cada plano.
// El pez arquero: caza visual con chorros y corrige su puntería.
function pez(x,y,s,t,angulo=0){
 g.save();g.translate(x,y+Math.sin(t*2.5)*5);g.rotate(angulo);g.scale(s,s);
 poly([[-130,0],[-225,-82],[-205,0],[-225,82]],'#167d8a','#123d52',8);
 poly([[-30,-72],[35,-155],[68,-70]],'#20a19d','#123d52',7);
 poly([[-20,72],[50,140],[64,65]],'#168b91','#123d52',7);
 ell(0,0,170,86,'#39bdb0');
 g.save();g.beginPath();g.ellipse(0,0,160,77,0,0,Math.PI*2);g.clip();
 for(let i=-2;i<=2;i++)rr(i*48-12,-82,24,164,12,i%2?'#176f7b':'#208c91');
 g.restore();
 ell(96,-25,30,30,'#fff3d0');ell(105,-25,13,13,'#122333');ell(110,-30,5,5,'#fff');
 line(140,15,171,18,7,'#123d52');
 for(let i=0;i<3;i++)line(95+i*13,20,88+i*13,50,4,'#176f7b');
 g.restore();
}
function insecto(x,y,s,t){
 g.save();g.translate(x+Math.sin(t*4)*4,y+Math.cos(t*3)*3);g.scale(s,s);
 g.globalAlpha=.7;ell(-15,-16,23,14,'#e9f7ff');ell(15,-16,23,14,'#e9f7ff');g.globalAlpha=1;
 ell(0,0,27,12,'#272c39');ell(-8,0,6,12,'#f3c74f');ell(8,0,6,12,'#f3c74f');
 line(-18,0,-34,10,3,'#272c39');line(18,0,34,10,3,'#272c39');g.restore();
}
function rama(t){
 line(100,520,980,470,25,'#6d452c');
 for(let i=0;i<7;i++){
  const x=180+i*120,y=500-Math.sin(i)*25;
  ell(x,y-32,44,20,i%2?'#4d8a50':'#579754');
 }
 insecto(790,450,1.15,t);
}
function superficie(y,t){
 g.fillStyle='#146184';g.fillRect(0,y,1080,1920-y);
 g.beginPath();
 for(let x=0;x<=1080;x+=18){
  const yy=y+Math.sin(x*.018+t*2)*8;
  if(x===0)g.moveTo(x,yy);else g.lineTo(x,yy);
 }
 g.strokeStyle='#a9e8ec';g.lineWidth=8;g.stroke();
}
function gota(x,y,s,c){ell(x,y,9*s,15*s,c)}
function escena(t){
 const k=SC(t),p=PR(k,t);
 if(k===0){
  grad('#10152c','#247893');superficie(940,t);
  cam(1.03+.04*p,540,950,()=>{rama(t);pez(390,1280,1.05,t,-.12);line(520,1170,730,600,13,'#bdefff');for(let i=0;i<5;i++)gota(550+i*25,950-i*78,.7,'#d9f8ff')});
  pill(CFG.gancho,-1,t);tag('CAZA CON AGUA',540,350,'#eaffff',M0(0)+.3,t,58);
 }
 else if(k===1){
  grad('#102541','#2f8a99');superficie(900,t);
  cam(1.05+.05*p,540,960,()=>{pez(500,1270,1.5,t,-.04);rama(t)});
  tag('PEZ ARQUERO',540,350,'#fff0a8',M0(1)+.25,t,70);
 }
 else if(k===2){
  grad('#12233d','#1686a0');superficie(870,t);
  cam(1.03+.04*p,540,960,()=>{pez(440,1280,1.25,t,-.18);ell(720,960,110,35,'rgba(210,250,255,.16)')});
  tag('ESPERA BAJO EL AGUA',540,350,'#eaffff',M0(2)+.25,t,52);
 }
 else if(k===3){
  grad('#7cc7d8','#cbe3b8');superficie(1000,t);
  cam(1.03+.04*p,540,960,()=>{rama(t);pez(450,1300,1.1,t,-.2);line(530,1150,730,560,5,'rgba(220,250,255,.7)')});
  tag('PRESA SOBRE LA RAMA',540,350,'#fff0a8',M0(3)+.25,t,54);
 }
 else if(k===4){
  grad('#84cbd9','#b9dab3');superficie(980,t);
  cam(1.04+.04*p,540,960,()=>{rama(t);pez(420,1280,1.15,t,-.25);const q=ss(M0(4)+.2,M0(4)+.7,t);line(555,1160,770,510,12,'#d4f8ff');for(let i=0;i<8;i++){const a=i/8;gota(560+210*a,1110-600*a,1,'#eaffff')}g.globalAlpha=1-q;insecto(790,450,1.1,t);g.globalAlpha=1});
  tag('UN CHORRO PRECISO',540,350,'#eaffff',M0(4)+.25,t,54);
 }
 else if(k===5){
  grad('#78c9d8','#b5dcae');superficie(980,t);
  cam(1.05+.04*p,540,960,()=>{rama(t);const q=ss(M0(5)+.1,M0(5)+.8,t);insecto(790+q*20,450+q*450,1.05,t);pez(510,1300-q*90,1.15,t,-.5*q);for(let i=0;i<5;i++)gota(760+i*18,630+i*34,.65,'#dffbff')});
  tag('CAE AL AGUA',540,350,'#fff0a8',M0(5)+.25,t,62);
 }
 else if(k===6){
  grad('#0d1d36','#20647a');superficie(930,t);
  cam(1.04+.05*p,540,960,()=>{pez(430,1280,1.2,t,-.2);rama(t);ell(790,450,16,16,'#fff1a8');ell(715,520,15,15,'rgba(255,241,168,.5)');line(500,1190,715,550,5,'#bdefff');line(500,1190,790,480,3,'rgba(255,240,170,.55)')});
  tag('APUNTAR NO ES FÁCIL',540,350,'#eaffff',M0(6)+.25,t,52);
 }
 else if(k===7){
  grad('#0a1e37','#176a83');superficie(930,t);
  cam(1.02+.04*p,540,960,()=>{rama(t);pez(390,1300,1.15,t,-.2);
   line(780,455,700,700,5,'#ffe7a3');line(700,700,610,930,5,'#ffe7a3');line(610,930,560,1150,5,'#ffe7a3');
   ell(700,700,15,15,'#fff');ell(610,930,15,15,'#fff');
  });
  tag('LA LUZ SE DESVÍA',540,350,'#ffe7a3',M0(7)+.25,t,58);
 }
 else if(k===8){
  grad('#0b233c','#1c7188');superficie(930,t);
  cam(1.03+.04*p,540,960,()=>{pez(430,1290,1.18,t,-.25);rama(t);
   insecto(790,450,1.12,t);g.globalAlpha=.38;insecto(700,540,1.1,t);g.globalAlpha=1;
   line(470,1180,700,570,4,'#9ef3ff');line(470,1180,790,480,3,'rgba(255,230,160,.6)');
  });
  tag('PARECE ESTAR EN OTRO SITIO',540,350,'#fff0a8',M0(8)+.25,t,46);
 }
 else if(k===9){
  grad('#092037','#1b7188');superficie(930,t);
  cam(1.04+.05*p,540,960,()=>{rama(t);pez(420,1290,1.2,t,-.38);
   const q=ss(M0(9)+.25,M0(9)+.85,t);line(540,1180,760,510,7,'rgba(205,246,255,.7)');line(540,1180,790,470,12,'#dffbff');
   for(let i=0;i<6;i++)gota(580+i*32,1070-i*95,1,'#f0fdff');
  });
  tag('AJUSTA EL DISPARO',540,350,'#eaffff',M0(9)+.25,t,58);
 }
 else if(k===10){
  grad('#8299aa','#c6d7bd');superficie(980,t);
  cam(1.03+.04*p,540,960,()=>{rama(t);pez(420,1290,1.15,t,-.25);
   for(let i=0;i<7;i++){const yy=650+i*42;line(120,yy+Math.sin(t*5+i)*9,440,yy+Math.sin(t*5+i)*9,4,'rgba(255,255,255,.8)')}
   line(680,600,790,490,5,'#e8f8ff');
  });
  tag('CAMBIAN EL AIRE',540,350,'#fff0a8',M0(10)+.25,t,58);
 }
 else if(k===11){
  grad('#869daa','#c9d9bf');superficie(980,t);
  cam(1.04+.04*p,540,960,()=>{rama(t);pez(420,1290,1.16,t,-.4);
   const q=ss(M0(11)+.1,M0(11)+.65,t);line(535,1170,700+q*80,600-q*80,12,'#d9faff');gota(700+q*80,600-q*80,1.3,'#fff');
  });
  tag('CORRIGE SU PUNTERÍA',540,350,'#eaffff',M0(11)+.25,t,54);
 }
 else if(k===12){
  grad('#27394d','#7594a1');superficie(980,t);
  cam(1.03+.04*p,540,960,()=>{rama(t);pez(420,1290,1.15,t,-.25);
   const q=ss(M0(12)+.15,M0(12)+.7,t);line(540,1170,700-q*60,660+q*30,10,'#d8faff');ell(700-q*60,660+q*30,22,22,'#fff0a8');
   line(710,470,760,520,8,'#f06c79');line(760,470,710,520,8,'#f06c79');
  });
  tag('EL ERROR CAMBIA DE LADO',540,350,'#fff0a8',M0(12)+.25,t,50);
 }
 else if(k===13){
  grad('#17243b','#315b70');superficie(980,t);
  cam(1.03+.04*p,540,960,()=>{pez(380,1290,1.15,t,-.2);
   // Secuencia de tiros que se acerca a la marca.
   line(570,1160,860,650,5,'rgba(235,247,255,.4)');line(570,1160,800,680,7,'rgba(235,247,255,.65)');line(570,1160,755,710,10,'#dffbff');
   ell(755,710,30,30,'#ffe7a3');ell(755,710,12,12,'#fff');
  });
  tag('SU MOVIMIENTO SE ADAPTA',540,350,'#eaffff',M0(13)+.25,t,50);
 }
 else{
  grad('#08233a','#1c7188');superficie(930,t);
  cam(1.05+.07*p,540,960,()=>{rama(t);pez(430,1280,1.22,t,-.36);line(550,1170,790,470,13,'#e1fbff');
   const q=ss(M0(14)+.1,M0(14)+.65,t);insecto(790,450,1.05,t);for(let i=0;i<8;i++)gota(570+i*25,1110-i*82,.75,'#f3fdff');
   glow(790,470,105,'180,245,255',.4*q);
  });
  tag('AFINA EL TIRO',540,350,'#fff0a8',M0(14)+.2,t,64);fadeOut(t);
 }
}