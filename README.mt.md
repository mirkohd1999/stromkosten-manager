<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Traduzzjoni awtomatika. Ir-README bil-Ġermaniż huwa l-oriġinal. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**L-ispejjeż tiegħek ta' l-elettriku f'għajn waħda huma diretti lejn l-Ewropa. Home Assistant.**

Meta tħares lejn il-konsum tal-enerġija u l-baġit tiegħek, l-ispejjeż futuri tal-elettriku huma stmati u l-fluss tal-enerġija fid-dar tiegħek huwa vitali.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Kontenut

- [Funzjonijiet](#funktionen)
- [Installazzjoni](#installation)
- [Dashboard](#dashboard)
- [Kalkolu tal-ispejjeż](#kostenberechnung)
- [Lingwi u muniti](#sprachen-und-währungen)
- [Irregolar tal-iżbalji](#fehlerbehebung)
- [Aġġornamenti u appoġġ](#aktualisierungen-und-support)
- [Liċenzja](#lizenz)

<a name="funktionen"></a>

## Funzjonijiet

| Qasam | Possibbiltajiet |
| --- | --- |
| Spejjeż tal-elettriku | Spejjeż ta' kuljum, spejjeż totali ta' kull xahar u sa 12-il xahar bl-istatistika disponibbli |
| Baġit | Skont ta' kull xahar jew il-baġit tal-elettriku tiegħu stess b'ammont li jifdal u b'amplun tal-baġit |
| Tariffa tal-elettriku | Il-prezz bażiku kuljum, ix-xahar jew is-sena; l-ispejjeż irreġistrati mit-Tabella ta' Valutazzjoni tal-Enerġija, inkluż fil-każ ta' tariffi dinamiċi |
| Projezzjonijiet | L-istima tal-ispejjeż ta' kull xahar u annwali u l-baġit tal-bilanċ mistenni |
| Fluss tal-enerġija | Sankey- Dizzjunarji għal-lum u x-xahar kurrenti kWh, spiża jew perċentwali |
| Tagħmir | Tagħmir li jista' jitkessaħ, il-proporzjoni tal-konsum, ir-rata ta' reġistrazzjoni u l-paraguni tal-konsum |
| Fotovoltajċi | Il-produzzjoni solari, l-infużjoni tan-netwerk, ir-remunerazzjoni għad-dħul disponibbli u t-tfaddil stmat |
| Memorji tal-batteriji | L-enerġija taċ-ċarġ u tal-ħatt fil-fluss tal-enerġija |
| Dashboard | Tliet kards indipendenti, edituri grafiċi, disinni ċari u skuri, kompatti fuq smartphones |
| Lingwi | Għażla awtomatika tal-lingwa b'42 kodiċi tal-lingwa u għażla indipendenti tal-munita |

**Limiti:** Il-projezzjonijiet u l-ispejjeż tat-tagħmir huma stmati; il-kejl ta' l-ispiża tat-tagħmir mhuwiex sostitut għal statistika nieqsa jew inkonsistenti; l-istimi ta' l-ispiża tat-tagħmir mhumiex disponibbli għall-ħażna tal-batteriji, għall-provvista tan-netwerk, għan-nuqqas ta' data dwar l-ispejjeż jew għall-bilanċ ta' l-enerġija mhux konsistenti.

<a name="installation"></a>

## Installazzjoni

<a name="voraussetzungen"></a>

### Kundizzjonijiet

- Home Assistant ma' [It-Tabella tad-Dashboard tal-Enerġija](https://www.home-assistant.io/docs/energy/)
- Spejjeż ta' referenza tal-grilja sottoskritti għall-indikaturi tal-ispejjeż u l-projezzjonijiet
- [Il-post tas-suq](https://www.home-assistant.io/integrations/marketplace/) għall-installazzjoni rakkomandata

Il Stromkosten Manager huwa meqjus bħala: **Tkabbir ta' Dashboard** L-installazzjoni ma teħtieġ l-ebda appoġġ addizzjonali jew faċilità taħt tagħmir u servizzi inerzjali.

<a name="direkt-über-den-marktplatz"></a>

### Direttament permezz tas-suq

1. Ftuħ **Reklutaġġi → Post tas-suq** jew juża l-butir tal-installazzjoni ta' fuq.
2. Tfittxija għal **Stromkosten Manager**, tiftaħ il-hit u tagħżel **Installazzjoni**.
3. Aġġorna l-browser ma ' **Strg + F5** u żid il-mapep mitluba mat-Tabella ta' Dashboard.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternattiva: repożitorju definit mill-utent

Jekk il-proġett ma jidhirx fit-tfittxija, iftaħ **Settings → Marketmarkt → Żid il-link** u agħmel dawn li ġejjin: GitHub- Indirizz ta ':

```text
https://github.com/mirkohd1999/stromkosten-manager
```

L-irbit mal-istedina tiegħek GitHub- Kont. Agħżel it-tip jekk meħtieġ **Dashboard** u mbagħad tinstalla l-entrata.

<a name="manuell-ohne-marktplatz"></a>

### Manubriji mingħajr is-suq

1. L-iċċarġjar tal-fajl [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) taħt.
2. Iġborhom taħt l-art `/config/www/stromkosten-manager/stromkosten-manager.js`. Jekk inti l-folder `www` tkun għadha kif ġiet ifformata, ibda Home Assistant ġdid.
3. Ftuħ **Settings → Dashboards → → Riżorsi →** u mnaqqxin `/local/stromkosten-manager/stromkosten-manager.js` bħala **JavaScript- Modulu** Jekk ikun meħtieġ, aħdem il-modalità estiża fil-profil tal-utent.
4. Aġġorna l-browser ma ' **Strg + F5**.

Il JavaScript- Il-fajl għandu jiġi inkluż darba biss. M'għandux jintuża fl-istess ħin installazzjoni manwali u waħda ġestita mill-post tas-suq.

## Dashboard

1. Infetaħ Dashboard u Agħżel **→ Żid il-mappa**.
2. Agħżel waħda mit-tliet kards.
3. Daħħal il-kard fid-ditekter tal-kard u żomm il-kard.

| Mappa | Kontenut |
| --- | --- |
| **Stromkosten Manager** | L-ispejjeż tal-elettriku, l-ampel tal-baġit, id-dettalji tal-ispejjeż, it-tbassir u d-dikjarazzjoni ta' kull xahar |
| **Il-fluss ta' l-enerġija - Illum** | Il-fluss tal-enerġija tal-jum attwali meta mqabbel mal-bieraħ |
| **Il-fluss tal-enerġija - xahar** | Il-fluss tal-enerġija tax-xahar kurrenti meta mqabbel max-xahar ta' qabel |

<a name="einblicke"></a>

### Il - Ħarsa tal - Bibbja

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Il-prezz bażiku, il-perjodu ta' żmien u l-munita huma l-ispejjeż ta' l-elettriku li jridu jitħallsu mit-tabella ta' l-enerġija. L-ampel tal-baġit huwa aħdar inqas minn 80 %, oranġjo minn 80 % 'il fuq u aħmar meta l-baġit ikun żejjed.

Il-previżjoni ta' l-ispejjeż li tista' tinqasam hija attivata b'mod awtomatiku u teħtieġ mill-inqas tlett ijiem sħaħ b'dejta sħiħa ta' l-ispejjeż tax-xahar kurrenti.

<a name="energiefluss"></a>

### Fluss tal-enerġija

Iż-żewġ kards tal-fluss tal-enerġija juru x-xiri tal-grilja, il-produzzjoni solari, il-memorja, l-input tan-netwerk, il-konsum tad-dar u l-unitajiet konfigurati.

| L-opinjoni | Kontenut |
| --- | --- |
| Enerġija | Il-konsum f' kWh |
| Spejjeż | L-ispejjeż tax-xiri tan-netwerk u l-istimi prevedibbli tal-ispejjeż tat-tagħmir |
| % | Sehem mill-bilanċ totali tal-enerġija |

Il-wisa' tal-flussi tad-dijagramma għandha dejjem tkun daqs l-ammont ta' enerġija fi: kWh. Ikklikkja l-apparat biex turi aktar dettalji dwar il-konsum, u jekk l-entità tkun preżenti, id-dettalji dwar is-sensers jistgħu jinfetħu wkoll.

Il-paraguni tal-konsum għandhom jużaw l-istess sigħat kompluti tal-jum ta' qabel jew l-istess jiem kalendarji tax-xahar ta' qabel. kWh (jum) jew 1 kWh Il-limitu assolut huwa biżżejjed għal konsum żero minn qabel.

<details>
<summary>Fakultattiv YAML- Eżempji</summary>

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

Il-perjodu tal-prezz bażiku: `day`, `month` jew `year`Tip ta' baġit: `payment` jew `budget`Munita vojta tieħu l-munita ta " l-assi.

**Il-fluss ta' l-enerġija - Illum**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Il-fluss tal-enerġija - xahar**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Modi disponibbli: `energy`, `cost` u `percent`. Mit - Torri taʼ l - Għassa `title` tistaʼ tiddefinixxi t - titlu tal - mappa tiegħek stess.

Fil-każ ta' ġestjoni manwali tar-riżorsi: YAML il-lista ta' riżorsi eżistenti tinkludi:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Fil-każ ta' installazzjoni tas-suq ta': YAML- Minflok, il-ġestjoni tar-riżorsi tuża r-riżorsi li jidhru fid-djalogu dwar l-installazzjoni.

</details>

<a name="kostenberechnung"></a>

## Kalkolu tal-ispejjeż

| Eżempju | Ammont |
| --- | ---: |
| Tnaqqis ta' kull xahar | 25,00 € |
| Prezz bażi ta' kull xahar | 10,90 € |
| Baġit tal-konsum | 14,10 € |
| L-ispejjeż tal-konsum s'issa | 0,84 € |
| Spiża totali | **11,74 €** |
| Il-baġit li jibqa' | **13,26 €** |
| L-użu tal-baġit | 5,96 % |

L-ispejjeż totali huma marbuta mal-ispejjeż ta' referenza tan-netwerk flimkien mal-prezz bażiku nieqes ir-remunerazzjoni ta' alimentazzjoni kollha rreġistrata. Il-prezz bażiku ma jistax ikun inkluż diġà fl-ispejjeż irreġistrati. Il-prezzijiet bażiċi ta' kuljum għandhom jiġu mmultiplikati bil-jiem kalendarji attwali, u l-prezzijiet bażi annwali għandhom jiġu diviżi bi tnax.

<details>
<summary>Aktar gwida dwar il-kalkolu u l-kwalità tad-dejta</summary>

- Il-baġit tal-konsum huwa l-baġit ta' kull xahar nieqes il-prezz bażiku ta' kull xahar.
- Il-projezzjonijiet huma bbażati fuq żieda lineari ta' jiem magħluqa. Il-previżjoni annwali tqis ix-xhur magħluqa eżistenti. Il-prezzijiet storiċi u futuri bażi huma bbażati fuq il-konfigurazzjoni attwali. Il-projezzjonijiet ma jissostitwixxux il-kontijiet tal-elettriku.
- L-iffrankar solari huwa ġġenerat mill-produzzjoni solari mingħajr l-infużjoni tan-netwerk u l-ispiża medja tax-xiri tan-netwerk għal kull unità. kWh Huwa stmat li l-istatistika sħiħa dwar l-enerġija, ir-rabta pożittiva mal-grilja u l-ebda batterija konfigurata huma meħtieġa u ma jitnaqqsux mill-ispejjeż totali.
- L-ispejjeż tat-tagħmir huma stmati bħala proporzjon tal-ispejjeż irreġistrati ta' referenza tal-grilja, mingħajr il-prezz bażiku jew ir-remunerazzjoni ta' alimentazzjoni.
- Is-submiters magħrufa ma jingħaddux darbtejn; id-differenzi fil-kejl u n-nuqqas ta' valuri tal-apparat huma ppreżentati separatament; il-konsultazzjoni statistika ssir bejn wieħed u ieħor kull ħames minuti. Recorder- Id- data tista ' tkun imdewma.

</details>

<a name="sprachen-und-währungen"></a>

## Lingwi u muniti

It-tliet mapep u l-edituri tal-mapep kollha jsegwu l-lingwa ta' Home Assistant. huma appoġġjati 42 kodiċi tal-lingwa, inklużi l-24 lingwa uffiċjali tal-UE.

<details>
<summary>Lingwi appoġġjati</summary>

Albaniż, Bask, Belarusn, Bosnijan, Bulgaru, Ċek, Daniż, Ġermaniż, Ingliż, Estonjan, Finlandiż, Franċiż, Galician, Grieg, Irlandiż, Taljan, Kataljan, Kroat, Latvjan, Litwan, Lussemburgiż, Malti, Malti, Malti, Olandiż, Norveġiż (Bokmål u Nynorsk), Pollakk, Portugiż, Rumen, Russu, Svediż, Serbjan (Kyrill u Latin), Sloven, Spanjol, Rumen, Tork, Ukrainan, Ungeriż u Walis. Il-kodiċi tal-lingwa Norveġiż `no` se jkun appoġġjat ukoll.

</details>

Għal-lingwi mhux appoġġjati, jintuża l-Ingliż. Home Assistant It-traduzzjonijiet għandhom jiġu vverifikati b'mod sħiħ, iżda mhux kollha għandhom ikunu leġibbli b'lingwa materna.

Il-munita tista' tingħażel irrispettivament mil-lingwa, pereżempju: EUR, CHF, GBP, USD jew PLN. Il-munita magħżula għandha tkun konsistenti mad-data tal-ispiża rreġistrata. M'hemm l-ebda konverżjoni tal-munita.

<a name="fehlerbehebung"></a>

## Irregolar tal-iżbalji

| Problema | Soluzzjoni |
| --- | --- |
| Funzjonijiet jew kards ġodda neqsin | Ivverifika l-estensjoni installata u l-browser ma ': **Strg + F5** Aġġornat |
| L-ebda spiża tal-elettriku | Iċċekkja l-ispejjeż ta' referenza tan-netwerk fit-Tabella ta' Valutazzjoni tad-Dashboard tal-Enerġija |
| L-apparat individwali nieqes | It-twaqqif ta' apparat bħala konsumatur individwali fit-tabella ta' valutazzjoni tal-enerġija u l-verifika tal-istatistika |
| L-ebda tbassir tal-ispejjeż | Iċċekkja d-dejta sħiħa dwar l-ispejjeż tax-xahar kurrenti u, fejn applikabbli, ir-rati ta' dħul |
| L-ebda tbassir annwali | Iċċekkja x-xhur sħaħ ta' qabel meħtieġa |

<a name="aktualisierungen-und-support"></a>

## Aġġornamenti u appoġġ

L-aġġornamenti jistgħu jinstabu fuq: **Reklutaġġi → Aġġornamenti**. Fil-każ ta 'installazzjoni manwali, inti tieħu post il- JavaScript- Il-fajl innifsu.

- [Pubblikazzjoni u tniżżil attwali](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Il-progress tal-bidla](CHANGELOG.md)
- [Nirrapportaw l-iżbalji u nipproponu titjib](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Liċenzja

Imfassla b'mod awtonomu minn: [mirkohd1999](https://github.com/mirkohd1999) ma' JavaScript, SVG u l-interfaces ta': Home AssistantIl-mapep m'għandhomx bżonn libreriji tal-kards addizzjonali jew servizzi tal-cloud computing. It-testijiet awtomatiċi tal-loġika u tat-traduzzjoni jappoġġjaw l-iżvilupp.

Dan il-proġett Komunitarju indipendenti jinsab taħt il- [MIT- Liċenzja](LICENSE) u mhuwiex prodott uffiċjali ta': Home Assistant.
