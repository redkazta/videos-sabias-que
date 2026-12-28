// Retry batch: conserva cada ruta durante el render en Actions.
// Ilustración original: La Luna se aleja.
function sujeto(t,q){glow(540,990,320,'80,210,230',.14);ell(330,1080,210,210,'#428ecb','#bdeaff',8);ell(790,800,135,135,'#dedfea','#fff3b8',7);ell(745,760,31,26,'#b7b8c7');ell(840,845,25,20,'#b7b8c7');line(530,1010,690,860,4,'#99ecff');for(let i=0;i<6;i++)ell(560+i*25,980-i*24,5,5,'#e4ffff');}
function escena(t){const k=SC(t),p=PR(k,t),q=Math.max(0,Math.min(1,k/Math.max(1,TM.length-1)));grad('#07152d','#304d7a');rays(540,900,16,1700,t*.035,'#d9f6ff',.08);for(let i=0;i<5;i++){line(90,620+i*250,990,620+i*250,3,'rgba(220,245,255,.18)')}sujeto(t,q);if(k%3===1){g.globalAlpha=.3;ell(540,990,300,230,'rgba(240,255,255,.08)','#dcfbff',4);g.globalAlpha=1}fadeOut(t)}
