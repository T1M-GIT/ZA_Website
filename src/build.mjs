// Erzeugt die statischen HTML-Seiten in /public.
// Aufruf: node src/build.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE, PRODUCTS, SHOP } from "./config.mjs";
import { pages as legalPages } from "./legal.mjs";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const P = PRODUCTS[0];

export const eur = (n) =>
  new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(n);
const unitPrice = (p) => eur((p.price / p.netWeightG) * 1000) + " / kg";
const TODO = (t) => `<span class="placeholder">${t}</span>`;

const icon = {
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>`,
  cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 7h14l-1.2 12.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 7z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M3 12h17M14 6l6 6-6 6"/></svg>`,
  chev: `<svg class="accordion__chev" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M2 5l5 5 5-5"/></svg>`,
  leaf: `<svg class="accordion__icon" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" aria-hidden="true"><path d="M16 31V17"/><path d="M16 17c0-6-4-10-11-10 0 6 4 10 11 10z"/><path d="M16 17c0-7 5-12 13-12 0 7-5 12-13 12z"/><path d="M8 10l8 7M26 8l-10 9"/></svg>`,
  zoom: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 8v5M8 10.5h5"/></svg>`,
  minus: `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M2 7h10"/></svg>`,
  plus: `<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M2 7h10M7 2v10"/></svg>`,
};

const NAV = [
  { href: "index.html", label: "Startseite" },
  { href: P.slug, label: "Shop" },
  { href: "index.html#geschichte", label: "Über Honeybush" },
  { href: "index.html#faq", label: "FAQ" },
  { href: "presse.html", label: "Presse & Downloads" },
];

const LEGAL_NAV = [
  { href: "impressum.html", label: "Impressum" },
  { href: "datenschutz.html", label: "Datenschutz" },
  { href: "agb.html", label: "AGB" },
  { href: "widerruf.html", label: "Widerrufsbelehrung" },
  { href: "versand.html", label: "Versand & Zahlung" },
];

const navList = (current) =>
  NAV.map(
    (n) =>
      `<li><a href="${n.href}"${n.href === current ? ' aria-current="page"' : ""}>${n.label}</a></li>`
  ).join("");

