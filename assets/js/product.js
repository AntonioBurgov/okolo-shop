import { $, $$, chooser, openCart, colorOf } from './app.js';
import { ITEMS, LOOKS, find, pic, href } from './data.js';
import { euro } from './cart-core.js';
import { swipe } from './motion.js';
const q = new URLSearchParams(location.search), p = find(q.get('id')), root = $('#product');
if (!p) root.innerHTML = '<div class="empty"><h1>Няма такава дреха</h1><a class="btn" href="magazin.html">Всички дрехи</a></div>';
else {
  const l = p.set ? p : LOOKS[p.look - 1], spot = !p.set && l.dots.find((d) => d[0] === p.id), c = chooser(p, q.get('cvyat')); document.title = `${p.name} · Около`;
  // a view is a picture plus how close it is looked at: z = zoom, x/y = the point in the middle, in % of the picture
  const worn = (k) => p.set ? pic(p, k) : pic(l, l.colors.some((x) => x.key === k) ? k : ''), wornOk = (k) => p.set || k === p.colors[0].key || l.colors.some((x) => x.key === k);
  const views = (k) => p.set ? [{ s: pic(p, k), t: 'целият комплект' }, { s: pic(p, k), z: 2.1, y: 22, t: 'отблизо горе' }, { s: pic(p, k), z: 2.1, y: 80, t: 'отблизо долу' }, ...l.dots.slice(0, 2).map(([id]) => ({ s: pic(find(id), find(id).colors.some((x) => x.key === k) ? k : ''), item: 1, t: find(id).name }))]
    : [{ s: pic(p, k), item: 1, t: p.name }, ...(wornOk(k) ? [{ s: worn(k), t: 'облечено' }, { s: worn(k), z: 2.4, y: Math.min(84, Math.max(17, spot[2])), t: 'отблизо' }] : [])];
  const others = p.set ? [] : l.dots.map((d) => find(d[0])).filter((i) => i.id !== p.id);
  root.innerHTML = `<div class="gallery"><div class="stage" id="stage"></div><div class="thumbs"></div></div>
  <div class="buy"><h1>${p.name}</h1><p class="buy-price">${euro(p.price)}${p.set ? ` <s>${euro(p.sum)}</s>` : ''}</p>${p.set ? '<p class="buy-note">10% по-малко, отколкото поотделно.</p>' : ''}<div class="choose"></div><p class="buy-text">${p.text}</p><a class="quiet" href="dostavka.html">Доставка до 2 работни дни, връщане до 14</a></div>
  <section class="with"><h2>${p.set ? 'В този комплект' : 'Носи се с'}</h2><ul class="grid">${(p.set ? l.dots.map((d) => find(d[0])) : others).map((i) => `<li class="tile"><a href="${href(i)}"><span class="tile-pic"><img src="${pic(i, '')}" alt="" loading="lazy"></span><span class="tile-name">${i.name}</span></a><span class="tile-price">${euro(i.price)}</span><button class="plus" data-sheet="${i.id}" aria-label="Добави ${i.name}"></button></li>`).join('')}</ul>${p.set ? '' : `<a class="btn ghost" href="${href(l)}">Целият комплект за ${euro(l.price)}</a>`}</section>`;
  const stage = $('#stage'), thumbs = $('.thumbs'); let vs = [], els = [], sw;
  const style = (v) => v.z ? `transform:scale(${v.z});transform-origin:50% ${v.y}%` : '';
  function show(k, keep = 0) {
    vs = views(k); const old = els;
    els = vs.map((v) => { const d = document.createElement('div'); d.className = 'view' + (v.item ? ' item' : ''); d.innerHTML = `<img src="${v.s}" alt="${v.t}" style="${style(v)}" draggable="false">`; d.style.opacity = 0; stage.append(d); return d; });
    thumbs.innerHTML = vs.map((v, i) => `<button aria-label="${v.t}" class="${v.item ? 'item' : ''}"><img src="${v.s.replace(/\.webp$/, v.item ? '-s.webp' : '-m.webp')}" alt="" style="${style(v)}"></button>`).join('');
    keep = Math.min(keep, vs.length - 1); if (sw) sw.go(keep, 0); draw(sw ? keep : 0);
    old.forEach((d) => { const o = +d.style.opacity; if (!o) return d.remove(); d.animate({ opacity: [o, 0] }, { duration: 260, easing: 'ease', fill: 'forwards' }).finished.then(() => d.remove()); });
  }
  function draw(at) { // neighbours melt into each other under the finger
    els.forEach((d, i) => { const a = Math.max(0, 1 - Math.abs(i - at)); d.style.opacity = a; d.style.visibility = a ? 'visible' : 'hidden'; }); const on = Math.round(at); $$('button', thumbs).forEach((b, i) => b.setAttribute('aria-current', i === on));
  }
  show(c.state.color);
  const max = () => vs.length - 1; sw = swipe({ el: stage, unit: () => stage.clientWidth * .7, render: draw, limit: (x) => x < 0 ? x * .2 : x > max() ? max() + (x - max()) * .2 : x, snap: (x, v, from) => Math.min(max(), Math.max(0, Math.min(from + 1, Math.max(from - 1, Math.round(x + v * .18)))))});
  thumbs.onclick = (e) => { const b = e.target.closest('button'); if (b) sw.go([...thumbs.children].indexOf(b)); };
  c.mount($('.choose', root), (k) => { show(k, sw.at); history.replaceState(null, '', href(p, k)); }, openCart);
}
