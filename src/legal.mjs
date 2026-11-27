// Rechtstexte für den deutschen Markt.
// WICHTIG: Gelb markierte Platzhalter ersetzen und die Texte vor dem Livegang
// juristisch prüfen lassen (z. B. Händlerbund, IT-Recht-Kanzlei, Trusted Shops).

export function pages({ eur, TODO, SHOP }) {
  const firm = TODO("[Firmenname inkl. Rechtsform]");
  const addr = TODO("[Straße Hausnr., PLZ Ort, Land]");
  const mail = TODO("[E-Mail-Adresse]");
  const phone = TODO("[Telefonnummer]");

  return [
    {
      file: "impressum.html",
      title: "Impressum",
      description: "Impressum und Anbieterkennzeichnung von Pure Wild Honeybush.",
      html: `
<h2>Angaben gemäß § 5 DDG</h2>
<p>${firm}<br>${addr}</p>
<p>Vertreten durch: ${TODO("[Geschäftsführer/in bzw. Inhaber/in]")}</p>
<h2>Kontakt</h2>
<p>Telefon: ${phone}<br>E-Mail: ${mail}</p>
<h2>Registereintrag</h2>
<p>Eintragung im Handelsregister.<br>Registergericht: ${TODO("[Amtsgericht]")}<br>Registernummer: ${TODO("[HRB …]")}</p>
<h2>Umsatzsteuer-ID</h2>
<p>Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: ${TODO("[DE…]")}</p>
<h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
<p>${TODO("[Name, Anschrift]")}</p>
<h2>EU-Streitschlichtung</h2>
<p>Die frühere EU-Plattform zur Online-Streitbeilegung wurde eingestellt.</p>
<h2>Verbraucherstreitbeilegung</h2>
<p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>`,
    },
    {
      file: "datenschutz.html",
      title: "Datenschutzerklärung",
      description: "Informationen zum Datenschutz bei Pure Wild Honeybush.",
      html: `
<h2>1. Verantwortlicher</h2>
<p>${firm}, ${addr}, E-Mail: ${mail}</p>
<h2>2. Hosting und Server-Logfiles</h2>
<p>Diese Website wird bei ${TODO("[Hosting-Anbieter, Sitz]")} gehostet. Beim Aufruf der Seiten werden technisch notwendige Daten (z. B. IP-Adresse, Datum/Uhrzeit, aufgerufene Seite, Browsertyp) in Server-Logfiles verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und stabilen Betrieb). Die Logfiles werden nach ${TODO("[x]")} Tagen gelöscht.</p>
<h2>3. Keine Cookies, kein Tracking</h2>
<p>Diese Website setzt keine Cookies und verwendet keine Analyse- oder Marketing-Tools. Schriftarten werden lokal von unserem Server geladen; es findet keine Verbindung zu Servern von Google oder anderen Drittanbietern statt.</p>
<h2>4. Warenkorb (lokaler Speicher)</h2>
<p>Damit dein Warenkorb beim Weitersurfen erhalten bleibt, speichern wir die gewählten Produkte und Mengen im lokalen Speicher (localStorage) deines Browsers. Diese Daten verlassen dein Gerät nicht und können jederzeit über die Browsereinstellungen gelöscht werden. Die Speicherung ist für den von dir gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).</p>
<h2>5. Bestellung und Zahlung</h2>
<p>Zur Abwicklung von Bestellungen verarbeiten wir die dafür erforderlichen Daten (Name, Anschrift, E-Mail, Bestelldaten) gemäß Art. 6 Abs. 1 lit. b DSGVO. Die Bestellung wird über ${TODO("[Shopsystem/Checkout-Anbieter]")} abgewickelt; Zahlungen über ${TODO("[Zahlungsdienstleister, z. B. PayPal, Stripe]")}. Zum Versand geben wir Name und Anschrift an ${TODO("[Versanddienstleister]")} weiter. Handels- und steuerrechtliche Aufbewahrungsfristen (bis zu 10 Jahre) bleiben unberührt.</p>
<h2>6. Newsletter</h2>
<p>Wenn du unseren Newsletter abonnierst, verarbeiten wir deine E-Mail-Adresse auf Grundlage deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Wir nutzen das Double-Opt-in-Verfahren: Du erhältst eine E-Mail, in der du die Anmeldung bestätigst. Versanddienstleister: ${TODO("[Newsletter-Anbieter, Sitz]")}. Du kannst die Einwilligung jederzeit widerrufen, z. B. über den Abmeldelink in jedem Newsletter.</p>
<h2>7. Kontakt per E-Mail</h2>
<p>Wenn du uns per E-Mail kontaktierst, verarbeiten wir deine Angaben zur Bearbeitung der Anfrage (Art. 6 Abs. 1 lit. b bzw. f DSGVO).</p>
<h2>8. Deine Rechte</h2>
<p>Du hast das Recht auf Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch (Art. 21 DSGVO) sowie das Recht, eine erteilte Einwilligung jederzeit zu widerrufen. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>
<p class="small">Stand: ${TODO("[Monat Jahr]")}</p>`,
    },
    {
      file: "agb.html",
      title: "Allgemeine Geschäftsbedingungen",
      description: "Allgemeine Geschäftsbedingungen von Pure Wild Honeybush.",
      html: `
<h2>§ 1 Geltungsbereich</h2>
<p>Diese AGB gelten für alle Bestellungen, die Verbraucher und Unternehmer über diesen Online-Shop bei ${firm}, ${addr} (nachfolgend „wir“) aufgeben.</p>
<h2>§ 2 Vertragsschluss</h2>
<p>Die Darstellung der Produkte im Online-Shop stellt kein rechtlich bindendes Angebot dar, sondern eine Aufforderung zur Bestellung. Durch Klicken auf den Button „Zahlungspflichtig bestellen“ gibst du eine verbindliche Bestellung ab. Die Bestätigung des Eingangs folgt unmittelbar per E-Mail; sie stellt noch keine Vertragsannahme dar. Der Vertrag kommt zustande, wenn wir die Bestellung durch eine Auftragsbestätigung per E-Mail oder durch Versand der Ware annehmen.</p>
<h2>§ 3 Vertragssprache, Speicherung</h2>
<p>Vertragssprache ist Deutsch. Wir speichern den Vertragstext und senden dir die Bestelldaten und diese AGB per E-Mail zu.</p>
<h2>§ 4 Preise und Versandkosten</h2>
<p>Alle Preise sind Endpreise in Euro und enthalten die gesetzliche Mehrwertsteuer. Zusätzlich fallen ggf. Versandkosten an, die auf der Seite <a href="versand.html">Versand &amp; Zahlung</a> angegeben sind.</p>
<h2>§ 5 Lieferung</h2>
<p>Die Lieferzeit beträgt, sofern nicht anders angegeben, ${SHOP.deliveryTime} ab Vertragsschluss (bei Vorkasse ab Zahlungseingang).</p>
<h2>§ 6 Zahlung</h2>
<p>Die verfügbaren Zahlungsarten werden im Bestellprozess und auf der Seite <a href="versand.html">Versand &amp; Zahlung</a> angezeigt.</p>
<h2>§ 7 Eigentumsvorbehalt</h2>
<p>Die Ware bleibt bis zur vollständigen Bezahlung unser Eigentum.</p>
<h2>§ 8 Widerrufsrecht</h2>
<p>Verbrauchern steht ein Widerrufsrecht zu. Einzelheiten findest du in der <a href="widerruf.html">Widerrufsbelehrung</a>.</p>
<h2>§ 9 Gewährleistung</h2>
<p>Es gelten die gesetzlichen Mängelhaftungsrechte.</p>
<h2>§ 10 Schlussbestimmungen</h2>
<p>Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Bei Verbrauchern gilt diese Rechtswahl nur, soweit dadurch nicht der Schutz durch zwingende Bestimmungen des Rechts des Staates ihres gewöhnlichen Aufenthalts entzogen wird.</p>
<p class="small">Stand: ${TODO("[Monat Jahr]")}</p>`,
    },
    {
      file: "widerruf.html",
      title: "Widerrufsbelehrung",
      description: "Widerrufsbelehrung und Muster-Widerrufsformular.",
      html: `
<h2>Widerrufsrecht</h2>
<p>Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen.</p>
<p>Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag, an dem Sie oder ein von Ihnen benannter Dritter, der nicht der Beförderer ist, die Waren in Besitz genommen haben bzw. hat.</p>
<p>Um Ihr Widerrufsrecht auszuüben, müssen Sie uns (${firm}, ${addr}, Telefon: ${phone}, E-Mail: ${mail}) mittels einer eindeutigen Erklärung (z. B. ein mit der Post versandter Brief oder E-Mail) über Ihren Entschluss, diesen Vertrag zu widerrufen, informieren. Sie können dafür das beigefügte Muster-Widerrufsformular verwenden, das jedoch nicht vorgeschrieben ist.</p>
<p>Zur Wahrung der Widerrufsfrist reicht es aus, dass Sie die Mitteilung über die Ausübung des Widerrufsrechts vor Ablauf der Widerrufsfrist absenden.</p>
<h2>Folgen des Widerrufs</h2>
<p>Wenn Sie diesen Vertrag widerrufen, haben wir Ihnen alle Zahlungen, die wir von Ihnen erhalten haben, einschließlich der Lieferkosten (mit Ausnahme der zusätzlichen Kosten, die sich daraus ergeben, dass Sie eine andere Art der Lieferung als die von uns angebotene, günstigste Standardlieferung gewählt haben), unverzüglich und spätestens binnen vierzehn Tagen ab dem Tag zurückzuzahlen, an dem die Mitteilung über Ihren Widerruf dieses Vertrags bei uns eingegangen ist. Für diese Rückzahlung verwenden wir dasselbe Zahlungsmittel, das Sie bei der ursprünglichen Transaktion eingesetzt haben, es sei denn, mit Ihnen wurde ausdrücklich etwas anderes vereinbart; in keinem Fall werden Ihnen wegen dieser Rückzahlung Entgelte berechnet.</p>
<p>Wir können die Rückzahlung verweigern, bis wir die Waren wieder zurückerhalten haben oder bis Sie den Nachweis erbracht haben, dass Sie die Waren zurückgesandt haben, je nachdem, welches der frühere Zeitpunkt ist.</p>
<p>Sie haben die Waren unverzüglich und in jedem Fall spätestens binnen vierzehn Tagen ab dem Tag, an dem Sie uns über den Widerruf dieses Vertrags unterrichten, an uns zurückzusenden oder zu übergeben. Die Frist ist gewahrt, wenn Sie die Waren vor Ablauf der Frist von vierzehn Tagen absenden.</p>
<p>Sie tragen die unmittelbaren Kosten der Rücksendung der Waren.</p>
<p>Sie müssen für einen etwaigen Wertverlust der Waren nur aufkommen, wenn dieser Wertverlust auf einen zur Prüfung der Beschaffenheit, Eigenschaften und Funktionsweise der Waren nicht notwendigen Umgang mit ihnen zurückzuführen ist.</p>
<h2>Muster-Widerrufsformular</h2>
<p>(Wenn Sie den Vertrag widerrufen wollen, dann füllen Sie bitte dieses Formular aus und senden Sie es zurück.)</p>
<p>An ${firm}, ${addr}, E-Mail: ${mail}:</p>
<p>Hiermit widerrufe(n) ich/wir (*) den von mir/uns (*) abgeschlossenen Vertrag über den Kauf der folgenden Waren (*)/die Erbringung der folgenden Dienstleistung (*)</p>
<p>— Bestellt am (*)/erhalten am (*)<br>— Name des/der Verbraucher(s)<br>— Anschrift des/der Verbraucher(s)<br>— Unterschrift des/der Verbraucher(s) (nur bei Mitteilung auf Papier)<br>— Datum</p>
<p class="small">(*) Unzutreffendes streichen.</p>`,
    },
    {
      file: "versand.html",
      title: "Versand & Zahlung",
      description: "Versandkosten, Lieferzeiten und Zahlungsarten bei Pure Wild Honeybush.",
      html: `
<h2>Lieferländer</h2>
<p>Wir liefern nach: ${TODO("[Deutschland, Österreich, …]")}</p>
<h2>Versandkosten</h2>
<ul>
  <li>Deutschland: ${eur(SHOP.shippingDE)} – versandkostenfrei ab ${eur(SHOP.freeShippingFrom)} Bestellwert</li>
  <li>Andere Länder: ${TODO("[Kosten je Land]")}</li>
</ul>
<p>Alle Preise inkl. gesetzlicher MwSt.</p>
<h2>Lieferzeit</h2>
<p>Deutschland: ${SHOP.deliveryTime}. Andere Länder: ${TODO("[Lieferzeit]")}.</p>
<h2>Zahlungsarten</h2>
<p>Kreditkarte (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay. ${TODO("[Bitte an die im Checkout tatsächlich angebotenen Zahlungsarten anpassen.]")}</p>`,
    },
  ];
}