function layout({ file, title, description, body, bodyClass = "" }) {
  const fullTitle = title ? `${title} – ${SITE.name}` : `${SITE.name} – Wilder Honeybush-Tee aus Südafrika`;
  const canonical = SITE.url ? `<link rel="canonical" href="${SITE.url}/${file === "index.html" ? "" : file}">` : "";
  return `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${fullTitle}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="#eeedeb">
${canonical}
<meta property="og:type" content="website">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="assets/img/produkt-honeybush-20.jpg">
<meta property="og:locale" content="de_DE">
<link rel="icon" href="assets/img/favicon.png" type="image/png">
<link rel="preload" href="assets/fonts/trirong-latin-300-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/quattrocento-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/style.css">
<script>window.PW = ${JSON.stringify({ products: PRODUCTS, shop: SHOP })};</script>
<script src="assets/js/main.js" defer></script>
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main">Zum Inhalt springen</a>
<header class="header" id="header">
  <div class="container header__inner">
    <button class="icon-btn header__menu-btn" type="button" aria-label="Menü öffnen" aria-controls="drawer" aria-expanded="false" data-open-drawer>${icon.menu}</button>
    <a class="header__logo" href="index.html"><img src="assets/img/logo.png" alt="Pure Wild Honeybush" width="902" height="504"></a>
    <nav class="header__nav" aria-label="Hauptmenü"><ul>${navList(file)}</ul></nav>
    <div class="header__icons">
      <button class="icon-btn" type="button" aria-label="Suche öffnen" data-open-search>${icon.search}</button>
      <a class="icon-btn" href="warenkorb.html" aria-label="Warenkorb">${icon.cart}<span class="cart-count" data-cart-count hidden>0</span></a>
    </div>
  </div>
</header>

<div class="drawer" id="drawer" aria-hidden="true">
  <div class="drawer__overlay" data-close-drawer></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menü">
    <button class="icon-btn drawer__close" type="button" aria-label="Menü schließen" data-close-drawer>${icon.close}</button>
    <nav class="drawer__nav" aria-label="Mobiles Menü"><ul>${navList(file)}</ul></nav>
  </div>
</div>

<div class="search-modal" id="search-modal" role="dialog" aria-modal="true" aria-label="Suche">
  <div class="search-modal__box">
    <form class="search-modal__form" action="suche.html" method="get" role="search">
      <div class="field">
        <label class="visually-hidden" for="search-input">Suchen</label>
        <input id="search-input" type="search" name="q" placeholder="Suchen" autocomplete="off">
        <button class="field__btn" type="submit" aria-label="Suchen">${icon.search}</button>
      </div>
      <button class="icon-btn" type="button" aria-label="Suche schließen" data-close-search>${icon.close}</button>
    </form>
  </div>
</div>

<main id="main">
${body}
</main>

<section class="section section--dark newsletter" aria-labelledby="nl-title">
  <div class="container narrow">
    <h2 id="nl-title">Newsletter abonnieren</h2>
    <p>Melde dich für unseren Newsletter an – für Neuigkeiten, neue Produkte und mehr.</p>
    <form data-newsletter novalidate>
      <div class="field">
        <label class="visually-hidden" for="nl-email-${file}">E-Mail</label>
        <input id="nl-email-${file}" type="email" name="email" placeholder="E-Mail" autocomplete="email" required>
        <button class="field__btn" type="submit" aria-label="Abonnieren">${icon.arrow}</button>
      </div>
      <label class="checkbox"><input type="checkbox" name="consent" required> <span>Ja, ich möchte den Newsletter erhalten. Die Einwilligung kann ich jederzeit widerrufen. Hinweise in der <a href="datenschutz.html">Datenschutzerklärung</a>.</span></label>
      <p class="form-msg" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

<footer class="footer">
  <div class="container">
    <div class="footer__top">
      <div>
        <h2>Shop</h2>
        <ul>
          <li><a href="${P.slug}">Honeybush-Tee</a></li>
          <li><a href="warenkorb.html">Warenkorb</a></li>
          <li><a href="suche.html">Suche</a></li>
        </ul>
      </div>
      <div>
        <h2>Über uns</h2>
        <ul>
          <li><a href="index.html#geschichte">Die Honeybush-Geschichte</a></li>
          <li><a href="index.html#nachhaltigkeit">Nachhaltigkeit</a></li>
          <li><a href="presse.html">Presse & Downloads</a></li>
        </ul>
      </div>
      <div>
        <h2>Service</h2>
        <ul>
          <li><a href="versand.html">Versand & Zahlung</a></li>
          <li><a href="widerruf.html">Widerrufsrecht</a></li>
          <li><a href="index.html#faq">Häufige Fragen</a></li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">
      <ul class="payments" aria-label="Zahlungsarten">
        <li>VISA</li><li>Mastercard</li><li>AMEX</li><li>PayPal</li><li>Apple Pay</li><li>Google Pay</li>
      </ul>
      <p>© ${SITE.year}, ${SITE.name}</p>
      <ul class="footer__legal">${LEGAL_NAV.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join("")}</ul>
    </div>
  </div>
</footer>

<div class="toast" id="cart-toast" role="status" aria-live="polite">
  <div class="toast__head"><span>✓ In den Warenkorb gelegt</span><button class="icon-btn" type="button" aria-label="Hinweis schließen" data-close-toast>${icon.close}</button></div>
  <div class="toast__item"><img src="${P.image}" alt="" width="64" height="64"><span data-toast-title>${P.title}</span></div>
  <a class="btn btn--dark" href="warenkorb.html">Warenkorb ansehen (<span data-cart-count-text>0</span>)</a>
</div>

<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Produktbild vergrößert">
  <button class="icon-btn" type="button" aria-label="Schließen" data-close-lightbox>${icon.close}</button>
  <img src="${P.imageTall}" alt="${P.title}, Verpackung" width="749" height="1276">
</div>
</body>
</html>
`;
}

