<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

# ⚡ Stromkosten Manager

**Deine Stromkosten auf einen Blick – direkt in Home Assistant.**

Behalte deinen Stromverbrauch und dein Budget im Blick, schätze zukünftige Stromkosten ab und visualisiere den Energiefluss deines Haushalts.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


## Inhalt

- [Funktionen](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Kostenberechnung](#kostenberechnung)
- [Sprachen und Währungen](#sprachen-und-währungen)
- [Fehlerbehebung](#fehlerbehebung)
- [Aktualisierungen und Support](#aktualisierungen-und-support)
- [Lizenz](#lizenz)

## Funktionen

| Bereich | Möglichkeiten |
| --- | --- |
| Stromkosten | Tageskosten, monatliche Gesamtkosten und bis zu zwölf Monate mit verfügbaren Statistiken |
| Budget | Monatlicher Abschlag oder eigenes Strombudget mit verbleibendem Betrag und Budgetampel |
| Stromtarif | Grundpreis pro Tag, Monat oder Jahr; aufgezeichnete Kosten aus dem Energie-Dashboard, auch bei dynamischen Tarifen |
| Prognose | Geschätzte Monats- und Jahreskosten, erwartetes Restbudget und optionaler jährlicher Abrechnungszeitraum mit Nachzahlung, Rückerstattung und Abschlagsempfehlung |
| Energiefluss | Sankey-Diagramme für heute und den laufenden Monat in kWh, Kosten oder Prozent |
| Geräte | Anklickbare Geräte, Verbrauchsanteile, Erfassungsquote und Verbrauchsvergleiche |
| Photovoltaik | Solarproduktion, Netzeinspeisung, verfügbare Einspeisevergütung und geschätzte Ersparnis |
| Batteriespeicher | Lade- und Entladeenergie im Energiefluss |
| Dashboard | Drei unabhängige Karten, grafische Karteneditoren, helle und dunkle Designs, kompakte Darstellung auf Smartphones |
| Sprachen | Automatische Sprachwahl mit 42 Sprachcodes und unabhängiger Währungsauswahl |

**Grenzen:** Prognosen und Gerätekosten sind Schätzungen. Bei fehlenden oder widersprüchlichen Statistiken werden keine Ersatzmesswerte erzeugt. Gerätekostenschätzungen sind bei Batteriespeichern, Netzeinspeisung, fehlenden Kostendaten oder unstimmiger Energiebilanz nicht verfügbar.

## Installation

### Voraussetzungen

- Home Assistant mit eingerichtetem [Energie-Dashboard](https://www.home-assistant.io/docs/energy/)
- Aufgezeichnete Netzbezugskosten für Kostenanzeigen und Prognosen
- [Marktplatz](https://www.home-assistant.io/integrations/marketplace/) für die empfohlene Installation

Der Stromkosten Manager wird als **Dashboard-Erweiterung** installiert. Es sind keine zusätzlichen Helfer oder eine Einrichtung unter „Geräte & Dienste“ erforderlich.

### Direkt über den Marktplatz

1. Öffne **Einstellungen → Marktplatz** oder verwende den Installationsbutton oben.
2. Suche nach **Stromkosten Manager**, öffne den Treffer und wähle **Installieren**.
3. Aktualisiere den Browser mit **Strg + F5** und füge die gewünschten Karten zum Dashboard hinzu.

### Alternative: Benutzerdefiniertes Repository

Falls das Projekt nicht in der Suche erscheint, öffne **Einstellungen → Marktplatz → Über Link hinzufügen** und gib folgende GitHub-Adresse ein:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Verbinde bei Aufforderung dein GitHub-Konto. Wähle bei Bedarf den Typ **Dashboard** und installiere anschließend den Eintrag.

### Manuell ohne Marktplatz

1. Lade die Datei [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) herunter.
2. Speichere sie unter `/config/www/stromkosten-manager/stromkosten-manager.js`. Falls du den Ordner `www` neu angelegt hast, starte Home Assistant neu.
3. Öffne **Einstellungen → Dashboards → ⋮ → Ressourcen** und füge `/local/stromkosten-manager/stromkosten-manager.js` als **JavaScript-Modul** hinzu. Aktiviere bei Bedarf den erweiterten Modus im Benutzerprofil.
4. Aktualisiere den Browser mit **Strg + F5**.

Die JavaScript-Datei muss nur einmal eingebunden werden. Verwende nicht gleichzeitig eine manuelle und eine über den Marktplatz verwaltete Installation.

## Dashboard

1. Öffne ein Dashboard und wähle **Bearbeiten → Karte hinzufügen**.
2. Wähle eine der drei Karten aus.
3. Richte sie im Karteneditor ein und speichere die Karte.

| Karte | Inhalt |
| --- | --- |
| **Stromkosten Manager** | Stromkosten, Budgetampel, Kostendetails, Prognose und Monatsübersicht |
| **Energiefluss – Heute** | Energiefluss des aktuellen Tages mit Vergleich zu gestern |
| **Energiefluss – Monat** | Energiefluss des laufenden Monats mit Vergleich zum Vormonat |

### Einblicke

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Im Karteneditor stellst du den monatlichen Abschlag oder dein Budget, den Grundpreis, dessen Zeitraum und die Währung ein. Die Stromkosten werden aus dem Energie-Dashboard übernommen. Die Budgetampel ist grün unter 80 %, orange ab 80 % und rot bei Budgetüberschreitung.

Die aufklappbare Kostenprognose ist standardmäßig aktiviert. Sie benötigt mindestens drei abgeschlossene Tage mit vollständigen Kostendaten des laufenden Monats. Für die Jahresprognose müssen zusätzlich die erforderlichen Vormonate vorliegen. Das Jahresbudget entspricht zwölf aktuellen Monatsbudgets.

Optional kannst du im Karteneditor den **Abrechnungsbeginn** als Datum festlegen. Der Abrechnungszeitraum wiederholt sich automatisch alle zwölf Monate; bei einem Start am 29. Februar gilt in Jahren ohne Schalttag der 28. Februar. Die zusätzliche Abrechnungsprognose erscheint im vorhandenen Bereich **Kostenprognose**. Im Abschlagsmodus zeigt sie die voraussichtliche Nachzahlung oder Rückerstattung sowie einen geschätzten monatlichen Abschlag. Im Budgetmodus werden nur die prognostizierten Abrechnungskosten angezeigt. Ohne Startdatum ändert sich die Anzeige nicht.

### Energiefluss

Beide Energiefluss-Karten zeigen Netzbezug, Solarproduktion, Speicher, Netzeinspeisung, Hausverbrauch und konfigurierte Einzelgeräte. Im Karteneditor kannst du Titel, Anzeigemodus, Verbrauchsvergleich und die Anzahl einzelner Geräte (1–24, Standard 8) einstellen.

| Ansicht | Inhalt |
| --- | --- |
| Energie | Verbrauch in kWh |
| Kosten | Netzbezugskosten und berechenbare Gerätekostenschätzungen |
| Anteil % | Anteil an der gesamten Energiebilanz |

Die Breite der Diagrammflüsse entspricht immer der Energiemenge in kWh. Geräte lassen sich anklicken, um weitere Verbrauchsdetails anzuzeigen. Bei vorhandener Entität können auch die Sensordetails geöffnet werden.

Die Verbrauchsvergleiche verwenden dieselben abgeschlossenen Stunden des Vortages bzw. dieselben abgeschlossenen Kalendertage des Vormonats. Der größte gemessene Geräteanstieg wird ab 25 % und 0,2 kWh (Tag) bzw. 1 kWh (Monat) hervorgehoben. Bei vorherigem Nullverbrauch genügt die absolute Schwelle.

<details>
<summary>Optionale YAML-Beispiele</summary>

**Stromkosten Manager**

```yaml
type: custom:stromkosten-manager
abschlag: 120
grundpreis: 12.50
grundpreis_zeitraum: month
budget_typ: payment
currency: EUR
show_forecast: true
# billing_start: "2026-07-14"
```

Grundpreis-Zeitraum: `day`, `month` oder `year`. Budgetart: `payment` oder `budget`. Eine leere Währungsangabe übernimmt die Home-Assistant-Währung. `billing_start` ist optional (Datum im Format `JJJJ-MM-TT`).

**Energiefluss – Heute**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energiefluss – Monat**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Verfügbare Modi: `energy`, `cost` und `percent`. Mit `title` kannst du einen eigenen Kartentitel festlegen.

Bei manueller Ressourcenverwaltung über YAML ergänze die vorhandene Ressourcenliste um:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Bei einer Marktplatz-Installation mit YAML-Ressourcenverwaltung verwende stattdessen den im Installationsdialog angezeigten Ressourceneintrag.

</details>

## Kostenberechnung

| Beispiel | Betrag |
| --- | ---: |
| Monatlicher Abschlag | 25,00 € |
| Monatlicher Grundpreis | 10,90 € |
| Verbrauchsbudget | 14,10 € |
| Bisherige Verbrauchskosten | 0,84 € |
| Gesamtkosten | **11,74 €** |
| Verbleibendes Budget | **13,26 €** |
| Budgetauslastung | 5,96 % |

Gesamtkosten ergeben sich aus Netzbezugskosten plus Grundpreis abzüglich vollständig erfasster Einspeisevergütung. Der Grundpreis darf nicht bereits in den aufgezeichneten Kosten enthalten sein. Tagesgrundpreise werden mit den tatsächlichen Kalendertagen multipliziert, Jahresgrundpreise durch zwölf geteilt.

<details>
<summary>Weitere Hinweise zur Berechnung und Datenqualität</summary>

- Das Verbrauchsbudget entspricht dem Monatsbudget abzüglich des monatlichen Grundpreises. Die Budgetauslastung bezieht sich bei positivem Verbrauchsbudget auf die Netto-Netzbezugskosten und wird mindestens mit null Prozent angegeben.
- Prognosen beruhen auf einer linearen Hochrechnung abgeschlossener Tage. Die Jahresprognose berücksichtigt vorhandene abgeschlossene Monate. Historische und zukünftige Grundpreise beruhen auf der aktuellen Konfiguration. Prognosen ersetzen keine Stromabrechnung.
- Die Abrechnungsprognose verwendet mindestens drei abgeschlossene Tage und vollständige Kostenstatistiken seit dem Beginn des laufenden Abrechnungszeitraums. Der Grundpreis wird zeitanteilig berücksichtigt. Die Prognose nimmt zwölf Zahlungen in Höhe des aktuellen Monatsabschlags an; tatsächliche Zahlungen und frühere Abschlagsänderungen sind nicht bekannt. Der empfohlene Monatsabschlag entspricht einem Zwölftel der prognostizierten Gesamtkosten (mindestens null, auf die kleinste Währungseinheit aufgerundet).
- Die Solar-Ersparnis wird aus Solarproduktion abzüglich Netzeinspeisung und durchschnittlichen Netzbezugskosten pro kWh geschätzt. Voraussetzung sind vollständige Energiestatistiken, positiver Netzbezug und keine konfigurierte Batterie. Sie wird nicht nochmals von den Gesamtkosten abgezogen.
- Gerätekosten sind geschätzte Anteile der aufgezeichneten Netzbezugskosten, ohne Grundpreis oder Einspeisevergütung. Eine Verbrauchssteigerung ist kein Nachweis eines defekten Geräts.
- Bekannte Unterzähler werden nicht doppelt gezählt. Messdifferenzen und fehlende Gerätewerte werden gesondert dargestellt. Die Statistikabfrage erfolgt etwa alle fünf Minuten. Die Recorder-Daten können verzögert vorliegen.

</details>

## Sprachen und Währungen

Alle drei Karten und Karteneditoren folgen der Sprache von Home Assistant. Unterstützt werden 42 Sprachcodes einschließlich aller 24 EU-Amtssprachen.

<details>
<summary>Unterstützte Sprachen</summary>

Albanisch, Baskisch, Belarussisch, Bosnisch, Bulgarisch, Dänisch, Deutsch, Englisch, Estnisch, Finnisch, Französisch, Galicisch, Griechisch, Irisch, Isländisch, Italienisch, Katalanisch, Kroatisch, Lettisch, Litauisch, Luxemburgisch, Maltesisch, Mazedonisch, Niederländisch, Norwegisch (Bokmål und Nynorsk), Polnisch, Portugiesisch, Rumänisch, Russisch, Schwedisch, Serbisch (Kyrillisch und Lateinisch), Slowakisch, Slowenisch, Spanisch, Tschechisch, Türkisch, Ukrainisch, Ungarisch und Walisisch. Der norwegische Sprachcode `no` wird ebenfalls unterstützt.

</details>

Bei nicht unterstützten Sprachen wird Englisch verwendet. Die Auswahl im Sprachmenü hängt von Home Assistant ab. Die Übersetzungen sind auf Vollständigkeit geprüft, aber nicht alle muttersprachlich lektoriert.

Die Währung ist unabhängig von der Sprache wählbar, beispielsweise EUR, CHF, GBP, USD oder PLN. Die ausgewählte Währung muss mit den aufgezeichneten Kostendaten übereinstimmen. Eine Währungsumrechnung findet nicht statt.

## Fehlerbehebung

| Problem | Lösung |
| --- | --- |
| Neue Funktionen oder Karten fehlen | Installierte Erweiterung prüfen und Browser mit **Strg + F5** aktualisieren |
| Keine Stromkosten | Netzbezugskosten im Energie-Dashboard prüfen |
| Einzelgeräte fehlen | Geräte als individuelle Verbraucher im Energie-Dashboard einrichten und Statistiken prüfen |
| Keine Kostenprognose | Vollständige Kostendaten des laufenden Monats und gegebenenfalls Einspeisevergütungen prüfen |
| Keine Jahresprognose | Erforderliche vollständige Vormonate prüfen |
| Keine Abrechnungsprognose | Startdatum und vollständige tägliche Kostenstatistiken seit Abrechnungsbeginn prüfen |

## Aktualisierungen und Support

Aktualisierungen findest du unter **Einstellungen → Aktualisierungen**. Bei manueller Installation ersetzt du die JavaScript-Datei selbst.

- [Aktuelle Veröffentlichung und Downloads](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Änderungsverlauf](CHANGELOG.md)
- [Fehler melden und Verbesserungen vorschlagen](https://github.com/mirkohd1999/stromkosten-manager/issues)

## Lizenz

Eigenständig entwickelt von [mirkohd1999](https://github.com/mirkohd1999) mit JavaScript, SVG und den Schnittstellen von Home Assistant. Die Karten benötigen keine zusätzlichen Kartenbibliotheken oder Cloud-Dienste. Automatisierte Logik- und Übersetzungstests unterstützen die Entwicklung.

Dieses unabhängige Community-Projekt steht unter der [MIT-Lizenz](LICENSE) und ist kein offizielles Produkt von Home Assistant.
