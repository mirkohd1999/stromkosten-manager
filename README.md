# ⚡ Stromkosten Manager

**Deine Stromkosten auf einen Blick – direkt in Home Assistant.**

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)

<p align="center"><img src="docs/preview.webp" width="420" alt="Stromkosten Manager – Dashboard-Vorschau"></p>

[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)

## Überblick

Der Stromkosten Manager ist eine eigenständig entwickelte, internationale Dashboard-Erweiterung für Home Assistant. Er verbindet die vorhandenen Verbrauchs- und Kostenstatistiken des Energie-Dashboards mit deinem Stromtarif und deinem monatlichen Budget.

Du siehst auf einen Blick, was dein Strom heute und im laufenden Monat kostet, wie viel Budget noch verfügbar ist und wohin deine Energie fließt.

## Funktionen

- **Monatskosten:** Gesamtkosten inklusive Grundpreis und abzüglich verfügbarer Einspeisevergütung.
- **Tagesverbrauch:** Heutiger Netzbezug in kWh und zugehörige Stromkosten.
- **Verbrauchsbudget:** Monatlicher Abschlag oder frei definiertes Strombudget abzüglich des vollständigen monatlichen Grundpreises.
- **Budgetampel:** Grün unter 80 %, Orange ab 80 %, Rot bei Budgetüberschreitung.
- **Flexible Tarife:** Grundpreis pro Tag, Monat oder Jahr; aufgezeichnete Stromkosten aus dem Energie-Dashboard, auch bei dynamischen Tarifen.
- **Kostenprognose:** Voraussichtliche Monats- und Jahreskosten sowie verbleibendes Budget oder erwartete Überschreitung.
- **Energiefluss:** Zwei eigenständig entwickelte Sankey-Diagramme für Tag und Monat.
- **Geräteanalyse:** Anklickbare Geräte, Verbrauchsanteile und vergleichbare Verbrauchszeiträume.
- **Photovoltaik und Speicher:** Solarproduktion, Einspeisung, verfügbare Einspeisevergütung, geschätzte Solar-Ersparnis sowie Batterieladung und -entladung im Energiefluss.
- **Monatsübersicht:** Aufklappbare Kostendetails und bis zu zwölf Monate mit verfügbaren Statistiken.
- **International:** 42 Sprachcodes und unabhängige Währungsauswahl.
- **Einfache Einrichtung:** Grafischer Karteneditor, helle und dunkle Designs, kompaktes Layout für Smartphones; keine zusätzlichen Helfer oder zwingende YAML-Konfiguration.

## Drei Karten – eine Installation

| Karte | YAML-Typ |
| --- | --- |
| Stromkosten Manager | `custom:stromkosten-manager` |
| Energiefluss – Heute | `custom:stromkosten-sankey-daily` |
| Energiefluss – Monat | `custom:stromkosten-sankey-monthly` |

Alle drei Karten können unabhängig voneinander im Dashboard platziert werden. Zusätzliche Einzelgerätekarten sind nicht erforderlich.

### 1. Stromkosten Manager

Die ursprüngliche Karte zeigt die monatlichen Gesamtkosten, den heutigen Netzbezug, das verbleibende Budget, Kostendetails und die Monatsübersicht.

| Budgetampel | Bedeutung |
| --- | --- |
| 🟢 Grün | Weniger als 80 % des Verbrauchsbudgets genutzt |
| 🟠 Orange | Ab 80 %, solange das Budget nicht überschritten ist |
| 🔴 Rot | Budget überschritten |

#### Kostenprognose

Die aufklappbare Kostenprognose befindet sich zwischen den Kostendetails und der Monatsübersicht. Sie ist standardmäßig aktiviert und kann im Karteneditor ausgeschaltet werden.

- Voraussichtliche Monats- und Jahreskosten
- Erwartetes verbleibendes Monats- und Jahresbudget
- Voraussichtliche Budgetüberschreitungen
- Berücksichtigung des Grundpreises und vollständig erfasster Einspeisevergütungen

Mindestens drei abgeschlossene Tage mit vollständigen Kostendaten des laufenden Monats sind erforderlich. Der durchschnittliche Nettokostenbetrag pro Tag wird auf die tatsächliche Monatslänge hochgerechnet und um den Grundpreis ergänzt.

