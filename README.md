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


### Neue Energie- und Kostenanalysen (v1.5.0)

- **Kostenprognose:** Aufklappbarer, optionaler Bereich der bestehenden Karte. Mindestens drei abgeschlossene Tage mit vollständigen aufgezeichneten Stromkosten sind nötig. Der durchschnittliche Nettokostenbetrag pro Tag wird auf die tatsächliche Monatslänge hochgerechnet; der Grundpreis wird einmal ergänzt. Bei vorhandenen Einspeisedaten wird die Vergütung berücksichtigt. Für das Kalenderjahr werden die verfügbaren abgeschlossenen Vormonate und die Hochrechnung der restlichen Monate verwendet; fehlen notwendige Monatswerte, bleibt die Jahresprognose unverfügbar. Historische und zukünftige Grundpreise beruhen auf der aktuellen Konfiguration. Jahresbudget = 12 × aktuelles Monatsbudget, keine Aussage über tatsächliche Abschlagszahlungen oder einen abweichenden Abrechnungszeitraum.
- **Sankey:** Prozentmodus mit Gesamtenergie der Bilanz als Bezugsgröße, zusätzlich Erfassungsquote bezogen auf den Hausverbrauch. Kompaktes Layout ohne horizontales Scrollen. Geräte lassen sich im Diagramm anklicken; sofern eine Entität existiert, können ihre Home-Assistant-Details geöffnet werden.
- **Verbrauchstrend:** Tageskarte vergleicht dieselben abgeschlossenen Ortsstunden mit gestern; Monatskarte dieselben abgeschlossenen Kalendertage mit dem Vormonat (bei kürzerem Vormonat entsprechend begrenzt). Fehlende oder mehrdeutige Stunden werden nicht geschätzt. Die aktuelle Stunde bzw. der aktuelle Tag sind vom Vergleich ausgeschlossen. Auf Wunsch lässt sich der Trend im Editor deaktivieren.
- **Geräteanstieg:** Größter gemessener Anstieg bei mindestens 25 % und 0,2 kWh (Tag) bzw. 1 kWh (Monat); bei vorherigem Nullverbrauch genügt die absolute Schwelle. Kein Nachweis einer Fehlfunktion oder Ursache.
- **Kostengenauigkeit:** Gerätekostenschätzungen bleiben auch bei Netzeinspeisung unverfügbar, da die Herkunft des eingespeisten Stroms nicht eindeutig aus aggregierten Daten folgt. Aufgezeichnete Netzbezugskosten bleiben sichtbar.
- Eigene Implementierung ohne fremde Kartenbibliotheken. Alle Karten und Karteneditoren sind in 42 Sprachcodes vollständig übersetzt.

### Energiefluss-Karten (Tag und Monat)

Eine HACS-Installation stellt drei unabhängig platzierbare Karten bereit. Die bestehende Stromkosten-Manager-Karte behält alle bisherigen Funktionen und erhält eine optionale Kostenprognose. Die zwei zusätzlichen Sankey-Karten zeigen den heutigen Tag beziehungsweise den laufenden Kalendermonat (Home-Assistant-Zeitzone).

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

Die Bandbreiten im Diagramm stellen stets Energie in kWh dar. Im Kostenmodus erscheinen aufgezeichnete Netzbezugskosten und, sofern sinnvoll berechenbar, geschätzte Gerätekostenanteile in der Home-Assistant-Währung. Es handelt sich nicht um tatsächliche Einzelabrechnungen; Grundpreis und Einspeisevergütung sind nicht enthalten. Bei Batteriespeichern, Netzeinspeisung, fehlenden Kostendaten oder unplausibler Bilanz bleiben Gerätekosten unverfügbar. Keine zusätzlichen Helfer nötig. Auf kleinen Bildschirmen verwendet das Diagramm ein kompaktes Layout; vollständige Gerätenamen stehen in den aufklappbaren Flussdetails (keine zusätzliche Gerätekarte). Alle 42 unterstützten Sprachcodes verfügen über vollständige Übersetzungen.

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

