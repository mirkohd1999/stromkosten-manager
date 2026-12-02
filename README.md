# ⚡ Stromkosten Manager

**Your electricity costs at a glance – directly in Home Assistant.**

[![Latest release](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![JavaScript validation](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)


<p align="center"><img src="docs/preview.svg" width="420" alt="Stromkosten Manager – illustrative dashboard preview"></p>


Stromkosten Manager ist eine mehrsprachige Dashboard-Karte für Home Assistant. Sie zeigt die aktuellen monatlichen Stromkosten inklusive Grundpreis und vergleicht sie mit deinem Abschlag. Die Daten stammen direkt aus dem Energie-Dashboard.

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)

### Funktionen

- Monatliche Gesamtkosten auf einen Blick
- Verbleibender Abschlag oder Budgetüberschreitung
- Automatische Budgetampel auf Basis des Verbrauchsbudgets (Abschlag minus Grundpreis): Grün unter 80 %, Orange ab 80 % bis 100 %, Rot bei Überschreitung
- Heutiger Netzbezug in kWh und dessen Kosten direkt aus den Energie-Statistiken; fehlende Kostendaten werden gekennzeichnet
- Automatische Solar-Erkennung, Einspeisevergütung und geschätzte Solar-Ersparnis unter Kostendetails
- Aufklappbare Kostendetails und Übersicht der letzten zwölf Monate mit verfügbaren Daten
- Automatische Sprache und Währung aus Home Assistant; manuelle Währungsauswahl unabhängig von der Sprache
- Grundpreis pro Tag, Monat oder Jahr; monatlicher Abschlag oder frei definiertes Strombudget
- Alle 24 EU-Amtssprachen sowie weitere europäische Sprachen
- Unterstützung für helle und dunkle Themes
- Grafischer Editor – keine YAML-Konfiguration und keine zusätzlichen Helfer nötig

### Installation über HACS

1. [Öffne HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin) und füge bei Bedarf unter **Benutzerdefinierte Repositorys** die Adresse `https://github.com/mirkohd1999/stromkosten-manager` als **Dashboard** hinzu.
2. Lade Stromkosten Manager herunter.
3. Aktualisiere den Browser.
4. Bearbeite dein Dashboard, wähle **Karte hinzufügen** und suche nach **Stromkosten Manager**.
5. Trage deinen monatlichen Abschlag und Grundpreis ein.

### Voraussetzungen und Berechnung

Im Energie-Dashboard muss der Netzbezug mit Stromkosten eingerichtet sein. Die Karte verwendet die vorhandenen Kostenstatistiken und aktualisiert sie regelmäßig.

- Gesamtkosten = Verbrauchskosten + monatlicher Grundpreis − verfügbare Einspeisevergütung
- Verbrauchsbudget = monatlicher Abschlag − monatlicher Grundpreis
- Restbudget = monatlicher Abschlag − Gesamtkosten
- Budgetauslastung = Netto-Verbrauchskosten / Verbrauchsbudget (wenn positiv)
- Tageskosten zeigen den heutigen Netzbezug ohne Grundpreis und ohne Einspeisevergütung. Der Tageswechsel folgt der Home-Assistant-Zeitzone.

Tagesgrundpreise werden mit der tatsächlichen Anzahl der Kalendertage des jeweiligen Monats multipliziert (auch in der Monatsübersicht); Jahresgrundpreise werden durch zwölf geteilt. Das gesamte so berechnete Monatsentgelt wird vom Budget abgezogen. Bestehende Konfigurationen behalten den monatlichen Grundpreis und Abschlagsmodus. Die manuell gewählte Währung muss mit der Währung aller Energie-Kostendaten übereinstimmen: Es findet keine Währungsumrechnung statt.

Der Grundpreis darf nicht bereits in den Kostenstatistiken enthalten sein. Historische Arbeitspreise werden über die gespeicherten Kosten berücksichtigt; für historische Grundpreise verwendet die Karte den aktuell eingestellten Wert. Einspeisevergütung wird bei vollständigen Vergütungsstatistiken abgezogen; andernfalls bleiben die Kosten brutto und die fehlenden Daten werden unter Kostendetails angezeigt. Fehlende Monatsdaten werden nicht als null ausgegeben.


## English

Stromkosten Manager is a multilingual Home Assistant dashboard card that displays your monthly electricity costs, including the fixed monthly fee, and compares them with your monthly payment.

### Features

- Monthly total costs and remaining budget
- Green, orange and red indicator based on the consumption budget (monthly payment minus fixed fee)
- Today's grid import in kWh and recorded import costs, excluding fixed fee and export compensation
- Automatic solar detection and recorded export compensation
- Expandable cost breakdown and monthly history
- Automatic language and currency formatting, with optional currency override
- Daily, monthly or annual fixed fees; monthly payment or custom electricity budget
- Visual configuration, light and dark themes
- No YAML or additional helpers required

### Installation

1. [Open in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin), or add this repository as a custom Dashboard repository.
2. Download the card and refresh your browser.
3. Edit your dashboard and add **Stromkosten Manager**.
4. Enter your monthly payment and fixed fee.

### Requirements

Grid electricity costs must be configured in the Home Assistant Energy dashboard. The card uses recorded electricity costs and adds the configured fixed monthly fee. Do not include that fee twice. Historic fixed fees are not stored separately. Export compensation is deducted when complete recorded compensation data is available; otherwise gross costs are shown and missing data is indicated in cost details. Daily fees use the actual calendar days in each month, including leap years; annual fees are divided by twelve. The full monthly fee is reserved from the budget. Existing configurations retain monthly fees and payment mode. Currency formatting does not convert values; use the currency of your Energy dashboard. New international settings are translated in German, English, French, Spanish, Italian, Dutch, Portuguese and Polish, with English fallback elsewhere.

All 24 official EU languages and nine additional European languages are included, with English as fallback. Community translation feedback is welcome.

## Support & License

Report problems or suggest improvements via [GitHub Issues](https://github.com/mirkohd1999/stromkosten-manager/issues). The project is distributed under the [MIT License](LICENSE).

This card is an independent community project, not affiliated with Home Assistant or HACS.

### Solar / PV

Solar savings are an estimate based on monthly generation minus measured grid export, multiplied by the average grid import cost per kWh. The estimate requires complete energy statistics, positive grid imports and no configured battery; it is not deducted again from costs. Missing compensation data is indicated rather than invented. Solar-specific labels currently have seven translations with English fallback.
