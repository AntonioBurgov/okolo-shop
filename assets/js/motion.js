// The three movements everything here is made of: tiles between pages, a swipe with a spring, panels that follow the finger.
export const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const OUT = 'cubic-bezier(.23,1,.32,1)', INOUT = 'cubic-bezier(.77,0,.175,1)';

/* ---------- tiles ---------- */
let layer;
function tiles() {
  layer?.remove(); layer = document.createElement('div'); layer.className = 'tiles'; layer.setAttribute('aria-hidden', 'true');
  const W = innerWidth, H = innerHeight, cols = W < 700 ? 4 : 8, rows = W < 700 ? 8 : 5, taken = new Set(), list = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { // neighbouring cells sometimes join, so the grid looks uneven
    if (taken.has(r * cols + c)) continue;
    const w = c + 1 < cols && !taken.has(r * cols + c + 1) && Math.random() < .3 ? 2 : 1; if (w === 2) taken.add(r * cols + c + 1);
    const t = document.createElement('i'), x = Math.floor(c * W / cols), y = Math.floor(r * H / rows);
    t.style.cssText = `left:${x}px;top:${y}px;width:${Math.ceil((c + w) * W / cols) - x + 1}px;height:${Math.ceil((r + 1) * H / rows) - y + 1}px;transform-origin:${Math.random() < .5 ? 0 : 100}% ${Math.random() < .5 ? 0 : 100}%`;
    list.push(t); layer.append(t);
  }
  document.body.append(layer); return list;
}
const thin = () => ['scale(0,1)', 'scale(1,0)', 'scale(0,0)'][Math.floor(Math.random() * 3)];
export async function uncover() {
  const root = document.documentElement;
  if (still) { layer = document.createElement('div'); layer.className = 'tiles plain'; document.body.append(layer); root.classList.remove('covered'); await layer.animate({ opacity: [1, 0] }, { duration: 200, fill: 'forwards' }).finished; return layer.remove(); }
  const list = tiles(); root.classList.remove('covered');
  await Promise.all(list.map((t) => t.animate({ transform: ['none', thin()] }, { duration: 380, delay: Math.random() * 260, easing: INOUT, fill: 'both' }).finished)); layer.remove();
}
export async function cover() {
  if (still) return;
  await Promise.all(tiles().map((t) => t.animate({ transform: [thin(), 'none'] }, { duration: 300, delay: Math.random() * 160, easing: OUT, fill: 'both' }).finished));
}
export const clearTiles = () => { layer?.remove(); document.documentElement.classList.remove('covered'); };

