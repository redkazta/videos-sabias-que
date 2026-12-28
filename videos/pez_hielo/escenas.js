// Retry batch: conserva cada ruta durante el render en Actions.
// Ilustración original: El pez de hielo.
function sujeto(t,q){glow(540,990,320,'80,210,230',.14);ell(520,1000,250,125,'#b8d9e8','#effaff',9);poly([[290,1000],[180,890],[180,1110]],'#8bb9cc');ell(690,970,23,23,'#fff');ell(695,970,11,11,'#142238');for(let i=0;i<8;i++)ell(780+i%4*45,1120+Math.floor(i/4)*65,16,22,'rgba(240,250,255,.4)','#d9f7ff',3);}
function escena(t){const k=SC(t),p=PR(k,t),q=Math.max(0,Math.min(1,k/Math.max(1,TM.length-1)));grad('#10263e','#668fac');rays(540,900,16,1700,t*.035,'#d9f6ff',.08);for(let i=0;i<5;i++){line(90,620+i*250,990,620+i*250,3,'rgba(220,245,255,.18)')}sujeto(t,q);if(k%3===1){g.globalAlpha=.3;ell(540,990,300,230,'rgba(240,255,255,.08)','#dcfbff',4);g.globalAlpha=1}fadeOut(t)}
