<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatisch vertaald. De Duitse README is leidend. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Uw electriciteit kost in een oogopslag direct in Home Assistant.**

Houd een oogje op uw energieverbruik en budget, schat toekomstige elektriciteitskosten en visualiseer uw huishouden energiestroom.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Inhoud

- [Functies](#funktionen)
- [Installatie](#installation)
- [Dashboard](#dashboard)
- [Kostenberekening](#kostenberechnung)
- [Talen en valuta's](#sprachen-und-währungen)
- [Foutcorrectie](#fehlerbehebung)
- [Updates en ondersteuning](#aktualisierungen-und-support)
- [Vergunning](#lizenz)

<a name="funktionen"></a>

## Functies

| Gebied | Kansen |
| --- | --- |
| Elektriciteitskosten | Dagelijkse kosten, totale maandelijkse kosten en tot 12 maanden met beschikbare statistieken |
| Begroting | Maandelijkse korting of eigen elektriciteitsbudget met resterende hoeveelheid en budget verkeerslicht |
| Elektriciteitstarief | basisprijs per dag, maand of jaar; geregistreerde kosten van het energiedashboard, zelfs voor dynamische tarieven |
| Voorspelling | Geraamde maandelijkse en jaarlijkse kosten en verwachte resterende begroting |
| Energiestroom | SankeyGrafieken voor vandaag en de huidige maand in kWh, kosten of percentage |
| Uitrusting | Klikbare apparaten, consumptieaandelen, dekkingspercentage en vergelijkingen |
| Fotovoltaics | Zonne-energieproductie, netfeed-in, beschikbaar feed-in-tarief en geschatte besparingen |
| Batterijopslag | Energie laden en lozen in de energiestroom |
| Dashboard | Drie onafhankelijke kaarten, grafische kaart editors, heldere en donkere ontwerpen, compacte weergave op smartphones |
| Talen | Automatische taalselectie met 42 taalcodes en onafhankelijke valutaselectie |

**Grenswaarden:** Voorspellingen en uitrustingskosten zijn ramingen. Als statistieken ontbreken of tegenstrijdig zijn, worden geen vervangende gemeten waarden gegenereerd. De kostenramingen voor apparatuur zijn niet beschikbaar voor batterijopslag, netfeed-in, ontbrekende kostengegevens of inconsistente energiebalans.

<a name="installation"></a>

## Installatie

<a name="voraussetzungen"></a>

### Voorwaarden

- Home Assistant met een instelling [Energie Dashboard](https://www.home-assistant.io/docs/energy/)
- Opgenomen referentiekosten van het netwerk voor kostenindicatoren en prognoses
- [Markt](https://www.home-assistant.io/integrations/marketplace/) Voor de aanbevolen installatie

De Stromkosten Manager worden geacht: **Dashboard extensie** geïnstalleerd. Er zijn geen extra helpers of een faciliteit onder de naam "Apparaten & Services" vereist.

<a name="direkt-über-den-marktplatz"></a>

### Rechtstreeks via de markt

1. Opening **Instellingen → Markt** Of gebruik de installatieknop hierboven.
2. Zoeken **Stromkosten Manager**Open de hit en kies **Installatie**.
3. De browser bijwerken met **Strg + F5** Voeg de gewenste kaarten toe aan het dashboard.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatief: aangepaste repository

Als het project niet verschijnt in de zoekopdracht, open **Instellingen → Marktplaats → Via link toevoegen** en het volgende geven: GitHubAdres:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Nodig jezelf uit als je gebeld wordt GitHub-Account. Selecteer het type indien nodig **Dashboard** Installeer dan de ingang.

<a name="manuell-ohne-marktplatz"></a>

### Handmatig zonder marktplaats

1. Bestand laden [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Omlaag.
2. Bewaar ze onder `/config/www/stromkosten-manager/stromkosten-manager.js`. Als u de map heeft `www` Heropgericht, begin Home Assistant Nieuw.
3. Opening **Instellingen → Dashboards →** en toetreden `/local/stromkosten-manager/stromkosten-manager.js` als **JavaScriptModule** Bovendien. Indien nodig, activeer de geavanceerde modus in het gebruikersprofiel.
4. De browser bijwerken met **Strg + F5**.

De JavaScript-Bestand hoeft maar één keer geïntegreerd te worden. Gebruik niet tegelijkertijd een handmatige installatie en een beheerd door de markt.

## Dashboard

1. Open een dashboard en kies **Bewerken → Kaart toevoegen**.
2. Selecteer één van de drie kaarten.
3. Instellen in de kaart editor en opslaan van de kaart.

| Kaart | Inhoud |
| --- | --- |
| **Stromkosten Manager** | Elektriciteitskosten, verkeerslichten, kostengegevens, prognose en maandelijks overzicht |
| **Energiestroom vandaag** | Energiestroom van de huidige dag in vergelijking met gisteren |
| **Energiestroom Maand** | Energiestroom van de lopende maand in vergelijking met de vorige maand |

<a name="einblicke"></a>

### Weergaven

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

In de kaart editor, stelt u de maandelijkse korting of uw budget, de basisprijs, de periode en de valuta. De elektriciteitskosten worden overgenomen van het energie dashboard. Het verkeerslicht is groen onder 80%, oranje boven 80% en rood bij overschrijding van de begroting.

De opvouwbare kostenvoorspelling wordt standaard geactiveerd. Het vereist ten minste drie voltooide dagen met volledige kostengegevens van de lopende maand. Voor de jaarlijkse prognose moeten ook de noodzakelijke voorafgaande maanden beschikbaar zijn. De jaarlijkse begroting komt overeen met twaalf lopende maandelijkse begrotingen.

<a name="energiefluss"></a>

### Energiestroom

Beide energiestroomkaarten tonen rasterreferentie, zonneproductie, opslag, netvoeding, thuisverbruik en geconfigureerde individuele apparaten. In de map editor kunt u titel, weergavemodus, verbruiksvergelijking en het aantal afzonderlijke apparaten (1-24, standaard 8).

| Beeld | Inhoud |
| --- | --- |
| Energie | Verbruik kWh |
| Kosten | Kosten van netwerkaankopen en voorspelbare kostenramingen voor apparatuur |
| Percentage | Aandeel van de totale energiebalans |

De breedte van de diagramstromen komt altijd overeen met de hoeveelheid energie in kWh. Apparaten kunnen worden geklikt om verdere verbruiksgegevens weer te geven. Indien de entiteit aanwezig is, kunnen ook de sensorgegevens worden geopend.

Verbruiksvergelijkingen maken gebruik van dezelfde voltooide uren van de voorgaande dag of dezelfde voltooide kalenderdagen van de voorafgaande maand. De grootste gemeten stijging van het apparaat is van 25% en 0,2 kWh (dag) of 1 kWh (maand) gemarkeerd. In het geval van verbruik vóór nul is de absolute drempelwaarde voldoende.

<details>
<summary>Facultatief YAMLVoorbeelden</summary>

**Stromkosten Manager**

```yaml
type: custom:stromkosten-manager
abschlag: 120
grundpreis: 12.50
grundpreis_zeitraum: month
budget_typ: payment
currency: EUR
show_forecast: true
```

Basisprijsperiode: `day`, `month` of `year`Soort begroting: `payment` of `budget`. Een lege valuta aanduiding neemt de thuis assistent valuta.

**Energiestroom vandaag**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energiestroom Maand**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Beschikbare modi: `energy`, `cost` en `percent`. Met `title` U kunt uw eigen kaarttitel instellen.

Voor handmatig beheer van hulpbronnen, over YAML De bestaande bronnenlijst toevoegen aan:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

In het geval van een marktinstallatie bestaande uit: YAMLResource Management gebruikt in plaats daarvan het invoerveld in het installatievenster.

</details>

<a name="kostenberechnung"></a>

## Kostenberekening

| Voorbeeld | Bedrag |
| --- | ---: |
| Maandelijkse korting | 25,00 € |
| Basismaandprijs | 10,90 € |
| Consumptiebegroting | 14,10 € |
| Vorige verbruikskosten | 0,84 € |
| Totale kosten | **11,74 €** |
| Overige begroting | **13,26 €** |
| Begroting | 5,96 % |

De totale kosten vloeien voort uit de aankoopkosten van het netwerk plus de basisprijs minus het volledig gedekte invoertarief. De basisprijs mag niet reeds in de geregistreerde kosten worden opgenomen. Dagelijkse basisprijzen worden vermenigvuldigd met de werkelijke kalenderdagen, basisprijzen per jaar gedeeld door twaalf.

<details>
<summary>Verdere richtsnoeren voor berekening en gegevenskwaliteit</summary>

- De consumptiebegroting komt overeen met de maandelijkse begroting minus de basismaandprijs. In het geval van een positief verbruiksbudget heeft het gebruik van de begroting betrekking op de netto aankoopkosten van het net en wordt ten minste als 0% gespecificeerd.
- Voorspellingen zijn gebaseerd op een lineaire projectie van gesloten dagen. Bij de jaarlijkse prognose wordt rekening gehouden met bestaande voltooide maanden. Historische en toekomstige basisprijzen zijn gebaseerd op de huidige configuratie. Voorspellingen vervangen de elektriciteitsfacturering niet.
- De besparingen op zonne-energie zijn afgeleid van de productie van zonne-energie minus netvoeding en de gemiddelde aankoopkosten van het net per jaar. kWh schatting. De voorwaarde is volledige energiestatistieken, positieve netwerktoegang en geen geconfigureerde batterij. Het wordt niet weer afgetrokken van de totale kosten.
- De kosten van apparatuur zijn geraamde aandelen van de geregistreerde netwerkaankoopkosten, exclusief basisprijs of invoertarief. Een toename van het verbruik is geen bewijs van een defect apparaat.
- Bekende subtellers worden niet tweemaal geteld. Meetverschillen en ontbrekende waarden van het apparaat worden afzonderlijk weergegeven. De statistische vraag vindt ongeveer elke vijf minuten plaats. De RecorderGegevens kunnen vertraagd zijn.

</details>

<a name="sprachen-und-währungen"></a>

## Talen en valuta's

Alle drie kaarten en kaartredacteuren volgen de taal van Home AssistantHet ondersteunt 42 talencodes, waaronder alle 24 officiële talen van de EU.

<details>
<summary>Ondersteunde talen</summary>

Albanees, Baskisch, Belarussisch, Bosnisch, Bulgaars, Deens, Duits, Engels, Ests, Fins, Frans, Galicisch, Grieks, Iers, IJslands, Italiaans, Lets, Litouws, Luxemburgs, Maltees, Macedonisch, Noors (Bokmål en Nynorsk), Pools, Portugees, Roemeens, Russisch, Servisch (Cyrillisch en Latijn), Slowaaks, Sloveens, Spaans, Tsjechisch, Turks, Oekraïens, Hongaars en Welsh. De Noorse taalcode `no` Het wordt ook gesteund.

</details>

Voor niet-ondersteunde talen wordt Engels gebruikt. De selectie in het taalmenu hangt af van Home Assistant AB. De vertalingen worden gecontroleerd op volledigheid, maar niet alle zijn correct gelezen in de moedertaal.

De valuta is selecteerbaar ongeacht de taal, bijvoorbeeld EUR, CHF, GBP, USD of PLN. De geselecteerde valuta moet overeenkomen met de geregistreerde kostengegevens. Een valutaomrekening vindt niet plaats.

<a name="fehlerbehebung"></a>

## Foutcorrectie

| Probleem | Oplossing |
| --- | --- |
| Nieuwe functies of kaarten ontbreken | Controleer geïnstalleerde extensie en browser met **Strg + F5** Bijwerken |
| Geen elektriciteitskosten | Controleer netaankoopkosten in het energie dashboard |
| Ontbrekende afzonderlijke voorzieningen | Instellen van apparaten als individuele consument in het energie dashboard en controleer statistieken |
| Geen kostenraming | Controleer de volledige kostengegevens voor de lopende maand en feed-in tarieven, indien van toepassing |
| Geen jaarlijkse prognoses | Controleer de vereiste volledige voorafgaande maanden |

<a name="aktualisierungen-und-support"></a>

## Updates en ondersteuning

Updates zijn te vinden onder **Instellingen → Updates**. Met handmatige installatie vervangt u de JavaScript- zichzelf te bewaren.

- [Huidige publicatie en downloads](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Koers wijzigen](CHANGELOG.md)
- [Rapporteer fouten en stel verbeteringen voor](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Vergunning

onafhankelijk ontwikkeld door [mirkohd1999](https://github.com/mirkohd1999) met JavaScript, SVG en de interfaces van Home Assistant. De kaarten vereisen geen extra kaartbibliotheken of clouddiensten. Geautomatiseerde logica- en vertaaltests ondersteunen ontwikkeling.

Deze onafhankelijke gemeenschap project is onder [MITVergunning](LICENSE) en is geen officieel product van Home Assistant.
