import { LOOKS, find, pic, href } from './data.js';
import { add, setQty, totals, clean, euro, also, codeOk, FREE_FROM } from './cart-core.js';
import { cover, uncover, clearTiles, panel, still } from './motion.js';
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const colorOf = (p, k) => p.colors.find((c) => c.key === k) || p.colors[0];
export const say = (t) => { $('#say').textContent = ''; requestAnimationFrame(() => { $('#say').textContent = t; }); };
const X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private window: the bag lives until the page closes */ } };

/* ---------- bag ---------- */
export const bag = {
  lines: clean(read('okolo-bag')), code: read('okolo-code') || '',
  save(lines) { this.lines = lines; write('okolo-bag', lines); badge(true); drawCart(); dispatchEvent(new Event('bag')); },
  add(l) { this.save(add(this.lines, l)); }, qty(i, q) { this.save(setQty(this.lines, i, q)); },
  setCode(c) { this.code = codeOk(c) ? c.trim().toUpperCase() : ''; write('okolo-code', this.code); drawCart(); dispatchEvent(new Event('bag')); return !!this.code; },
};
export const orders = { get: () => read('okolo-order'), set: (o) => write('okolo-order', o) };
function badge(pop) {
  const n = totals(bag.lines).count, b = $('#bag-count'); b.hidden = !n; b.textContent = n; $('#bag-btn').setAttribute('aria-label', `Количка, ${n} бр.`);
  if (pop && n && !still) b.animate({ transform: ['scale(1.35)', 'none'] }, { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' });
}
export const summary = (withCode = true) => { const t = totals(bag.lines, bag.code); return `<dl class="sums">${t.off || t.ship ? `<div><dt>Дрехи</dt><dd>${euro(t.sub)}</dd></div>` : ''}${t.off ? `<div><dt>Код ${bag.code}</dt><dd>−${euro(t.off)}</dd></div>` : ''}<div><dt>Доставка</dt><dd>${t.ship ? euro(t.ship) : 'безплатна'}</dd></div><div class="sum"><dt>Общо</dt><dd>${euro(t.total)}</dd></div></dl>${withCode && t.ship ? `<p class="hint">Още ${euro(FREE_FROM - t.sub + t.off)} до безплатна доставка.</p>` : ''}`; };
export const lineInfo = (l) => { const p = find(l.id), c = colorOf(p, l.color); return [c.name, ...l.sizes.filter((s) => s !== 'Един размер')].join(' / '); };

/* ---------- the choice of colour and size, shared by the sheet and the product page ---------- */
export function chooser(p, color) {
  const s = { color: colorOf(p, color).key, sizes: p.groups.map((g) => g.options.length === 1 ? g.options[0] : g.options[0] === 'S' ? 'M' : '') };
  const html = () => `<fieldset class="colors"><legend>Цвят: <b>${colorOf(p, s.color).name}</b></legend><div>${p.colors.map((c) => `<label title="${c.name}"><input type="radio" name="color" value="${c.key}" ${c.key === s.color ? 'checked' : ''} aria-label="${c.name}"><span class="dot" style="--c:${c.hex}"></span><img src="${pic(p, c.key, 's')}" alt=""></label>`).join('')}</div></fieldset>
    ${p.groups.map((g, i) => g.options.length === 1 ? '' : `<fieldset class="sizes"><legend>${g.label}: <b>${s.sizes[i] || 'избери'}</b></legend><div>${g.options.map((o) => `<label><input type="radio" name="size${i}" value="${o}" ${o === s.sizes[i] ? 'checked' : ''} ${g.out.includes(o) ? 'disabled' : ''} aria-label="${o}${g.out.includes(o) ? ', изчерпан' : ''}"><span>${o}</span></label>`).join('')}</div></fieldset>`).join('')}
    <button class="btn add" type="button"><span class="add-a">${needs() || 'Добави в количката'}</span><span class="add-b" aria-hidden="true">Добавено</span></button>`;
  const needs = () => { const i = s.sizes.indexOf(''); return i < 0 ? '' : p.groups[i].options[0] === 'S' ? 'Избери размер' : 'Избери номер'; };
  function mount(el, onColor, onAdded) {
    el.innerHTML = html(); const btn = $('.add', el);
    el.onchange = (e) => {
      const t = e.target; if (t.name === 'color') { s.color = t.value; onColor?.(s.color); } else if (t.name?.startsWith('size')) s.sizes[+t.name.slice(4)] = t.value; else return;
      $('legend b', t.closest('fieldset')).textContent = t.name === 'color' ? colorOf(p, s.color).name : t.value; $('.add-a', el).textContent = needs() || 'Добави в количката';
    };
    btn.onclick = () => {
      if (needs()) { const f = $$('.sizes', el)[p.groups.filter((g) => g.options.length > 1).indexOf(p.groups[s.sizes.indexOf('')])]; $('input:not(:disabled)', f).focus(); f.classList.remove('miss'); void f.offsetWidth; f.classList.add('miss'); return say(needs()); }
      if (btn.classList.contains('done')) return; bag.add({ id: p.id, color: s.color, sizes: [...s.sizes] }); btn.classList.add('done'); say(`${p.name}: добавено в количката`);
      setTimeout(() => { btn.classList.remove('done'); onAdded?.(); }, 720);
    };
  }
  return { mount, state: s };
}

/* ---------- bottom sheet ---------- */
const sheet = panel($('#sheet'), 'y');
export function openSheet(id, color) {
  const p = find(id), c = chooser(p, color);
  sheet.card.innerHTML = `<span class="grab"></span><div class="sheet-head"><img src="${pic(p, c.state.color, 's')}" alt="" draggable="false"><div><h2>${p.name}</h2><p>${euro(p.price)}</p><a href="${href(p, c.state.color)}">Виж подробно</a></div><button class="icon" data-close aria-label="Затвори">${X}</button></div><div class="choose"></div>`;
  c.mount($('.choose', sheet.card), (k) => { $('.sheet-head img', sheet.card).src = pic(p, k, 's'); $('.sheet-head a', sheet.card).href = href(p, k); }, () => sheet.close(260).then(openCart));
  sheet.open();
}

/* ---------- cart drawer ---------- */
const cart = panel($('#cart'), 'x');
function drawCart() {
  const el = cart.card, n = totals(bag.lines).count, keep = $('.cart-body', el)?.scrollTop || 0, more = also(bag.lines);
  el.innerHTML = `<div class="cart-head"><h2>Твоята количка${n ? ` (${n} бр.)` : ''}</h2><button class="icon" data-close aria-label="Затвори">${X}</button></div><div class="cart-body">
    ${n ? `<ul class="lines">${bag.lines.map((l, i) => { const p = find(l.id); return `<li><a href="${href(p, l.color)}" aria-label="${p.name}"><img src="${pic(p, l.color, 's')}" alt=""></a><div><h3>${p.name}</h3><p>${lineInfo(l)}</p><span class="step"><button data-q="${i}" data-d="-1" aria-label="${l.qty > 1 ? 'По-малко' : 'Махни'}: ${p.name}">−</button><b>${l.qty}</b><button data-q="${i}" data-d="1" aria-label="Още едно: ${p.name}" ${l.qty > 8 ? 'disabled' : ''}>+</button></span></div><b class="line-sum">${euro(p.price * l.qty)}</b></li>`; }).join('')}</ul>`
    : '<div class="empty"><p>Още е празна.</p><a class="btn" href="magazin.html">Разгледай дрехите</a></div>'}
    <h3 class="small-h">${n ? 'Отива с тях' : 'Започни оттук'}</h3><ul class="more no-drag">${more.map((p) => `<li><button data-sheet="${p.id}"><img src="${pic(p, p.colors[0].key, 's')}" alt=""><span>${p.name}</span><b>${euro(p.price)}</b></button></li>`).join('')}</ul></div>
    ${n ? `<div class="cart-foot"><form class="code"><input name="code" placeholder="Код за отстъпка" aria-label="Код за отстъпка" value="${bag.code}" autocapitalize="characters" autocomplete="off" enterkeyhint="done"><button>${bag.code ? 'Приложен' : 'Приложи'}</button></form><p class="code-msg" role="status"></p>${summary()}<a class="btn" href="porachka.html">Към поръчката</a></div>` : ''}`;
  $('.cart-body', el).scrollTop = keep;
}
export function openCart() { drawCart(); cart.open(); }
cart.card.addEventListener('click', (e) => {
  const q = e.target.closest('[data-q]'); if (!q) return; const i = +q.dataset.q, d = +q.dataset.d; bag.qty(i, bag.lines[i].qty + d);
  ($(`[data-q="${Math.min(i, bag.lines.length - 1)}"][data-d="${d}"]`, cart.card) || $('[data-close]', cart.card)).focus({ preventScroll: true });
});
cart.card.addEventListener('submit', (e) => { e.preventDefault(); const v = e.target.code.value; const ok = bag.setCode(v); $('.code-msg', cart.card).textContent = ok ? '10% по-малко.' : v.trim() ? 'Няма такъв код. Пробният е OKOLO10.' : ''; if (!ok) $('.code input', cart.card).value = v; });
$('#bag-btn').onclick = openCart;

/* ---------- last order, in the same drawer ---------- */
$('#orders-btn').onclick = () => {
  const o = orders.get();
  cart.card.innerHTML = `<div class="cart-head"><h2>Моите поръчки</h2><button class="icon" data-close aria-label="Затвори">${X}</button></div><div class="cart-body">${o ? `<div class="order"><p>Последната от този телефон или компютър</p><h3>${o.no}</h3><p>${o.date}, ${o.count} бр.</p><p>${euro(o.total)}</p></div>` : '<div class="empty"><p>Още нямаш поръчка от това устройство.</p><a class="btn" href="magazin.html">Разгледай дрехите</a></div>'}</div>`;
  cart.open();
};

/* ---------- anything with data-sheet opens the sheet ---------- */
addEventListener('click', (e) => { const b = e.target.closest('[data-sheet]'); if (!b) return; const go = () => openSheet(b.dataset.sheet, b.dataset.color); if ($('#cart').open) cart.close(220).then(go); else go(); });

/* ---------- header: menu, hides on the way down, returns on the way up ---------- */
const top = $('#top'), menuBtn = $('#menu-btn'), menu = $('#menu');
const setMenu = (on) => { top.classList.toggle('menu-open', on); menuBtn.setAttribute('aria-expanded', on); menu.inert = !on; };
menuBtn.onclick = () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
addEventListener('pointerdown', (e) => { if (!top.contains(e.target)) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && top.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });
let y0 = scrollY; const hero = $('.hero');
const onScroll = () => { const y = Math.max(0, scrollY); if (Math.abs(y - y0) > 6 || y < 10) { const down = y > y0 && y > 120; top.classList.toggle('away', down); if (down) setMenu(false); y0 = y; } top.classList.toggle('over', !!hero && y < hero.offsetHeight - 70); };
addEventListener('scroll', onScroll, { passive: true }); onScroll(); top.addEventListener('focusin', () => top.classList.remove('away'));

/* ---------- tiles between pages ---------- */
addEventListener('click', async (e) => {
  const a = e.target.closest('a[href]'); if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
  const to = new URL(a.href); if (to.origin !== location.origin) return;
  if (to.pathname === location.pathname && to.search === location.search) { if (to.hash) { setMenu(false); return; } if (hero) { e.preventDefault(); scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' }); } return; }
  e.preventDefault(); await cover(); location.href = to.href;
});
addEventListener('pageshow', (e) => { if (e.persisted) { clearTiles(); $$('dialog[open]').forEach((d) => d.close()); document.documentElement.classList.remove('locked'); bag.lines = clean(read('okolo-bag')); badge(); drawCart(); } });
badge(); drawCart();
const first = hero && $('.hero img');
requestAnimationFrame(async () => { // the page script of this page has already run; wait shortly for the opening picture so the tiles open onto something
  if (first) await Promise.race([first.decode().catch(() => {}), new Promise((r) => setTimeout(r, 1500))]);
  document.documentElement.classList.add('ready'); uncover();
});
export { LOOKS };
