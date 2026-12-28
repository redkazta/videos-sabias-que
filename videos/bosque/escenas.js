// El bosque que habla - dato curioso serio (sin golpe personal)
// Helper: red de raices y hongos
function raices(x, y, w, t, col) {
  col = col || 'rgba(180,230,180,.65)';
  for (let i = 0; i < 14; i++) {
    const x0 = x - w / 2 + i * (w / 14), h = 90 + rnd(i) * 120;
    g.beginPath(); g.moveTo(x0, y);
    g.quadraticCurveTo(x0 + 18 * Math.sin(t + i), y + h * .5, x0 + 30 * Math.sin(i * 2 + t), y + h);
    g.lineWidth = 5 + 3 * rnd(i + 3); g.strokeStyle = col; g.lineCap = 'round'; g.stroke();
    ell(x0 + 30 * Math.sin(i * 2 + t), y + h, 6, 6, '#c8f7c0');
  }
}

function hongo(x, y, s, c) {
  c = c || '#e8b76b';
  g.save(); g.translate(x, y); g.scale(s, s);
  rr(-8, -30, 16, 46, 8, '#f0e6cf');
  g.beginPath(); g.ellipse(0, -32, 34, 22, 0, Math.PI, 0); g.closePath(); g.fillStyle = c; g.fill();
  ell(-10, -40, 5, 4, 'rgba(255,255,255,.6)'); ell(12, -44, 4, 3, 'rgba(255,255,255,.6)');
  g.restore();
}