const priceBlock = (p) => `
  <p class="price" data-price>${eur(p.price)}</p>
  <p class="price-meta">${eur((p.price / p.netWeightG) * 1000)} / kg · ${SHOP.vatNote}, zzgl. <a href="versand.html">Versandkosten</a><br>Lieferzeit: ${SHOP.deliveryTime} (DE)</p>`;

const buyForm = (p, idSuffix) => `
  <form class="product__form" data-product-form data-product-id="${p.id}">
    <label class="qty-label" for="qty-${idSuffix}">Menge</label>
    <div class="qty">
      <button type="button" data-qty="-1" aria-label="Menge verringern">${icon.minus}</button>
      <input id="qty-${idSuffix}" type="number" name="quantity" value="1" min="1" max="99" inputmode="numeric">
      <button type="button" data-qty="1" aria-label="Menge erhöhen">${icon.plus}</button>
    </div>
    <div class="product__buttons">
      <button class="btn btn--outline" type="submit" name="add">In den Warenkorb</button>
      <button class="btn btn--dark" type="button" data-buy-now>Jetzt kaufen</button>
    </div>
  </form>`;

const accordion = (items, cls = "") => `
  <div class="accordion ${cls}">
    ${items
      .map(
        (it, i) => `<details${it.open ? " open" : ""}>
      <summary>${icon.leaf}<span class="accordion__title">${it.q}</span>${icon.chev}</summary>
      <div class="accordion__content rte"><p>${it.a}</p></div>
    </details>`
      )
      .join("\n    ")}
  </div>`;

const STORY = [
  { q: "Was ist Honeybush?", open: true, a: "Honeybush ist eine südafrikanische Fynbos-Pflanze aus der Gattung <em>Cyclopia</em>. Aufgebrüht ergibt er eine goldene Tasse mit sanften, blumigen Noten und natürlicher Süße. Er ist von Natur aus koffeinfrei und mild am Gaumen. Anders als Rooibos schmeckt Honeybush runder und deutlich honigartiger." },
  { q: "Wo er wächst", a: "Unsere Blätter und Stängel stammen aus Wildbeständen im Langkloof. Die Pflanzen gedeihen in kargen, sandigen Böden und klarer Bergluft. Für die Ernte sind Genehmigungen erforderlich, und wir halten uns an strenge saisonale Richtlinien, um die Bestände zu schützen." },
  { q: "Wie wir ihn herstellen", a: "Das frische Pflanzenmaterial wird geschnitten, gequetscht und langsam fermentiert, damit sich Aroma und Farbe entfalten. Anschließend wird es getrocknet, um den Geschmack zu bewahren. Aus frischem Material wird nur etwa ein Drittel trockener Tee – deshalb kommt es auf sorgfältige Verarbeitung an." },
];

const FAQ = [
  { q: "Ist das dasselbe wie Rooibos?", open: true, a: "Nein. Beides sind südafrikanische Fynbos-Tees. Honeybush ist meist runder und honigartiger im Geschmack." },
  { q: "Enthält er Koffein?", a: "Nein. Honeybush ist von Natur aus koffeinfrei." },
  { q: "Allergene?", a: "Keine. Zutaten: 100 % Honeybush (<em>Cyclopia intermedia</em>)." },
  { q: "Wohin liefert ihr?", a: `Alle Lieferländer, Versandkosten und Lieferzeiten findest du unter <a href="versand.html">Versand &amp; Zahlung</a>.` },
];

