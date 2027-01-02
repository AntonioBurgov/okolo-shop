// node build.mjs → writes the five pages with one shared head, header and footer.
import fs from 'node:fs';
import { LOOKS, CATS } from './assets/js/data.js';
import { euro, FREE_FROM, SHIP } from './assets/js/cart-core.js';
const I = {
  user: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c.6-4 3.3-6 7-6s6.4 2 7 6"/></svg>',
  bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l1 12H4z"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3"/></svg>',
  x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  l: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5l-7 7 7 7"/></svg>', r: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"/></svg>', d: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5"/></svg>' };
const page = (file, title, desc, main, { cls = '', js } = {}) => fs.writeFileSync(new URL(file, import.meta.url), `<!doctype html>
<html lang="bg" class="${cls}">
<head>
<meta charset="utf-8"><script src="assets/js/lang.js?v=2"></script>
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="${cls === 'dark-top' ? '#1b2129' : '#f6f4f3'}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="https://antonioburgov.github.io/okolo-shop/"><meta property="og:image" content="https://antonioburgov.github.io/okolo-shop/assets/img/share.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/icon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/inter-tight-cyrillic.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js','covered')</script>
<link rel="stylesheet" href="assets/css/site.css">
<script type="module" src="assets/js/app.js"></script>${js ? `\n<script type="module" src="assets/js/${js}.js"></script>` : ''}
</head>
<body>
<a class="skip" href="#main">Към съдържанието</a>
<header class="top" id="top">
  <nav aria-label="Основна">
    <button class="top-link" id="menu-btn" aria-expanded="false" aria-controls="menu">Колекции ${I.d}</button>
    <a class="logo" href="./" aria-label="Около, начало">ОКОЛО</a>
    <span class="top-right"><button class="icon" id="orders-btn" aria-label="Моите поръчки">${I.user}</button><button class="icon" id="bag-btn" aria-label="Количка">${I.bag}<i id="bag-count" hidden></i></button></span>
  </nav>
  <div class="menu" id="menu" inert>
    <ul class="menu-looks">${LOOKS.map((l) => `<li><a href="produkt.html?id=${l.id}"><img src="assets/img/look-${l.n}-${l.base}-m.webp" alt="" loading="lazy"><span>${l.name}</span></a></li>`).join('')}</ul>
    <ul class="menu-cats"><li><a href="magazin.html">Всички дрехи</a></li>${Object.entries(CATS).map(([k, n]) => `<li><a href="magazin.html#${k}">${n}</a></li>`).join('')}</ul>
  </div>
</header>
<main id="main">
${main}
</main>
<footer class="foot">
  <div class="foot-in">
    <p class="foot-logo">ОКОЛО</p>
    <ul><li><a href="magazin.html">Всички дрехи</a></li><li><a href="./#kolekciya">Нова колекция</a></li><li><a href="dostavka.html">Доставка и връщане</a></li></ul>
    <p class="foot-note">hello@okolo.example<br>Демо магазин от Elunex. Марката, хората и дрехите са измислени, поръчки не се изпращат.</p>
  </div>
</footer>
<dialog class="panel sheet" id="sheet" aria-label="Избор на размер"><div class="scrim"></div><div class="card" tabindex="-1" autofocus></div></dialog>
<dialog class="panel cart" id="cart" aria-label="Количка"><div class="scrim"></div><div class="card" tabindex="-1" autofocus></div></dialog>
<p class="unseen" id="say" aria-live="polite"></p>
</body>
</html>
`);

