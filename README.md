# Pure Wild Honeybush – Website für den deutschsprachigen Markt

Statische, deutschsprachige Version von purewild.co.za, mit Preisen in Euro und deutschen Rechtstexten.

## Aufbau
- `src/config.mjs` – Preise, Versandkosten, Lieferzeit, Checkout- und Newsletter-URL
- `src/build.mjs` – erzeugt alle HTML-Seiten in `public/`
- `src/legal.mjs` – Impressum, Datenschutz, AGB, Widerrufsbelehrung, Versand & Zahlung
- `public/` – fertige Website (direkt hostbar, z. B. Netlify, Vercel, GitHub Pages, Webspace)

## Bauen & lokal ansehen
```
npm run build      # Seiten neu erzeugen
npm start          # bauen + http://localhost:8080
```

## Vor dem Livegang
1. **Gelb markierte Platzhalter** ersetzen (Impressum, Datenschutz, AGB, Widerruf, Produktdaten).
2. `src/config.mjs`: Preis, Versandkosten, Lieferzeit prüfen; `checkoutUrl` (Shopsystem) und `newsletterAction` (Double-Opt-in-Anbieter) eintragen.
3. Rechtstexte juristisch prüfen lassen.
4. Bilder in Originalauflösung einsetzen (`public/assets/img/`); die aktuellen Bilder stammen aus Handy-Screenshots.

Schriften (Trirong, Quattrocento Sans, SIL OFL) werden lokal gehostet – keine Verbindung zu Google (DSGVO).