Die Jahresprognose verwendet die aufgezeichneten Kosten der abgeschlossenen Vormonate und die Hochrechnung der übrigen Monate des Kalenderjahres. Fehlen notwendige Monatswerte, bleibt die Jahresprognose unverfügbar. Historische und zukünftige Grundpreise beruhen auf der aktuellen Konfiguration. Das Jahresbudget entspricht dem Zwölffachen des aktuellen Monatsbudgets.

Die Prognosen sind lineare Schätzungen, keine verbindlichen Abrechnungen. Künftige Tarife und Verbrauchsänderungen können nicht vorhergesagt werden.

### 2. Energiefluss – Heute

Ein dynamisches Sankey-Diagramm zeigt den heutigen Energiefluss vom Stromnetz, der Photovoltaikanlage und dem Batteriespeicher bis zum Hausverbrauch und zu den einzelnen Geräten. Auch Netzeinspeisung, Batterieladung und nicht erfasster Verbrauch werden berücksichtigt.

### 3. Energiefluss – Monat

Die Monatskarte zeigt die entsprechende Energiebilanz für den laufenden Kalendermonat. Beide Karten verwenden die Zeitzone von Home Assistant.

### Anzeigemodi und Geräteanalyse

| Anzeigemodus | Bedeutung |
| --- | --- |
| Energie | Energiemengen in kWh |
| Kosten | Aufgezeichnete Netzbezugskosten und, sofern berechenbar, geschätzte Gerätekosten |
| Anteil % | Prozentuale Anteile an der gesamten Energiebilanz einschließlich Speicher und Einspeisung |

Die Breite der Diagrammflüsse entspricht in allen Modi der Energiemenge in kWh.

Durch Anklicken eines Geräts lassen sich Verbrauch, Anteil am Hausverbrauch, gegebenenfalls geschätzte Kosten und Verbrauchsänderungen anzeigen. Wenn eine entsprechende Home-Assistant-Entität vorhanden ist, können deren Sensordetails geöffnet werden.

Die Erfassungsquote zeigt den Anteil des Hausverbrauchs, der durch gültige, nicht überlappende Gerätezähler gemessen wird.

### Verbrauchsvergleiche

Die Tageskarte vergleicht dieselben abgeschlossenen Ortsstunden mit gestern. Die Monatskarte vergleicht dieselben abgeschlossenen Kalendertage mit dem Vormonat. Bei unterschiedlich langen Monaten wird der Zeitraum entsprechend begrenzt. Die aktuelle Stunde beziehungsweise der aktuelle Tag bleiben vom Vergleich ausgeschlossen.

Fehlende oder mehrdeutige Statistiken werden nicht geschätzt. Der Verbrauchsvergleich kann im Karteneditor deaktiviert werden.

Der größte gemessene Geräteverbrauchsanstieg wird unter folgenden Bedingungen hervorgehoben:

| Zeitraum | Relative Steigerung | Absoluter Mehrverbrauch |
| --- | ---: | ---: |
| Tag | mindestens 25 % | mindestens 0,2 kWh |
| Monat | mindestens 25 % | mindestens 1,0 kWh |

Bei vorherigem Nullverbrauch genügt die absolute Schwelle. Eine Verbrauchssteigerung ist ein Hinweis zur weiteren Analyse und kein Nachweis einer Fehlfunktion.

## Installation

Der Stromkosten Manager wird als **Dashboard-Erweiterung** installiert. Eine zusätzliche Integration unter „Geräte & Dienste“ ist nicht erforderlich.

### Voraussetzungen

- Home Assistant
- Eingerichtetes Energie-Dashboard mit geeigneten Energiestatistiken
- Aufgezeichnete Netzbezugskosten für Kostenanzeigen und Prognosen

### Über den Marktplatz (empfohlen)

1. Öffne als Administrator **Einstellungen → Marktplatz** oder verwende den Installationsbutton oben.
2. Suche nach **Stromkosten Manager**.
3. Öffne den Eintrag und wähle **Installieren**.
4. Aktualisiere den Browser mit **Strg + F5**.
5. Füge die gewünschten Karten zu deinem Dashboard hinzu.

Falls das Projekt nicht in der Suche erscheint, füge es über einen Link hinzu.

### Benutzerdefiniertes Repository

