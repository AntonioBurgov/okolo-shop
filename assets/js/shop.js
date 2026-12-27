import { $, $$ } from './app.js';
import { ITEMS, CATS, pic, href } from './data.js';
import { euro } from './cart-core.js';
const grid = $('#grid'), order = Object.keys(CATS);
grid.innerHTML = [...ITEMS].sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat)).map((p) => `<li class="tile" data-cat="${p.cat}"><a href="${href(p)}"><span class="tile-pic"><img src="${pic(p, '')}" alt="" loading="lazy"></span><span class="tile-name">${p.name}</span></a><span class="tile-price">${euro(p.price)}</span>${p.colors.length > 1 ? `<span class="tile-more">${p.colors.length} цвята</span>` : ''}<button class="plus" data-sheet="${p.id}" aria-label="Добави ${p.name}"></button></li>`).join('');
function pick(cat, push) {
  cat = CATS[cat] ? cat : ''; $$('.filters button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.cat === cat)); $$('.tile', grid).forEach((t) => { t.hidden = !!cat && t.dataset.cat !== cat; });
  if (push) history.replaceState(null, '', cat ? '#' + cat : location.pathname);
}
$('.filters').onclick = (e) => { const b = e.target.closest('button'); if (b) pick(b.dataset.cat, true); };
addEventListener('hashchange', () => pick(location.hash.slice(1))); pick(location.hash.slice(1));
