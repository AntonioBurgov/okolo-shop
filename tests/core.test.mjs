import test from 'node:test'; import assert from 'node:assert/strict'; import fs from 'node:fs';
import { ITEMS, LOOKS, CATS, find, pic } from '../assets/js/data.js';
import { add, setQty, totals, clean, euro, also, FREE_FROM, SHIP } from '../assets/js/cart-core.js';
import { wrap, place, snap, focus } from '../assets/js/orbit-core.js';

test('every picture named by the catalogue exists', () => {
  for (const p of [...ITEMS, ...LOOKS]) for (const { key } of p.colors) for (const s of ['', 's']) assert.ok(fs.existsSync(new URL('../' + pic(p, key, s), import.meta.url)), pic(p, key, s));
  for (const l of LOOKS) assert.ok(fs.existsSync(new URL(`../assets/img/look-${l.n}-grey.webp`, import.meta.url)));
});
test('ids are unique, every piece is in exactly one look and has a known category', () => {
  assert.equal(new Set(ITEMS.map((i) => i.id)).size, 25);
  const used = LOOKS.flatMap((l) => l.dots.map((d) => d[0])); assert.equal(used.length, 25); assert.equal(new Set(used).size, 25);
  for (const i of ITEMS) assert.ok(CATS[i.cat]);
});
test('a set costs 10% less than its pieces', () => { const l = find('k2'); assert.equal(l.sum, 300); assert.equal(l.price, 270); });
test('sold-out sizes are real options and never all of them', () => { for (const p of [...ITEMS, ...LOOKS]) for (const g of p.groups) { assert.ok(g.out.every((o) => g.options.includes(o)), p.id); assert.ok(g.out.length < g.options.length); } });

const hoodie = { id: '1-1', color: '', sizes: ['M'] };
test('the same piece twice becomes one line of two', () => { const c = add(add([], hoodie), hoodie); assert.equal(c.length, 1); assert.equal(c[0].qty, 2); });
test('another size is another line', () => assert.equal(add(add([], hoodie), { ...hoodie, sizes: ['L'] }).length, 2));
test('adding never changes the old cart', () => { const a = add([], hoodie); add(a, hoodie); assert.equal(a[0].qty, 1); });
test('quantity: zero removes, nine is the most', () => { const c = add([], hoodie); assert.equal(setQty(c, 0, 0).length, 0); assert.equal(setQty(c, 0, 50)[0].qty, 9); });
test('totals: shipping under the limit, free from it', () => {
  assert.deepEqual(totals([]), { count: 0, sub: 0, off: 0, ship: 0, total: 0 });
  assert.deepEqual(totals(add([], hoodie)), { count: 1, sub: 74, off: 0, ship: SHIP, total: 74 + SHIP });
  assert.equal(totals([{ ...hoodie, qty: 2 }]).ship, 0); assert.ok(FREE_FROM <= 148);
});
test('the code takes 10%, in any letter case, and an unknown one nothing', () => {
  assert.equal(totals([{ ...hoodie, qty: 1 }], ' okolo10 ').off, 7.4); assert.equal(totals([{ ...hoodie, qty: 1 }], 'X').off, 0);
});
test('a broken or old saved cart is cleaned, not trusted', () => {
  assert.deepEqual(clean(null), []); assert.deepEqual(clean({}), []);
  assert.deepEqual(clean([{ id: 'gone', color: '', sizes: ['M'], qty: 1 }, { id: '1-1', color: 'pink', sizes: ['M'], qty: 1 }, { id: '1-1', color: '', sizes: ['XXL'], qty: 1 }, { id: '1-3', color: '', sizes: ['S'], qty: 1 }, null]), []);
  assert.equal(clean([{ ...hoodie, qty: 3 }])[0].qty, 3); assert.equal(clean([{ ...hoodie, qty: 'x' }])[0].qty, 1);
});
test('prices: comma and a space that does not break', () => { assert.equal(euro(74), '74,00\u00a0€'); assert.equal(euro(7.4), '7,40\u00a0€'); assert.equal(euro(1234.5), '1\u00a0234,50\u00a0€'); });
test('suggestions leave out what is already in the bag', () => {
  const s = also([{ ...hoodie, qty: 1 }]); assert.ok(s.length >= 2); assert.ok(!s.some((i) => i.id === '1-1')); assert.equal(s[0].look, 1);
  assert.ok(!also([{ id: 'k1', color: 'blue', sizes: ['M', '42'], qty: 1 }]).some((i) => i.look === 1), 'a set already holds its pieces');
});
test('orbit: the ring is closed and the middle one is the largest', () => {
  assert.equal(wrap(5, 6), -1); assert.equal(wrap(-4, 6), 2); assert.equal(wrap(6, 6), 0);
  const mid = place(0), side = place(1), far = place(2), back = place(3);
  assert.equal(mid.x, 0); assert.equal(mid.scale, 1); assert.equal(mid.colour, 1); assert.ok(side.scale < .6 && side.colour === 0 && side.opacity < .6); assert.ok(far.x > side.x); assert.equal(back.opacity, 0);
  assert.equal(place(-1).x, -side.x); assert.ok(mid.z > side.z && side.z > far.z);
});
test('orbit: no jump where a figure crosses the back', () => { assert.ok(place(2.99).opacity < .02 && place(-2.99).opacity < .02); });
test('orbit: a flick goes on, a slow small pull returns, one hard swipe is still one step', () => {
  assert.equal(snap(.2, 0, 0), 0); assert.equal(snap(.6, 0, 0), 1); assert.equal(snap(.2, 3, 0), 1); assert.equal(snap(-.2, -3, 0), -1); assert.equal(snap(1, 8, 0), 1); assert.equal(snap(.4, 1.5, 0), 1); assert.equal(snap(-.1, -2, 0), -1, 'a second flick while the ring still turns counts as its own step'); assert.equal(snap(1.7, 0, 0), 2); assert.equal(snap(4, 0, 0), 2);
});
test('orbit: text is gone at the halfway point', () => { assert.equal(focus(0), 1); assert.equal(focus(.5), 0); assert.equal(focus(3), 1); assert.ok(focus(.1) > 0 && focus(.1) < 1); });
