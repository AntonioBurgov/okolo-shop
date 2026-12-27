import { $, $$, bag, say } from './app.js';
import { LOOKS, find, pic, href } from './data.js';
import { euro } from './cart-core.js';
import { wrap, place, snap, focus } from './orbit-core.js';
import { swipe, still } from './motion.js';

/* ---------- the ring ---------- */
const ring = $('#ring'), figs = $$('.fig', ring), n = figs.length, text = $('#orbit-text'), look = $('#look'), list = $('.pieces', look), dashes = $('.dashes', look), mod = (i) => ((i % n) + n) % n;
const parts = figs.map((f) => ({ f, grey: $('.grey', f), col: $('.col', f), dots: $('.dots', f) }));
let R = 160, shown = -1; const measure = () => { R = Math.min(ring.clientWidth * (innerWidth < 700 ? .43 : .36), ring.clientHeight * .82); };
function fill(i) {
  if (i === shown) return; shown = i; active(i); const l = LOOKS[i];
  $('h3', text).textContent = l.name; $('p', text).textContent = l.text; const a = $('.price-pill', text); a.textContent = euro(l.price); a.href = href(l); a.setAttribute('aria-label', `${l.name}, целият комплект за ${euro(l.price)}`);
  $('.look-head span', look).textContent = `${l.dots.length} парчета`;
  list.innerHTML = l.dots.map(([id], k) => { const p = find(id); return `<li><button data-sheet="${id}"><span class="piece-pic"><img src="${pic(p, '', 's')}" alt="" draggable="false"><i>${k + 1}</i></span><span class="piece-txt"><span>${p.name}</span><b>${euro(p.price)}</b></span><span class="piece-plus" aria-hidden="true"></span></button></li>`; }).join('');
  dashes.innerHTML = l.dots.map((_, k) => `<i${k ? '' : ' class="on"'}></i>`).join(''); list.scrollLeft = 0;
}
function render(p) {
  const f = focus(p), front = mod(Math.round(p)); fill(front);
  parts.forEach((q, i) => {
    const s = place(wrap(i - p, n)); q.f.style.transform = `translate3d(${s.x * R}px,0,0) scale(${s.scale})`; q.f.style.opacity = s.opacity; q.f.style.zIndex = Math.round(s.z * 10) + 10;
    q.col.style.opacity = s.colour; q.grey.style.opacity = s.colour > .98 ? 0 : 1; q.dots.style.opacity = i === front ? Math.max(0, f * 2 - 1) : 0;
  });
  text.style.opacity = look.style.opacity = f; text.style.transform = `translateY(${(1 - f) * 6}px)`;
}
function active(i) { figs.forEach((f, k) => { f.classList.toggle('front', k === i); k === i ? f.removeAttribute('aria-hidden') : f.setAttribute('aria-hidden', 'true'); $('.dots', f).inert = k !== i; }); }
measure(); fill(0);
const spin = swipe({ el: ring, unit: () => R * .75, render, snap, settled: (p) => { if (Math.round(p)) say(LOOKS[mod(Math.round(p))].name); },
  press: (e) => { // a tap on a side figure brings it to the front
    if (e.target.closest('button')) return; const box = ring.getBoundingClientRect(), dx = e.clientX - box.left - box.width / 2; if (Math.abs(dx) > R * .38) turn(Math.sign(dx) * (Math.abs(dx) > R * .86 ? 2 : 1)); } });
const turn = (d) => { spin.go(spin.at + d); };
$('.prev', ring).onclick = () => turn(-1); $('.next', ring).onclick = () => turn(1);
$('#kolekciya').addEventListener('keydown', (e) => { if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' || e.target.closest('.pieces')) return; e.preventDefault(); turn(e.key === 'ArrowLeft' ? -1 : 1); });
addEventListener('resize', () => { measure(); spin.draw(); });
list.addEventListener('scroll', () => { const w = list.firstElementChild?.offsetWidth || 1, max = list.scrollWidth - list.clientWidth, k = max > 4 ? Math.round(list.scrollLeft / max * (list.children.length - 1)) : 0; [...dashes.children].forEach((d, i) => d.classList.toggle('on', i === k)); }, { passive: true });

/* ---------- the rail of whole sets ---------- */
const rail = $('#rail');
$$('.featured .arrows button').forEach((b) => { b.onclick = () => rail.scrollBy({ left: +b.dataset.by * (rail.firstElementChild.offsetWidth + 14), behavior: still ? 'auto' : 'smooth' }); });
const ends = () => { const [a, b] = $$('.featured .arrows button'); a.disabled = rail.scrollLeft < 4; b.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4; };
rail.addEventListener('scroll', ends, { passive: true }); addEventListener('resize', ends); ends();
rail.addEventListener('click', (e) => {
  const b = e.target.closest('[data-look]'); if (!b) return; const l = find(b.dataset.look), tile = b.closest('.tile'), img = $('img', tile), next = new Image(); next.src = pic(l, b.dataset.color, 's'); next.alt = '';
  $$('[data-look]', tile).forEach((x) => x.setAttribute('aria-pressed', x === b)); $('a', tile).href = href(l, b.dataset.color); $('.plus', tile).dataset.color = b.dataset.color;
  next.decode().catch(() => {}).then(() => { img.after(next); if (still) return img.remove(); next.animate({ opacity: [0, 1] }, { duration: 260, easing: 'ease' }); img.animate({ opacity: [1, 0] }, { duration: 260, easing: 'ease', fill: 'forwards' }).finished.then(() => img.remove()); });
});
