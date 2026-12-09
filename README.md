# ⚡ Stromkosten Manager

**Your electricity costs at a glance – directly in Home Assistant.**

[![Latest release](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Total downloads](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20total)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Latest release downloads](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20latest)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![JavaScript validation](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS validation](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)

<p align="center"><img src="docs/preview.webp" width="420" alt="Stromkosten Manager – Dashboard preview"></p>

[Deutsch](#deutsch) · [English](#english)

[![Open in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)

## Deutsch

Stromkosten Manager ist eine internationale Dashboard-Karte für Home Assistant. Sie verbindet die Verbrauchs- und Kostenstatistiken des Energie-Dashboards mit deinem Stromtarif und monatlichen Budget. So siehst du auf einen Blick, was dein Strom heute und im laufenden Monat kostet und wie viel Geld noch verfügbar ist.

### Funktionen

- **Monatskosten:** Gesamtkosten inklusive Grundpreis und verfügbarer Einspeisevergütung.
- **Tagesverbrauch:** Heutiger Netzbezug in kWh und zugehörige Stromkosten.
- **Verbrauchsbudget:** Abschlag oder frei definiertes Monatsbudget abzüglich des vollständigen monatlichen Grundpreises.
- **Budgetampel:** Grün unter 80 %, Orange ab 80 %, Rot bei Budgetüberschreitung.
- **Flexible Tarife:** Grundpreis pro Tag, Monat oder Jahr; aufgezeichnete Arbeitspreise aus dem Energie-Dashboard.
- **International:** Automatische oder manuelle Währungsauswahl unabhängig von der Sprache.
- **Photovoltaik:** Automatische Erkennung, verfügbare Einspeisevergütung und geschätzte Solar-Ersparnis.
- **Monatsübersicht:** Aufklappbare Kostendetails und bis zu zwölf Monate mit verfügbaren Statistiken.
- **Einfache Einrichtung:** Grafischer Karteneditor, helle und dunkle Themes, keine zusätzlichen Helfer oder YAML erforderlich.


### Energiefluss-Karten (Tag und Monat)

Eine HACS-Installation stellt drei unabhängig platzierbare Karten bereit. Die bestehende Stromkosten-Manager-Karte bleibt unverändert. Die zwei zusätzlichen Sankey-Karten zeigen den heutigen Tag beziehungsweise den laufenden Kalendermonat (Home-Assistant-Zeitzone).

| Karte | YAML-Typ |
| --- | --- |
| Stromkosten Manager | `custom:stromkosten-manager` |
| Energiefluss – Heute | `custom:stromkosten-sankey-daily` |
| Energiefluss – Monat | `custom:stromkosten-sankey-monthly` |

Im Karteneditor kannst du den Titel, die maximale Zahl einzelner Geräte (1–24, Standard 8) und die Standardansicht Energie/Kosten festlegen. Weitere Geräte werden zusammengefasst. Ein Beispiel:

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
```

Die Karten übernehmen Netzbezug, Solarproduktion, Speicher, Einspeisung und konfigurierte Einzelgeräte aus dem Energie-Dashboard. Ein vorhandener Hausverbrauchszähler wird berücksichtigt; Abweichungen werden als Messdifferenz oder nicht zugeordnete Quelle ausgewiesen. Unterzähler, die in übergeordneten Gerätezählern enthalten sind, werden nicht doppelt gezählt. Fehlende Gerätestatistiken werden als nicht zugeordnet und fehlende Quellenstatistiken als Fehler angezeigt. Ohne Einzelgeräte wird der Hausverbrauch als nicht erfasst angezeigt. Die Statistikabfrage erfolgt etwa alle fünf Minuten; Recorder-Daten können verzögert vorliegen.

Die Bandbreiten im Diagramm stellen stets Energie in kWh dar. Im Kostenmodus erscheinen aufgezeichnete Netzbezugskosten und, sofern sinnvoll berechenbar, geschätzte Gerätekostenanteile in der Home-Assistant-Währung. Es handelt sich nicht um tatsächliche Einzelabrechnungen; Grundpreis und Einspeisevergütung sind nicht enthalten. Bei Batteriespeichern, fehlenden Kostendaten oder unplausibler Bilanz bleiben Gerätekosten unverfügbar. Keine zusätzlichen Helfer nötig. Auf kleinen Bildschirmen ist das Diagramm horizontal scrollbar; vollständige Gerätenamen stehen in den aufklappbaren Flussdetails (keine zusätzliche Gerätekarte). Deutsch und Englisch sind vollständig verfügbar, weitere Sprachen teilweise mit englischem Fallback.

### Installation über HACS

1. Öffne [Stromkosten Manager in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin). Füge bei Bedarf das Repository `https://github.com/mirkohd1999/stromkosten-manager` unter **Benutzerdefinierte Repositorys** als **Dashboard** hinzu.
2. Lade die Karte herunter und aktualisiere deinen Browser.
3. Bearbeite dein Home-Assistant-Dashboard, wähle **Karte hinzufügen** und suche nach **Stromkosten Manager**.
4. Konfiguriere die Karte im grafischen Editor.

**Voraussetzungen:** Home Assistant ab 2024.8.0 laut Repository-Konfiguration; Netzbezug mit aufgezeichneten Stromkosten im Energie-Dashboard.

### Konfiguration

| Einstellung | Beschreibung |
| --- | --- |
| Währung | Automatisch aus Home Assistant oder manuell aus den vom Browser unterstützten Währungen |
| Budgetart | Monatlicher Abschlag oder frei definiertes monatliches Strombudget |
| Betrag | Gesamtes monatliches Budget einschließlich Grundpreis |
| Grundpreis | Feste Gebühr gemäß Stromtarif |
| Grundpreis-Zeitraum | Pro Tag, Monat oder Jahr |

Der Arbeitspreis wird nicht erneut eingegeben: Die Karte verwendet die aufgezeichneten Stromkosten aus dem Energie-Dashboard. Die gewählte Währung muss mit der Währung aller Kostendaten übereinstimmen. Es erfolgt keine Währungsumrechnung.

### Berechnung und Beispiel

Ein täglicher Grundpreis wird mit der tatsächlichen Anzahl der Kalendertage des jeweiligen Monats multipliziert, einschließlich Schaltjahren. Ein jährlicher Grundpreis wird durch zwölf geteilt. Der monatliche Grundpreis wird vollständig vom Budget abgezogen.

| Beispiel | Betrag |
| --- | ---: |
| Monatlicher Abschlag | 25,00 € |
| Monatlicher Grundpreis | −10,90 € |
| Verfügbares Verbrauchsbudget | **14,10 €** |
| Bisherige Verbrauchskosten | −0,84 € |
| Restguthaben | **13,26 €** |
| Budgetauslastung | 5,96 % |

Die monatlichen Gesamtkosten betragen in diesem Beispiel 11,74 € ohne Einspeisevergütung.

- Gesamtkosten = Netzbezugskosten + monatlicher Grundpreis − verfügbare Einspeisevergütung.
- Verbrauchsbudget = Monatsbudget − monatlicher Grundpreis.
- Restguthaben = Monatsbudget − Gesamtkosten.
- Budgetauslastung = Netto-Netzbezugskosten / Verbrauchsbudget × 100 (bei positivem Verbrauchsbudget; negative Auslastung wird auf null begrenzt).

### Daten und Photovoltaik

Die Karte verwendet die vorhandenen Home-Assistant-Energiestatistiken und aktualisiert sie regelmäßig. Die Tagesanzeige folgt der Home-Assistant-Zeitzone und zeigt Netzbezugskosten ohne Grundpreis oder Einspeisevergütung. Fehlende Tageskosten werden gekennzeichnet; fehlende Monatsdaten werden nicht als null ausgegeben.

Der Grundpreis darf nicht bereits in den aufgezeichneten Kosten enthalten sein. Historische Arbeitspreise stammen aus den gespeicherten Kosten; historische Grundpreise werden mit dem aktuell eingestellten Tarif berechnet.

Einspeisevergütung wird nur bei vollständigen Vergütungsstatistiken abgezogen. Die Solar-Ersparnis ist eine Schätzung aus Solarproduktion abzüglich Netzeinspeisung, multipliziert mit den durchschnittlichen Netzbezugskosten pro kWh. Sie setzt vollständige benötigte Energiestatistiken, positiven Netzbezug und keine konfigurierte Batterie voraus. Sie wird nicht nochmals von den Gesamtkosten abgezogen.

### Sprachen und Währungen

Die Karte enthält alle 24 EU-Amtssprachen sowie weitere europäische Sprachvarianten. Die Sprache wird automatisch aus Home Assistant übernommen. Internationale Währungen wie EUR, CHF, GBP, USD, CAD, AUD, NZD, PLN, CZK, DKK, SEK, NOK, JPY und weitere können unabhängig von der Sprache gewählt werden. Die Formatierung richtet sich nach Sprache und Währung.

Die Verfügbarkeit einzelner Übersetzungen variiert nach Funktion: Die internationalen Einstellungstexte sind in Deutsch, Englisch, Französisch, Spanisch, Italienisch, Niederländisch, Portugiesisch und Polnisch verfügbar; einzelne Texte und Solar-Funktionen verwenden andernfalls Englisch. Übersetzungsfeedback ist willkommen.

## English

Stromkosten Manager is an international Home Assistant dashboard card that combines recorded Energy dashboard statistics with your electricity tariff and monthly budget. Track today's grid consumption and costs, monthly expenses and remaining spending allowance at a glance.

### Features

- Monthly total costs including fixed fees and available export compensation.
- Today's grid import in kWh and recorded import costs.
- Remaining monthly payment or custom electricity budget after reserving the full monthly fixed fee.
- Green, orange and red budget indicator based on the consumption budget: green below 80%, orange from 80%, red when over budget.
- Daily, monthly or annual fixed fees.
- Automatic or manually selected currency, independent of language.
- Automatic solar detection, recorded feed-in compensation and estimated solar savings.
- Expandable cost details and up to twelve months of available history.
- Visual configuration, light and dark themes; no additional helpers or YAML required.


### Energy flow cards (day and month)

One HACS installation registers three independent cards. The original Stromkosten Manager card is unchanged. The two Sankey cards show today's energy and the current calendar month in the Home Assistant time zone.

| Card | YAML type |
| --- | --- |
| Stromkosten Manager | `custom:stromkosten-manager` |
| Energy flow – Today | `custom:stromkosten-sankey-daily` |
| Energy flow – Month | `custom:stromkosten-sankey-monthly` |

The visual editor supports a custom title, maximum individual devices (1–24, default 8), and default energy/cost view. Remaining devices are grouped.

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
```

The cards use existing Energy dashboard statistics for grid import, solar, batteries, export, and configured devices. An explicit home consumption meter is supported; discrepancies are shown as an unassigned source or meter difference. Nested device meters are not counted twice. Missing source statistics prevent a misleading diagram, while missing device statistics leave an unassigned balance. Statistics refresh approximately every five minutes and may be delayed by Recorder.

Ribbon widths always represent kWh. Cost mode shows recorded grid import costs and estimated device cost shares where supported, in the Home Assistant currency; no fixed charges or export compensation are included. Estimates are unavailable with battery storage, incomplete costs, or inconsistent balances. No additional helpers are required. The diagram scrolls horizontally on narrow screens; full labels are available in expandable flow details. German and English have full translations; additional languages are partial with English fallback.

### Installation via HACS

1. [Open in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin). If necessary, add `https://github.com/mirkohd1999/stromkosten-manager` as a custom **Dashboard** repository.
2. Download the card and refresh your browser.
3. Edit your dashboard, select **Add card** and search for **Stromkosten Manager**.
4. Configure the card using the visual editor.

**Requirements:** Home Assistant 2024.8.0 or later as declared in the repository configuration; grid import with recorded electricity costs in the Energy dashboard.

### Configuration

| Setting | Description |
| --- | --- |
| Currency | Automatic from Home Assistant or manually selected from browser-supported currencies |
| Budget type | Monthly payment or custom monthly electricity budget |
| Amount | Total monthly allowance including the fixed fee |
| Fixed fee | Fixed charge specified by your tariff |
| Fixed fee period | Per day, month or year |

Recorded electricity costs are taken directly from the Energy dashboard. No duplicate energy price entry is required. The selected currency must match all recorded cost data; currency formatting does not perform exchange-rate conversion.

### How it works

Daily fixed fees are multiplied by the actual number of calendar days in each month, including leap years. Annual fees are divided by twelve. The full monthly fee is reserved from the budget.

| Example | Amount |
| --- | ---: |
| Monthly payment | €25.00 |
| Monthly fixed fee | −€10.90 |
| Consumption budget | **€14.10** |
| Recorded consumption costs | −€0.84 |
| Remaining budget | **€13.26** |
| Budget used | 5.96% |

Monthly total costs in this example are €11.74 before any export compensation.

- Total costs = grid import costs + monthly fixed fee − available export compensation.
- Consumption budget = monthly allowance − monthly fixed fee.
- Remaining budget = monthly allowance − total costs.
- Budget used = net grid import costs / consumption budget × 100 (for a positive consumption budget, floored at zero).

### Energy data and solar

The card regularly refreshes recorded Home Assistant energy statistics. Today's grid import costs exclude the fixed fee and export compensation; day boundaries follow the Home Assistant time zone. Missing daily cost data is indicated, and missing monthly data is not displayed as zero.

Do not include fixed fees twice. Historical electricity prices are reflected in recorded costs; historical fixed fees use the currently configured tariff.

Export compensation is deducted only when complete compensation statistics are available. Solar savings are estimated from generation minus measured grid export, multiplied by average grid import cost per kWh. This requires complete relevant energy statistics, positive grid imports and no configured battery. Estimated savings are not deducted again from total costs.

### Languages and currencies

All 24 official EU languages and additional European language variants are included. Language is selected automatically from Home Assistant. International currencies are independently selectable, including EUR, CHF, GBP, USD, CAD, AUD, NZD, PLN, CZK, DKK, SEK, NOK, JPY and many more supported by the browser.

Translation coverage varies by feature. International settings are available in English, German, French, Spanish, Italian, Dutch, Portuguese and Polish; individual labels and solar features fall back to English where translations are unavailable. Community translation feedback is welcome.

## Support & License

- [Latest release](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Report bugs or request features](https://github.com/mirkohd1999/stromkosten-manager/issues)
- [MIT License](LICENSE)

Stromkosten Manager is an independent community project, not affiliated with Home Assistant or HACS.