1. Öffne **Einstellungen → Marktplatz → Über Link hinzufügen**.
2. Gib folgende GitHub-Adresse ein:

   ```text
   https://github.com/mirkohd1999/stromkosten-manager
   ```

3. Verbinde bei Aufforderung dein GitHub-Konto.
4. Wähle bei Bedarf den Typ **Dashboard** und füge das Repository hinzu.
5. Öffne den Eintrag und installiere den Stromkosten Manager.

Die Dashboard-Ressource wird automatisch eingebunden, sofern du die Ressourcen nicht über YAML verwaltest. In diesem Fall übernimm den im Installationsdialog angezeigten Ressourceneintrag. Führe einen Neustart durch, falls Home Assistant dich dazu auffordert.

### Manuelle Installation ohne Marktplatz

1. Lade die veröffentlichte Datei [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) herunter.
2. Speichere sie unter `/config/www/stromkosten-manager/stromkosten-manager.js`. Erstelle die benötigten Ordner bei Bedarf. Wurde der Ordner `www` neu angelegt, starte Home Assistant einmal neu.
3. Öffne **Einstellungen → Dashboards → ⋮ → Ressourcen**. Aktiviere gegebenenfalls den erweiterten Modus in deinem Benutzerprofil.
4. Füge folgende Ressource hinzu:

   | Einstellung | Wert |
   | --- | --- |
   | URL | `/local/stromkosten-manager/stromkosten-manager.js` |
   | Ressourcentyp | JavaScript-Modul |

5. Aktualisiere den Browser mit **Strg + F5**.

