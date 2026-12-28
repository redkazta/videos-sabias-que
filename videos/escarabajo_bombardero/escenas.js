// Retry batch: conserva cada ruta durante el render en Actions.
// Ilustración original: El escarabajo bombardero.
function sujeto(t,q){glow(540,990,320,'80,210,230',.14);ell(540,1010,210,160,'#6b5427','#30281e',8);ell(540,845,110,88,'#473b25','#1c1a19',8);line(440,1000,640,1000,9,'#1d1a18');for(const x of[380,700])line(x,1050,x-100,1190,18,'#30281e');for(let i=0;i<8;i++)ell(770+i*27,900-i*38,13,11,'rgba(255,160,50,.7)');}
function escena(t){const k=SC(t),p=PR(k,t),q=Math.max(0,Math.min(1,k/Math.max(1,TM.length-1)));grad('#261d16','#99652c');rays(540,900,16,1700,t*.035,'#d9f6ff',.08);for(let i=0;i<5;i++){line(90,620+i*250,990,620+i*250,3,'rgba(220,245,255,.18)')}sujeto(t,q);if(k%3===1){g.globalAlpha=.3;ell(540,990,300,230,'rgba(240,255,255,.08)','#dcfbff',4);g.globalAlpha=1}fadeOut(t)}