Alle drei Karten und Karteneditoren unterstützen 42 Sprachcodes mit jeweils 106 vollständig belegten Textschlüsseln (41 Kostenkarte, 11 Prognose, 54 Energiefluss). Enthalten sind alle 24 EU-Amtssprachen sowie Albanisch, Baskisch, Belarussisch, Bosnisch, Galicisch, Isländisch, Katalanisch, Luxemburgisch, Mazedonisch, Norwegisch (Bokmål/Nynorsk, einschließlich `no`), Russisch, Serbisch (Kyrillisch/Lateinisch), Türkisch, Ukrainisch und Walisisch. Die Sprache wird automatisch aus Home Assistant übernommen; regionale Codes werden berücksichtigt. Nicht enthaltene Sprachen verwenden Englisch. Die Verfügbarkeit einer Sprache im Home-Assistant-Sprachmenü hängt von Home Assistant ab. Die Übersetzungen sind technisch auf Vollständigkeit geprüft, nicht von allen Muttersprachlern sprachlich lektoriert. Internationale Währungen wie EUR, CHF, GBP, USD, CAD, AUD, NZD, PLN, CZK, DKK, SEK, NOK, JPY und weitere können unabhängig von der Sprache gewählt werden. Die Formatierung richtet sich nach Sprache und Währung.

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


### New energy and cost insights (v1.5.0)

- **Cost forecast:** Optional expandable section of the original card. At least three completed days with complete recorded costs are required. The net daily average is projected over the actual calendar month and the fixed fee is added once. The calendar-year projection uses recorded preceding months and projected remaining months; missing required monthly or compensation data disables the estimate. Current configured fixed fees apply throughout. Annual budget means twelve times the current monthly budget, not actual payments or a different billing cycle.
- **Sankey:** Percentage mode (share of total balance), device coverage (share of home consumption), compact layout without horizontal scrolling and selectable device details. Home Assistant sensor details can be opened if an entity exists.
- **Trends:** Daily comparison uses matching completed local hours yesterday; monthly comparison uses matching completed calendar days in the previous month, capped by the shorter month. Incomplete or ambiguous hourly data is not estimated. The current hour/day is excluded. Trends can be disabled.
- **Device increase:** Largest measured increase of at least 25% and 0.2 kWh (day) or 1 kWh (month); a zero baseline only requires the absolute threshold. It does not diagnose device faults.
- **Cost attribution:** Device cost estimates are suppressed during grid export, storage use or inconsistent balances. Recorded import costs remain visible.
- Original implementation without third-party card libraries. All cards and card editors have complete translations for 42 locale codes.

### Energy flow cards (day and month)

One HACS installation registers three independent cards. The original Stromkosten Manager card retains its existing functionality and gains an optional cost forecast. The two Sankey cards show today's energy and the current calendar month in the Home Assistant time zone.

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

Ribbon widths always represent kWh. Cost mode shows recorded grid import costs and estimated device cost shares where supported, in the Home Assistant currency; no fixed charges or export compensation are included. Estimates are unavailable with battery storage, grid export, incomplete costs, or inconsistent balances. No additional helpers are required. The diagram uses a compact layout on narrow screens; full labels are available in expandable flow details. All 42 supported locale codes have complete translations.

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

All three cards and card editors support 42 locale codes, each with 106 complete translation keys (41 cost card, 11 forecast, 54 energy flow). Includes all 24 official EU languages plus Albanian, Basque, Belarusian, Bosnian, Galician, Icelandic, Catalan, Luxembourgish, Macedonian, Norwegian (Bokmål/Nynorsk, including `no`), Russian, Serbian (Cyrillic/Latin), Turkish, Ukrainian and Welsh. Language is selected automatically from Home Assistant; regional codes are recognized. Unlisted languages fall back to English. Available choices in the Home Assistant language menu depend on Home Assistant. Translation completeness is tested, but not every locale has received native-speaker review. International currencies are independently selectable, including EUR, CHF, GBP, USD, CAD, AUD, NZD, PLN, CZK, DKK, SEK, NOK, JPY and many more supported by the browser.

Translation coverage varies by feature. International settings are available in English, German, French, Spanish, Italian, Dutch, Portuguese and Polish; individual labels and solar features fall back to English where translations are unavailable. Community translation feedback is welcome.

## Support & License

- [Latest release](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Report bugs or request features](https://github.com/mirkohd1999/stromkosten-manager/issues)
- [MIT License](LICENSE)

Stromkosten Manager is an independent community project, not affiliated with Home Assistant or HACS.
