import { createMapCamera } from './VIBE-HACK-BLACK-main/mapa-camera.js';

const viewport = document.querySelector('#viewport');
const world = document.querySelector('#world');
const cards = [...world.querySelectorAll('article')];
const nodes = cards.map(card => ({
  id: card.id,
  x: Number(card.style.getPropertyValue('--x')),
  y: Number(card.style.getPropertyValue('--y'))
}));
document.body.classList.add('enhanced');
const camera = createMapCamera(viewport, world, nodes);
const links = [...document.querySelectorAll('nav a')];
let frame;
function select(animate) {
  cancelAnimationFrame(frame);
  const index = Math.max(0, nodes.findIndex(node => '#' + node.id === location.hash));
  const target = nodes[index];
  links.forEach((link, i) => {
    if (i === index) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
    cards[i].inert = i !== index;
  });
  const start = camera.get();
  const zoom = Math.min(1, (viewport.clientHeight - 20) / cards[index].offsetHeight);
  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    camera.set(target, zoom);
    return;
  }
  const began = performance.now();
  function move(now) {
    const t = Math.min(1, (now - began) / 620);
    const p = t*t*(3-2*t);
    camera.set({x:start.x+(target.x-start.x)*p, y:start.y+(target.y-start.y)*p}, start.zoom+(zoom-start.zoom)*p);
    if (t < 1) frame = requestAnimationFrame(move);
  }
  frame = requestAnimationFrame(move);
}
links.forEach(link => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  select(true);
}));
window.addEventListener('popstate', () => select(true));
window.addEventListener('resize', () => select(false));
select(false);
