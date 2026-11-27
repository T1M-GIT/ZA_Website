// Zentrale Shop-Einstellungen für die DE-Seite.
// Alle Werte mit "TODO" sind Platzhalter und müssen vor dem Livegang geprüft/ersetzt werden.

export const SITE = {
  name: "Pure Wild Honeybush",
  lang: "de",
  year: 2026,
  // TODO: echte Domain eintragen (für Canonical/OG-Links), z. B. "https://purewild.de"
  url: "",
};

export const PRODUCTS = [
  {
    id: "honeybush-20",
    slug: "honeybush-20-teebeutel.html",
    title: "Pure Wild Honeybush – 20 Teebeutel",
    // TODO: Endkundenpreis in EUR festlegen (inkl. 7 % MwSt.)
    price: 6.9,
    netWeightG: 50,
    image: "assets/img/produkt-honeybush-20.jpg",
    imageTall: "assets/img/produkt-honeybush-20-hoch.jpg",
  },
];

export const SHOP = {
  currency: "EUR",
  vatNote: "inkl. MwSt.",
  // TODO: Versandkosten/Lieferzeit prüfen
  shippingDE: 4.9,
  freeShippingFrom: 35,
  deliveryTime: "3–5 Werktage",
  // TODO: Checkout-URL des Shopsystems (z. B. Shopify-Checkout). Leer = Kasse deaktiviert.
  checkoutUrl: "",
  // TODO: Newsletter-Formular-Endpunkt (Double-Opt-In, z. B. Brevo/Mailchimp). Leer = Hinweis statt Versand.
  newsletterAction: "",
};
