// Las placas de Blender son la escena principal; Canvas queda para rótulos y movimiento.
const ROTULOS=[
 'HECES EN FORMA DE CUBO',
 'NO SE TALLAN DESPUÉS',
 'SE FORMAN DENTRO',
 'EN EL TRAMO FINAL',
 'DISTINTA RIGIDEZ',
 'ALGUNAS ZONAS CEDEN MÁS',
 'CONTRACCIONES QUE EMPUJAN',
 'AVANZAN DE FORMA DISTINTA',
 'CARAS PLANAS Y ESQUINAS',
 'MEDICIÓN DEL TEJIDO',
 'SIMULACIÓN DIGITAL',
 'EL MODELO REPRODUCE LAS ESQUINAS',
 'EL ORIGEN SIGUE ABIERTO'
];

function escena(t){
 const k=SC(t),p=PR(k,t);
 // taller.py exige una placa por frase cuando esta carpeta incluye blender_scene.py.
 if(!placa(k,t,1.015+0.012*p,0,0))throw new Error('Falta la placa Blender de la escena '+k);
 if(k===0)recorte(35,595,725,755,t);
 else if(k===1)recorte(-35,830,470,490,t);
 else if(k===2)recorte(-50,820,455,475,t);
 else if(k===12)recorte(35,610,700,730,t);
 const tam=k===11?40:(k===4||k===10||k===12?45:48);
 tag(ROTULOS[k],540,350,'#fff0a8',M0(k)+.18,t,tam);
 if(k===2||k===3||k===4||k===5||k===6||k===7||k===9||k===10||k===11){
  g.save();g.globalAlpha=.28+.12*Math.sin(t*1.6);glow(540,960,460,'54,214,199',.16);g.restore();
 }
 if(k===12)fadeOut(t);
 g.globalAlpha=1;
}