Wenn du Ressourcen über YAML verwaltest, ergänze stattdessen den folgenden Eintrag in deiner vorhandenen Ressourcenliste:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Siehe auch die [offizielle Anleitung zur Registrierung von Dashboard-Ressourcen](https://contributors.home-assistant.io/frontend/custom-ui/resources/).

Die JavaScript-Datei muss nur einmal eingebunden werden und stellt alle drei Karten bereit. Verwende nicht gleichzeitig eine manuelle und eine über den Marktplatz verwaltete Installation. Bei manueller Installation musst du spätere Aktualisierungen selbst herunterladen und die Datei ersetzen.

### Karten zum Dashboard hinzufügen

1. Öffne dein gewünschtes Dashboard.
2. Wähle **Dashboard bearbeiten → Karte hinzufügen**.
3. Suche nach **Stromkosten Manager**, **Energiefluss – Heute** oder **Energiefluss – Monat**.
4. Richte die gewünschte Karte im grafischen Karteneditor ein.

Alle drei Karten können unabhängig voneinander verwendet werden. Die unten aufgeführten YAML-Beispiele stehen alternativ zur Verfügung.

## Konfiguration

Alle Karten lassen sich über den grafischen Karteneditor einrichten. YAML ist optional.

### Stromkosten Manager

| Einstellung | Beschreibung |
| --- | --- |
| Währung | Automatisch aus Home Assistant oder manuell aus den unterstützten Währungen |
| Budgetart | Monatlicher Abschlag oder persönliches Strombudget |
| Betrag | Gesamtes monatliches Budget einschließlich Grundpreis |
| Grundpreis | Feste Gebühr gemäß Stromtarif |
| Grundpreis-Zeitraum | Pro Tag, Monat oder Jahr |
| Kostenprognose anzeigen | Optional; standardmäßig aktiviert |

Der Arbeitspreis wird nicht erneut eingegeben. Die Karte verwendet die aufgezeichneten Stromkosten aus dem Energie-Dashboard.

```yaml
type: custom:stromkosten-manager
abschlag: 120
grundpreis: 12.50
grundpreis_zeitraum: month
budget_typ: payment
currency: EUR
show_forecast: true
```

Für den Grundpreis-Zeitraum stehen `day`, `month` und `year` zur Verfügung. Die Budgetart kann `payment` (Abschlag) oder `budget` (persönliches Budget) sein. Eine leere Währungsangabe übernimmt die Home-Assistant-Währung.

### Energiefluss – Heute

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

### Energiefluss – Monat

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

| Einstellung | Beschreibung |
| --- | --- |
| `title` | Individueller Kartentitel |
| `max_devices` | Maximale Anzahl einzelner Geräte (1–24, Standard 8) |
| `mode` | Standardansicht: `energy`, `cost` oder `percent` |
| `show_trend` | Verbrauchsvergleich anzeigen (`true` oder `false`) |

Weitere Geräte werden automatisch zusammengefasst.

## Berechnung und Beispiel

Ein täglicher Grundpreis wird mit der tatsächlichen Anzahl der Kalendertage des jeweiligen Monats multipliziert, einschließlich Schaltjahren. Ein jährlicher Grundpreis wird durch zwölf geteilt. Der monatliche Grundpreis wird vollständig vom Budget abgezogen.

| Beispiel | Betrag |
| --- | ---: |
| Monatlicher Abschlag | 25,00 € |
| Monatlicher Grundpreis | −10,90 € |
| Verfügbares Verbrauchsbudget | **14,10 €** |
| Bisherige Verbrauchskosten | −0,84 € |
| Monatliche Gesamtkosten | **11,74 €** |
| Verbleibendes Budget | **13,26 €** |
| Budgetauslastung | 5,96 % |

Beispiel ohne Einspeisevergütung.

- **Gesamtkosten:** Netzbezugskosten + monatlicher Grundpreis − verfügbare Einspeisevergütung.
- **Verbrauchsbudget:** Monatsbudget − monatlicher Grundpreis.
- **Verbleibendes Budget:** Monatsbudget − Gesamtkosten.
- **Budgetauslastung:** Netto-Netzbezugskosten ÷ Verbrauchsbudget × 100, bei positivem Verbrauchsbudget und mindestens null Prozent.

Der Grundpreis darf nicht bereits in den aufgezeichneten Kosten enthalten sein. Historische Arbeitspreise stammen aus den gespeicherten Kosten; historische Grundpreise werden mit dem aktuell eingestellten Tarif berechnet.

## Daten, Photovoltaik und Batteriespeicher

Die Karten übernehmen vorhandene Energie- und Kostenstatistiken aus Home Assistant. Ein vorhandener Hausverbrauchszähler wird berücksichtigt. Messabweichungen werden als Messdifferenz oder nicht zugeordnete Quelle ausgewiesen.

Unterzähler, die in übergeordneten Gerätezählern enthalten sind, werden nicht doppelt gezählt. Fehlende Gerätestatistiken werden als nicht zugeordnet gekennzeichnet. Bei fehlenden Quellenstatistiken wird eine entsprechende Meldung angezeigt. Ohne konfigurierte Einzelgeräte wird der Hausverbrauch als nicht erfasst dargestellt.

Die Statistikabfrage erfolgt ungefähr alle fünf Minuten. Daten des Home-Assistant-Recorders können verzögert vorliegen. Die Tageskosten zeigen den Netzbezug ohne Grundpreis oder Einspeisevergütung.

### Einspeisevergütung und Solar-Ersparnis

Die Einspeisevergütung wird nur bei vollständigen Vergütungsstatistiken abgezogen.

Die Solar-Ersparnis ist eine Schätzung aus Solarproduktion abzüglich Netzeinspeisung, multipliziert mit den durchschnittlichen Netzbezugskosten je kWh. Voraussetzung sind die vollständigen erforderlichen Energiestatistiken, positiver Netzbezug und keine konfigurierte Batterie. Die geschätzte Ersparnis wird nicht nochmals von den Gesamtkosten abgezogen.

### Gerätekosten

Die Gerätekosten im Sankey-Diagramm sind geschätzte Anteile der aufgezeichneten Netzbezugskosten, keine individuellen Stromabrechnungen. Grundpreis und Einspeisevergütung sind darin nicht enthalten.

Bei konfigurierten Batteriespeichern, Netzeinspeisung, fehlenden Kostendaten oder unstimmiger Energiebilanz werden keine Gerätekosten geschätzt. Verfügbare aufgezeichnete Netzbezugskosten bleiben sichtbar.

## Sprachen und Währungen

Alle drei Karten und Karteneditoren unterstützen **42 Sprachcodes mit jeweils 106 Textschlüsseln**. Dazu gehören alle 24 Amtssprachen der Europäischen Union.

| Sprache | Sprache |
| --- | --- |
| Albanisch | Baskisch |
| Belarussisch | Bosnisch |
| Bulgarisch | Dänisch |
| Deutsch | Englisch |
| Estnisch | Finnisch |
| Französisch | Galicisch |
| Griechisch | Irisch |
| Isländisch | Italienisch |
| Katalanisch | Kroatisch |
| Lettisch | Litauisch |
| Luxemburgisch | Maltesisch |
| Mazedonisch | Niederländisch |
| Norwegisch (Bokmål) | Norwegisch (Nynorsk) |
| Polnisch | Portugiesisch |
| Rumänisch | Russisch |
| Schwedisch | Serbisch (Kyrillisch) |
| Serbisch (Lateinisch) | Slowakisch |
| Slowenisch | Spanisch |
| Tschechisch | Türkisch |
| Ukrainisch | Ungarisch |
| Walisisch | |

Zusätzlich wird der bisherige norwegische Sprachcode `no` unterstützt.

Die Sprache wird automatisch aus Home Assistant übernommen. Regionale Sprachcodes werden berücksichtigt. Nicht enthaltene Sprachen verwenden Englisch. Welche Sprachen im Einstellungsmenü ausgewählt werden können, hängt von Home Assistant ab.

Die Übersetzungen sind technisch auf Vollständigkeit geprüft, aber noch nicht alle von Muttersprachlern lektoriert. Verbesserungsvorschläge sind willkommen.

### Währungen

Die Währung ist unabhängig von der Sprache wählbar. Unterstützt werden unter anderem EUR, CHF, GBP, USD, CAD, AUD, NZD, PLN, CZK, DKK, SEK, NOK, HUF, RON, TRY und weitere vom Browser unterstützte Währungen.

Die Formatierung richtet sich nach Sprache und Währung. Es findet keine Währungsumrechnung statt; die ausgewählte Währung muss mit sämtlichen aufgezeichneten Kostendaten übereinstimmen.

## Aktualisierungen und Fehlerbehebung

**Aktualisierungen:** Verfügbare Aktualisierungen findest du unter **Einstellungen → Aktualisierungen**. Bei manueller Installation ersetzt du die JavaScript-Datei selbst.

**Neue Funktionen fehlen nach einem Update?** Prüfe unter **Einstellungen → Aktualisierungen**, ob ein Update verfügbar ist, beziehungsweise aktualisiere deine manuell eingebundene JavaScript-Datei und aktualisiere den Browser mit **Strg + F5**.

**Keine Stromkosten sichtbar?** Kontrolliere die Einrichtung der Netzbezugskosten im Energie-Dashboard.

**Einzelgeräte fehlen?** Prüfe, ob die Geräte als individuelle Verbraucher im Energie-Dashboard eingerichtet sind und gültige Energiestatistiken liefern.

**Kostenprognose nicht verfügbar?** Prüfe die vollständigen Kostendaten für mindestens drei abgeschlossene Tage des laufenden Monats sowie gegebenenfalls die Einspeisevergütung. Für die Jahresprognose müssen zusätzlich die erforderlichen Vormonate vorliegen.

## Eigenentwicklung und Qualitätssicherung

Der Stromkosten Manager verwendet eigenen JavaScript- und SVG-Code sowie die Schnittstellen von Home Assistant. Es werden keine fremden Dashboard-Karten oder zusätzlichen Kartenbibliotheken übernommen. Die Kartendarstellung und Berechnungen benötigen keine zusätzlichen Cloud-Dienste oder externen Benutzerkonten.

Die automatischen Prüfungen umfassen JavaScript-Syntax, HACS-Validierung sowie 26 Logik- und Übersetzungstests. Geprüft werden unter anderem Energiebilanzen, Prognosen, fehlende Statistiken, Zeitumstellungen, Sprachcodes und Übersetzungsplatzhalter.

## Unterstützung und Lizenz

- [Aktuelle Version und Downloads](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Änderungsverlauf](CHANGELOG.md)
- [Fehler melden und Verbesserungen vorschlagen](https://github.com/mirkohd1999/stromkosten-manager/issues)
- [Entwickler: mirkohd1999](https://github.com/mirkohd1999)
- [MIT-Lizenz](LICENSE)

Wenn dir das Projekt gefällt, freue ich mich über einen Stern auf GitHub und deine Rückmeldungen.

Der Stromkosten Manager ist ein unabhängiges Community-Projekt und kein offizielles Produkt von Home Assistant oder HACS.
