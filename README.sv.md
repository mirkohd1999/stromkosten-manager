<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatisk översättning. Den tyska README-filen är originalet. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Din elkostnad vid en blick – direkt i Home Assistant.**

Håll koll på din strömförbrukning och budget, uppskatta framtida elkostnader och visualisera ditt hushålls energiflöde.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Innehåll

- [Funktioner](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Kostnadsberäkning](#kostenberechnung)
- [Språk och valutor](#sprachen-und-währungen)
- [Felkorrigering](#fehlerbehebung)
- [Uppdateringar och support](#aktualisierungen-und-support)
- [Licens](#lizenz)

<a name="funktionen"></a>

## Funktioner

| Område | Möjligheter |
| --- | --- |
| Elkostnader | Dagliga kostnader, totala månatliga kostnader och upp till 12 månader med tillgänglig statistik |
| Budget | Månatlig rabatt eller egen elbudget med återstående belopp och budgettrafikljus |
| Eltulltaxan | grundläggande pris per dag, månad eller år; inspelade kostnader från energipanelen, även för dynamiska tullar |
| Prognos | Uppskattade månatliga och årliga kostnader och förväntad restbudget |
| Energiflöde | SankeyDiagram för idag och den aktuella månaden i kWh, kostnad eller procent |
| Utrustning | Klickbara enheter, konsumtionsaktier, täckningsfrekvens och jämförelser |
| Photovoltaics | Solproduktion, nätmatning, tillgänglig matningstull och beräknade besparingar |
| Batterilagring | Ladda och ladda energi i energiflödet |
| Dashboard | Tre oberoende kort, grafiska kortredigerare, ljusa och mörka mönster, kompakt display på smartphones |
| Språk | Automatiskt språkval med 42 språkkoder och oberoende valutaval |

**Begränsningar:** Prognoser och utrustningskostnader är uppskattningar. Om statistik saknas eller motsäger sig, genereras inga ersättningsmåttvärden. Utrustningskostnadsberäkningar är inte tillgängliga för batterilagring, nätmatning, saknade kostnadsdata eller inkonsekvent energibalans.

## Installation

<a name="voraussetzungen"></a>

### Villkor

- Home Assistant Med set up [Energi Dashboard](https://www.home-assistant.io/docs/energy/)
- Inspelade nätköpskostnader för kostnadsindikatorer och prognoser
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) För den rekommenderade installationen

och Stromkosten Manager skall anses vara: **Dashboard förlängning** installerad. Inga ytterligare hjälpmedel eller en anläggning under ”Enheter och tjänster” krävs.

<a name="direkt-über-den-marktplatz"></a>

### Direkt via marknaden

1. Öppna **Inställningar → Marketplace** Eller använd installationsknappen ovan.
2. Sök efter **Stromkosten Manager**Öppna hiten och välj **Installation**.
3. uppdatera webbläsaren med **Strg + F5** Lägg till önskade kort till instrumentbrädan.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativ: Anpassad förvaring

Om projektet inte visas i sökningen, öppna **Inställningar → Marknadsplats → Lägga till via länk** och ge följande GitHubAdress:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Bjud in dem på din begäran. GitHub-konto. Om det behövs, välj typen **Dashboard** Sedan installera ingången.

<a name="manuell-ohne-marktplatz"></a>

### Manual utan marknadsplats

1. Ladda filen [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) ner.
2. Spara dem under `/config/www/stromkosten-manager/stromkosten-manager.js`Om du har mappen `www` Återskapad, börja Home Assistant Ny.
3. Öppna **Inställningar → Dashboards →** och gå `/local/stromkosten-manager/stromkosten-manager.js` som **JavaScriptModul** Dessutom. Vid behov aktivera det avancerade läget i användarprofilen.
4. uppdatera webbläsaren med **Strg + F5**.

och JavaScript-Filen behöver bara integreras en gång. Använd inte samtidigt en manual och en hanterad installation via marknaden.

## Dashboard

1. Öppna en instrumentbräda och välj **Redigera → Lägga till karta**.
2. Välj ett av de tre korten.
3. Ställ in det i kortredigeraren och spara kortet.

| Kort | Innehåll |
| --- | --- |
| **Stromkosten Manager** | Elkostnader, budgettrafikljus, kostnadsinformation, prognos och månatlig översikt |
| **Energiflöde – idag** | Dagens energiflöde jämfört med igår |
| **Energiflöde – månad** | Energiflödet i den nuvarande månaden jämfört med föregående månad |

<a name="einblicke"></a>

### Utsikt

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

I kortredigeraren sätter du månadsrabatten eller budgeten, baspriset, dess period och valutan. Elkostnaderna tas över från energipanelen. Budgettrafikljuset är grönt under 80%, orange över 80% och rött om budgeten överskrids.

Den vikbara kostnadsprognosen aktiveras som standard. Det kräver minst tre färdiga dagar med fullständig kostnadsdata för den aktuella månaden. Dessutom måste de föregående månaderna vara tillgängliga för den årliga prognosen. Den årliga budgeten motsvarar tolv aktuella månadsbudgetar.

<a name="energiefluss"></a>

### Energiflöde

Både energiflödeskartor visar rutnätsreferens, solproduktion, lagring, rutnät, hemförbrukning och konfigurerade enskilda enheter. I kartredaktören kan du ange titel, displayläge, förbrukningsjämförelse och antalet enskilda enheter (1-24, standard 8).

| Utsikt | Innehåll |
| --- | --- |
| Energi Energi | Konsumtion i kWh |
| Kostar | Nätverksköpskostnader och förutsägbara utrustningskostnader |
| Procentande | Andel av total energibalans |

Diagramflödets bredd motsvarar alltid mängden energi i kWhEnheter kan klickas på för att visa ytterligare förbrukningsuppgifter. Om företaget är närvarande kan sensorinformationen också öppnas.

Förbrukningsjämförelser ska använda samma avslutade timmar föregående dag eller samma avslutade kalenderdagar föregående månad. Den största uppmätta enhetsökningen är från 25% och 0,2 kWh (dag) eller 1 kWh (månad) markerade. Med tidigare nollförbrukning är den absoluta tröskeln tillräcklig.

<details>
<summary>Valfritt YAMLExempel</summary>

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

Grundläggande prisperiod: `day`, `month` eller `year`Typ av budget: `payment` eller `budget`En tom valutaindikation tar över hemassistentens valuta.

**Energiflöde – idag**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energiflöde – månad**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

tillgängliga lägen: `energy`, `cost` och `percent`Med `title` Du kan ange din egen korttitel.

För manuell resurshantering, över YAML Lägg till den befintliga resurslistan till:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

I en marknadsplats installation som består av: YAMLResource Management använder istället den resurspost som visas i installationsdialogen.

</details>

<a name="kostenberechnung"></a>

## Kostnadsberäkning

| Exempel | Belopp |
| --- | ---: |
| Månadsminskning | 25,00 € |
| Grundläggande månatligt pris | 10,90 € |
| Konsumtionsbudget | 14,10 € |
| Tidigare konsumtionskostnader | 0,84 € |
| Totala kostnader | **11,74 €** |
| Återstående budget | **13,26 €** |
| Budgetanvändning | 5,96 % |

Totala kostnader beror på nätköpskostnader plus baspris minus helt täckt inmatningstull. Grundpriset får inte redan ingå i de registrerade kostnaderna. Grundläggande dagliga priser multipliceras med de faktiska kalenderdagarna, grundläggande årliga priser dividerade med tolv.

<details>
<summary>Ytterligare vägledning om beräkning och datakvalitet</summary>

- Konsumtionsbudgeten motsvarar den månatliga budgeten minus det grundläggande månatliga priset. Vid en positiv konsumtionsbudget avser budgetutnyttjandet nettoinköpskostnaderna och anges minst som noll procent.
- Prognoser baseras på en linjär projektion av slutna dagar. Den årliga prognosen ska beakta redan färdiga månader. Historiska och framtida baspriser baseras på den nuvarande konfigurationen. Prognoser ersätter inte elfakturering.
- Solbesparingar härrör från solproduktion minus nätfoder och genomsnittliga inköpskostnader per år. kWh uppskattad. Förutsättningen är fullständig energistatistik, positiv nätåtkomst och inget konfigurerat batteri. Det dras inte av från den totala kostnaden igen.
- Utrustningskostnader uppskattas aktier i de registrerade nätköpskostnaderna, exklusive baspriset eller inmatningstullen. En ökning av konsumtionen är inte bevis på en defekt enhet.
- Kända delägare räknas inte två gånger. Mätskillnader och saknade enhetsvärden visas separat. Den statistiska frågan äger rum ungefär var femte minut. och RecorderData kan försenas.

</details>

<a name="sprachen-und-währungen"></a>

## Språk och valutor

Alla tre kort och kort redaktörer följer språket Home AssistantDet stöder 42 språkkoder, inklusive alla 24 officiella språk.

<details>
<summary>Stödda språk</summary>

Albanien, baskiska, vitryska, bosniska, bulgariska, danska, nederländska, engelska, estniska, finska, franska, galiciska, grekiska, irländska, isländska, italienska, lettiska, litauiska, luxemburgska, maltesiska, makedonska, norska (Bokmål och nynorsk), polska, portugisiska, rumänska, ryska, serbiska (kyrilliska och latin), slovanska, spanska, tjeckiska, ukrainska, ungerska och weshlish. Norska språkkoden `no` Det stöds också.

</details>

För ostödda språk används engelska. Urvalet i språkmenyn beror på Home Assistant ab. Översättningarna kontrolleras för fullständighet, men inte alla är korrekturlästa på modersmålet.

Valutan är valbar oavsett språket, till exempel EUR, CHF, GBP, USD eller PLNDen valda valutan måste matcha de inspelade kostnadsdata. En valutaomvandling sker inte.

<a name="fehlerbehebung"></a>

## Felkorrigering

| Problemproblem | Lös lösning |
| --- | --- |
| Nya funktioner eller kort saknas | Kontrollera installerad förlängning och webbläsare med **Strg + F5** Uppdatering |
| Inga elkostnader | Kontrollera nätverksköpskostnader i energidashboard |
| Individuella enheter saknas | Ställ in enheter som enskilda konsumenter i instrumentbrädan och kontrollera statistik |
| Ingen kostnadsprognos | Kontrollera fullständiga kostnadsdata för den aktuella månaden och inmatningstullar om tillämpligt |
| Ingen årlig prognos | Krävs fullständig föregående månaders kontroll |

<a name="aktualisierungen-und-support"></a>

## Uppdateringar och support

Uppdateringar kan hittas under **Inställningar → uppdateringar**När manuellt installerat ersätter du JavaScriptFile själv.

- [Nuvarande publikation och nedladdningar](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Ändra kurs](CHANGELOG.md)
- [Rapportera fel och föreslå förbättringar](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licens

självständigt utvecklad av [mirkohd1999](https://github.com/mirkohd1999) med JavaScript, SVG och gränssnitt Home AssistantKorten kräver inte ytterligare kortbibliotek eller molntjänster. Automatiserade logik- och översättningstest stöder utveckling.

Detta oberoende samhällsprojekt är under [MITLicens](LICENSE) är inte en officiell produkt av Home Assistant.