// ---------- Startseite ----------
const home = layout({
  file: "index.html",
  title: "",
  description: "Wild gesammelter Honeybush-Tee aus den Langkloof-Bergen Südafrikas. Von Natur aus koffeinfrei, mild und honigsüß. Jetzt online bestellen.",
  body: `
<p class="brand-word" lang="naq">!NANNA-SE</p>
<div class="hero"><img src="assets/img/hero.jpg" alt="Collage: Hände halten ein Glas Honeybush-Tee, gelb blühender Honeybush, Teekanne mit Tee" width="1080" height="734" fetchpriority="high"></div>
<div class="hero-caption">
  <h2>Natürlich südafrikanisch</h2>
  <p class="eyebrow">Koffeinfrei · 100 % wild gesammelt</p>
</div>

<section class="section intro" aria-labelledby="intro-title">
  <div class="container narrow">
    <h1 id="intro-title">Pure Wild Honeybush</h1>
    <div class="rte"><p>Wir machen eine Sache – und die machen wir gut: reinen, wild gewachsenen Honeybush aus den Langkloof-Bergen. Von Hand geerntet, sorgfältig verarbeitet und verpackt für eine klare, natürlich süße Tasse.</p></div>
    <a class="btn btn--primary" href="${P.slug}">Zum Tee</a>
  </div>
</section>

<section class="section" id="geschichte" aria-labelledby="story-title" style="padding-top:0">
  <div class="container">
    <h2 class="center" id="story-title">Die Honeybush-Geschichte</h2>
    ${accordion(STORY, "accordion--cards")}
  </div>
</section>

<section class="section section--dark" aria-label="Vorteile">
  <div class="container">
    <ul class="benefits">
      <li>Von Natur aus koffeinfrei – für jede Tageszeit</li>
      <li>100 % Honeybush – ohne Zusätze</li>
      <li>Mild und honigsüß im Geschmack</li>
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="featured-title">
  <div class="container product">
    <div class="product__media">
      <button class="zoom-btn" type="button" aria-label="Bild vergrößern" data-open-lightbox>${icon.zoom}</button>
      <img src="${P.imageTall}" alt="Pure Wild Honeybush, Packung mit 20 Teebeuteln (50 g)" width="749" height="1276" loading="lazy">
    </div>
    <div class="product__info">
      <h2 class="product__title" id="featured-title">${P.title}</h2>
      ${priceBlock(P)}
      ${buyForm(P, "home")}
      <a class="link-arrow" href="${P.slug}">Alle Details ansehen ${icon.arrow}</a>
    </div>
  </div>
</section>

<section class="section section--white" id="nachhaltigkeit" aria-labelledby="sus-title">
  <div class="container narrow center">
    <h2 id="sus-title">Nachhaltigkeit und Gemeinschaft</h2>
    <div class="rte"><p>Unsere Honeybush-Reise ist in Nachhaltigkeit und Gemeinschaft verwurzelt. Die Produktion läuft mit Solarenergie und entlastet so das Stromnetz, während drei Landwirte aus der Region am Unternehmen beteiligt sind, damit die Wertschöpfung in der Gemeinschaft bleibt. Jede Ernte erfolgt verantwortungsvoll und mit Genehmigung, mit Rücksicht auf den umgebenden Lebensraum. Die Lieferkette ist bewusst kurz: Verarbeitung und Abfüllung in Teebeutel finden direkt in Kapstadt statt – für mehr Frische und Arbeitsplätze vor Ort.</p></div>
  </div>
</section>

<section class="section section--dark" id="faq" aria-labelledby="faq-title">
  <div class="container">
    <h2 class="center" id="faq-title">Kurz gefragt</h2>
    ${accordion(FAQ)}
  </div>
</section>

<section class="section" aria-labelledby="partner-title">
  <div class="container narrow center">
    <h2 id="partner-title">Getragen von globalen Partnerschaften</h2>
    <div class="rte">
      <p>Pure Wild Honeybush dankt Kath Bern für die Unterstützung. Dieser Beitrag fördert Initiativen, die Umweltschutz, Gemeindeentwicklung und langfristige Nachhaltigkeit stärken.</p>
      <p>Unser Dank gilt außerdem dem Hilltop Empowerment Centre, den Landwirten aus der Region und unseren Verarbeitungspartnern.</p>
    </div>
  </div>
</section>`,
});

