<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automātisks tulkojums. Vācu README ir oriģināls. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Jūsu elektroenerģijas izmaksas īsumā – tieši Home Assistant.**

Sekojiet līdzi enerģijas patēriņam un budžetam, novērtējiet nākotnes elektrības izmaksas un iztēlojieties savas mājsaimniecības enerģijas plūsmu.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Saturs

- [Funkcijas](#funktionen)
- [Uzstādīšana](#installation)
- [Dashboard](#dashboard)
- [Izmaksu aprēķināšana](#kostenberechnung)
- [Valodas un valūtas](#sprachen-und-währungen)
- [Kļūdas korekcija](#fehlerbehebung)
- [Atjauninājumi un atbalsts](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Funkcijas

| Apgabals | Iespējas |
| --- | --- |
| Elektroenerģijas izmaksas | Dienas izmaksas, kopējās mēneša izmaksas un līdz 12 mēnešiem ar pieejamo statistiku |
| Budžets | Ikmēneša atlaide vai savs elektroenerģijas budžets ar atlikušo summu un budžeta luksoforu |
| Elektroenerģijas tarifs | pamata cena dienā, mēnesī vai gadā; reģistrētās izmaksas no enerģijas paneļa, pat dinamiskiem tarifiem |
| Prognoze | Paredzamās mēneša un gada izmaksas un paredzamais atlikušais budžets |
| Enerģijas plūsma | SankeyŠodienas un šī mēneša diagrammas kWh, izmaksas vai procenti |
| Aprīkojums | Nospiedamās ierīces, patēriņa daļas, pārklājuma koeficients un salīdzinājumi |
| Fotoelektriskie elementi | Saules enerģijas ražošana, tīkla pievade, pieejamais valsts regulētais tarifs un aplēstie ietaupījumi |
| Baterijas glabāšana | Uzlādes un izplūdes enerģija enerģijas plūsmā |
| Dashboard | Trīs neatkarīgas kartes, grafisko karšu redaktori, spilgti un tumši noformējumi, kompakts displejs viedtālruņos |
| Valodas | Automātiska valodu izvēle ar 42 valodu kodiem un neatkarīgu valūtu izvēli |

**Limiti:** Prognozes un aprīkojuma izmaksas ir aplēses. Ja trūkst statistikas vai tā ir pretrunīga, izmērītās aizstājējvērtības netiek ģenerētas. Nav pieejami aprīkojuma izmaksu aprēķini bateriju uzglabāšanai, tīkla ievadei, trūkstošiem izmaksu datiem vai nekonsekventai enerģijas bilancei.

<a name="installation"></a>

## Uzstādīšana

<a name="voraussetzungen"></a>

### Nosacījumi

- Home Assistant Ar iestatītu [Enerģijas dashboard](https://www.home-assistant.io/docs/energy/)
- Reģistrētās tīkla atsauces izmaksas izmaksu rādītājiem un prognozēm
- [Tirgus vieta](https://www.home-assistant.io/integrations/marketplace/) Ieteicamā uzstādīšana

E ir o pa s Stromkosten Manager uzskata, ka: **Paplašinājums** uzstādīts. Nav nepieciešami papildu palīgi vai iekārtas sadaļā “Ierīces un pakalpojumi”.

<a name="direkt-über-den-marktplatz"></a>

### Tieši caur tirgu

1. Atvēršana **Iestatījumi → Tirgus** Vai izmantojiet uzstādīšanas pogu iepriekš.
2. Meklēt **Stromkosten Manager**Atvērt hit un izvēlēties **Uzstādīšana**.
3. Atjaunināt pārlūku ar **Strg + F5** Pievienot vajadzīgās kārtis paneļam.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatīva: Pielāgota krātuve

Ja projekts neparādās meklēšanā, atvērt **Iestatījumi → Tirgus → Pievienošana caur saiti** un norāda: GitHubAdrese:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Uzaicināsim sevi GitHub- Konts. Izvēlieties tipu, ja nepieciešams **Dashboard** Tad instalējiet ierakstu.

<a name="manuell-ohne-marktplatz"></a>

### Rokasgrāmata bez tirgus

1. Ielādēt failu [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) lejā.
2. Saglabāt tos zem `/config/www/stromkosten-manager/stromkosten-manager.js`. Ja jums ir mape `www` Izveidots atkārtoti, sākt Home Assistant jauns.
3. Atvēršana **Iestatījumi → Dashboards →** un pievienojoties `/local/stromkosten-manager/stromkosten-manager.js` kā **JavaScriptModulis** papildus. Ja nepieciešams, aktivizējiet uzlaboto režīmu lietotāja profilā.
4. Atjaunināt pārlūku ar **Strg + F5**.

E ir o pa s JavaScript-Tam jābūt integrētam tikai vienu reizi. Neizmantojiet manuālo uzstādīšanu vienlaicīgi un vienu pārvalda caur tirgus.

## Dashboard

1. Atvērt paneļa un izvēlēties **Rediģēt → Pievienot karti**.
2. Izvēlieties vienu no trim kārtīm.
3. Iestatiet to kartes redaktorā un saglabājiet karti.

| Karte | Saturs |
| --- | --- |
| **Stromkosten Manager** | Elektroenerģijas izmaksas, budžeta luksofori, informācija par izmaksām, prognoze un ikmēneša pārskats |
| **Enerģijas plūsma mūsdienās** | Enerģijas plūsma pašreizējā dienā salīdzinājumā ar vakardienu |
| **Enerģijas plūsma – mēnesis** | Pašreizējā mēneša enerģijas plūsma salīdzinājumā ar iepriekšējo mēnesi |

<a name="einblicke"></a>

### Skati

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Karšu redaktorā, jūs noteikt ikmēneša atlaidi vai savu budžetu, bāzes cenu, tās periodu un valūtu. Elektroenerģijas izmaksas tiek pārņemtas no enerģijas paneļa. Budžeta luksofors ir zaļš zem 80 %, oranžs virs 80 % un sarkans, ja budžets tiek pārsniegts.

Salokāmās izmaksas prognoze tiek aktivizēta pēc noklusējuma. Tam nepieciešamas vismaz trīs pabeigtas dienas ar pilnām izmaksām par kārtējo mēnesi. Gada prognozei jābūt pieejamai arī nepieciešamajiem iepriekšējiem mēnešiem. Gada budžets atbilst divpadsmit kārtējiem mēneša budžetiem.

<a name="energiefluss"></a>

### Enerģijas plūsma

Abas energoplūsmas kartes parāda tīkla atsauces, saules enerģijas ražošanu, uzglabāšanu, tīkla padevi, patēriņu mājās un konfigurētas atsevišķas ierīces. Karšu redaktorā varat iestatīt nosaukumu, displeja režīmu, patēriņa salīdzinājumu un atsevišķu ierīču skaitu (1-24, standarts 8).

| Skats | Saturs |
| --- | --- |
| Enerģētika | Patēriņš kWh |
| Izmaksas | Tīkla iegādes izmaksas un prognozējamas aprīkojuma izmaksu aplēses |
| Procenti | Kopējā enerģijas bilances daļa |

Diagrammas plūsmu platums vienmēr atbilst enerģijas daudzumam kWh. Ierīces var noklikšķināt, lai parādītu papildu informāciju par patēriņu. Ja vienība ir klāt, sensora detaļas var arī atvērt.

Patēriņa salīdzinājumos izmanto tās pašas iepriekšējās dienas stundas vai tās pašas iepriekšējā mēneša aizpildītās kalendārās dienas. Lielākais izmērītais ierīces pieaugums ir no 25% un 0.2 kWh (diena) vai 1 kWh (mēnesis) izcelts. Iepriekšēja nulles patēriņa gadījumā absolūtā robežvērtība ir pietiekama.

<details>
<summary>Pēc izvēles YAMLPiemēri</summary>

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

Pamatcenas periods: `day`, `month` vai `year`. Budžeta veids: `payment` vai `budget`. Tukša valūtas norāde pārņem mājas palīga valūtu.

**Enerģijas plūsma mūsdienās**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Enerģijas plūsma – mēnesis**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Pieejamie režīmi: `energy`, `cost` kā arī `percent`. kur `title` Jūs varat iestatīt savu kartes nosaukumu.

Manuālai resursu pārvaldībai, virs YAML Pievienot esošo resursu sarakstu:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Ja tirgus iekārta ietver: YAMLTā vietā resursu pārvaldība izmanto resursu ierakstu, kas redzams instalācijas dialogā.

</details>

<a name="kostenberechnung"></a>

## Izmaksu aprēķināšana

| Piemērs | Summa |
| --- | ---: |
| Mēneša atlaide | 25,00 € |
| Pamata mēneša cena | 10,90 € |
| Patēriņa budžets | 14,10 € |
| Iepriekšējās patēriņa izmaksas | 0,84 € |
| Kopējās izmaksas | **11,74 €** |
| Atlikušais budžets | **13,26 €** |
| Budžeta izlietojums | 5,96 % |

Kopējās izmaksas rodas no tīkla pirkuma izmaksām plus bāzes cena mīnus pilnībā segtais valsts regulētais tarifs. Pamata cenu jau nedrīkst iekļaut reģistrētajās izmaksās. Dienas pamatcenas reizina ar faktiskajām kalendārajām dienām, gada pamata cenas dala ar divpadsmit.

<details>
<summary>Papildu norādījumi par aprēķiniem un datu kvalitāti</summary>

- Patēriņa budžets atbilst mēneša budžetam, no kura atskaitīta mēneša pamata cena. Pozitīva patēriņa budžeta gadījumā budžeta izmantošana attiecas uz neto tīkla iegādes izmaksām un ir norādīta vismaz kā nulle %.
- Prognozes balstās uz lineāru slēgtās dienas projekciju. Gada prognozē ņem vērā jau pabeigtos mēnešus. Vēsturiskās un nākotnes bāzes cenas ir balstītas uz pašreizējo konfigurāciju. Prognozes neaizstāj elektrības rēķinus.
- Saules enerģijas ietaupījums ir iegūts no saules enerģijas ražošanas, atņemot tīkla apgādi un vidējās tīkla iepirkuma izmaksas gadā. kWh aprēķināti. Priekšnoteikums ir pilnīga enerģētikas statistika, pozitīva piekļuve tīklam un nav konfigurēta akumulatora. To atkal neatskaita no kopējām izmaksām.
- Aprīkojuma izmaksas ir reģistrētās tīkla pirkuma izmaksas, izņemot bāzes cenu vai valsts regulēto tarifu. Patēriņa pieaugums neliecina par bojātu ierīci.
- Zināmos apakšbiržus neuzskaita divreiz. Mērījumu atšķirības un trūkstošās ierīces vērtības ir norādītas atsevišķi. Statistiskais vaicājums notiek aptuveni ik pēc piecām minūtēm. E ir o pa s RecorderDati var tikt aizkavēti.

</details>

<a name="sprachen-und-währungen"></a>

## Valodas un valūtas

Visas trīs kartes un karšu redaktori ievēro valodu Home AssistantTā atbalsta 42 valodu kodus, tostarp visas 24 ES oficiālās valodas.

<details>
<summary>Atbalstītās valodas</summary>

Albāņu, basku, baltkrievu, bosniešu, bulgāru, dāņu, holandiešu, angļu, igauņu, somu, franču, galisiešu, grieķu, īru, islandiešu, latviešu, lietuviešu, luksemburgiešu, maltiešu, maķedoniešu, norvēģu (Bokmål un Nynorsk), poļu, portugāļu, rumāņu, krievu, serbu (kriliķu un latīņu), slovāku, slovēņu, spāņu, čehu, turku, ukraiņu, ungāru un velsiešu valoda. Norvēģu valodas kods `no` Tas arī tiek atbalstīts.

</details>

Neatbalstītām valodām lieto angļu valodu. Izvēle valodas izvēlnē ir atkarīga no Home Assistant ab. Tulkojumu pilnīgums tiek pārbaudīts, bet ne visi ir korektori dzimtajā valodā.

Valūta ir atlasāma neatkarīgi no valodas, piemēram EUR, CHF, GBP, USD vai PLN. Izvēlētajai valūtai jāatbilst reģistrētajiem izmaksu datiem. Valūtas konvertēšana nenotiek.

<a name="fehlerbehebung"></a>

## Kļūdas korekcija

| Problēma | Šķīdums |
| --- | --- |
| Trūkst jaunu funkciju vai karšu | Pārbaudiet instalēto paplašinājumu un pārlūku ar **Strg + F5** Atjaunināt |
| Elektroenerģijas izmaksu nav | Pārbaudīt tīkla iegādes izmaksas enerģijas paneļa |
| Trūkst atsevišķu ierīču | Izveidot ierīces kā individuālu patērētāju enerģijas paneļa un pārbaudīt statistiku |
| Izmaksu prognozes nav | Pārbaudīt pilnus izmaksu datus par kārtējo mēnesi un valsts regulētos tarifus, ja piemērojams |
| Nav gada prognozes | Pārbaudiet nepieciešamos pilnus iepriekšējos mēnešus |

<a name="aktualisierungen-und-support"></a>

## Atjauninājumi un atbalsts

Atjauninājumi atrodami sadaļā **Iestatījumi → atjauninājumi**. Ar manuālu uzstādīšanu, jūs aizstāt JavaScript- Pati lieta.

- [Pašreizējā publikācija un lejupielāde](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Mainīt kursu](CHANGELOG.md)
- [Ziņot par kļūdām un ierosināt uzlabojumus](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licence

neatkarīgi izstrādājis [mirkohd1999](https://github.com/mirkohd1999) kur: JavaScript, SVG un Home Assistant. Kartes neprasa papildu karšu bibliotēkas vai mākoņpakalpojumus. Automatizēti loģikas un tulkošanas testi atbalsta attīstību.

Šis neatkarīgais kopienas projekts ir [MITLicence](LICENSE) un nav oficiāls Home Assistant.
