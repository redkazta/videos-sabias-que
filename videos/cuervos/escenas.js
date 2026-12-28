// Retry batch: conserva cada ruta durante el render en Actions.
// Ilustración original: Los cuervos.
function sujeto(t,q){glow(540,990,320,'80,210,230',.14);ell(540,1020,250,175,'#222c3d');ell(400,890,110,100,'#303d52');poly([[310,875],[170,925],[320,940]],'#d69b42');ell(380,865,25,25,'#ffdf73');ell(387,865,12,12,'#101726');poly([[650,940],[810,800],[790,1080]],'#36465c');rr(780,1150,135,220,18,'#b9d9df');}
function escena(t){const k=SC(t),p=PR(k,t),q=Math.max(0,Math.min(1,k/Math.max(1,TM.length-1)));grad('#10182c','#45546b');rays(540,900,16,1700,t*.035,'#d9f6ff',.08);for(let i=0;i<5;i++){line(90,620+i*250,990,620+i*250,3,'rgba(220,245,255,.18)')}sujeto(t,q);if(k%3===1){g.globalAlpha=.3;ell(540,990,300,230,'rgba(240,255,255,.08)','#dcfbff',4);g.globalAlpha=1}fadeOut(t)}