page('index.html', 'Дрехи по комплекти, от глава до пети | Около', 'Шест комплекта, облечени от глава до пети. Вземи целия или само парчето, което ти липсва.', `<section class="hero" aria-labelledby="hero-h">
  <picture><source media="(min-width: 760px) and (min-aspect-ratio: 1/1)" srcset="assets/img/hero-wide-s.webp 1600w, assets/img/hero-wide.webp 2560w" sizes="100vw"><img src="assets/img/hero-phone.webp" srcset="assets/img/hero-phone-s.webp 860w, assets/img/hero-phone.webp 1290w" sizes="100vw" alt="Трима души с дрехи от колекцията на фона на тъмно небе" fetchpriority="high"></picture>
  <div class="hero-text"><p>Есен / Зима 2026</p><h1 id="hero-h">Облечени отвсякъде</h1><a class="btn-light" href="#kolekciya">Виж колекцията</a></div>
</section>
<section class="orbit" id="kolekciya" aria-roledescription="въртележка" aria-labelledby="orbit-h">
  <h2 class="script" id="orbit-h">Нова колекция</h2>
  <div class="orbit-text" id="orbit-text"><h3></h3><p></p><a class="price-pill"></a></div>
  <div class="ring" id="ring">${LOOKS.map((l, i) => `
    <div class="fig" data-i="${i}"${i ? ' aria-hidden="true"' : ''}><img class="grey" src="assets/img/look-${l.n}-grey.webp" alt="" draggable="false"><img class="col" src="assets/img/look-${l.n}-${l.base}-m.webp" alt="${l.text}" draggable="false">
      <span class="dots">${l.dots.map(([id, x, y], k) => `<button style="left:${x}%;top:${y}%" data-sheet="${id}">${k + 1}</button>`).join('')}</span></div>`).join('')}
    <button class="turn prev" aria-label="Предишен комплект">${I.l}</button><button class="turn next" aria-label="Следващ комплект">${I.r}</button>
  </div>
  <div class="look" id="look"><div class="look-head"><h3>В този комплект</h3><span></span></div><ul class="pieces"></ul><div class="dashes" aria-hidden="true"></div></div>
</section>
<section class="featured" aria-labelledby="feat-h">
  <div class="sec-head"><h2 id="feat-h">Цели комплекти</h2><span class="arrows"><button data-by="-1" aria-label="Назад">${I.l}</button><button data-by="1" aria-label="Напред">${I.r}</button></span></div>
  <ul class="rail" id="rail">${LOOKS.map((l) => `
    <li class="tile"><a href="produkt.html?id=${l.id}"><span class="tile-pic"><img src="assets/img/look-${l.n}-${l.base}-m.webp" alt="" loading="lazy" draggable="false"></span><span class="tile-name">${l.name}</span></a><span class="tile-price">${euro(l.price)}</span>
      <span class="swatches">${l.colors.map((c, k) => `<button style="--c:${c.hex}" aria-pressed="${!k}" aria-label="${c.name}" data-look="${l.id}" data-color="${c.key}"></button>`).join('')}</span><button class="plus" data-sheet="${l.id}" aria-label="Добави ${l.name}"></button></li>`).join('')}
  </ul>
</section>
<section class="cats" aria-labelledby="cats-h">
  <div class="sec-head"><h2 id="cats-h">Само едно парче</h2><a href="magazin.html">Всички дрехи</a></div>
  <ul>${[['yaketa', '4-1'], ['gornishta', '5-2'], ['dolnishta', '2-5'], ['obuvki', '5-4'], ['aksesoari', '2-1']].map(([k, id]) => `<li><a href="magazin.html#${k}"><img src="assets/img/item-${id}.webp" alt="" loading="lazy"><span>${CATS[k]}</span></a></li>`).join('')}</ul>
</section>`, { cls: 'dark-top', js: 'home' });

page('magazin.html', 'Якета, панталони, обувки и аксесоари | Около', 'Якета, горнища, панталони, обувки и аксесоари от шестте комплекта на Около.', `<section class="shop"><h1>Всички дрехи</h1>
  <div class="filters" role="group" aria-label="Категория"><button data-cat="" aria-pressed="true">Всички</button>${Object.entries(CATS).map(([k, n]) => `<button data-cat="${k}" aria-pressed="false">${n}</button>`).join('')}</div>
  <ul class="grid" id="grid"></ul></section>`, { js: 'shop' });
page('produkt.html', 'Около', 'Дреха от Около с размери, цветове и цена.', '<div id="product" class="product"></div>', { js: 'product' });
page('porachka.html', 'Поръчка | Около', 'Последна стъпка: адрес и потвърждение.', '<div id="checkout" class="checkout"></div>', { js: 'checkout' });
page('dostavka.html', 'Доставка и връщане | Около', 'Доставка за 4,50 € до два работни дни, безплатна над 100 €. Дреха с етикета се връща до 14 дни.', `<article class="text"><h1>Доставка и връщане</h1>
<h2>Доставка</h2><p>Поръчка до 14:00 в работен ден тръгва същия ден и стига до 2 работни дни, до офис на куриер или до адрес.</p><p>Доставката е ${euro(SHIP)}. Над ${euro(FREE_FROM)} е безплатна.</p>
<h2>Размери</h2><p>Дрехите са с обичайна мъжка и дамска номерация. Ако си между два размера, вземи по-малкия за прилепнало и по-големия за свободно.</p>
<h2>Връщане</h2><p>Имаш 14 дни да върнеш дреха с етикета. Парите се връщат по същия път, по който е минало плащането.</p><p>Комплектът може да се върне и на части. Тогава отстъпката от 10% се изважда от сумата.</p>
<p class="text-note">Това е демо магазин. Условията са примерни.</p></article>`);
