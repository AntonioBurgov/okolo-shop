import { $, $$, bag, summary, lineInfo, orders } from './app.js';
import { find, pic } from './data.js';
import { euro, totals } from './cart-core.js';
const root = $('#checkout');
const field = (n, label, extra = '') => `<label class="field"><span>${label}</span><input name="${n}" required ${extra}><em role="alert"></em></label>`;
function draw() {
  if (!bag.lines.length) { root.innerHTML = '<div class="empty"><h1>Количката е празна</h1><a class="btn" href="magazin.html">Разгледай дрехите</a></div>'; return; }
  if ($('form', root)) { $('.side', root).innerHTML = side(); return; }
  root.innerHTML = `<form novalidate><h1>Поръчка</h1><p class="demo">Демо магазин. Нищо не се изпраща и не се плаща, данните не се пазят.</p>
    ${field('ime', 'Име и фамилия', 'autocomplete="name"')}${field('telefon', 'Телефон', 'type="tel" inputmode="tel" autocomplete="tel"')}
    <fieldset class="ways"><legend>Доставка</legend><label><input type="radio" name="kak" value="ofis" checked><span>До офис на куриер</span></label><label><input type="radio" name="kak" value="adres"><span>До адрес</span></label></fieldset>
    ${field('grad', 'Град', 'autocomplete="address-level2"')}${field('myasto', 'Офис на куриер', 'autocomplete="off"')}
    <fieldset class="ways"><legend>Плащане</legend><label><input type="radio" name="pay" value="cod" checked><span>При получаване</span></label></fieldset>
    <button class="btn">Поръчай</button></form><aside class="side" aria-label="Количка">${side()}</aside>`;
  const f = $('form', root), bad = { ime: (v) => v.trim().length < 3 && 'Напиши име и фамилия.', telefon: (v) => v.replace(/\D/g, '').length < 9 && 'Телефонът има поне 9 цифри.', grad: (v) => v.trim().length < 2 && 'Напиши града.', myasto: (v) => v.trim().length < 3 && (f.kak.value === 'adres' ? 'Напиши улица и номер.' : 'Напиши кой офис.') };
  const check = (n) => { const m = bad[n](f[n].value) || ''; f[n].setAttribute('aria-invalid', !!m); $('em', f[n].closest('label')).textContent = m; return !m; };
  f.addEventListener('focusout', (e) => { if (bad[e.target.name] && e.target.value) check(e.target.name); });
  f.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });
  f.addEventListener('change', (e) => { if (e.target.name === 'kak') { $('span', f.myasto.closest('label')).textContent = f.kak.value === 'adres' ? 'Улица и номер' : 'Офис на куриер'; if (f.myasto.getAttribute('aria-invalid') === 'true') check('myasto'); } });
  f.onsubmit = (e) => {
    e.preventDefault(); const wrong = Object.keys(bad).filter((n) => !check(n)); if (wrong.length) return f[wrong[0]].focus();
    const t = totals(bag.lines, bag.code), o = { no: 'OK-' + String(Date.now()).slice(-6), date: new Date().toLocaleDateString('bg-BG'), count: t.count, total: t.total }; orders.set(o);
    done = true; bag.save([]); bag.setCode('');
    root.innerHTML = `<div class="empty"><h1 tabindex="-1">Готово, ${o.no}</h1><p>Това е демо: поръчка за ${euro(o.total)} не е изпратена на никого.</p><a class="btn" href="./">Към началото</a></div>`; scrollTo(0, 0); $('h1', root).focus();
  };
}
const side = () => `<ul class="lines">${bag.lines.map((l) => { const p = find(l.id); return `<li><img src="${pic(p, l.color, 's')}" alt=""><div><h3>${p.name}</h3><p>${lineInfo(l)}${l.qty > 1 ? ` × ${l.qty}` : ''}</p></div><b class="line-sum">${euro(p.price * l.qty)}</b></li>`; }).join('')}</ul>${summary(false)}`;
let done = false; draw(); addEventListener('bag', () => { if (!done) draw(); });
