// La luz de las luciérnagas - dato curioso serio (sin golpe personal)
// luciernaga(x,y,s,t,brillo): small glowing insect

function luciernaga(x, y, s, t, b) {
  b = b === undefined ? 1 : b;
  g.save(); g.translate(x + Math.sin(t * 3 + y) * 20, y + Math.cos(t * 2.3 + x) * 14);
  glow(0, 0, 90 * s, '255,240,130', .8 * b);
  ell(0, 0, 14 * s, 10 * s, '#3a3a24');
  ell(-18 * s, 0, 9 * s, 12 * s, '#2b2b1a');
  g.beginPath(); g.arc(0, 0, 22 * s, 0, 7); g.fillStyle = 'rgba(255,245,150,' + (.35 * b) + ')'; g.fill();
  ell(0, 0, 6 * s, 6 * s, '#fffad0');
  g.restore();
}

function brillos(t, n) {
  for (let i = 0; i < n; i++) {
    const x = 120 + rnd(i) * 840, y = 420 + rnd(i + 30) * 700;
    const b = .45 + .55 * Math.abs(Math.sin(t * 2 + i));
    luciernaga(x, y, .6 + .3 * rnd(i + 7), t, b);
  }
}

function escena(t) {
  const k = SC(t), p = PR(k, t);

  // 0-1: gancho, luciernagas de noche
  if (k <= 1) {
    sky(t, '#04060f', '#12102a', 180);
    cam(1.03 + .05 * p, 540, 960, () => {
      brillos(t, 16);
      hill();
    });
    pill(CFG.gancho, -1, t);
  }
  // 2: luz fria (no caliente)
  else if (k === 2) {
    grad('#070b1a', '#151033');
    cam(1.03 + .05 * p, 540, 900, () => {
      glow(540, 800, 340, '180,220,255', .5);
      ell(540, 800, 150, 150, '#eaf7ff');
      ell(540, 800, 100, 100, '#bfe3ff');
      // termometro frio
      rr(780, 640, 60, 300, 30, 'rgba(255,255,255,.15)');
      rr(800, 820, 20, 100, 10, '#4fb3ff');
      tag('luz fría', 540, 360, '#bfe3ff', M0(2) + .3, t, 64);
    });
  }
  // 3: luciferina
  else if (k === 3) {
    grad('#080a18', '#161136');
    cam(1.03 + .05 * p, 540, 900, () => {
      glow(540, 800, 380, '255,240,130', .45);
      // gotita / sustancia
      ell(540, 820, 150, 180, '#ffe07a');
      ell(500, 760, 46, 56, 'rgba(255,255,255,.4)');
      tag('luciferina', 540, 360, '#ffe07a', M0(3) + .3, t, 64);
    });
  }
  // 4: oxigeno + enzima -> brillar
  else if (k === 4) {
    grad('#080a18', '#161136');
    cam(1.03 + .05 * p, 540, 900, () => {
      glow(540, 820, 420, '255,240,130', .6);
      ell(540, 820, 130, 130, '#fff3b0');
      for (let i = 0; i < 4; i++) {
        const a = i / 4 * 6.283 + t * .5;
        ell(540 + Math.cos(a) * 170, 820 + Math.sin(a) * 170, 26, 26, '#bfe3ff');
      }
      tag('¡brillar!', 540, 360, '#fff3b0', M0(4) + .3, t, 70);
    });
  }
  // 5: casi no genera calor / no se queman
  else if (k === 5) {
    grad('#0a0c1c', '#181238');
    cam(1.03 + .05 * p, 540, 900, () => {
      luciernaga(540, 820, 2.2, t, .6 + .4 * Math.abs(Math.sin(t * 4)));
      tag('no se queman', 540, 360, '#bfe3ff', M0(5) + .3, t, 54);
    });
  }
  // 6: brillan mas de noche y sin luna
  else if (k === 6) {
    sky(t, '#03040c', '#0d0c22', 200);
    cam(1.03 + .05 * p, 540, 960, () => {
      brillos(t, 22);
      hill();
    });
    tag('sin luna, más luz', 540, 360, '#fff3b0', M0(6) + .3, t, 52);
  }
  // 7: de dia no se ven
  else if (k === 7) {
    day(t);
    cam(1.03 + .05 * p, 540, 900, () => {
      ell(540, 860, 26, 14, '#2b2b1a');
      ell(510, 862, 12, 16, '#2b2b1a');
    });
    tag('de día no se ven', 540, 360, '#2a3a20', M0(7) + .3, t, 52);
  }
  // 8: cada especie tiene su parpadeo
  else if (k === 8) {
    sky(t, '#04060f', '#12102a', 160);
    cam(1.03 + .05 * p, 540, 900, () => {
      for (let i = 0; i < 5; i++) {
        const x = 180 + i * 180, y = 720 + 40 * Math.sin(t * 2 + i);
        const b = .3 + .7 * Math.abs(Math.sin(t * (3 + i) + i));
        luciernaga(x, y, 1.1, t, b);
        glow(x, y + 80, 80, '255,240,130', b * .5);
      }
    });
    tag('cada uno su parpadeo', 540, 360, '#fff3b0', M0(8) + .3, t, 50);
  }
  // 9: hablan en codigo
  else if (k === 9) {
    sky(t, '#04060f', '#12102a', 160);
    cam(1.03 + .05 * p, 540, 900, () => {
      const q = ss(0, 1, p);
      for (let i = 0; i < 8; i++) {
        const x = 200 + i * 90, b = (Math.floor(t * 4 + i) % 3 === 0 ? 1 : .15);
        ell(x, 840, 14, 14, 'rgba(255,240,130,' + b + ')');
      }
      luciernaga(540, 700, 1.6, t, q);
    });
    tag('un código de luz', 540, 360, '#ffe07a', M0(9) + .3, t, 54);
  }
  // 10: atrae pareja y avisa peligro
  else if (k === 10) {
    sky(t, '#04060f', '#12102a', 160);
    cam(1.03 + .05 * p, 540, 900, () => {
      luciernaga(400, 840, 1.4, t, .9);
      luciernaga(700, 840, 1.4, t + 1, .9);
      heart(540, 720, .5 + .05 * Math.sin(t * 8), '#ffb3c0');
    });
    tag('atrae y avisa', 540, 360, '#ffd5dc', M0(10) + .3, t, 54);
  }
  // 11: cientificos la usan para investigar enfermedades
  else if (k === 11) {
    grad('#0a0c20', '#1a1638');
    cam(1.03 + .05 * p, 540, 900, () => {
      glow(540, 820, 380, '150,220,255', .45);
      ell(540, 820, 160, 160, '#1f2b45');
      ell(540, 820, 130, 130, '#3c6ea0');
      luciernaga(540, 820, 1.2, t, .8);
    });
    tag('la ciencia la usa', 540, 360, '#bfe3ff', M0(11) + .3, t, 52);
  }
  // 12: una luz en el cuerpo
  else if (k === 12) {
    grad('#080a18', '#161136');
    cam(1.03 + .05 * p, 540, 900, () => {
      ell(540, 860, 190, 220, '#243a55');
      ell(540, 840, 90, 120, '#ffe07a');
      glow(540, 840, 300, '255,240,130', .6);
    });
    tag('luz en el cuerpo', 540, 360, '#fff3b0', M0(12) + .3, t, 52);
  }
  // 13: existe desde hace millones de anos
  else if (k === 13) {
    sky(t, '#04060f', '#12102a', 170);
    cam(1.03 + .05 * p, 540, 900, () => {
      brillos(t, 18);
      tag('más antiguo que nosotros', 540, 360, '#ffe07a', M0(13) + .3, t, 46);
    });
  }
  // 14: un pequeno milagro en la noche
  else {
    sky(t, '#04060f', '#12102a', 180);
    cam(1.03 + .05 * p, 540, 960, () => {
      brillos(t, 24);
      hill();
    });
    fadeOut(t);
  }
}
