<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automaattinen käännös. Saksankielinen README on alkuperäinen. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Sähkösi kustannukset yhdellä silmäyksellä suoraan sisään Home Assistant.**

Pidä silmällä sähkönkulutusta ja budjettia, arvioi tulevia sähkökustannuksia ja visualisoi kotitaloutesi energiavirta.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Sisältö

- [Toiminnot](#funktionen)
- [Asennus](#installation)
- [Levy](#dashboard)
- [Kustannuslaskelma](#kostenberechnung)
- [Kielet ja valuutat](#sprachen-und-währungen)
- [Virheen korjaus](#fehlerbehebung)
- [Päivitykset ja tuki](#aktualisierungen-und-support)
- [Lupakirja](#lizenz)

<a name="funktionen"></a>

## Toiminnot

| Alue | Mahdollisuudet |
| --- | --- |
| Sähkökustannukset | Päivittäiset kustannukset, kokonaiskuukausikustannukset ja enintään 12 kuukautta käytettävissä olevat tilastot |
| Talousarvio | Kuukausialennus tai oma sähköbudjetti jäljellä olevalla määrällä ja budjetilla |
| Sähkötariffi | päivä-, kuukausi- tai vuosikohtainen perushinta; energiakojelautakustannukset, myös dynaamiset tariffit |
| Ennuste | Arvioidut kuukausi- ja vuosikustannukset sekä jäljellä oleva talousarvio |
| Energiavirta | SankeyKaaviot tämän päivän ja kuluvan kuukauden kWh, kustannukset tai prosenttiosuus |
| Laitteet | Klikkaavat laitteet, kulutusosuudet, kattavuusaste ja vertailut |
| Valovoltaiikka | Aurinkotuotanto, verkkosyöte, syöttötariffi ja arvioidut säästöt |
| Akun varastointi | Lataus- ja tyhjennysenergia energiavirrassa |
| Levy | Kolme erillistä korttia, grafiikkakorttieditorit, valoisat ja tummat mallit, kompakti näyttö älypuhelimissa |
| Kielet | Automaattinen kielivalinta, 42 kielikoodia ja riippumaton valuutan valinta |

**Raja-arvot:** Ennusteet ja laitekustannukset ovat arvioita. Jos tilastoja puuttuu tai ne ovat ristiriitaisia, ei synny korvaavia mitattuja arvoja. Laitteiden kustannusarvioita ei ole saatavilla akun varastoinnista, verkkoon syöttämisestä, puuttuvista kustannustiedoista tai epäjohdonmukaisesta energiataseesta.

<a name="installation"></a>

## Asennus

<a name="voraussetzungen"></a>

### Edellytykset

- Home Assistant Valmistettu [Energiapohja](https://www.home-assistant.io/docs/energy/)
- Tallennetut verkon viitekustannukset kustannusindikaattoreita ja ennusteita varten
- [Markkinat](https://www.home-assistant.io/integrations/marketplace/) Suositeltu asennus

• Stromkosten Manager katsotaan **Dashboard- laajennus** asennettu. Laitteita ja palveluja koskevia lisäpalveluja ei tarvita.

<a name="direkt-über-den-marktplatz"></a>

### Suoraan markkinoiden kautta

1. Avaaminen **Asetukset → Markkinapaikka** Tai käytä yllä olevaa asennuspainiketta.
2. Etsi **Stromkosten Manager**Avaa osuma ja valitse **Asennus**.
3. Päivitä selaimesi **Strg + F5** Lisää halutut kortit kojelautaan.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Vaihtoehto: Oma arkisto

Jos projekti ei näy haussa, avaa **Asetukset → Marketplace → Lisääminen linkillä** ja antavat seuraavat: GitHubOsoite:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Kutsu itse kun kutsut GitHub- Laske. Valitse tyyppi tarvittaessa **Levy** Asenna sitten merkintä.

<a name="manuell-ohne-marktplatz"></a>

### Manuaalinen ilman markkinapaikkaa

1. Lataa tiedosto [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Alas.
2. Tallenna ne alle `/config/www/stromkosten-manager/stromkosten-manager.js`. Jos sinulla on kansio `www` Luodaan uudelleen, aloitetaan Home Assistant Uusi.
3. Avaaminen **Asetukset → Dashboards →** ja liittyminen `/local/stromkosten-manager/stromkosten-manager.js` kuten **JavaScriptModuuli** Lisäksi. Tarvittaessa aktivoida kehittynyt tila käyttäjäprofiili.
4. Päivitä selaimesi **Strg + F5**.

• JavaScript- Tiedosto pitää integroida vain kerran. Älä käytä samanaikaisesti manuaalista asennusta ja markkinoiden kautta hallittua asennusta.

<a name="dashboard"></a>

## Levy

1. Avaa kojelauta ja valitse **Muokkaa → Lisää kartta**.
2. Valitse yksi kolmesta kortista.
3. Laita se kortin editoriin ja tallenna kortti.

| Kortti | Sisältö |
| --- | --- |
| **Stromkosten Manager** | Sähkökustannukset, budjettiliikennevalot, kustannustiedot, ennuste ja kuukausikatsaus |
| **Energiavirta** | Nykyisen päivän energiavirta verrattuna eiliseen |
| **Energiavirta - Kuukausi** | Kuukauden energiavirta edelliseen kuukauteen verrattuna |

<a name="einblicke"></a>

### Näkymät

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Korttieditorissa asetat kuukausialennuksen tai budjettisi, perushinnan, sen ajanjakson ja valuutan. Sähkökustannukset siirtyvät energiakojelautaan. Talousarvion liikennevalo on vihreä alle 80 prosenttia, oranssi yli 80 prosenttia ja punainen, jos talousarvio ylittyy.

Taitettava kustannusennuste aktivoituu oletusarvoisesti. Se vaatii vähintään kolme täyttä päivää täydet kustannustiedot kuluvasta kuukaudesta. Vuosittaista ennustetta varten on myös oltava käytettävissä tarvittavat aiemmat kuukaudet. Vuotuinen talousarvio vastaa kahtatoista nykyistä kuukausibudjettia.

<a name="energiefluss"></a>

### Energiavirta

Molemmissa energiavirtakartoissa näkyy ruudukon referenssi, aurinkotuotanto, varastointi, verkkosyöte, kotikulutus ja konfiguroidut yksittäiset laitteet. Karttaeditorissa voit asettaa otsikkoa, näyttötilaa, kulutusvertailua ja yksittäisten laitteiden määrää (1-24, standardi 8).

| Näytä | Sisältö |
| --- | --- |
| Energia | Kulutus kWh |
| Kustannukset | Verkkohankintakustannukset ja ennustettavat laitekustannusarviot |
| Prosenttiosuus | Osuus kokonaisenergiataseesta |

Kuvan virtojen leveys vastaa aina energian määrää kWh. Laitteet voidaan klikata näyttää lisää kulutustietoja. Jos yksikkö on läsnä, sensorin tiedot voidaan myös avata.

Kulutusvertailuissa on käytettävä samoja edellisen päivän tai edellisen kuukauden samoja täytettyjä kalenteripäiviä. Suurin mitattu laitteen lisäys on 25% ja 0,2 kWh (päivä) tai 1 kWh (kuukausi) korostettu. Edellisen nollakulutuksen osalta absoluuttinen raja-arvo on riittävä.

<details>
<summary>Valinnainen YAMLEsimerkkejä</summary>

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

Perushintajakso: `day`, `month` tai `year`Talousarvion tyyppi: `payment` tai `budget`. Tyhjä valuuttamerkintä ottaa haltuunsa kotiapulaisen valuutan.

**Energiavirta**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energiavirta - Kuukausi**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Tilat: `energy`, `cost` sekä `percent`. `title` Voit asettaa oman kortin nimi.

Manuaalinen resurssien hallinta, yli YAML Lisää nykyinen resurssiluettelo:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Jos kyseessä on markkinapaikkalaitos, joka käsittää YAMLResurssien hallinta käyttää sen sijaan asennusikkunassa näkyvää resurssimerkintää.

</details>

<a name="kostenberechnung"></a>

## Kustannuslaskelma

| Esimerkki | Määrä |
| --- | ---: |
| Kuukausialennus | 25,00 € |
| Kuukausittainen perushinta | 10,90 € |
| Kulutusbudjetti | 14,10 € |
| Aiemmat kulutuskustannukset | 0,84 € |
| Kokonaiskustannukset | **11,74 €** |
| Jäljellä oleva talousarvio | **13,26 €** |
| Talousarvion käyttö | 5,96 % |

Kokonaiskustannukset aiheutuvat verkon hankintakustannuksista ja perushinnasta, josta on vähennetty täysin katettu syöttötariffi. Perushintaa ei saa jo sisällyttää kirjattuihin kustannuksiin. Peruspäivähinnat kerrotaan todellisilla kalenteripäivillä, perusvuosihinnat jaetaan kahdellatoista.

<details>
<summary>Laskentaa ja tietojen laatua koskevat lisäohjeet</summary>

- Kulutusbudjetti vastaa kuukausibudjettia, josta vähennetään peruskuukausihinta. Jos kulutusbudjetti on positiivinen, talousarvion käyttö viittaa verkon nettohankintakustannuksiin, ja se määritellään vähintään nollaksi prosentiksi.
- Ennusteet perustuvat lineaarinen ennuste suljettu päivät. Vuotuisessa ennustuksessa on otettava huomioon nykyiset täytetyt kuukaudet. Historialliset ja tulevat perushinnat perustuvat nykytilanteeseen. Ennusteet eivät korvaa sähkölaskutusta.
- Aurinkosähkön säästöt saadaan aurinkoenergian tuotannosta miinus verkkosyötteen ja keskimääräiset verkkoostokustannukset vuodessa. kWh arvioitu. Edellytyksenä ovat täydelliset energiatilastot, positiivinen verkkoon pääsy ja ei konfiguroitua akkua. Sitä ei vähennetä uudelleen kokonaiskustannuksista.
- Laitekustannukset ovat arvioituja osuuksia verkon hankintakustannuksista ilman perushintaa tai syöttötariffia. Kulutuksen kasvu ei ole osoitus viallisesta laitteesta.
- Tunnettuja salakauppoja ei lasketa kahteen kertaan. Mittauserot ja puuttuvan laitteen arvot esitetään erikseen. Tilastokysely tehdään noin viiden minuutin välein. • RecorderTiedot saattavat viivästyä.

</details>

<a name="sprachen-und-währungen"></a>

## Kielet ja valuutat

Kaikki kolme korttia ja kortin toimittajat noudattavat kieltä Home AssistantSe tukee 42 kielikoodia, mukaan lukien kaikki EU:n 24 virallista kieltä.

<details>
<summary>Tuetut kielet</summary>

Albanian, Baskimaan, Valko-Venäjän, Bosnian, Bulgarian, Tanskan, Alankomaiden, Englannin, Viron, Suomen, Ranskan, Galician, Kreikan, Irlannin, Islannin, Italian, Latvian, Liettuan, Luxemburgin, Maltan, Makedonian, Norjan (Bokmål ja Nynorsk), Puolan, Portugalin, Romanian, Venäjän, Serbian (Cyrillic ja latina), Slovakian, Slovenian, Espanjan, Tšekin, Turkin, Ukrainan, Unkarin ja Walesin. Norjan kielikoodi `no` Sitä tuetaan myös.

</details>

Tuettomille kielille käytetään englantia. Kielivalikon valinta riippuu Home Assistant Ab. Käännökset tarkastetaan täydellisyyden, mutta kaikki eivät ole oikoluku äidinkielellä.

Valuutta on valittavissa riippumatta kielestä, esimerkiksi EUR, CHF, GBP, USD tai PLN. Valitun valuutan on vastattava kirjattuja kustannustietoja. Valuutan muuntamista ei tapahdu.

<a name="fehlerbehebung"></a>

## Virheen korjaus

| Ongelma | Liuos |
| --- | --- |
| Uudet toiminnot tai kortit puuttuvat | Tarkista asennettu laajennus ja selain **Strg + F5** Päivitä |
| Ei sähkökustannuksia | Tarkista verkon ostokustannukset energia kojelauta |
| Yksittäiset laitteet puuttuvat | Laitteiden käyttöönotto yksittäisinä kuluttajina energiakojelautaan ja tarkista tilastot |
| Ei kustannusennusteita | Tarkista kuluvan kuukauden täydelliset kustannustiedot ja syöttötariffit tarvittaessa |
| Ei vuosiennustetta | Tarkista vaaditut täydelliset edelliset kuukaudet |

<a name="aktualisierungen-und-support"></a>

## Päivitykset ja tuki

Päivitykset löytyvät kohdasta **Asetukset → Päivitykset**. Kun manuaalinen asennus, voit korvata JavaScript- Itse tiedosto.

- [Nykyinen julkaisu ja lataukset](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Muuta kurssia](CHANGELOG.md)
- [Ilmoita virheistä ja ehdota parannuksia](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Lupakirja

itsenäisesti kehittänyt [mirkohd1999](https://github.com/mirkohd1999) kun JavaScript, SVG ja Home Assistant. Kortit eivät vaadi ylimääräisiä korttikirjastoja tai pilvipalveluja. Automatisoitu logiikka ja käännös testit tukevat kehitystä.

Tämä riippumaton yhteisön hanke on [MITLupakirja](LICENSE) ja ei ole virallinen tuote Home Assistant.
