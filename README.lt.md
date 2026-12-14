<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatinis vertimas. Vokiečių kalbos README yra originalas. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Jūsų elektros kaina iš pirmo žvilgsnio - tiesiogiai Home Assistant.**

Stebėkite savo energijos suvartojimą ir biudžetą, apskaičiuokite būsimas elektros energijos sąnaudas ir įsivaizduokite namų ūkio energijos srautą.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Kiekis

- [Funkcijos](#funktionen)
- [Montavimas](#installation)
- [Dashboard](#dashboard)
- [Išlaidų apskaičiavimas](#kostenberechnung)
- [Kalbos ir kalbos](#sprachen-und-währungen)
- [Klaidų ištaisymas](#fehlerbehebung)
- [Atnaujinimai ir parama](#aktualisierungen-und-support)
- [Licencija](#lizenz)

<a name="funktionen"></a>

## Funkcijos

| Zona | Galimybės |
| --- | --- |
| Elektros energijos sąnaudos | Dienos išlaidos, bendros mėnesio išlaidos ir iki 12 mėnesių, turint turimus statistinius duomenis |
| Biudžetas | Mėnesinė nuolaida arba nuosavas elektros energijos biudžetas su likutine suma ir biudžeto apšvietimas |
| Elektros energijos tarifas | bazinė kaina per dieną, mėnesį ar metus; užregistruotos išlaidos iš energijos prietaisų skydo, net dinaminių tarifų |
| Prognozė | Numatomos mėnesio ir metinės išlaidos ir numatomas likutinis biudžetas |
| Energijos srautas | SankeyGrafikai šiandien ir dabartinio mėnesio kWh, sąnaudos arba procentinė dalis |
| Įranga | Lankstūs prietaisai, vartojimo dalys, aprėpties lygis ir palyginimai |
| Fototechnika | Saulės energijos gamyba, elektros energijos tiekimas, turimas tarifas ir apskaičiuotos sutaupytos energijos kiekis |
| Baterijos laikymas | Įkrovimo ir išleidimo energija energijos sraute |
| Dashboard | Trys nepriklausomos kortos, grafinių kortelių redaktoriai, šviesios ir tamsios konstrukcijos, kompaktiškas ekranas išmaniuosiuose telefonuose |
| Kalbos | Automatinis kalbų pasirinkimas su 42 kalbų kodais ir nepriklausoma valiutų atranka |

**Ribos:** Prognozės ir išlaidos įrangai yra sąmatos. Jei trūksta statistinių duomenų arba jie prieštaringi, negaunama jokių pakaitinių išmatuotų verčių. Įrangos sąnaudų akumuliatoriams laikyti, tinklo įkrovimui, trūkstamiems sąnaudų duomenims arba nenuosekliam energijos balansui apskaičiuoti sąmatos nėra.

<a name="installation"></a>

## Montavimas

<a name="voraussetzungen"></a>

### Sąlygos

- Home Assistant Įrengtos [Energijos prietaisų skydelis](https://www.home-assistant.io/docs/energy/)
- Į apskaitą įtrauktos tinklo orientacinės sąnaudų rodiklių ir prognozių išlaidos
- [Ženklinimo vieta](https://www.home-assistant.io/integrations/marketplace/) Rekomenduojamam įrengimui

4. 4 skyrių). Stromkosten Manager laikomi: **Dashboard plėtinys** įdiegta. Jokių papildomų pagalbininkų ar įrenginio pagal "Įrenginiai ir paslaugos" nereikia.

<a name="direkt-über-den-marktplatz"></a>

### Tiesiogiai per rinką

1. Atidaryti **Nustatymai → Žymėjimo vieta** Arba naudoti montavimo mygtuką aukščiau.
2. Ieškoti **Stromkosten Manager**Atverti atitikmenį ir pasirinkti **Montavimas**.
3. Atnaujinti naršyklę su **Strg + F5** Pridėti norimas kortas į prietaisų skydelį.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatyvus: Pasirinktinė saugykla

Jei projektas nerodomas paieškos metu, atverti **Nustatymai → Marketplace → Pridėjimas per nuorodą** ir pateikti: GitHubAdresas:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Pakvieskite save, kai pašauktas GitHub- Sąskaita. Jei reikia, pasirinkite tipą **Dashboard** Tada įdiekite įrašą.

<a name="manuell-ohne-marktplatz"></a>

### Rankinis be rinkos

1. Įkelti failą [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Žemyn.
2. Išsaugoti juos pagal `/config/www/stromkosten-manager/stromkosten-manager.js`. Jei turite aplanką `www` Iš naujo sukurta, pradėti Home Assistant nauja.
3. Atidaryti **Nustatymai → Dashboars → ← → Ištekliai** ir prisijungti `/local/stromkosten-manager/stromkosten-manager.js` kaip **JavaScriptModulis** taip pat. Jei būtina, suaktyvinkite išplėstą režimą vartotojo profilyje.
4. Atnaujinti naršyklę su **Strg + F5**.

4. 4 skyrių). JavaScript- Failą reikia integruoti tik vieną kartą. Nenaudokite vienu metu rankinio įrengimo ir valdyti per rinką.

## Dashboard

1. Atverti prietaisų skydelį ir pasirinkti **Keisti → Pridėti žemėlapį**.
2. Pasirinkite vieną iš trijų kortelių.
3. Nustatyti jį kortelės redaktoriuje ir išsaugoti kortelę.

| Kortelė | Kiekis |
| --- | --- |
| **Stromkosten Manager** | Elektros energijos sąnaudos, biudžeto šviesoforai, sąnaudų duomenys, prognozė ir mėnesio apžvalga |
| **Energijos srautas - šiandien** | Energijos srautas dabartinės dienos, palyginti su vakar |
| **Energijos srautas - mėnuo** | Dabartinio mėnesio energijos srautas, palyginti su ankstesniu mėnesiu |

<a name="einblicke"></a>

### Peržiūros

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Kortelės redaktoriuje Jūs nustatysite mėnesinę nuolaidą arba savo biudžetą, bazinę kainą, jos trukmę ir valiutą. Elektros sąnaudos perimamos iš energijos prietaisų skydo. Biudžeto šviesoforai yra žali mažiau nei 80%, oranžiniai didesni nei 80% ir raudoni, jei biudžetas viršijamas.

Pagal nutylėjimą įsigalioja atperkamų lėšų prognozė. Tam reikia ne mažiau kaip trijų dienų su išsamiais einamojo mėnesio išlaidų duomenimis. Metinėje prognozėje taip pat turi būti pateikti būtini ankstesni mėnesiai. Metinis biudžetas atitinka dvylika dabartinių mėnesinių biudžetų.

<a name="energiefluss"></a>

### Energijos srautas

Abu energijos srautų žemėlapiai rodo tinklelio nuorodą, saulės energijos gamybą, laikymą, tinklo tiekimą, namų suvartojimą ir sukonfigūruotus atskirus prietaisus. Žemėlapio redaktoriuje galite nustatyti pavadinimą, ekrano veikseną, vartojimo palyginimą ir atskirų įrenginių skaičių (1-24, 8 standartas).

| Rodymas | Kiekis |
| --- | --- |
| Energetika | Suvartojimas kWh |
| Išlaidos | Tinklo pirkimo išlaidos ir numatomos įrangos sąnaudos |
| Procentinė dalis | Viso energijos balanso dalis |

Diagramos srauto plotis visada atitinka energijos kiekį kWh. Įrenginiai gali būti paspaustas, kad būtų rodomas daugiau vartojimo detales. Jei subjektas yra, jutiklio duomenis taip pat galima atidaryti.

Lyginant vartojimą naudojamos tos pačios praėjusios dienos valandos arba tos pačios ankstesnio mėnesio valandos. Didžiausias matuojamas įrenginio padidėjimas yra nuo 25% ir 0,2 kWh (dieną) arba 1 kWh (mėnuo) pabrėžė. Iš anksto nulinio suvartojimo pakanka absoliučios ribos.

<details>
<summary>Neprivaloma YAMLPavyzdžiai</summary>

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

Bazinės kainos laikotarpis: `day`, `month` arba `year`. Biudžeto rūšis: `payment` arba `budget`. Tuščia valiuta nuoroda perima namų asistentas valiuta.

**Energijos srautas - šiandien**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energijos srautas - mėnuo**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Būdai galimi: `energy`, `cost` ir `percent`. Su `title` Galite nustatyti savo kortelės pavadinimą.

Dėl rankinio išteklių valdymo, daugiau YAML Pridėti esamą išteklių sąrašą į:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

kai rinkoje yra įrenginys, YAMLIšteklių valdymas vietoj to naudoja resursų įrašą rodomą diegimo dialoge.

</details>

<a name="kostenberechnung"></a>

## Išlaidų apskaičiavimas

| Pavyzdys | Suma |
| --- | ---: |
| Mėnesinė nuolaida | 25,00 € |
| Bazinė mėnesio kaina | 10,90 € |
| Vartojimo biudžetas | 14,10 € |
| Ankstesnio vartojimo sąnaudos | 0,84 € |
| Iš viso išlaidų | **11,74 €** |
| Likęs biudžetas | **13,26 €** |
| Biudžeto panaudojimas | 5,96 % |

Bendros išlaidos atsiranda dėl tinklo pirkimo išlaidų pridėjus bazinę kainą, atėmus visiškai padengiamą elektros energijos tiekimo tarifą. Bazinė kaina negali būti įtraukta į užregistruotas išlaidas. Bazinės dienos kainos dauginamos iš faktinių kalendorinių dienų, bazinės metinės kainos dalijamos iš dvylikos.

<details>
<summary>Papildomos skaičiavimo ir duomenų kokybės gairės</summary>

- Vartojimo biudžetas atitinka mėnesinį biudžetą, atėmus bazinę mėnesio kainą. Jei vartojimo biudžetas teigiamas, biudžeto panaudojimas yra susijęs su grynosiomis tinklo pirkimo sąnaudomis ir yra nurodytas bent nuliniu procentu.
- Prognozės pagrįstos linijine uždarų dienų projekcija. Metinėje prognozėje atsižvelgiama į esamus užbaigtus mėnesius. Istorinės ir būsimos bazinės kainos grindžiamos dabartine konfigūracija. Prognozės nepakeičia elektros sąskaitų.
- Sutaupyta saulės energija gaunama iš saulės energijos gamybos, atėmus tinklo tiekimą ir vidutines tinklo pirkimo sąnaudas per metus. kWh apskaičiuotas. Būtina sąlyga - išsami energijos statistika, teigiamas energijos tiekimas ir ne sukonfigūruota baterija. Iš bendrų išlaidų jis dar kartą neatskaitomas.
- Įrangos sąnaudos - tai apskaičiuotos užregistruotų tinklo pirkimo išlaidų dalys, išskyrus bazinę kainą arba supirkimo kainą. Vartojimo padidėjimas nėra netinkamo prietaiso įrodymas.
- Žinomi subcounters skaičiuojami ne du kartus. Matavimo skirtumai ir trūkstamos prietaiso vertės nurodomos atskirai. Statistinė užklausa vyksta maždaug kas penkias minutes. 4. 4 skyrių). RecorderDuomenys gali būti atidėti.

</details>

<a name="sprachen-und-währungen"></a>

## Kalbos ir kalbos

Visos trys kortelės ir kortelių redaktoriai sekti kalba Home AssistantJi palaiko 42 kalbų kodus, įskaitant visas 24 oficialias ES kalbas.

<details>
<summary>Palaikomos kalbos</summary>

albanų, baskų, baltarusių, bosnių, bulgarų, danų, olandų, anglų, estų, suomių, prancūzų, galisų, graikų, airių, islandų, italų, latvių, lietuvių, Liuksemburgo, maltiečių, makedonų, norvegų (Bokmål ir Nynorsk), lenkų, portugalų, rumunų, rusų, serbų (Kirilica ir lotynų), slovakų, slovėnų, ispanų, čekų, turkų, ukrainiečių, vengrų ir valų. Norvegijos kalbos kodas `no` Ji taip pat remiama.

</details>

Nepalaikomoms kalboms naudojama anglų kalba. Kalbos meniu pasirinkimas priklauso nuo Home Assistant ab. Vertimai yra tikrinami dėl išsamumo, bet ne visi perskaitomi gimtąja kalba.

Valiuta pasirenkama nepriklausomai nuo kalbos, pavyzdžiui EUR, CHF, GBP, USD arba PLN. Pasirinkta valiuta turi atitikti įrašytus išlaidų duomenis. Valiuta nekonvertuojama.

<a name="fehlerbehebung"></a>

## Klaidų ištaisymas

| Problema | Tirpalas |
| --- | --- |
| Trūksta naujų funkcijų ar kortelių | Pažymėti įdiegtą plėtinį ir naršyklę **Strg + F5** Atnaujinti |
| Elektros energijos sąnaudos nėra | Patikrinti tinklo pirkimo išlaidas energijos prietaisų skydelyje |
| Trūksta atskirų prietaisų | Įrenginių, kaip atskirų vartotojų, nustatymas energijos prietaisų skydelyje ir statistinių duomenų tikrinimas |
| Nenumatyta jokių išlaidų | Patikrinti visus einamojo mėnesio išlaidų duomenis ir, jei taikoma, tarifų įvedimą |
| Metinės prognozės nėra | Pasitikrinkite, ar visa reikalinga informacija buvo pateikta ankstesniais mėnesiais |

<a name="aktualisierungen-und-support"></a>

## Atnaujinimai ir parama

Atnaujinimus galima rasti **Nustatymai → Atnaujinimai**. Su rankiniu įdiegimu, jūs pakeisti JavaScript- Pats susirašinėk.

- [Dabartinis skelbimas ir parsisiuntimas](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Keisti kursą](CHANGELOG.md)
- [Pranešti apie klaidas ir pasiūlyti patobulinimus](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licencija

savarankiškai sukūrė [mirkohd1999](https://github.com/mirkohd1999) su JavaScript, SVG ir sąsajos Home Assistant. Kortelės nereikalauja papildomų kortelių bibliotekų ar debesijos paslaugų. Automatinis logikos ir vertimo testai remti plėtrą.

Šis nepriklausomas bendruomenės projektas yra po [MITLicencija](LICENSE) ir nėra oficialus produktas Home Assistant.
