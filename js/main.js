// Partículas flotantes del fondo
(function(){
  const cont=document.querySelector('.sparkles');
  for(let i=0;i<35;i++){
    const s=document.createElement('span');
    s.className='sparkle';
    const t=Math.random()*5+2;
    s.style.width=s.style.height=t+'px';
    s.style.left=Math.random()*100+'%';
    s.style.animationDuration=(Math.random()*10+8)+'s';
    s.style.animationDelay=(-Math.random()*15)+'s';
    cont.appendChild(s);
  }
})();

// ---------- MÚSICA ----------
const musica=document.getElementById('musica');
const musicaBtn=document.getElementById('musicaBtn');
musica.volume=0.6;
function actualizarBtn(){musicaBtn.textContent=(musica.paused||musica.muted)?'🔇':'🔊'}
function tocar(){musica.play().then(actualizarBtn).catch(()=>{})}
musicaBtn.addEventListener('click',e=>{
  e.stopPropagation();
  if(musica.paused){musica.muted=false;tocar()}else{musica.pause()}
  actualizarBtn();
});

// ---------- NAVEGACIÓN SIN RECARGAR ----------
let actual=document.querySelector('.vista.activa');
function mostrar(){
  const id=(location.hash||'#inicio').slice(1);
  const destino=document.getElementById(id);
  if(!destino||!destino.classList.contains('vista')||destino===actual)return;
  actual.classList.add('saliendo');
  setTimeout(()=>{
    actual.classList.remove('activa','saliendo');
    destino.classList.add('activa');
    actual=destino;
    window.scrollTo(0,0);
  },350);
}
window.addEventListener('hashchange',mostrar);
mostrar();

// ---------- EFECTO 3D DEL PERSONAJE ----------
(function(){
  const p=document.querySelector('.personaje');
  document.addEventListener('mousemove',e=>{
    p.style.setProperty('--mx',((e.clientX/innerWidth-.5)*20)+'px');
    p.style.setProperty('--my',((e.clientY/innerHeight-.5)*12)+'px');
  });
})();

// ---------- INICIO: click -> video de intro -> página ----------
const MUSICA_DURANTE_INTRO=false; // true = la música suena también durante el video
const portada=document.getElementById('portada');
const intro=document.getElementById('intro');
const introVideo=document.getElementById('introVideo');

function revelar(){
  if(!document.body.classList.contains('pre'))return;
  intro.classList.add('fuera');
  document.body.classList.remove('pre');
  setTimeout(()=>{intro.hidden=true},600);
  // videos de los lados: solos y sin audio
  document.querySelectorAll('video.lado').forEach(v=>{
    v.muted=true;v.defaultMuted=true;v.loop=true;
    const p=v.play(); if(p&&p.catch)p.catch(()=>{});
  });
  // personaje en video: arranca desde el principio al aparecer la página
  const pv=document.querySelector('.personaje video');
  if(pv){pv.muted=true;pv.currentTime=0;const q=pv.play();if(q&&q.catch)q.catch(()=>{});}
  if(!MUSICA_DURANTE_INTRO)tocar();
}
const oscuro=document.getElementById('oscuro');
const abismo=new Audio('audio/inicio.wav');
abismo.preload='auto';

// 3) termina el audio -> se aclara la pantalla y empieza el video
function empezarVideo(){
  if(!intro.hidden)return;
  intro.hidden=false;
  if(MUSICA_DURANTE_INTRO)tocar();
  const p=introVideo.play(); if(p&&p.catch)p.catch(revelar);
  oscuro.classList.remove('encendido');
}
abismo.addEventListener('ended',empezarVideo);
abismo.addEventListener('error',empezarVideo);

// 1) click -> 2) pantalla oscura + audio
portada.addEventListener('click',()=>{
  portada.classList.add('fuera');
  setTimeout(()=>{portada.hidden=true},600);
  oscuro.classList.add('encendido');
  const p=abismo.play(); if(p&&p.catch)p.catch(empezarVideo);
});
introVideo.addEventListener('ended',revelar);
introVideo.addEventListener('error',revelar);
document.getElementById('saltar').addEventListener('click',()=>{introVideo.pause();revelar()});

// ---------- SONIDOS DE LOS BOTONES ----------
const SONIDOS_CLICK=['audio/click1.mp3','audio/click2.mp3'].map(src=>{
  const a=new Audio(src);a.preload='auto';a.volume=0.7;return a;
});
// En fase de captura para que suene aunque otro código detenga el evento
document.addEventListener('click',e=>{
  if(!e.target.closest('.btn,button'))return;
  const base=SONIDOS_CLICK[Math.floor(Math.random()*SONIDOS_CLICK.length)];
  const s=base.cloneNode(); // permite que se solapen si pulsan rápido
  s.volume=base.volume;
  const p=s.play(); if(p&&p.catch)p.catch(()=>{});
},true);