// ---------- Produktseite ----------
const product = layout({
  file: P.slug,
  title: P.title,
  description: "Pure Wild Honeybush, 20 Teebeutel (50 g): wild gesammelter, fermentierter Honeybush aus Südafrika. Von Natur aus koffeinfrei und vegan.",
  body: `
<section class="section">
  <div class="container product">
    <div class="product__media">
      <button class="zoom-btn" type="button" aria-label="Bild vergrößern" data-open-lightbox>${icon.zoom}</button>
      <img src="${P.imageTall}" alt="Pure Wild Honeybush, Packung mit 20 Teebeuteln (50 g)" width="749" height="1276" fetchpriority="high">
    </div>
    <div class="product__info">
      <p class="eyebrow">Pure Wild Honeybush</p>
      <h1 class="product__title">${P.title}</h1>
      ${priceBlock(P)}
      ${buyForm(P, "pdp")}
      <div class="product__desc">
        <p>Wild gesammelter Honeybush aus den Langkloof-Bergen Südafrikas – geschnitten, langsam fermentiert und schonend getrocknet. Das Ergebnis ist eine goldene Tasse mit blumigen Noten und natürlicher Honigsüße. Von Natur aus koffeinfrei, vegan und ohne Zusätze.</p>
      </div>
      <dl class="facts">
        <div><dt>Bezeichnung</dt><dd>Kräutertee aus fermentiertem Honeybush, in Teebeuteln</dd></div>
        <div><dt>Zutaten</dt><dd>100 % Honeybush (<em>Cyclopia intermedia</em>)</dd></div>
        <div><dt>Allergene</dt><dd>Keine</dd></div>
        <div><dt>Füllmenge</dt><dd>50 g (20 Teebeutel à 2,5 g)</dd></div>
        <div><dt>Ursprungsland</dt><dd>Südafrika</dd></div>
        <div><dt>Eigenschaften</dt><dd>Von Natur aus koffeinfrei · vegan · 100 % natürlich</dd></div>
        <div><dt>Zubereitung</dt><dd>${TODO("1 Teebeutel mit ca. 250 ml sprudelnd kochendem Wasser übergießen und 5–7 Minuten ziehen lassen. (Bitte mit Packungsangabe abgleichen.)")}</dd></div>
        <div><dt>Lagerung</dt><dd>${TODO("Trocken, kühl und lichtgeschützt lagern. (Bitte prüfen.)")}</dd></div>
        <div><dt>Lebensmittel&shy;unternehmer</dt><dd>${TODO("Name und Anschrift des Importeurs/Vertreibers in der EU")}</dd></div>
      </dl>
    </div>
  </div>
</section>
<section class="section section--white" aria-labelledby="pdp-faq">
  <div class="container">
    <h2 class="center" id="pdp-faq">Kurz gefragt</h2>
    ${accordion(FAQ)}
  </div>
</section>`,
});

// ---------- Warenkorb ----------
const cart = layout({
  file: "warenkorb.html",
  title: "Warenkorb",
  description: "Dein Warenkorb bei Pure Wild Honeybush.",
  body: `
<section class="section">
  <div class="container">
    <h1>Dein Warenkorb</h1>
    <div data-cart-root>
      <p class="small">Warenkorb wird geladen …</p>
    </div>
    <noscript><p class="notice">Für den Warenkorb wird JavaScript benötigt.</p></noscript>
  </div>
</section>`,
});

// ---------- Suche ----------
const search = layout({
  file: "suche.html",
  title: "Suche",
  description: "Durchsuche die Seiten von Pure Wild Honeybush.",
  body: `
<section class="section">
  <div class="container narrow">
    <h1 class="center">Suche</h1>
    <form action="suche.html" method="get" role="search">
      <div class="field">
        <label class="visually-hidden" for="search-page-input">Suchbegriff</label>
        <input id="search-page-input" type="search" name="q" placeholder="Suchen" data-search-page-input>
        <button class="field__btn" type="submit" aria-label="Suchen">${icon.search}</button>
      </div>
    </form>
    <p class="small" data-search-summary role="status" aria-live="polite"></p>
    <ul class="search-results" data-search-results></ul>
  </div>
</section>`,
});

