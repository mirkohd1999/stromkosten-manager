<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automaattõlge. Saksakeelne README on algtekst. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Teie elektrikulud on lühidalt - otse teie Home Assistant.**

Jälgi oma energiatarbimist ja eelarvet, hinda tulevasi elektrikulusid ja visualiseeri oma majapidamise energiavoogu.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Sisu

- [Funktsioonid](#funktionen)
- [Paigaldamine](#installation)
- [Dashboard](#dashboard)
- [Kulude arvutamine](#kostenberechnung)
- [Keeled ja vääringud](#sprachen-und-währungen)
- [Vigade parandamine](#fehlerbehebung)
- [Uuendused ja tugi](#aktualisierungen-und-support)
- [Litsentsi](#lizenz)

<a name="funktionen"></a>

## Funktsioonid

| Area | Võimalused |
| --- | --- |
| Elektrikulud | Päevakulud, igakuised kogukulud ja kuni 12 kuud olemasoleva statistikaga |
| Eelarve | Igakuine allahindlus või oma elektrieelarve koos ülejäänud summa ja eelarve valgusfooriga |
| Elektritariif | baashind päeva, kuu või aasta kohta; energia armatuurlaua registreeritud kulud, isegi dünaamiliste tariifide puhul |
| Prognoos | Hinnangulised kuu- ja aastakulud ning eeldatav jääkeelarve |
| Energiavoog | SankeyTänase ja jooksva kuu graafikud kWh, kulu või protsent |
| Seadmed | Klikitavad seadmed, tarbimisosad, katvusmäär ja võrdlused |
| Fotogalvaanika | Päikeseenergia tootmine, võrguga varustamine, kättesaadav soodustariif ja hinnanguline kokkuhoid |
| Akuhoidla | Laadimis- ja tühjendusenergia energiavoos |
| Dashboard | Kolm iseseisvat kaarti, graafilise kaardi toimetajad, helge ja tume kujundus, kompaktne ekraan nutitelefonides |
| Keeled | Automaatne keelevalik 42 keelekoodiga ja sõltumatu valuutavalik |

**Piirangud:** Prognoosid ja seadmete kulud on hinnangulised. Kui statistika puudub või on vastuoluline, ei teki asendusmõõdetud väärtusi. Seadmete maksumuse hinnangud ei ole kättesaadavad akude salvestamise, võrgu sisselülitamise, puuduvate kuluandmete või ebajärjekindla energiabilansi kohta.

<a name="installation"></a>

## Paigaldamine

<a name="voraussetzungen"></a>

### Tingimused

- Home Assistant Seadistatud [Energia juhtpaneel](https://www.home-assistant.io/docs/energy/)
- Kulunäitajate ja -prognooside registreeritud võrgu võrdluskulud
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) Soovitatava paigalduse jaoks

Theo Stromkosten Manager loetakse: **Dashboardi laiendus** paigaldatud. Täiendavaid abistajaid ega "Seadmete ja teenuste" alla kuuluvaid vahendeid ei ole vaja.

<a name="direkt-über-den-marktplatz"></a>

### Otse turuplatsi kaudu

1. Avamine **Seadistused → Turuplats** Või kasutage ülaltoodud paigaldusnuppu.
2. Otsi **Stromkosten Manager**Ava tabamus ja vali **Paigaldamine**.
3. Uuenda brauserit **Strg + F5** Lisage soovitud kaardid armatuurlauale.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatiiv: kohandatud hoidla

Kui projekt ei ilmu otsingusse, avage **Seadistused → Turuplats → Lisamine lingi kaudu** ja esitada järgmine teave: GitHubAadress:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Kutsu ennast, kui sind kutsutakse GitHub- Konto. Vajadusel vali tüüp **Dashboard** Seejärel paigalda kirje.

<a name="manuell-ohne-marktplatz"></a>

### Käsiraamat ilma turuplatsita

1. Faili laadimine [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) alla.
2. Päästa nad alt `/config/www/stromkosten-manager/stromkosten-manager.js`Kui teil on kaust `www` Taasloodud, alusta Home Assistant uus.
3. Avamine **Seadistused → Armatuurlauad → Ressursid** ühinen `/local/stromkosten-manager/stromkosten-manager.js` nagu **JavaScriptMoodul** lisaks. Vajadusel aktiveerige täiustatud režiim kasutajaprofiilis.
4. Uuenda brauserit **Strg + F5**.

Theo JavaScriptFaili peab ühe korra integreerima. Ärge kasutage samaaegselt manuaalset paigaldust ja seda, mida hallatakse turuplatsi kaudu.

## Dashboard

1. Ava armatuurlaud ja vali **Muuda → Lisa kaart**.
2. Vali üks kolmest kaardist.
3. Pane see kaardiredaktorisse ja salvesta kaart.

| Cardi | Sisu |
| --- | --- |
| **Stromkosten Manager** | Elektrikulud, eelarve valgusfoorid, kulude üksikasjad, prognoos ja igakuine ülevaade |
| **Energiavoog – täna** | Praeguse päeva energiavoog võrreldes eilsega |
| **Energiavoog – kuu** | Jooksva kuu energiavoog võrreldes eelmise kuuga |

<a name="einblicke"></a>

### Vaatamisi

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Kaardiredaktoris määrate igakuise allahindluse või oma eelarve, baashinna, selle perioodi ja valuuta. Elektrikulud võetakse üle energia armatuurlaualt. Eelarve valgusfoor on roheline alla 80%, oranž üle 80% ja punane, kui eelarve on ületatud.

Kokkupandav kuluprognoos aktiveeritakse vaikimisi. See nõuab vähemalt kolme täispäeva koos jooksva kuu täielike kuluandmetega. Aastaprognoosi jaoks peavad olema kättesaadavad ka vajalikud eelnevad kuud. Aastaeelarve vastab kaheteistkümnele jooksvale kuueelarvele.

<a name="energiefluss"></a>

### Energiavoog

Mõlemad energiavoogude kaardid näitavad võrgu viidet, päikeseenergia tootmist, salvestamist, võrgusööta, kodu tarbimist ja konfigureeritud individuaalseid seadmeid. Kaardiredaktoris saab määrata pealkirja, kuvarežiimi, tarbimisvõrdluse ja üksikute seadmete arvu (1-24, standard 8).

| Vaade | Sisu |
| --- | --- |
| Energia | Tarbimine kWh |
| Kulud | Võrgu ostukulud ja prognoositavad seadmete kulud |
| Protsent | Kogu energiabilansi osakaal |

Diagrammi voolude laius vastab alati energia hulgale, mis on kWhSeadmetele saab klõpsata, et kuvada täiendavaid tarbimisandmeid. Kui üksus on olemas, saab avada ka anduri üksikasjad.

Tarbimise võrdlemisel kasutatakse eelmise päeva samu täitunud tunde või eelmise kuu samu täitunud kalendripäevasid. Suurim mõõdetud seadme tõus on 25% ja 0,2 kWh (päev) või 1 kWh (kuu) esile tõstetud. Eelneva nulltarbimise korral piisab absoluutsest künnisest.

<details>
<summary>Valikuline YAMLNäiteid</summary>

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

Põhihinnaperiood: `day`, `month` või `year`. Eelarve liik: `payment` või `budget`Tühi valuuta tähis võtab üle koduabilise valuuta.

**Energiavoog – täna**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energiavoog – kuu**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Kasutatavad režiimid: `energy`, `cost` ja `percent`. `title` Saate määrata oma kaardi tiitli.

Käsitsi ressursihalduseks üle YAML Lisab olemasoleva ressursside nimekirja:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Kui tegemist on rajatisega, mille YAMLRessursihaldus kasutab selle asemel ressursikirjet, mida näidatakse paigaldusdialoogis.

</details>

<a name="kostenberechnung"></a>

## Kulude arvutamine

| Näide | Summa |
| --- | ---: |
| Igakuine allahindlus | 25,00 € |
| Kuu põhihind | 10,90 € |
| Tarbimiseelarve | 14,10 € |
| Varasemad tarbimiskulud | 0,84 € |
| Kogukulud | **11,74 €** |
| Ülejäänud eelarve | **13,26 €** |
| Eelarve kasutamine | 5,96 % |

Kogukulud tulenevad võrgu ostukuludest pluss baashind miinus täielikult kaetud soodustariif. Baashinda ei tohi juba kirjendatud kuludesse lisada. Baashinnad korrutatakse tegelike kalendripäevadega, aastased baashinnad jagatakse kaheteistkümnega.

<details>
<summary>Täiendavad arvutusjuhised ja andmete kvaliteet</summary>

- Tarbimiseelarve vastab kuueelarvele, millest on maha arvatud kuu baashind. Positiivse tarbimiseelarve puhul viitab eelarve kasutamine võrgu ostu netokuludele ja on vähemalt null protsenti.
- Prognoosid põhinevad suletud päevade lineaarsel prognoosil. Aastaprognoosis võetakse arvesse olemasolevaid lõppenud kuid. Varasemad ja tulevased baashinnad põhinevad praegusel konfiguratsioonil. Prognoosid ei asenda elektriarveid.
- Päikeseenergia sääst tuleneb päikeseenergia tootmisest, millest on maha arvatud võrgutoide ja keskmised võrguostukulud aastas. kWh hinnanguliselt. Eeltingimuseks on täielik energiastatistika, positiivne toiteallikas ja konfigureeritud aku puudumine. Seda ei arvata uuesti kogukuludest maha.
- Seadmekulud on registreeritud võrgu ostukulude hinnangulised osad, välja arvatud baashind või soodustariif. Tarbimise suurenemine ei ole tõend defektse seadme kohta.
- Teadaolevaid alamloendeid ei arvestata kaks korda. Mõõtmiserinevused ja puuduvad seadme väärtused esitatakse eraldi. Statistiline päring toimub umbes iga viie minuti järel. Theo RecorderAndmed võivad hilineda.

</details>

<a name="sprachen-und-währungen"></a>

## Keeled ja vääringud

Kõik kolm kaarti ja kaardiredaktorid järgivad Home AssistantSee toetab 42 keelekoodi, sealhulgas kõiki 24 ELi ametlikku keelt.

<details>
<summary>Toetatud keeled</summary>

albaania, baski, valgevene, bosnia, bulgaaria, taani, hollandi, inglise, eesti, soome, prantsuse, galiitsia, kreeka, iiri, islandi, itaalia, läti, leedu, letseburgi, malta, makedoonia, norra (Bokmål ja Nynorsk), poola, portugali, rumeenia, vene, serbia (kirillitsa ja ladina), slovaki, sloveeni, hispaania, tšehhi, türgi, ukraina, ungari ja kõmri. Norra keele kood `no` Samuti toetatakse seda.

</details>

Toetamata keelte puhul kasutatakse inglise keelt. Keelemenüü valik sõltub Home Assistant ab. Tõlgete täielikkust kontrollitakse, kuid mitte kõik ei ole emakeeles korrektuuritud.

Valuuta on võimalik valida sõltumata keelest, näiteks EUR, CHF, GBP, USD või PLNValitud valuuta peab vastama salvestatud kuluandmetele. Valuuta konverteerimist ei toimu.

<a name="fehlerbehebung"></a>

## Vigade parandamine

| Probleem | Lahendus |
| --- | --- |
| Uued funktsioonid või kaardid puuduvad | Kontrolli installitud laiendust ja brauserit **Strg + F5** Uuenda |
| Elektrikulud puuduvad | Kontrollige võrgu ostukulusid energia armatuurlaual |
| Puuduvad üksikud seadmed | Seadke seadmed üksiktarbijatena energia armatuurlauale ja kontrollige statistikat |
| Kuluprognoos puudub | Kontrollige jooksva kuu täiskulude andmeid ja vajaduse korral soodustariife |
| Aastaprognoosi ei ole | Kontrollige, millised on vajalikud eelmised kuud |

<a name="aktualisierungen-und-support"></a>

## Uuendused ja tugi

Uuendused leiab siit **Seadistused → Uuendused**Käsitsi paigaldamisega asendate JavaScript- Toimi ise.

- [Praegune avaldamine ja allalaadimine](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Muuda kurssi](CHANGELOG.md)
- [Vigadest teatamine ja parandusettepanekute tegemine](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Litsentsi

iseseisvalt välja töötatud [mirkohd1999](https://github.com/mirkohd1999) koos JavaScript, SVG ja liideseid Home AssistantKaardid ei vaja täiendavaid kaardikogusid ega pilveteenuseid. Automatiseeritud loogika- ja tõlketestid toetavad arengut.

Iseseisva kogukonna projekt on [MITLitsentsi](LICENSE) ja ei ole ametlik toode Home Assistant.
