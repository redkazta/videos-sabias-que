// Retry batch: conserva cada ruta durante el render en Actions.
// Ilustración original: El camarón pistola.
function sujeto(t,q){glow(540,990,320,'80,210,230',.14);ell(520,1000,190,130,'#ee8557');ell(370,920,75,70,'#dc6b50');ell(400,905,18,18,'#fff');ell(405,905,9,9,'#171d2c');line(650,970,850,830,28,'#f2ad62');ell(850,780,55+70*q,55+70*q,'rgba(190,245,255,.35)','#ecffff',6);}
function escena(t){const k=SC(t),p=PR(k,t),q=Math.max(0,Math.min(1,k/Math.max(1,TM.length-1)));grad('#062d39','#147f78');rays(540,900,16,1700,t*.035,'#d9f6ff',.08);for(let i=0;i<5;i++){line(90,620+i*250,990,620+i*250,3,'rgba(220,245,255,.18)')}sujeto(t,q);if(k%3===1){g.globalAlpha=.3;ell(540,990,300,230,'rgba(240,255,255,.08)','#dcfbff',4);g.globalAlpha=1}fadeOut(t)}