// ---------- Presse ----------
const press = layout({
  file: "presse.html",
  title: "Presse & Downloads",
  description: "Logos, Produktbilder und Informationen zu Pure Wild Honeybush für Presse und Handel.",
  body: `
<div class="container page-head"><h1>Presse & Downloads</h1></div>
<section class="section" style="padding-top:24px">
  <div class="container">
    <div class="rte narrow" style="margin:0 auto 40px;text-align:center"><p>Hier findest du Logo, Produktbilder und Kurzinformationen zu Pure Wild Honeybush. Für Presseanfragen, Muster oder Handelskonditionen schreib uns an ${TODO("presse@ihre-domain.de")}.</p></div>
    <div class="downloads">
      <div class="download-card"><img src="assets/img/logo.png" alt="Logo Pure Wild Honeybush" width="902" height="504" loading="lazy"><h3>Logo</h3><a class="link-arrow" href="assets/img/logo.png" download>PNG herunterladen ${icon.arrow}</a></div>
      <div class="download-card"><img src="assets/img/produkt-honeybush-20-hoch.jpg" alt="Produktbild Packung" width="749" height="1276" loading="lazy"><h3>Produktbild</h3><a class="link-arrow" href="assets/img/produkt-honeybush-20-hoch.jpg" download>JPG herunterladen ${icon.arrow}</a></div>
      <div class="download-card"><img src="assets/img/hero.jpg" alt="Bildcollage Honeybush" width="1080" height="734" loading="lazy"><h3>Bildwelt</h3><a class="link-arrow" href="assets/img/hero.jpg" download>JPG herunterladen ${icon.arrow}</a></div>
    </div>
    <div class="legal narrow" style="margin:48px auto 0">
      <h2>Kurzporträt</h2>
      <p>Pure Wild Honeybush stellt genau ein Produkt her: wild gesammelten Honeybush aus dem Langkloof in Südafrika. Die Produktion läuft mit Solarstrom, drei Landwirte aus der Region sind am Unternehmen beteiligt, und Verarbeitung sowie Abfüllung erfolgen in Kapstadt.</p>
    </div>
  </div>
</section>`,
});

// ---------- 404 ----------
const notFound = layout({
  file: "404.html",
  title: "Seite nicht gefunden",
  description: "Diese Seite existiert nicht.",
  body: `
<section class="section center">
  <div class="container narrow">
    <h1>Seite nicht gefunden</h1>
    <p class="rte">Die gesuchte Seite gibt es leider nicht (mehr).</p>
    <a class="btn btn--primary" href="index.html">Zur Startseite</a>
  </div>
</section>`,
});

const files = {
  "index.html": home,
  [P.slug]: product,
  "warenkorb.html": cart,
  "suche.html": search,
  "presse.html": press,
  "404.html": notFound,
};

for (const lp of legalPages({ eur, TODO, SHOP })) {
  files[lp.file] = layout({
    file: lp.file,
    title: lp.title,
    description: lp.description,
    body: `<div class="container page-head"><h1>${lp.title}</h1></div>
<section class="section" style="padding-top:24px"><div class="container narrow legal">${lp.html}</div></section>`,
  });
}

// Suchindex (nur sichtbarer Text, ohne Tags)
const strip = (h) =>
  h.split("<main id=\"main\">")[1].split("</main>")[0]
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&shy;/g, "")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
const index = Object.entries(files)
  .filter(([f]) => !["404.html", "suche.html", "warenkorb.html"].includes(f))
  .map(([f, html]) => ({
    url: f,
    title: (html.match(/<title>(.*?)<\/title>/) || [])[1].replace(` – ${SITE.name}`, ""),
    text: strip(html),
  }));

mkdirSync(join(OUT, "assets", "js"), { recursive: true });
for (const [f, html] of Object.entries(files)) writeFileSync(join(OUT, f), html);
writeFileSync(join(OUT, "assets", "search-index.json"), JSON.stringify(index));
console.log(`OK: ${Object.keys(files).length} Seiten erzeugt.`);
