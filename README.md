# ⚡ Stromkosten Manager

**Your electricity costs at a glance – directly in Home Assistant.**

[![Latest release](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![JavaScript validation](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)


<p align="center"><img src="docs/preview.svg" width="420" alt="Stromkosten Manager – illustrative dashboard preview"></p>


Stromkosten Manager ist eine mehrsprachige Dashboard-Karte für Home Assistant. Sie zeigt die aktuellen monatlichen Stromkosten inklusive Grundpreis und vergleicht sie mit deinem Abschlag. Die Daten stammen direkt aus dem Energie-Dashboard.

### Funktionen

- Monatliche Gesamtkosten auf einen Blick
- Verbleibender Abschlag oder Budgetüberschreitung
- Automatische Budgetampel: Grün unter 80 %, Orange ab 80 % bis 100 %, Rot bei Überschreitung
- Automatische Solar-Erkennung, Einspeisevergütung und geschätzte Solar-Ersparnis unter Kostendetails
- Aufklappbare Kostendetails und Übersicht der letzten zwölf Monate mit verfügbaren Daten
- Automatische Sprache und Währung aus Home Assistant
- Alle 24 EU-Amtssprachen sowie weitere europäische Sprachen
- Unterstützung für helle und dunkle Themes
- Grafischer Editor – keine YAML-Konfiguration und keine zusätzlichen Helfer nötig

### Installation über HACS

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)

1. Öffne HACS und füge bei Bedarf unter **Benutzerdefinierte Repositorys** die Adresse `https://github.com/mirkohd1999/stromkosten-manager` als **Dashboard** hinzu.
2. Lade Stromkosten Manager herunter.
3. Aktualisiere den Browser.
4. Bearbeite dein Dashboard, wähle **Karte hinzufügen** und suche nach **Stromkosten Manager**.
5. Trage deinen monatlichen Abschlag und Grundpreis ein.

### Voraussetzungen und Berechnung

Im Energie-Dashboard muss der Netzbezug mit Stromkosten eingerichtet sein. Die Karte verwendet die vorhandenen Kostenstatistiken und aktualisiert sie regelmäßig.

- Gesamtkosten = Verbrauchskosten + monatlicher Grundpreis − verfügbare Einspeisevergütung
- Restbudget = monatlicher Abschlag − Gesamtkosten

Der Grundpreis darf nicht bereits in den Kostenstatistiken enthalten sein. Historische Arbeitspreise werden über die gespeicherten Kosten berücksichtigt; für historische Grundpreise verwendet die Karte den aktuell eingestellten Wert. Einspeisevergütung wird bei vollständigen Vergütungsstatistiken abgezogen; andernfalls bleiben die Kosten brutto und die fehlenden Daten werden unter Kostendetails angezeigt. Fehlende Monatsdaten werden nicht als null ausgegeben.

### Sprachen

Deutsch, Englisch, Französisch, Spanisch, Italienisch, Portugiesisch, Niederländisch, Polnisch, Tschechisch, Slowakisch, Dänisch, Schwedisch, Norwegisch, Finnisch, Griechisch, Rumänisch, Ungarisch, Bulgarisch, Kroatisch, Slowenisch, Estnisch, Lettisch, Litauisch, Ukrainisch, Russisch, Türkisch, Isländisch, Irisch, Maltesisch, Katalanisch, Serbisch, Albanisch und Mazedonisch. Andere Sprachen verwenden Englisch.

## English

Stromkosten Manager is a multilingual Home Assistant dashboard card that displays your monthly electricity costs, including the fixed monthly fee, and compares them with your monthly payment.

### Features

- Monthly total costs and remaining budget
- Green, orange and red budget indicator
- Automatic solar detection and recorded export compensation
- Expandable cost breakdown and monthly history
- Automatic language and currency formatting
- Visual configuration, light and dark themes
- No YAML or additional helpers required

### Installation

1. [Open in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin), or add this repository as a custom Dashboard repository.
2. Download the card and refresh your browser.
3. Edit your dashboard and add **Stromkosten Manager**.
4. Enter your monthly payment and fixed fee.

### Requirements

Grid electricity costs must be configured in the Home Assistant Energy dashboard. The card uses recorded electricity costs and adds the configured fixed monthly fee. Do not include that fee twice. Historic fixed fees are not stored separately. Export compensation is deducted when complete recorded compensation data is available; otherwise gross costs are shown and missing data is indicated in cost details. Currency formatting does not convert values; use the currency of your Energy dashboard.

All 24 official EU languages and nine additional European languages are included, with English as fallback. Community translation feedback is welcome.

## Support & License

Report problems or suggest improvements via [GitHub Issues](https://github.com/mirkohd1999/stromkosten-manager/issues). The project is distributed under the [MIT License](LICENSE).

This card is an independent community project, not affiliated with Home Assistant or HACS.

### Solar / PV

Solar savings are an estimate based on monthly generation minus measured grid export, multiplied by the average grid import cost per kWh. The estimate requires complete energy statistics, positive grid imports and no configured battery; it is not deducted again from costs. Missing compensation data is indicated rather than invented. Solar-specific labels currently have seven translations with English fallback.
