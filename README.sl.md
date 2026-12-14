<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Samodejni prevod. Nemški README je izvirnik. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Vaša elektrika stane na kratko – neposredno v Home Assistant.**

Bodite pozorni na porabo energije in proračun, ocenite prihodnje stroške električne energije in vizualizirajte pretok energije vašega gospodinjstva.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Vsebina

- [Funkcije](#funktionen)
- [Namestitev](#installation)
- [Plošča](#dashboard)
- [Izračun stroškov](#kostenberechnung)
- [Jeziki in valute](#sprachen-und-währungen)
- [Popravek napake](#fehlerbehebung)
- [Posodobitve in podpora](#aktualisierungen-und-support)
- [Licenca](#lizenz)

<a name="funktionen"></a>

## Funkcije

| Območje | Priložnosti |
| --- | --- |
| Stroški električne energije | Dnevni stroški, skupni mesečni stroški in do 12 mesecev z razpoložljivimi statističnimi podatki |
| Proračun | Mesečni popust ali lastni proračun za elektriko s preostalim zneskom in proračunskim semaforjem |
| Cena električne energije | osnovna cena na dan, mesec ali leto; zabeleženi stroški iz energetske armature, tudi za dinamične tarife |
| Napoved | Ocenjeni mesečni in letni stroški ter pričakovani preostali proračun |
| Pretok energije | SankeyGrafi za danes in tekoči mesec v kWh, stroški ali odstotek |
| Oprema | Klikljive naprave, deleži potrošnje, stopnja pokritosti in primerjave |
| Fotovoltaika | Proizvodnja sončne energije, dovajanje v omrežje, razpoložljive tarife za dovajanje toka in ocenjeni prihranki |
| Shranjevanje baterij | Polnjenje in praznjenje energije v energetskem toku |
| Plošča | Tri samostojne kartice, grafični urejevalniki kartic, svetli in temni modeli, kompakten prikaz na pametnih telefonih |
| Jeziki | Samodejna izbira jezika z 42 jezikovnimi kodami in neodvisno izbiro valute |

**Meje:** Napovedi in stroški opreme so ocene. Če statistika manjka ali si nasprotuje, se ne ustvarijo nadomestne izmerjene vrednosti. Ocene stroškov opreme niso na voljo za shranjevanje baterij, dovajanje v omrežje, manjkajoče podatke o stroških ali nedosledno energetsko bilanco.

<a name="installation"></a>

## Namestitev

<a name="voraussetzungen"></a>

### Pogoji

- Home Assistant Z nastavitvami [Energetska armatura](https://www.home-assistant.io/docs/energy/)
- Zabeleženi referenčni stroški omrežja za kazalnike stroškov in napovedi
- [Tržno območje](https://www.home-assistant.io/integrations/marketplace/) Za priporočeno namestitev

– Stromkosten Manager se štejejo za: **Razširitev armature** nameščen. Dodatnih pomočnikov ali objekta pod ‚Naprave in storitve‘ ni treba.

<a name="direkt-über-den-marktplatz"></a>

### Neposredno prek trga

1. Odpiranje **Nastavitve → Tržno mesto** Ali pa uporabite zgornji gumb za namestitev.
2. Išči **Stromkosten Manager**Odpri zadetek in izberi **Namestitev**.
3. Posodobi brskalnik z **Strg + F5** Dodaj želene karte na armaturno ploščo.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativna: Lastno skladišče

Če se projekt v iskanju ne pojavi, odpri **Nastavitve → Tržno mesto → Dodajanje preko povezave** in navedite naslednje GitHubNaslov:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Povabi se, ko te kličejo GitHub-Račun. Po potrebi izberite vrsto **Plošča** Potem namestite vnos.

<a name="manuell-ohne-marktplatz"></a>

### Ročno brez trga

1. Naloži datoteko [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Dol.
2. Shrani jih pod `/config/www/stromkosten-manager/stromkosten-manager.js`. Če imate mapo `www` Ponovno ustvarjeno, zaženi Home Assistant nov.
3. Odpiranje **Nastavitve → armature →** in se pridružiti `/local/stromkosten-manager/stromkosten-manager.js` kot **JavaScriptModul** Poleg tega. Po potrebi aktivirajte napredni način v uporabniškem profilu.
4. Posodobi brskalnik z **Strg + F5**.

– JavaScript-Datoteka mora biti vključena samo enkrat. Ne uporabljajte hkrati ročne namestitve in eno upravlja skozi trg.

<a name="dashboard"></a>

## Plošča

1. Odprite armaturno ploščo in izberite **Uredi → Dodaj zemljevid**.
2. Izberite eno od treh kart.
3. Nastavite ga v urejevalniku kartic in shranite kartico.

| Kartica | Vsebina |
| --- | --- |
| **Stromkosten Manager** | Stroški električne energije, proračunske semaforje, podrobnosti o stroških, napoved in mesečni pregled |
| **Energetski tok – danes** | Energetski tok sedanjega dne v primerjavi z včerajšnjim |
| **Energetski tok – mesec** | Pretok energije tekočega meseca v primerjavi s preteklim mesecem |

<a name="einblicke"></a>

### Pogledi

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

V urejevalniku kartic določite mesečni popust ali svoj proračun, osnovno ceno, obdobje in valuto. Stroški električne energije so prevzeti iz energetske armaturne plošče. Proračunska luč je zelena pod 80 %, oranžna nad 80 % in rdeča, če je presežen proračun.

Privzeto se aktivira napoved zložljivih stroškov. Zahteva najmanj tri zaključene dni s polnimi podatki o stroških tekočega meseca. Za letno napoved morajo biti na voljo tudi potrebni predhodni meseci. Letni proračun ustreza dvanajstim tekočim mesečnim proračunom.

<a name="energiefluss"></a>

### Pretok energije

Oba zemljevida pretoka energije prikazujeta referenco omrežja, proizvodnjo sončne energije, shranjevanje, oskrbo z omrežjem, porabo doma in konfigurirane posamezne naprave. V urejevalniku zemljevidov lahko nastavite naslov, način prikaza, primerjavo porabe in število posameznih naprav (1-24, standard 8).

| Pogled | Vsebina |
| --- | --- |
| Energija | Poraba kWh |
| Stroški | Stroški nakupa omrežja in predvidljive ocene stroškov opreme |
| Odstotek | Delež skupne energetske bilance |

Širina diagrama vedno ustreza količini energije v kWh. Naprave lahko kliknete na prikaz nadaljnjih podrobnosti o porabi. Če je subjekt prisoten, se lahko odprejo tudi podrobnosti senzorja.

Primerjave porabe uporabljajo enake zaključene ure prejšnjega dne ali iste zaključene koledarske dni prejšnjega meseca. Največji porast izmerjene naprave je od 25% do 0,2. kWh (dan) ali 1 kWh (mesec) podčrtano. Pri predhodni ničelni porabi zadostuje absolutni prag.

<details>
<summary>Neobvezno YAMLPrimeri</summary>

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

Obdobje osnovne cene: `day`, `month` ali `year`Vrsta proračuna: `payment` ali `budget`. Prazna navedba valute prevzame domači pomočnik valuto.

**Energetski tok – danes**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energetski tok – mesec**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Razpoložljivi načini: `energy`, `cost` ter `percent`. z `title` Nastavite lahko svoj naslov kartice.

Za ročno upravljanje virov, več YAML Dodaj obstoječi seznam virov v:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

V primeru tržne naprave z YAMLUpravljanje virov namesto tega uporablja vnos virov, prikazan v pogovornem oknu za namestitev.

</details>

<a name="kostenberechnung"></a>

## Izračun stroškov

| Primer | Znesek |
| --- | ---: |
| Mesečni popust | 25,00 € |
| Osnovna mesečna cena | 10,90 € |
| Proračun porabe | 14,10 € |
| Predhodni stroški potrošnje | 0,84 € |
| Skupni stroški | **11,74 €** |
| Preostali proračun | **13,26 €** |
| Izkoriščanje proračuna | 5,96 % |

Skupni stroški izhajajo iz stroškov nakupa omrežja plus osnovna cena minus v celoti krita tarifa za dovajanje toka. Osnovna cena še ne sme biti vključena v zabeležene stroške. Osnovne dnevne cene se pomnožijo z dejanskimi koledarskimi dnevi, osnovne letne cene pa z dvanajstimi.

<details>
<summary>Dodatne smernice za izračun in kakovost podatkov</summary>

- Proračun porabe ustreza mesečnemu proračunu minus osnovna mesečna cena. V primeru pozitivnega proračuna porabe se poraba proračuna nanaša na neto stroške nakupa omrežja in je opredeljena vsaj kot nič odstotkov.
- Napovedi temeljijo na linearni projekciji zaprtih dni. Letna napoved upošteva obstoječe dokončane mesece. Zgodovinske in prihodnje bazne cene temeljijo na trenutni konfiguraciji. Napovedi ne nadomeščajo zaračunavanja električne energije.
- Prihranki pri sončni energiji izhajajo iz proizvodnje sončne energije minus oskrba z omrežjem in povprečni stroški nakupa omrežja na leto. kWh ocenjeno. Predpogoj je popolna statistika energije, pozitivno napajanje in brez konfigurirane baterije. Od skupnih stroškov se ne odšteje več.
- Stroški opreme so ocenjeni deleži zabeleženih stroškov nakupa omrežja, razen osnovne cene ali tarife za dovajanje toka. Povečanje porabe ni dokaz za napravo z napako.
- Znani podnapisi se ne štejejo dvakrat. Razlike v meritvah in manjkajoče vrednosti naprav so prikazane ločeno. Statistična poizvedba poteka približno vsakih pet minut. – RecorderPodatki lahko zamujajo.

</details>

<a name="sprachen-und-währungen"></a>

## Jeziki in valute

Vse tri kartice in urejevalniki kartic sledijo jeziku Home Assistant. Podpira 42 jezikovnih kod, vključno z vsemi 24 uradnimi jeziki EU.

<details>
<summary>Podprti jeziki</summary>

Albanski, baskovski, beloruski, bosanski, bolgarski, danski, nizozemski, angleški, estonski, finski, francoski, galski, grški, irski, islandski, italijanski, latvijski, litovski, luksemburški, malteški, makedonski, norveški (Bokmål in Nynorsk), poljski, portugalski, romunski, ruski, srbski (cirilski in latinski), slovaški, slovenski, španski, češki, turški, ukrajinski, madžarski in valižanski. Oznaka norveškega jezika `no` Podprta je tudi.

</details>

Za nepodprte jezike se uporablja angleščina. Izbira v jezikovnem meniju je odvisna od Home Assistant ab. Prevodi so preverjeni za popolnost, vendar niso vsi lektorirani v maternem jeziku.

Valuta je izbrana ne glede na jezik, na primer EUR, CHF, GBP, USD ali PLNIzbrana valuta se mora ujemati z zabeleženimi podatki o stroških. Pretvorba valute ne poteka.

<a name="fehlerbehebung"></a>

## Popravek napake

| Težava | Raztopina |
| --- | --- |
| Manjkajo nove funkcije ali karte | Preverite nameščeno razširitev in brskalnik z **Strg + F5** Posodobi |
| Brez stroškov električne energije | Preverite stroške nakupa omrežja v energetski armaturni plošči |
| Posamezne naprave manjkajo | Vzpostavitev naprav kot posameznih odjemalcev na energetski armaturni plošči in preverjanje statistike |
| Brez napovedi stroškov | Preverjanje celotnih podatkov o stroških za tekoči mesec in tarife za dovajanje, če je primerno |
| Brez letne napovedi | Preverite zahtevane popolne pretekle mesece |

<a name="aktualisierungen-und-support"></a>

## Posodobitve in podpora

Posodobitve so na voljo pod **Nastavitve → Posodobitve**. Z ročno namestitvijo, zamenjate JavaScript-Sama datoteka.

- [Trenutna objava in prenosi](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Spremeni smer](CHANGELOG.md)
- [Poročajte o napakah in predlagajte izboljšave](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licenca

samostojno [mirkohd1999](https://github.com/mirkohd1999) z JavaScript, SVG in vmesnikov Home Assistant. Kartice ne zahtevajo dodatnih knjižnic ali storitev v oblaku. Avtomatska logika in prevajalski testi podpirajo razvoj.

Projekt neodvisne skupnosti je v okviru [MITLicenca](LICENSE) in ni uradni proizvod Home Assistant.
