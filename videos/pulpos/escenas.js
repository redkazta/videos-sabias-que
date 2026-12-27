// Los pulpos - golpe friendzone
// Funciones base disponibles: octo(x,y,s,t), heart(x,y,s,c), glow, grad, seaB(t), sea(y,t),
// cam, pill(s,t0,t), tag(s,x,y,c,t0,t,sz), sello, hit(t,t0), fadeOut(t), duo(t,{him,her}),
// guy({...}), trio(t,q), sky(t,a,b,n), motes, rr, ell, line, txt, at, poly, curva, rays, flame, back, ss, mix, cl, rnd, nz, mc

// corazon que late (escala con pulso)
function latido(x,y,s,t,color,pulso=1){
  const b=1+.08*Math.sin(t*7)*pulso;
  glow(x,y,260*s*b,'255,80,110',.55);
  heart(x,y,s*b,color||'#e8283c');
}

// corazon que se apaga (se pone gris y 'para')
function corazonParado(x,y,s,t,color){
  if(t<0){}
  const apagado = ss(0,1,t);
  glow(x,y,200*s,'120,120,130',.25);
  heart(x,y,s, mc(color||'#e8283c','#7f8b9a',apagado));
}

function escena(t){
  const k=SC(t), p=PR(k,t), G=CFG.golpe_frase??(TM.length-4);

  // ---- 0: gancho, tres corazones
  if(k<=1){
    seaB(t);
    const apaga = k===1;
    cam(1.03+.05*p,540,900,()=>{
      octo(540,900,1.25,t);
      // tres corazones flotando
      const hy=430, offs=[-150,0,150];
      for(let i=0;i<3;i++){
        const x=540+offs[i];
        const dim = apaga && i===1 ? ss(0,.5,t) : 0;
        const b=1+.07*Math.sin(t*6+i)* (dim?0:1);
        glow(x,hy,190*b,'255,80,110',.55*(1-dim));
        heart(x,hy,(.72*(1-dim*.35))*b, mc('#e8283c','#6f7b8c',dim));
      }
      if(apaga){
        // linea plana sobre el corazon central
        const by=hy-110;
        g.strokeStyle='#9fe8ff';g.lineWidth=6;g.beginPath();
        for(let i=0;i<=60;i++){const u=i/60, x=420+u*240, y=by + Math.sin(u*22)*10*(u>.55?0:1); i?g.lineTo(x,y):g.moveTo(x,y)}
        g.stroke();
        tag('se apaga',540,by-60,'#ff6b7d',M0(1)+.25,t,54);
      }
    });
    pill(CFG.gancho,-1,t);
  }

  // ---- 2: el corazon que manda sangre a todo el cuerpo
  else if(k===2){
    grad('#0a1a3a','#08203f');
    motes(t,40,'#bfeaff',.35);
    cam(1.03+.05*p,540,880,()=>{
      const b=1+.07*Math.sin(t*7);
      glow(540,760,420*b,'255,80,110',.5);
      heart(540,760,1.5*b,'#e8283c');
      // arterias/flechas hacia afuera
      for(let i=0;i<8;i++){
        const a=i/8*6.283+t*.2, r0=280, r1=380+.2*Math.sin(t*3+i)*30;
        const x0=540+Math.cos(a)*r0, y0=760+Math.sin(a)*r0;
        const x1=540+Math.cos(a)*r1, y1=760+Math.sin(a)*r1;
        line(x0,y0,x1,y1,8,'rgba(255,120,140,.8)');
        ell(x1,y1,12,12,'#ff93a6');
      }
      tag('sangre para todo',540,360,'#ffd5dc',M0(2)+.3,t,58);
    });
  }

  // ---- 3: lanzarse a chorro para escapar
  else if(k===3){
    seaB(t);
    const q=ss(M0(3)+.2,M0(3)+1.0,t);
    cam(1.02+.06*p,540,900,()=>{
      // chorro de agua
      for(let i=0;i<26;i++){
        const a=-.4+ (i/26)*.8;
        const rr0=120+q*640, x=540+Math.cos(a)*rr0, y=900+Math.sin(a-1.2)*rr0*.2-40;
        g.globalAlpha=1-q;ell(x,y,16+q*20,10+q*12,'#d7f3ff');g.globalAlpha=1;
      }
      octo(540+Math.sin(t*3)*30,900-q*90,1.25,t);
      tag('a chorro',540,360,'#bfeaff',M0(3)+.35,t,60);
    });
  }

  // ---- 4: la presion le aprieta las venas
  else if(k===4){
    seaB(t);
    cam(1.03+.05*p,540,930,()=>{
      const ap=ss(0,1,p);
      octo(540,930,1.22,t);
      // anillos de presion encogiendo
      for(let i=0;i<4;i++){
        const r=360-i*40-ap*40;
        g.strokeStyle=`rgba(255,180,90,${.5*(1-i/5)})`;g.lineWidth=8;
        g.beginPath();g.arc(540,930,r,0,7);g.stroke();
      }
      tag('presión',540,360,'#ffd28a',M0(4)+.3,t,70);
    });
  }

  // ---- 5: el corazon se para
  else if(k===5){
    grad('#130a1f','#2a0f2e');
    motes(t,30,'#ffc7d6',.3);
    cam(1.03+.05*p,540,860,()=>{
      const par=ss(M0(5),M0(5)+.45,t);
      glow(540,820,300,'255,90,110',.5*(1-par));
      heart(540,820,1.3*(1+.06*Math.sin(t*8)*(1-par)), mc('#e8283c','#77839a',par));
      // electro/linea plana
      if(par>.4){
        g.strokeStyle='#9fe8ff';g.lineWidth=8;g.beginPath();
        for(let i=0;i<=80;i++){const u=i/80,x=280+u*520,y=620+(u<.4?Math.sin(u*40)*12:0);i?g.lineTo(x,y):g.moveTo(x,y)}
        g.stroke();
      }
      tag('se para',540,380,'#9fe8ff',M0(5)+.5,t,70);
    });
  }

  // ---- 6: no nada mucho rato
  else if(k===6){
    seaB(t);
    cam(1.03+.04*p,540,920,()=>{
      octo(540,920+Math.sin(t*2)*6,1.18,t);
      // gotas de sudor
      for(let i=0;i<5;i++){const q=(t*.5+i*.2)%1; g.globalAlpha=1-q; ell(720+q*60,760+q*160,10,16,'#bfeaff'); g.globalAlpha=1;}
      tag('se cansa',540,360,'#bfeaff',M0(6)+.3,t,62);
    });
  }

  // ---- 7: camina despacio por el fondo
  else if(k===7){
    seaB(t,1300);
    cam(1.02+.05*p,540,980,()=>{
      // fondo del mar
      g.fillStyle='#0d3b56';g.fillRect(-300,1320,1700,800);
      ell(540,1330,700,90,'#0f4a68');
      // pulpo caminando
      const walk=Math.sin(t*3)*28;
      octo(540+walk,940,1.12,t);
    });
  }

  // ---- 8: quedarse quieto en la roca
  else if(k===8){
    seaB(t,1380);
    cam(1.02+.05*p,540,1000,()=>{
      g.fillStyle='#0d3b56';g.fillRect(-300,1400,1700,800);
      // roca
      ell(540,1420,420,110,'#415064');
      ell(540,1400,380,84,'#55657a');
      octo(540,1050+Math.sin(t*1.5)*4,1.0,t);
      tag('quieto',540,360,'#bfeaff',M0(8)+.3,t,60);
    });
  }

  // ---- 9: remate - el corazon que se guarda para otro
  else if(k===9){
    grad('#0e1a36','#08203f');
    motes(t,30,'#bfeaff',.3);
    cam(1.03+.05*p,540,940,()=>{
      octo(400,960,1.05,t);
      const q=ss(M0(9)+.2,M0(9)+.8,t);
      // corazon escondido, con tapa
      glow(760,850,200*q,'255,90,120',.35*q);
      heart(760,850,.7*q,'#c9364e');
      rr(690,790,140,26,13,'#7a4a2a');
      tag('se guarda',760,660,'#ffd5dc',M0(9)+.3,t,52);
    });
  }

  // ---- 10: golpe - "Igual que tu,"
  else if(k===10){
    noche(t);
    const q=ss(0,1,p);
    cam(1.05+.06*p,540,980,()=>{
      guy({m:mix(.3,-.4,q), lx:10, worry:1, lit:mix(.9,.35,q)});
    });
    hit(t,C0(10));
    tag('igual que tú,',540,360,'#ffd5dc',M0(10)+.25,t,66);
  }

  // ---- 11: ella te dijo que solo te veia como amigo
  else if(k===11){
    grad('#1a0a24','#3a1530');
    cam(1.03+.05*p,540,960,()=>{
      duo(t,{him:{m:-.5,lx:8,worry:1.1},her:{m:-.3,lx:-12,ly:2,worry:.1}});
    });
    hit(t,C0(11));
  }

  // ---- 12: seguiste ahi, quieto
  else if(k===12){
    grad('#150a1f','#2e132a');
    cam(1.04+.05*p,540,980,()=>{
      const q=ss(0,1,p);
      guy({m:mix(-.3,-.9,q), lx:0, worry:1.1, lit:mix(.5,.25,q)});
    });
    tag('quieto…',540,360,'#bfeaff',M0(12)+.4,t,70);
  }

  // ---- 13: si te queria
  else if(k===13){
    grad('#181026','#3a1830');
    motes(t,30,'#ffc7d6',.3);
    cam(1.03+.06*p,540,880,()=>{
      latido(540,800,1.25,t,'#ff5c76');
    });
    tag('sí te quería',540,360,'#ffd5dc',M0(13)+.25,t,64);
  }

  // ---- 14: solo no asi
  else{
    grad('#1a0a18','#4a1a2e');
    cam(1.04+.07*ss(M0(14),D,t),540,960,()=>{
      guy({m:-.9, lx:-10, worry:1.2, lit:.45});
      // corazon roto aparte
      const q=ss(M0(14)+.15,M0(14)+1.0,t);
      glow(800,700,200*q,'255,90,110',.4*q);
      heart(800,700,.7*q,'#c9364e');
      line(740,640,860,760,14,'#fff3');
      line(860,640,740,760,14,'#fff3');
    });
    fadeOut(t);
  }
}
