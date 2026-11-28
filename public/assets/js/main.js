(function () {
  "use strict";
  var PW = window.PW || { products: [], shop: {} };
  var KEY = "pw_cart_v1";
  var fmt = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var product = function (id) { return PW.products.filter(function (p) { return p.id === id; })[0]; };
  var clampQty = function (n) { n = parseInt(n, 10); return isNaN(n) ? 1 : Math.max(1, Math.min(99, n)); };

  /* ---------- Warenkorb-Speicher (localStorage, mit Fallback) ---------- */
  var memCart = {};
  function readCart() {
    try {
      var raw = localStorage.getItem(KEY);
      var data = raw ? JSON.parse(raw) : {};
      var clean = {};
      Object.keys(data || {}).forEach(function (id) { if (product(id)) clean[id] = clampQty(data[id]); });
      return clean;
    } catch (e) { return memCart; }
  }
  function writeCart(c) {
    memCart = c;
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) { /* privater Modus */ }
    updateCount();
  }
  function cartCount(c) { c = c || readCart(); return Object.keys(c).reduce(function (s, k) { return s + c[k]; }, 0); }
  function addToCart(id, qty) {
    var c = readCart();
    c[id] = clampQty((c[id] || 0) + qty);
    writeCart(c);
  }
  function updateCount() {
    var n = cartCount();
    $$("[data-cart-count]").forEach(function (el) { el.textContent = n; el.hidden = n === 0; });
    $$("[data-cart-count-text]").forEach(function (el) { el.textContent = n; });
  }

  /* ---------- Overlays mit Fokus-Rückgabe ---------- */
  var lastFocus = null;
  function openLayer(el, focusSel) {
    lastFocus = document.activeElement;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    var f = focusSel ? $(focusSel, el) : null;
    if (f) setTimeout(function () { f.focus(); }, 30);
  }
  function closeLayer(el) {
    if (!el || !el.classList.contains("is-open")) return;
    el.classList.remove("is-open");
    el.setAttribute("aria-hidden", "true");
    if (!$(".drawer.is-open, .search-modal.is-open, .lightbox.is-open")) document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  var drawer = $("#drawer"), menuBtn = $("[data-open-drawer]");
  var searchModal = $("#search-modal"), lightbox = $("#lightbox"), toast = $("#cart-toast");

  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.closest("[data-open-drawer]")) { openLayer(drawer, ".drawer__nav a"); menuBtn.setAttribute("aria-expanded", "true"); }
    else if (t.closest("[data-close-drawer]")) { closeLayer(drawer); menuBtn.setAttribute("aria-expanded", "false"); }
    else if (t.closest(".drawer__nav a")) { closeLayer(drawer); menuBtn.setAttribute("aria-expanded", "false"); }
    else if (t.closest("[data-open-search]")) { openLayer(searchModal, "input"); }
    else if (t.closest("[data-close-search]") || t === searchModal) { closeLayer(searchModal); }
    else if (t.closest("[data-open-lightbox]")) { openLayer(lightbox, "[data-close-lightbox]"); }
    else if (t.closest("[data-close-lightbox]") || t === lightbox || (lightbox && t.parentNode === lightbox && t.tagName === "IMG")) { closeLayer(lightbox); }
    else if (t.closest("[data-close-toast]")) { toast.classList.remove("is-open"); }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    closeLayer(lightbox); closeLayer(searchModal);
    if (drawer && drawer.classList.contains("is-open")) { closeLayer(drawer); menuBtn.setAttribute("aria-expanded", "false"); }
    if (toast) toast.classList.remove("is-open");
  });
  // Fokus im offenen Menü halten
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Tab") return;
    var open = $(".drawer.is-open .drawer__panel, .search-modal.is-open, .lightbox.is-open");
    if (!open) return;
    var f = $$("a[href], button, input", open).filter(function (x) { return x.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth >= 990 && drawer && drawer.classList.contains("is-open")) { closeLayer(drawer); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  /* ---------- Header-Linie beim Scrollen ---------- */
  var header = $("#header");
  var onScroll = function () { if (header) header.classList.toggle("is-scrolled", window.scrollY > 4); };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* ---------- Produktformular ---------- */
  var toastTimer;
  function showToast(p) {
    if (!toast) return;
    $("[data-toast-title]", toast).textContent = p.title;
    toast.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("is-open"); }, 6000);
  }
  $$("[data-product-form]").forEach(function (form) {
    var input = $("input[name=quantity]", form);
    var id = form.getAttribute("data-product-id");
    $$("[data-qty]", form).forEach(function (b) {
      b.addEventListener("click", function () { input.value = clampQty(clampQty(input.value) + parseInt(b.getAttribute("data-qty"), 10)); });
    });
    input.addEventListener("change", function () { input.value = clampQty(input.value); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      addToCart(id, clampQty(input.value));
      showToast(product(id));
    });
    $("[data-buy-now]", form).addEventListener("click", function () {
      addToCart(id, clampQty(input.value));
      window.location.href = "warenkorb.html";
    });
  });

  /* ---------- Warenkorbseite ---------- */
  var cartRoot = $("[data-cart-root]");
  function renderCart() {
    if (!cartRoot) return;
    var c = readCart(), ids = Object.keys(c);
    if (!ids.length) {
      cartRoot.innerHTML = '<p>Dein Warenkorb ist leer.</p><a class="btn btn--primary" href="' + PW.products[0].slug + '">Weiter einkaufen</a>';
      return;
    }
    var sub = 0, rows = ids.map(function (id) {
      var p = product(id), line = p.price * c[id]; sub += line;
      return '<tr><td><div class="cart-item"><img src="' + esc(p.image) + '" alt="" width="96" height="96"><div><a href="' + esc(p.slug) + '">' + esc(p.title) + '</a><div class="small">' + fmt.format(p.price) + ' · ' + fmt.format(p.price / p.netWeightG * 1000) + ' / kg</div></div></div></td>' +
        '<td class="cart-qty"><div class="qty" style="margin:0"><button type="button" data-cart-step="-1" data-id="' + esc(id) + '" aria-label="Menge verringern">−</button><input type="number" min="1" max="99" value="' + c[id] + '" data-cart-input data-id="' + esc(id) + '" aria-label="Menge"><button type="button" data-cart-step="1" data-id="' + esc(id) + '" aria-label="Menge erhöhen">+</button></div><button type="button" class="cart-remove" data-cart-remove data-id="' + esc(id) + '">Entfernen</button></td>' +
        '<td class="cart-line-total">' + fmt.format(line) + '</td></tr>';
    }).join("");
    var s = PW.shop, ship = sub >= s.freeShippingFrom ? 0 : s.shippingDE;
    var rest = s.freeShippingFrom - sub;
    var checkout = s.checkoutUrl
      ? '<a class="btn btn--dark" href="' + esc(s.checkoutUrl) + '">Zur Kasse</a>'
      : '<button class="btn btn--dark" type="button" disabled>Zur Kasse</button><p class="notice" style="margin-top:12px">Die Online-Kasse wird gerade eingerichtet. Bitte versuche es in Kürze erneut.</p>';
    cartRoot.innerHTML =
      '<table class="cart-table"><thead><tr><th scope="col">Produkt</th><th scope="col">Menge</th><th scope="col" style="text-align:right">Summe</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="cart-summary"><dl>' +
      '<div><dt>Zwischensumme</dt><dd>' + fmt.format(sub) + '</dd></div>' +
      '<div><dt>Versand (Deutschland)</dt><dd>' + (ship ? fmt.format(ship) : "kostenlos") + '</dd></div>' +
      '<div class="total"><dt>Gesamtsumme</dt><dd>' + fmt.format(sub + ship) + '</dd></div></dl>' +
      '<p class="small">inkl. MwSt. · Versand in andere Länder: siehe <a href="versand.html">Versand &amp; Zahlung</a>' + (rest > 0 ? '<br>Noch ' + fmt.format(rest) + ' bis zum kostenlosen Versand.' : '') + '</p>' +
      checkout + '</div>';
  }
  if (cartRoot) {
    cartRoot.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cart-step],[data-cart-remove]"); if (!b) return;
      var c = readCart(), id = b.getAttribute("data-id");
      if (b.hasAttribute("data-cart-remove")) delete c[id];
      else c[id] = clampQty((c[id] || 1) + parseInt(b.getAttribute("data-cart-step"), 10));
      writeCart(c); renderCart();
    });
    cartRoot.addEventListener("change", function (e) {
      if (!e.target.hasAttribute("data-cart-input")) return;
      var c = readCart(); c[e.target.getAttribute("data-id")] = clampQty(e.target.value);
      writeCart(c); renderCart();
    });
    renderCart();
  }
  window.addEventListener("storage", function (e) { if (e.key === KEY) { updateCount(); renderCart(); } });

  /* ---------- Newsletter ---------- */
  $$("[data-newsletter]").forEach(function (form) {
    var msg = $(".form-msg", form);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = form.email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "Bitte gib eine gültige E-Mail-Adresse ein."; form.email.focus(); return; }
      if (!form.consent.checked) { msg.textContent = "Bitte bestätige die Einwilligung zum Newsletter-Empfang."; return; }
      if (!PW.shop.newsletterAction) { msg.textContent = "Die Newsletter-Anmeldung ist in Kürze verfügbar. Danke für dein Interesse!"; return; }
      var data = new FormData(form);
      msg.textContent = "Wird gesendet …";
      fetch(PW.shop.newsletterAction, { method: "POST", body: data, mode: "no-cors" })
        .then(function () { msg.textContent = "Fast geschafft! Bitte bestätige deine Anmeldung über den Link in der E-Mail, die wir dir gerade geschickt haben."; form.reset(); })
        .catch(function () { msg.textContent = "Das hat leider nicht geklappt. Bitte versuche es später erneut."; });
    });
  });

  /* ---------- Suche ---------- */
  var resultsEl = $("[data-search-results]");
  if (resultsEl) {
    var q = (new URLSearchParams(location.search).get("q") || "").trim();
    var input = $("[data-search-page-input]"); if (input) input.value = q;
    var summary = $("[data-search-summary]");
    if (q) {
      fetch("assets/search-index.json").then(function (r) { return r.json(); }).then(function (idx) {
        var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
        var hits = idx.map(function (p) {
          var hay = (p.title + " " + p.text).toLowerCase();
          var score = terms.reduce(function (s, t) { return s + (hay.indexOf(t) > -1 ? 1 : 0) + (p.title.toLowerCase().indexOf(t) > -1 ? 2 : 0); }, 0);
          var all = terms.every(function (t) { return hay.indexOf(t) > -1; });
          return { p: p, score: all ? score : 0 };
        }).filter(function (h) { return h.score > 0; }).sort(function (a, b) { return b.score - a.score; });
        summary.textContent = hits.length + (hits.length === 1 ? " Ergebnis" : " Ergebnisse") + " für „" + q + "“";
        resultsEl.innerHTML = hits.map(function (h) {
          var t = h.p.text, i = t.toLowerCase().indexOf(terms[0]), start = Math.max(0, i - 60);
          if (start > 0) start = t.indexOf(" ", start) + 1;
          var snip = (start > 0 ? "… " : "") + t.slice(start, start + 180) + " …";
          return '<li><a href="' + esc(h.p.url) + '">' + esc(h.p.title) + '</a><p>' + esc(snip) + '</p></li>';
        }).join("");
      }).catch(function () { summary.textContent = "Die Suche ist gerade nicht verfügbar."; });
    }
  }

  updateCount();
})();
