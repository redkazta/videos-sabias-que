// Una escena por frase. k = numero de frase (0 es la primera), p = avance 0..1 dentro de la frase.
// M0(i)/E0(i) = inicio/fin de la frase i; C0(i) = cambio de escena; D = segundo del golpe final.
function escena(t){
 const k=SC(t),p=PR(k,t),G=TM.length-4; // G: frase del golpe; cambiala por golpe_frase
 if(k<G){fondo('#8fdcf5','#cfeef5',t);suelo(1250,'#7cc56b','#5fae5a');cam(1.02+.05*p,540,900,()=>{him(t,{m:.6})});if(k<=1)pill(CFG.gancho,-1,t)}
 else if(k<TM.length-1){noche(t);cam(1.03+.05*p,540,960,()=>duo(t,{him:{m:.4,lx:15,worry:.8},her:{m:.4,lx:-13}}));hit(t,C0(G))}
 else{noche(t,'#1a0a18','#5a2438');cam(1.03+.07*p,540,980,()=>trio(t,ss(C0(k)+.2,E0(k),t)));fadeOut(t)}
}
