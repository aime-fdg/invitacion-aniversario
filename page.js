// Muestra el botón "Siguiente..." tras 5 segundos sin scroll
const feed = document.querySelector('.wrapped-feed');
const btn = document.getElementById('abajo');
const next = () => [...feed.children].find(s => s.getBoundingClientRect().top > 1);
// Falso mientras la sección de login siga ocupando la mayor parte de la pantalla
const left = () => feed.firstElementChild.getBoundingClientRect().bottom < innerHeight / 2;
let timer;

function wait() {
  btn.hidden = true;
  clearTimeout(timer);
  // Ni en el login ni en la última sección se arma el timer
  if (left() && next()) timer = setTimeout(() => btn.hidden = false, 5000);
}

feed.addEventListener('scroll', wait, { passive: true });
btn.addEventListener('click', () => next()?.scrollIntoView({ behavior: 'smooth' }));
wait();

// Fondo para navegadores sin animation-timeline
if (!CSS.supports('animation-timeline: scroll()')) {
  const [fondo] = feed.getAnimations();
  feed.addEventListener('scroll', () => {
    fondo.currentTime = 1000 * feed.scrollTop / (feed.scrollHeight - feed.clientHeight);
  }, { passive: true });
}
