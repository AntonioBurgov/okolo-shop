/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:orbit-shop', ANCHORS = [[".top-right", "prepend"]], NAME = 'около', AT = [];
const D = {
"Към съдържанието":"Skip to content",
"Количка":"Cart",
"Доставка и връщане":"Delivery and returns",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Плащане":"Payment",
"Връщане":"Returns",
"Поръчка":"Order",
"Име и фамилия":"Full name",
"Телефон":"Phone",
"До офис на куриер":"To a courier office",
"До адрес":"To an address",
"Поръчай":"Place order",
"безплатна":"free",
"Напиши име и фамилия.":"Enter your full name.",
"Напиши улица и номер.":"Enter a street and number.",
"Номер":"Number",
"Към началото":"Back to the start",
"Махни":"Remove",
"Още е празна.":"Still empty.",
"Добави в количката":"Add to cart",
"Избери номер":"Choose a size",
"Град":"Town",
"Обувки":"Shoes",
"Бутилково зелено":"Bottle green",
"Черно":"Black",
"Тютюн":"Tobacco",
"Бяло":"White",
"Пясък":"Sand",
"Още {} до безплатна доставка.":"{} more for free delivery.",
"Напиши града.":"Enter the town.",
"Напиши кой офис.":"Enter the office.",
"Офис на куриер":"Courier office",
"Улица и номер":"Street and number",
"въртележка":"carousel",
"Назад":"Back",
"Напред":"Next",
"Всички":"All",
"Добавено":"Added",
"Затвори":"Close",
"Размер":"Size",
"Шест комплекта, облечени от глава до пети. Вземи целия или само парчето, което ти липсва.":"Six outfits, dressed from head to toe. Take the whole one or just the piece you’re missing.",
"Около · дрехи по комплекти":"Okolo · clothes by the outfit",
"Основна":"Main",
"Около, начало":"Okolo, home",
"Моите поръчки":"My orders",
"Трима души с дрехи от колекцията на фона на тъмно небе":"Three people in clothes from the collection against a dark sky",
"Тежък суитшърт, прави дънки и дебела подметка.":"A heavy hoodie, straight jeans and a thick sole.",
"Вълнена риза върху къс потник, широко карго и кецове.":"A wool shirt over a cropped tank, wide cargo trousers and low sneakers.",
"Бомбър, бяла тениска и черен панталон.":"A bomber, a white T-shirt and black trousers.",
"Дълго палто, черно поло и широк панталон в крем.":"A long coat, a black polo neck and wide cream trousers.",
"Едра плетка, тъмни дънки и велурени боти.":"Chunky knit, dark jeans and suede boots.",
"Късо кожено яке, сива тениска и дълга пола.":"A short leather jacket, a grey T-shirt and a long skirt.",
"Предишен комплект":"Previous outfit",
"Следващ комплект":"Next outfit",
"Изпрано синьо":"Washed blue",
"Сиво":"Grey",
"Добави Черно и деним":"Add Black and denim",
"Магента":"Magenta",
"Кобалт":"Cobalt",
"Добави Магента и карго":"Add Magenta and cargo",
"Маслина":"Olive",
"Тъмносиньо":"Navy",
"Добави Маслина и бяло":"Add Olive and white",
"Камел":"Camel",
"Добави Камел до коляното":"Add Camel to the knee",
"Ръжда":"Rust",
"Добави Ръжда и индиго":"Add Rust and indigo",
"Тъмнокафяво":"Dark brown",
"Добави Кожа и черен деним":"Add Leather and black denim",
"Избор на размер":"Choose a size",
"Колекции":"Collections",
"Черно и деним":"Black and denim",
"Магента и карго":"Magenta and cargo",
"Маслина и бяло":"Olive and white",
"Камел до коляното":"Camel to the knee",
"Ръжда и индиго":"Rust and indigo",
"Кожа и черен деним":"Leather and black denim",
"Всички дрехи":"All clothes",
"Якета и палта":"Jackets and coats",
"Горнища":"Tops",
"Панталони и поли":"Trousers and skirts",
"Аксесоари":"Accessories",
"Есен / Зима 2026":"Autumn / Winter 2026",
"Облечени отвсякъде":"Dressed from every side",
"Виж колекцията":"See the collection",
"Нова колекция":"New collection",
"В този комплект":"In this outfit",
"Цели комплекти":"Whole outfits",
"Само едно парче":"Just one piece",
"Демо магазин от Elunex. Марката, хората и дрехите са измислени, поръчки не се изпращат.":"A demo shop by Elunex. The brand, the people and the clothes are made up, and orders aren’t sent.",
"Срокове, цени на доставката и как се връща дреха.":"Delivery times and prices, and how to return an item.",
"Доставка и връщане · Около":"Delivery and returns · Okolo",
"Поръчка до 14:00 в работен ден тръгва същия ден и стига до 2 работни дни, до офис на куриер или до адрес.":"Orders placed by 14:00 on a working day leave the same day and arrive within 2 working days, to a courier office or an address.",
"Доставката е 4,50 €. Над 100,00 € е безплатна.":"Delivery costs €4.50. Free over €100.00.",
"Размери":"Sizes",
"Дрехите са с обичайна мъжка и дамска номерация. Ако си между два размера, вземи по-малкия за прилепнало и по-големия за свободно.":"The clothes come in standard men’s and women’s sizes. If you’re between two, take the smaller for a close fit and the bigger for a loose one.",
"Имаш 14 дни да върнеш дреха с етикета. Парите се връщат по същия път, по който е минало плащането.":"You have 14 days to return an item with its tag. The refund goes back the way the payment came.",
"Комплектът може да се върне и на части. Тогава отстъпката от 10% се изважда от сумата.":"You can also return part of an outfit. Then the 10% discount is taken off the refund.",
"Това е демо магазин. Условията са примерни.":"This is a demo shop. The terms are examples.",
"Якета, горнища, панталони, обувки и аксесоари от шестте комплекта на Около.":"Jackets, tops, trousers, shoes and accessories from the six Okolo outfits.",
"Всички дрехи · Около":"All clothes · Okolo",
"Категория":"Category",
"Последна стъпка: адрес и потвърждение.":"Last step: address and confirmation.",
"Поръчка · Около":"Order · Okolo",
"Дреха от Около с размери, цветове и цена.":"An item from Okolo with sizes, colours and price.",
"Около":"Okolo",
"Количка, {} бр.":"Cart, {} items",
"Дрехи":"Clothes",
"Код {}":"Code {}",
"Един размер":"One size",
"Цвят:":"Colour:",
"избери":"choose",
", изчерпан":", sold out",
"Избери размер":"Choose a size",
"{}: добавено в количката":"{}: added to the cart",
"Виж подробно":"See details",
"Твоята количка{}":"Your cart{}",
"({} бр.)":"({})",
"Още едно: {}":"One more: {}",
"По-малко":"One fewer",
"Разгледай дрехите":"Browse the clothes",
"Отива с тях":"Goes with it",
"Започни оттук":"Start here",
"Код за отстъпка":"Discount code",
"Приложен":"Applied",
"Приложи":"Apply",
"10% по-малко.":"10% off.",
"Няма такъв код. Пробният е OKOLO10.":"No such code. The trial one is OKOLO10.",
"Последната от този телефон или компютър":"The latest from this phone or computer",
"{}, {} бр.":"{}, {} items",
"Още нямаш поръчка от това устройство.":"You have no order from this device yet.",
"Количката е празна":"Your cart is empty",
"Демо магазин. Нищо не се изпраща и не се плаща, данните не се пазят.":"A demo shop. Nothing is sent or paid, and your details aren’t stored.",
"При получаване":"On delivery",
"Телефонът има поне 9 цифри.":"The phone number has at least 9 digits.",
"Готово, {}":"Done, {}",
"Това е демо: поръчка за {} не е изпратена на никого.":"This is a demo: the order for {} wasn’t sent to anyone.",
"Суитшърт с качулка":"Hoodie",
"Плътен памук, 420 г на квадрат. Широка кройка, двойна качулка, джоб отпред.":"Dense cotton, 420 g per square metre. Wide cut, double hood, front pocket.",
"Тесни слънчеви очила":"Narrow sunglasses",
"Правоъгълна рамка и тъмни стъкла със защита UV400. Идват в твърд калъф.":"A rectangular frame and dark lenses with UV400 protection. They come in a hard case.",
"Прави дънки":"Straight jeans",
"Памучен деним без еластан. Прав крачол, който пада върху обувката.":"Cotton denim with no elastane. A straight leg that falls over the shoe.",
"Дерби с дебела подметка":"Thick-soled derbies",
"Гладка кожа, пет дупки за връзки, гумена подметка от 4 см.":"Smooth leather, five eyelets, a 4 cm rubber sole.",
"Плетена шапка":"Knitted beanie",
"Едър рипс, подгънат ръб. Половин вълна, половин акрил.":"Wide rib, folded edge. Half wool, half acrylic.",
"Къс потник":"Cropped tank",
"Ситен рипс, широки презрамки, дължина до талията.":"Fine rib, wide straps, waist length.",
"Кецове":"Low sneakers",
"Екрю":"Ecru",
"Кожа и велур в един тон, мека стелка, ниска подметка.":"Leather and suede in one tone, soft insole, low sole.",
"Вълнена риза-яке":"Wool overshirt",
"Мека вълнена смес, два джоба с капак. Носи се разкопчана върху тънко горнище.":"A soft wool blend, two flap pockets. Wear it open over a thin top.",
"Карго панталон":"Cargo trousers",
"Сиво-кафяво":"Taupe",
"Памучен туил, странични джобове с капак, широк крачол с шев на коляното.":"Cotton twill, side flap pockets, a wide leg with a seam at the knee.",
"Яке бомбър":"Bomber jacket",
"Найлон с лека вата, джоб с цип на ръкава, плетени маншети.":"Nylon with light padding, a zipped pocket on the sleeve, knitted cuffs.",
"Бяла тениска":"White T-shirt",
"Памук 220 г на квадрат. Не прозира и не се усуква след пране.":"Cotton, 220 g per square metre. It isn’t see-through and doesn’t twist after washing.",
"Черен панталон":"Black trousers",
"Памучен туил с 2% еластан, прав крачол, пет джоба.":"Cotton twill with 2% elastane, straight leg, five pockets.",
"Бели маратонки":"White sneakers",
"Гладка кожа, бяла подметка, без надписи.":"Smooth leather, white sole, no lettering.",
"Дълго палто":"Long coat",
"70% вълна. Едно копче, прави рамене, дължина под коляното.":"70% wool. One button, straight shoulders, below the knee.",
"Поло с висока яка":"Polo neck",
"Фино плетиво, прилепнало, високата яка се обръща веднъж.":"Fine knit, close fit, the high collar folds once.",
"Широк панталон":"Wide trousers",
"Крем":"Cream",
"Висока талия, изгладен ръб, дължина до глезена.":"High waist, pressed crease, ankle length.",
"Боти до глезена":"Ankle boots",
"Гладка кожа, цип отстрани, ток от 3 см.":"Smooth leather, side zip, 3 cm heel.",
"Шапка с козирка":"Cap",
"Памучен туил, регулира се отзад.":"Cotton twill, adjustable at the back.",
"Плетен пуловер":"Knitted jumper",
"Зелено":"Green",
"Едра плетка, вълна с памук, широк рипс на кръста и маншетите.":"Chunky knit, wool with cotton, wide rib at the waist and cuffs.",
"Тъмни дънки":"Dark jeans",
"Индиго":"Indigo",
"Плътен деним в тъмно индиго, свободен прав крачол.":"Dense denim in dark indigo, a loose straight leg.",
"Велурени боти":"Suede boots",
"Естествен велур, ластик отстрани, грайфер за мокро.":"Real suede, elastic sides, a tread for the wet.",
"Кожено яке":"Leather jacket",
"Телешка кожа, къса кройка, метален цип. Потъмнява с носенето.":"Calf leather, short cut, metal zip. It darkens as you wear it.",
"Сива тениска":"Grey T-shirt",
"Сив меланж":"Grey melange",
"Памук 200 г на квадрат, леко свободна кройка.":"Cotton, 200 g per square metre, a slightly loose cut.",
"Дълга дънкова пола":"Long denim skirt",
"Черен деним":"Black denim",
"Права, до глезена, с цепка отзад за нормална крачка.":"Straight, ankle length, with a slit at the back so you can walk.",
"Високи боти":"High boots",
"Гладка кожа, ластик отстрани, назъбена подметка.":"Smooth leather, elastic sides, lugged sole.",
"{}, целият комплект за {}":"{}, the whole outfit for {}",
"{} парчета":"{} pieces",
"Няма такава дреха":"No such item",
"{} · Около":"{} · Okolo",
"целият комплект":"the whole outfit",
"отблизо горе":"close-up, top",
"отблизо долу":"close-up, bottom",
"облечено":"worn",
"отблизо":"close-up",
"Доставка до 2 работни дни, връщане до 14":"Delivery within 2 working days, returns within 14",
"10% по-малко, отколкото поотделно.":"10% less than bought separately.",
"Носи се с":"Wear it with",
"Добави {}":"Add {}",
"Целият комплект за {}":"The whole outfit for {}",
"{} цвята":"{} colours",
"Дрехи по комплекти, от глава до пети | Около":"Clothes by the outfit, head to toe | Okolo",
"Якета, панталони, обувки и аксесоари | Около":"Jackets, trousers, shoes and accessories | Okolo",
"Поръчка | Около":"Order | Okolo",
"Доставка и връщане | Около":"Delivery and returns | Okolo",
"Доставка за 4,50 € до два работни дни, безплатна над 100 €. Дреха с етикета се връща до 14 дни.":"Delivery costs €4.50, takes up to two working days and is free over €100. Items with the tag can be returned within 14 days.",
"{} | Около":"{} | Okolo",
"Парите се връщат по същия път, по който е минало плащането.":"We refund you the way the order was paid.",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
"Код":"Code",
": добавено в количката":": added to the cart",
"Твоята количка":"Your cart",
"Още едно:":"One more:",
"Готово,":"Done,",
", целият комплект за":", the whole outfit for",
"парчета":"pieces",
"· Около":"· Okolo",
"Добави":"Add",
"Целият комплект за":"The whole outfit for",
"цвята":"colours",
"| Около":"| Okolo"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
:root button.lang-sw.lang-sw{margin-right:6px}@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:32px;margin-inline:6px -4px}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
