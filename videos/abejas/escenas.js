// La danza de las abejas: orientación, distancia y remate friendzone.
function abeja(x,y,s,t,vuelo=0){
 g.save();g.translate(x+Math.sin(t*3+x)*vuelo,y+Math.cos(t*4+y)*vuelo);g.scale(s,s);
 g.globalAlpha=.72;ell(-19,-24,30,18,'#d9f4ff');ell(18,-24,30,18,'#d9f4ff');g.globalAlpha=1;
 ell(0,0,40,28,'#f5b82e');rr(-18,-12,10,24,5,'#273044');rr(2,-14,10,28,5,'#273044');
 ell(0,-22,16,15,'#273044');line(-6,-28,-12,-38,3,'#273044');line(5,-28,11,-38,3,'#273044');g.restore();
}
function flor(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<6;i++){g.save();g.rotate(i*Math.PI/3);ell(0,-28,15,30,c);g.restore()}ell(0,0,12,12,'#f8c84a');g.restore()}
function colmena(x,y,s){g.save();g.translate(x,y);g.scale(s,s);for(let i=0;i<4;i++)ell(0,i*28,105-i*12,34,'#d98b36');ell(0,115,35,15,'#32273a');g.restore()}
function escena(t){
 const k=SC(t),p=PR(k,t),G=CFG.golpe_frase??10;
 if(k<=1){grad('#74c9e8','#e8f2ce');cam(1.02+.04*p,540,930,()=>{colmena(540,1080,1.1);abeja(540,770,1.1,t,8);for(let i=0;i<4;i++)abeja(390+i*95,950+(i%2)*35,.55,t+i,2)});if(k===0)pill(CFG.gancho,-1,t);tag('¿DÓNDE ESTÁN LAS FLORES?',540,390,'#fff4a8',M0(0)+.2,t,44)}
 else if(k===2){grad('#83d2e9','#f2e9b8');cam(1.03+.04*p,540,930,()=>{for(let i=0;i<5;i++)flor(180+i*180,1200+(i%2)*40,.9,i%2?'#f58db1':'#fff0a3');abeja(540,880,1.15,t,18)});tag('ENCUENTRA COMIDA',540,380,'#fff4a8',M0(2)+.25,t,58)}
 else if(k===3||k===4){grad('#3a291e','#b36d2e');cam(1.04+.04*p,540,930,()=>{for(let i=0;i<7;i++)abeja(260+(i%4)*185,730+Math.floor(i/4)*250,.62,t+i,2);const q=t-M0(k);abeja(540+Math.sin(q*8)*48,940,1.2,t,0);line(540,850,540+Math.sin(q*8)*70,690,5,'#fff4a8')});tag(k===3?'LES HACE UNA SEÑAL':'NO ES UN BAILE AL AZAR',540,380,'#fff4a8',M0(k)+.3,t,52)}
 else if(k===5){grad('#76c9e6','#f5e7a8');cam(1.03+.04*p,540,930,()=>{ell(860,380,115,115,'#ffd45f');colmena(280,1130,.72);for(let i=0;i<5;i++)flor(700+i*80,1240,.55,'#fff0a3');line(345,910,780,560,8,'#fff4a8');abeja(540,760,1.05,t,8)});tag('EL ÁNGULO MARCA EL RUMBO',540,350,'#fff4a8',M0(5)+.3,t,48)}
 else if(k===6){grad('#2a3b57','#52778c');cam(1.04+.04*p,540,930,()=>{colmena(280,1040,.72);for(let i=0;i<5;i++)flor(730+i*75,1200,.48,'#ffe89a');abeja(540,820,1.05,t,0);const q=(t-M0(6))%1.6;line(540,880,540+q*110,880,7,'#fff4a8');ell(540+q*110,880,12,12,'#fff4a8')});tag('MÁS TIEMPO: MÁS DISTANCIA',540,350,'#fff4a8',M0(6)+.3,t,48)}
 else if(k===7){grad('#83d2e9','#f2e9b8');cam(1.02+.04*p,540,930,()=>{colmena(250,1080,.8);for(let i=0;i<5;i++){const q=ss(M0(7)+i*.12,M0(7)+1.2,t);abeja(350+q*440,850-q*160+i*45,.72,t+i,3)}for(let i=0;i<4;i++)flor(790+i*90,1220,.5,'#ffe89a')});tag('LAS DEMÁS SALEN A BUSCAR',540,360,'#fff4a8',M0(7)+.25,t,50)}
 else if(k===8||k===9){grad('#303548','#625268');cam(1.02+.03*p,540,930,()=>{abeja(540,850,1.25,t,0);for(let i=0;i<5;i++)abeja(280+i*130,1080,.56,t+i,2);if(k===8){rr(360,360,360,220,22,'#d6d2c5');line(410,530,670,410,6,'#6c7a87');line(420,410,670,525,6,'#6c7a87')}else{for(let i=0;i<4;i++)line(370,440+i*42,710,440+i*42,4,'#d8e2ed')}});tag(k===8?'SIN MAPA':'SIN PALABRAS',540,350,'#f5f2ff',M0(k)+.3,t,66)}
 else if(k===10){grad('#3a291e','#b36d2e');cam(1.03+.04*p,540,930,()=>{for(let i=0;i<6;i++)abeja(330+i*75,1060,.56,t+i,2);abeja(540,800,1.22,t,0);for(let i=0;i<3;i++)ell(540,625-i*45,9,9,'#ffe89a')});tag('UNA DANZA QUE SE APRENDE',540,360,'#fff4a8',M0(10)+.25,t,50)}
 else if(k===11){noche(t);cam(1.04+.05*p,540,960,()=>{duo(t,{him:{m:-.2,lx:8,worry:1},her:{m:-.25,lx:-9,worry:.3}})});hit(t,C0(G))}
 else if(k===12){noche(t,'#160c24','#482044');cam(1.03+.04*p,540,960,()=>{guy({m:-.3,lx:10,worry:1.1,lit:.35});for(let i=0;i<3;i++)ell(720+i*50,600-i*35,7,7,'#f6d8a8')});tag('ENTENDIÓ CADA SEÑAL',540,360,'#f5d9e8',M0(12)+.3,t,56)}
 else if(k===13){noche(t,'#160c24','#482044');cam(1.04+.05*p,540,960,()=>{duo(t,{him:{m:-.7,lx:9,worry:1.2},her:{m:.2,lx:-10,worry:.15}})});hit(t,C0(G));tag('Y AUN ASÍ…',540,360,'#f5d9e8',M0(13)+.2,t,64)}
 else{grad('#18223b','#58304d');cam(1.04+.07*p,540,960,()=>{guy({m:-.9,lx:10,worry:1.2,lit:.3});const q=ss(M0(k),M0(k)+1.1,t);abeja(mix(640,920,q),690-q*150,.9,t,0);ell(780,525,75,55,'rgba(255,220,140,.25)')});hit(t,C0(G));tag('VOLÓ HACIA OTRO',540,350,'#ffd9a8',M0(k)+.25,t,66);fadeOut(t)}
}