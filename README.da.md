<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatisk oversættelse. Den tyske README er den gældende version. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Din elektricitet koster et øjeblik - direkte i Home Assistant.**

Hold øje med dit elforbrug og budget, anslå fremtidige elomkostninger og visualisere din husstandes energistrøm.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Indhold

- [Funktioner](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Omkostningsberegning](#kostenberechnung)
- [Sprog og valutaer](#sprachen-und-währungen)
- [Fejlkorrektion](#fehlerbehebung)
- [Opdateringer og support](#aktualisierungen-und-support)
- [Licens](#lizenz)

<a name="funktionen"></a>

## Funktioner

| Område | Muligheder |
| --- | --- |
| Elomkostninger | Daglige omkostninger, samlede månedlige omkostninger og op til 12 måneder med tilgængelige statistikker |
| Budget | Månedlig rabat eller eget elbudget med resterende beløb og budget trafik lys |
| Elektricitetstold | Basispris pr. dag, måned eller år; registrerede omkostninger fra energiinstrumentbrættet, selv for dynamiske tariffer |
| Prognose | Anslåede månedlige og årlige omkostninger og forventet restbudget |
| Energistrøm | SankeyTegn for i dag og den nuværende måned i kWhomkostninger eller procentdel |
| Udstyr | Klickable enheder, forbrugsandele, dækningsgrad og sammenligninger |
| Fotovoltaik | Solproduktion, grid feed- in, tilgængelige feed- in tarif og anslåede besparelser |
| Batteriopbevaring | Ladning og udledning energi i energistrømmen |
| Dashboard | Tre uafhængige kort, grafiske kort redaktører, lyse og mørke design, kompakt display på smartphones |
| Sprog | Automatisk sprogvalg med 42 sprogkoder og uafhængig valutavalg |

**Grænseværdier:** Prognoser og udgifter til udstyr er skøn. Hvis statistikkerne mangler eller er modstridende, genereres der ingen erstatningsmålte værdier. Der foreligger ikke skøn over udstyrets omkostninger til batterilagring, netforsyning, manglende omkostningsdata eller inkonsekvent energibalance.

## Installation

<a name="voraussetzungen"></a>

### Betingelser

- Home Assistant Med sæt [Energiinstrumentbræt](https://www.home-assistant.io/docs/energy/)
- Optagne netindkøbsomkostninger for omkostningsindikatorer og prognoser
- [Markedsplads](https://www.home-assistant.io/integrations/marketplace/) Til den anbefalede installation

EU Stromkosten Manager anses for: **Udbygning af instrumentbrættet** installeret. Der kræves ingen yderligere hjælpere eller en facilitet under "Enheder og tjenester".

<a name="direkt-über-den-marktplatz"></a>

### Direkte via markedspladsen

1. Åbning **Opsætning → Marketplace** Eller brug installationsknappen ovenfor.
2. Søg efter **Stromkosten Manager**Åbn hittet og vælg **Installation**.
3. Opdatér browseren med **Strg + F5** Tilføj de ønskede kort til instrumentbrættet.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativ: Brugervalgt arkiv

Hvis projektet ikke vises i søgningen, åbne **Indstillinger → Marketplace → Tilføjelse via link** og give følgende GitHubAdresse:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Inviter dem til din anmodning. GitHub- Konto. Vælg om nødvendigt typen **Dashboard** Så installere indgangen.

<a name="manuell-ohne-marktplatz"></a>

### Håndbog uden markedsplads

1. Indlæs filen [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) ned.
2. Gem dem under `/config/www/stromkosten-manager/stromkosten-manager.js`Hvis du har mappen `www` Genoprettet, start Home Assistant ny.
3. Åbning **Opsætning → Dashboards → Ressourcer** og slutter sig til `/local/stromkosten-manager/stromkosten-manager.js` som **JavaScriptModul** Desuden. Om nødvendigt aktiveres den avancerede tilstand i brugerprofilen.
4. Opdatér browseren med **Strg + F5**.

EU JavaScript- Filen skal kun integreres én gang. Brug ikke samtidig en manual og en styret installation via markedspladsen.

## Dashboard

1. Åbn et instrumentbræt og vælg **Redigér → Tilføj kort**.
2. Vælg et af de tre kort.
3. Sæt det op i korteditoren og gemme kortet.

| Kort | Indhold |
| --- | --- |
| **Stromkosten Manager** | Elomkostninger, budgettrafiklys, omkostningsdetaljer, prognose og månedligt overblik |
| **Energi flow - i dag** | Dagens energistrøm sammenlignet med i går |
| **Energistrøm - Måned** | Energistrøm i indeværende måned i forhold til den foregående måned |

<a name="einblicke"></a>

### Visninger

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

I korteditoren, du sætter den månedlige rabat eller budget, basisprisen, dens periode og valutaen. Elektricitetsudgifterne overtages fra energiinstrumentbrættet. Budgetlyset er grønt under 80%, orange over 80% og rødt, hvis budgettet overskrides.

Den sammenklappelige omkostningsprognose aktiveres som standard. Det kræver mindst tre afsluttede dage med fuld omkostningsdata for den indeværende måned. Desuden skal de nødvendige forudgående måneder være til rådighed for den årlige prognose. Det årlige budget svarer til tolv løbende månedlige budgetter.

<a name="energiefluss"></a>

### Energistrøm

Begge energiflowkort viser netreference, solproduktion, lagring, netfeed, hjemmeforbrug og konfigurerede individuelle enheder. I korteditoren kan du indstille titel, visningstilstand, forbrugssammenligning og antallet af individuelle enheder (1-24, standard 8).

| Vis | Indhold |
| --- | --- |
| Energi | Forbrug kWh |
| Udgifter | Udgifter til netkøb og forudsigelige udgifter til udstyr |
| Procentdel | Andel af den samlede energibalance |

Bredden af diagramstrømmene svarer altid til mængden af energi i kWh. Enheder kan klikkes på for at vise yderligere forbrugsdetaljer. Hvis enheden er til stede, kan sensoroplysningerne også åbnes.

Sammenligninger af forbruget skal anvende de samme afsluttede timer den foregående dag eller de samme afsluttede kalenderdage i den foregående måned. Den største stigning i målt enhed er fra 25% og 0,2 kWh (dag) eller 1 kWh (måned) fremhævet. Med tidligere nulforbrug er den absolutte tærskel tilstrækkelig.

<details>
<summary>Valgfrit YAMLEksempler</summary>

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

Basispris periode: `day`, `month` eller `year`. Budgetart: `payment` eller `budget`. En tom valuta angivelse overtager hjemmeassisterende valuta.

**Energi flow - i dag**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energistrøm - Måned**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

til rådighed: `energy`, `cost` og `percent`med `title` Du kan indstille din egen korttitel.

For manuel ressourceforvaltning, over YAML Tilføj den eksisterende ressourceliste til:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

på en markedsplads bestående af: YAMLResource Management bruger i stedet ressourceindgangen som vises i installationsdialogen.

</details>

<a name="kostenberechnung"></a>

## Omkostningsberegning

| Eksempel | Beløb |
| --- | ---: |
| Månedlig nedsættelse | 25,00 € |
| Månedlig basispris | 10,90 € |
| Forbrugsbudget | 14,10 € |
| Tidligere forbrugsomkostninger | 0,84 € |
| Samlede omkostninger | **11,74 €** |
| Restbudget | **13,26 €** |
| Budgetudnyttelse | 5,96 % |

Samlede omkostninger som følge af omkostninger til netkøb plus basispris minus fuldt dækket råvare i takst. Basisprisen må ikke allerede indgå i de registrerede omkostninger. Daglige basispriser multipliceres med de faktiske kalenderdage, årlige basispriser divideret med tolv.

<details>
<summary>Yderligere vejledning om beregning og datakvalitet</summary>

- Forbrugsbudgettet svarer til det månedlige budget minus den månedlige basispris. I tilfælde af et positivt forbrug budget, budgetanvendelsen henviser til netto grid indkøb omkostninger og er angivet mindst som nul procent.
- Prognoser er baseret på en lineær projektion af lukkede dage. I den årlige prognose tages der hensyn til eksisterende afsluttede måneder. Historiske og fremtidige basispriser er baseret på den aktuelle konfiguration. Prognoser erstatter ikke elfakturering.
- EU-erhvervsgrenens økonomiske situation kWh estimeret. Forudsætningen er komplet energistatistik, positiv netadgang og intet konfigureret batteri. Den trækkes ikke fra de samlede omkostninger igen.
- Udgifter til udstyr anslås at udgøre en del af de registrerede omkostninger til køb af net, eksklusive basisprisen eller prisen i taksten. En stigning i forbruget er ikke tegn på en defekt anordning.
- Kendte undertællere tælles ikke to gange. Måleforskelle og manglende enhedsværdier vises separat. Den statistiske forespørgsel finder sted ca. hvert femte minut. EU RecorderData kan blive forsinket.

</details>

<a name="sprachen-und-währungen"></a>

## Sprog og valutaer

Alle tre kort og kort redaktører følger sproget Home AssistantDen understøtter 42 sprogkoder, herunder alle 24 officielle EU-sprog.

<details>
<summary>Understøttede sprog</summary>

Albansk, baskisk, belarussisk, bosnisk, bulgarsk, dansk, engelsk, estisk, finsk, fransk, galicisk, græsk, irsk, islandsk, italiensk, lettisk, litauisk, luxembourgsk, maltesisk, makedonsk, norsk, polsk, portugisisk, rumænsk, russisk, serbisk, slovakisk, slovensk, spansk, tjekkisk, tyrkisk, ukrainsk, ungarsk og walisisk. Den norske sprogkode `no` Det støttes også.

</details>

For ikke-understøttede sprog anvendes engelsk. Valget i sprogmenuen afhænger af Home Assistant ab. Oversættelserne er kontrolleret for fuldstændighed, men ikke alle er korrekturlæste på det modersmål.

Valutaen kan vælges uanset sprog, for eksempel EUR, CHF, GBP, USD eller PLN. Den valgte valuta skal matche de registrerede omkostningsdata. En valutaomregning finder ikke sted.

<a name="fehlerbehebung"></a>

## Fejlkorrektion

| Problem | Opløsning |
| --- | --- |
| Nye funktioner eller kort mangler | Tjek den installerede udvidelse og browser med **Strg + F5** Opdatering |
| Ingen elomkostninger | Check netværkskøbsomkostninger i energiinstrumentbrættet |
| Individuelle enheder mangler | Opsætning af enheder som individuelle forbrugere i energiinstrumentbrættet og kontrol statistik |
| Ingen omkostningsprognose | Kontroller de fulde omkostningsdata for den aktuelle måned og eventuelle feed- in tariffer |
| Ingen årlig prognose | Krævet fuldstændig kontrol af de foregående måneder |

<a name="aktualisierungen-und-support"></a>

## Opdateringer og support

Opdateringer kan findes under **Opsætning → Opdateringer**Når du er manuelt installeret, skal du erstatte JavaScript- Fil selv.

- [Nuværende publikation og downloads](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Skift kursus](CHANGELOG.md)
- [Rapportér fejl og foreslå forbedringer](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licens

uafhængigt udviklet af [mirkohd1999](https://github.com/mirkohd1999) med JavaScript, SVG og grænseflader Home AssistantKortene kræver ikke yderligere kortbiblioteker eller cloud-tjenester. Automatisk logik og oversættelse test understøtter udvikling.

EU 's uafhængige projekt [MITLicens](LICENSE) og er ikke et officielt produkt i Home Assistant.