function escena(t) {
  const k = SC(t), p = PR(k, t), G = 10;

  // 0-1: gancho - bosque y red
  if (k <= 1) {
    forest(t);
    cam(1.03 + .05 * p, 540, 1000, () => {
      tree(300, 1150, 1.25, { t: t });
      tree(780, 1150, 1.25, { t: t + 1 });
      raices(540, 1180, 780, t);
      g.fillStyle = '#1f4a2a'; g.fillRect(-200, 1180, 1500, 40);
      motes(t, 40, '#bff7b0', .35);
    });
    pill(CFG.gancho, -1, t);
  }
  // 2: no se ve, bajo la tierra
  else if (k === 2) {
    grad('#2a3b1e', '#4a2d14');
    cam(1.03 + .05 * p, 540, 980, () => {
      raices(540, 700, 800, t);
      tree(540, 620, 1.1, { t: t });
      g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(-300, 700, 1700, 600);
    });
    tag('bajo la tierra', 540, 360, '#f7efc8', M0(2) + .3, t, 58);
  }
  // 3: red micorrizica
  else if (k === 3) {
    grad('#16210f', '#2e1f0f');
    cam(1.03 + .05 * p, 540, 900, () => {
      raices(540, 620, 900, t, 'rgba(150,255,190,.75)');
      hongo(340, 1080, 1.3);
      hongo(540, 1140, 1.6, '#d9a85a');
      hongo(760, 1060, 1.2, '#e0b070');
      tag('red micorrízica', 540, 360, '#bff7b0', M0(3) + .3, t, 58);
    });
  }
  // 4: hongos en las raices pasan agua y nutrientes
  else if (k === 4) {
    grad('#1c2a12', '#3a2410');
    cam(1.03 + .05 * p, 540, 940, () => {
      raices(540, 640, 900, t);
      const q = ss(0, 1, p);
      for (let i = 0; i < 6; i++) {
        const x = 180 + i * 140, y = 640 + 20 * Math.sin(t * 3 + i);
        ell(x, y + q * 260, 9, 9, '#7fd0ff');
      }
      tag('agua y nutrientes', 540, 360, '#bfeaff', M0(4) + .3, t, 54);
    });
  }
  // 5: el arbol da azucar y energia
  else if (k === 5) {
    grad('#243318', '#4a2d14');
    cam(1.03 + .05 * p, 540, 880, () => {
      tree(540, 1080, 1.3, { t: t });
      const q = ss(0, 1, p);
      for (let i = 0; i < 5; i++) ell(380 + i * 80, 980 - q * 220, 10, 10, '#ffe066');
      tag('azúcar y energía', 540, 360, '#ffe9a8', M0(5) + .3, t, 54);
    });
  }
  // 6: trato de los dos
  else if (k === 6) {
    grad('#1c2a12', '#3a2410');
    cam(1.03 + .05 * p, 540, 920, () => {
      tree(320, 1080, 1.05, { t: t });
      hongo(760, 1080, 1.7);
      raices(540, 1080, 700, t);
    });
    tag('un trato de dos', 540, 360, '#f7efc8', M0(6) + .3, t, 54);
  }
  // 7: los arboles se avisan
  else if (k === 7) {
    grad('#101b0e', '#2a1f12');
    cam(1.03 + .05 * p, 540, 940, () => {
      tree(250, 1120, 1.15, { t: t });
      tree(830, 1120, 1.15, { t: t + 2 });
      raices(540, 1115, 900, t);
      const q = ss(0, 1, p);
      g.strokeStyle = 'rgba(255,240,140,' + (.5 * q) + ')'; g.lineWidth = 8;
      g.beginPath(); g.moveTo(350, 900); g.quadraticCurveTo(540, 700 - q * 120, 730, 900); g.stroke();
    });
    tag('se avisan', 540, 360, '#ffe9a8', M0(7) + .25, t, 58);
  }
  // 8: ataque de plagas -> señales
  else if (k === 8) {
    grad('#241612', '#3a1f14');
    cam(1.03 + .05 * p, 540, 920, () => {
      tree(300, 1120, 1.1, { t: t });
      tree(780, 1120, 1.1, { t: t + 1 });
      raices(540, 1110, 900, t, 'rgba(255,190,140,.7)');
      for (let i = 0; i < 5; i++) ell(300 + 40 * Math.sin(t * 4 + i), 700 + i * 40, 7, 7, '#ff7a5c');
    });
    hit(t, C0(8));
    tag('manda señales', 540, 360, '#ffd5a8', M0(8) + .3, t, 54);
  }
  // 9: los otros se preparan
  else if (k === 9) {
    grad('#1c2a1a', '#2a3a20');
    cam(1.03 + .05 * p, 540, 920, () => {
      tree(250, 1120, 1.1, { t: t });
      tree(830, 1120, 1.1, { t: t + 2 });
      raices(540, 1110, 900, t, 'rgba(180,255,200,.7)');
      glow(540, 820, 300, '120,255,160', .35);
    });
    tag('se preparan antes', 540, 360, '#bff7b0', M0(9) + .3, t, 54);
  }
  // 10: arboles grandes alimentan pequenos
  else if (k === 10) {
    grad('#162410', '#2e2012');
    cam(1.03 + .05 * p, 540, 960, () => {
      tree(320, 1180, 1.55, { t: t });
      tree(300, 1185, .9, { t: t + 1 });
      raices(540, 1180, 700, t);
    });
    tag('alimentan a los pequeños', 540, 360, '#bff7b0', M0(10) + .3, t, 48);
  }
  // 11: conecta cada roca, raiz, vida
  else if (k === 11) {
    grad('#1c2a14', '#3a2410');
    cam(1.03 + .05 * p, 540, 950, () => {
      raices(540, 640, 900, t);
      for (let i = 0; i < 5; i++) ell(220 + i * 160, 1080 + 20 * Math.sin(t + i), 40, 22, '#8b95a5');
      hongo(540, 1100, 1.2);
    });
    tag('todo conecta', 540, 360, '#f7efc8', M0(11) + .3, t, 56);
  }
  // 12: como un internet bajo tus pies
  else if (k === 12) {
    grad('#0f1a0c', '#1c2a14');
    cam(1.03 + .05 * p, 540, 900, () => {
      raices(540, 560, 900, t, 'rgba(120,255,220,.8)');
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * 6.283 + t * .4;
        ell(540 + Math.cos(a) * 320, 640 + Math.sin(a) * 180, 12, 12, '#7fffe0');
      }
      tag('un internet bajo tus pies', 540, 360, '#9fffe6', M0(12) + .3, t, 48);
    });
  }
  // 13: lento pero mas antiguo
  else if (k === 13) {
    grad('#141c10', '#2a1f14');
    cam(1.03 + .05 * p, 540, 920, () => {
      tree(540, 1120, 1.4, { t: t });
      raices(540, 1090, 800, t);
    });
    tag('más antiguo que cualquiera', 540, 360, '#f7efc8', M0(13) + .3, t, 46);
  }
  // 14: sigue moviendose en silencio
  else {
    grad('#0e160c', '#1c2412');
    cam(1.03 + .05 * p, 540, 920, () => {
      raices(540, 620, 900, t, 'rgba(180,255,200,.6)');
      hongo(360, 1080, 1.2);
      hongo(720, 1100, 1.4, '#d9a85a');
      motes(t, 30, '#bff7b0', .3);
    });
    fadeOut(t);
  }
}
