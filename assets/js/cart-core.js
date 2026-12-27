// Bag arithmetic, no page access: every function returns a new list.
import { ITEMS, find } from './data.js';
export const FREE_FROM = 100, SHIP = 4.5, MAX = 9, CODE = 'OKOLO10';
const round = (n) => Math.round(n * 100) / 100;
const same = (a, b) => a.id === b.id && a.color === b.color && a.sizes.join() === b.sizes.join();
const qtyOk = (q) => Math.min(MAX, Math.max(1, Math.trunc(q) || 1));

export function add(cart, { id, color, sizes }) {
  const line = { id, color, sizes, qty: 1 }, i = cart.findIndex((l) => same(l, line));
  return i < 0 ? [...cart, line] : cart.map((l, k) => k === i ? { ...l, qty: Math.min(MAX, l.qty + 1) } : l);
}
export const setQty = (cart, i, qty) => qty < 1 ? cart.filter((_, k) => k !== i) : cart.map((l, k) => k === i ? { ...l, qty: qtyOk(qty) } : l);
export const codeOk = (code) => String(code || '').trim().toUpperCase() === CODE;
export function totals(cart, code) {
  const sub = cart.reduce((s, l) => s + find(l.id).price * l.qty, 0), off = codeOk(code) ? round(sub * .1) : 0;
  const ship = !cart.length || sub - off >= FREE_FROM ? 0 : SHIP;
  return { count: cart.reduce((s, l) => s + l.qty, 0), sub, off, ship, total: round(sub - off + ship) };
}
/** What was saved in the browser, minus anything the shop no longer sells. */
export function clean(saved) {
  if (!Array.isArray(saved)) return [];
  return saved.filter((l) => { const p = l && find(l.id); return p && p.colors.some((c) => c.key === l.color) && Array.isArray(l.sizes) && l.sizes.length === p.groups.length
    && p.groups.every((g, i) => g.options.includes(l.sizes[i]) && !g.out.includes(l.sizes[i])); }).map((l) => ({ id: l.id, color: l.color, sizes: l.sizes, qty: qtyOk(l.qty) }));
}
export const euro = (n) => { const [a, b] = n.toFixed(2).split('.'); return a.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + ',' + b + '\u00a0€'; };
/** Pieces that go with the bag: first from the looks already in it, then the rest. */
export function also(cart, max = 6) {
  const ids = new Set(cart.map((l) => l.id)), sets = new Set(cart.map((l) => find(l.id)).filter((p) => p.set).map((p) => p.n));
  const looks = new Set(cart.map((l) => find(l.id)).filter((p) => !p.set).map((p) => p.look));
  return ITEMS.filter((i) => !ids.has(i.id) && !sets.has(i.look)).sort((a, b) => looks.has(b.look) - looks.has(a.look)).slice(0, max);
}