/* ---------- one number the finger moves and a spring finishes ---------- */
/** o: el, unit() px per step, render(p), snap(p, v, from), limit?(p), settled?(p), press?(event) for a tap that did not drag */
export function swipe(o) {
  let p = 0, v = 0, goal = 0, raf = 0, last = 0, drag = null;
  const draw = () => o.render(p);
  function tick(now) {
    const dt = Math.min(.032, (now - last) / 1000 || .016); last = now;
    for (let i = 0; i < 4; i++) { const h = dt / 4; v += ((goal - p) * 150 - v * 23) * h; p += v * h; }
    if (Math.abs(goal - p) < .0015 && Math.abs(v) < .01) { p = goal; v = 0; raf = 0; draw(); o.settled?.(p); return; }
    draw(); raf = requestAnimationFrame(tick);
  }
  const go = (to, vel = v) => { goal = to; v = vel; if (still) { p = goal; v = 0; draw(); return o.settled?.(p); } if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  o.el.addEventListener('pointerdown', (e) => {
    if (e.button || drag) return; cancelAnimationFrame(raf); raf = 0;
    drag = { id: e.pointerId, x: e.clientX, p, from: Math.round(goal), moved: false, log: [[e.timeStamp, e.clientX]] };
  });
  o.el.addEventListener('pointermove', (e) => {
    if (e.pointerId !== drag?.id) return; const dx = e.clientX - drag.x;
    if (!drag.moved) { if (Math.abs(dx) < 6) return; drag.moved = true; drag.x = e.clientX; o.el.setPointerCapture(e.pointerId); o.el.classList.add('dragging'); return; }
    drag.log.push([e.timeStamp, e.clientX]); if (drag.log.length > 6) drag.log.shift();
    p = drag.p - dx / o.unit(); if (o.limit) p = o.limit(p); draw();
  });
  const end = (e) => {
    if (e.pointerId !== drag?.id) return; const d = drag; drag = null; o.el.classList.remove('dragging');
    if (!d.moved) { go(goal, 0); if (e.type === 'pointerup') o.press?.(e); return; }
    const [t0, x0] = d.log[0], [t1, x1] = d.log.at(-1), fresh = e.timeStamp - t1 < 60 && t1 > t0;
    const vel = fresh ? -(x1 - x0) / (t1 - t0) * 1000 / o.unit() : 0; go(o.snap(p, vel, d.from), vel);
  };
  o.el.addEventListener('pointerup', end); o.el.addEventListener('pointercancel', end);
  draw(); return { go: (to) => go(to), get at() { return goal; }, draw };
}

/* ---------- panels: <dialog> with .scrim and .card ---------- */
/** axis 'y' closes down, 'x' closes right. Returns {open, close}. */
export function panel(dlg, axis) {
  const card = dlg.querySelector('.card'), scrim = dlg.querySelector('.scrim'), size = () => axis === 'y' ? card.offsetHeight : card.offsetWidth;
  const at = (px) => `translate${axis.toUpperCase()}(${px}px)`; let timer = 0, drag = null, back = null;
  const set = (px, ms, ease = 'cubic-bezier(.32,.72,0,1)') => {
    card.style.transition = ms ? `transform ${ms}ms ${ease}` : 'none'; scrim.style.transition = ms ? `opacity ${ms}ms ${ease}` : 'none';
    card.style.transform = at(px); scrim.style.opacity = 1 - Math.min(1, Math.max(0, px / size()));
  };
  const quick = still ? 1 : 0;
  function open() {
    clearTimeout(timer); if (!dlg.open) { back = document.activeElement; dlg.showModal(); document.documentElement.classList.add('locked'); card.scrollTop = 0; card.classList.toggle('scrolls', axis === 'y' && card.scrollHeight > card.clientHeight + 1); set(size(), 0); card.getBoundingClientRect(); }
    dlg.classList.remove('leaving'); set(0, quick || 460);
  }
  function close(ms = 320) {
    if (!dlg.open || dlg.classList.contains('leaving')) return Promise.resolve(); dlg.classList.add('leaving'); set(size(), quick || ms);
    return new Promise((r) => { timer = setTimeout(() => { dlg.classList.remove('leaving'); dlg.close(); document.documentElement.classList.remove('locked'); back?.focus?.({ preventScroll: true }); r(); }, quick || ms); });
  }
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  scrim.addEventListener('click', () => close());
  dlg.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) close(); });
  const pos = (e) => axis === 'y' ? e.clientY : e.clientX;
  card.addEventListener('pointerdown', (e) => { // caught mid-way it stays where it is and follows the finger
    if (e.button || e.target.closest('input,.no-drag') || (card.classList.contains('scrolls') && !e.target.closest('.sheet-head')) || (e.pointerType === 'mouse' && axis === 'x')) return;
    const m = new DOMMatrix(getComputedStyle(card).transform); drag = { id: e.pointerId, s: pos(e), base: axis === 'y' ? m.f : m.e, moved: false, log: [] };
  });
  card.addEventListener('pointermove', (e) => {
    if (e.pointerId !== drag?.id) return; const d = pos(e) - drag.s;
    if (!drag.moved) { if (Math.abs(d) < 8) return; drag.moved = true; drag.s = pos(e); clearTimeout(timer); dlg.classList.remove('leaving'); card.setPointerCapture(e.pointerId); return; }
    drag.log.push([e.timeStamp, pos(e)]); if (drag.log.length > 6) drag.log.shift();
    const to = drag.base + d; set(to < 0 ? to * .2 : to, 0);
    drag.now = to;
  });
  const up = (e) => {
    if (e.pointerId !== drag?.id) return; const d = drag; drag = null; if (!d.moved || !d.log.length) return;
    const [t0, a] = d.log[0], [t1, b] = d.log.at(-1), v = t1 > t0 && e.timeStamp - t1 < 60 ? (b - a) / (t1 - t0) : 0; // px per ms
    if (v > .5 || (d.now > size() * .4 && v > -.3)) { const left = size() - d.now; close(Math.min(320, Math.max(140, v > 0 ? left / v * 1.4 : 320))); } else set(0, quick || 280, OUT);
const eat = (c) => { c.stopPropagation(); c.preventDefault(); }; addEventListener('click', eat, true); setTimeout(() => removeEventListener('click', eat, true), 30); // a drag that ends on a button is not a press
  };
  card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
  return { open, close, card, dlg };
}
