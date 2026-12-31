// Muestra el botón "Siguiente..." tras 5 segundos sin scroll
const feed = document.querySelector('.wrapped-feed');
const btn = document.getElementById('abajo');
const next = () => [...feed.children].find(s => s.getBoundingClientRect().top > 1);
let timer;

function wait() {
  btn.hidden = true;
  clearTimeout(timer);
  timer = setTimeout(() => btn.hidden = !next(), 5000);
}

feed.addEventListener('scroll', wait, { passive: true });
btn.addEventListener('click', () => next()?.scrollIntoView({ behavior: 'smooth' }));
wait();
