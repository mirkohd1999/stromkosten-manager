<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatski prijevod. Njemački README je mjerodavan. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Vaši troškovi električne energije na jedan pogled Home Assistant.**

Pazi na potrošnju energije i proračun, izračunaj buduće troškove električne energije i vizualiziraj protok energije u svom kućanstvu.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Sadržaj

- [Funkcije](#funktionen)
- [Instalacija](#installation)
- [Dashboard](#dashboard)
- [Izračuni troškova](#kostenberechnung)
- [Jezici i valute](#sprachen-und-währungen)
- [Rješavanje grešaka](#fehlerbehebung)
- [Ažuriranje i podrška](#aktualisierungen-und-support)
- [Crta](#lizenz)

<a name="funktionen"></a>

## Funkcije

| Područje | Mogućnosti |
| --- | --- |
| Troškovi električne energije | Dnevni troškovi, mjesečni troškovi i do 12 mjeseci s dostupnim statističkim podacima |
| Proračun | Mjesečni pad ili vlastiti proračun električne energije s preostalim iznosom i proračunom |
| Naknade za električnu energiju | Osnovna cijena po danu, mjesec ili godina; snimljeni troškovi iz energetske ploče, čak i za dinamičke tarife |
| Prognoza | Procijenjeni mjesečni i godišnji troškovi i očekivani preostali proračun |
| Tok energije | Sankey- Grafički prikazi za danas i mjesec u kWh, troškovi ili postoci |
| Uređaji | Uređaji koji se mogu kliknuti, udio u potrošnji, stopa evidentiranja i usporedbe potrošnje |
| Fotovoltaik | Solarna proizvodnja, infiltracija mreže, dostupna dostava i procijenjena ušteđevina |
| Memorija baterije | Energija učitavanja i istovara u protoku energije |
| Dashboard | Tri nezavisne karte, grafički uređivači karata, svijetli i tamni dizajni, kompaktni prikazi na pametnim telefonima |
| \_Jezik: | Automatski odabir jezika sa 42 jezične šifre i neovisnim izborom valuta |

**& Granice:** Prognoze i troškovi uređaja procijenjeni su, a u nedostatku ili proturječnim statističkim podacima ne stvaraju se zamjenske mjere, a procjene troškova uređaja nisu dostupne za pohranu baterija, infiltraciju mreže, nedosljedne podatke o troškovima ili nedosljednu energetsku bilancu.

<a name="installation"></a>

## Instalacija

<a name="voraussetzungen"></a>

### Uvjeti

- Home Assistant s ugrađenim uređajem za snimanje ili reprodukciju zvuka [Energetska ploča](https://www.home-assistant.io/docs/energy/)
- Utvrđeni troškovi mrežnih naknada za pokazatelje troškova i predviđanja
- [Tržište](https://www.home-assistant.io/integrations/marketplace/) za preporučenu instalaciju

# Ovo je... Stromkosten Manager (vidjeti dio 4.4) **Dodano na dashboardu** instalirana. Nema dodatnih pomagača ili objekata pod

<a name="direkt-über-den-marktplatz"></a>

### Direktno preko tržnice

1. Otvori **Postavke → Trg** ili koristite instalacijski gumb gore.
2. Traži **Stromkosten Manager**, otvoriti i odabrati podudaranje **\_Instaliraj**.
3. Ažuriraj preglednik sa **Strg + F5** Dodaj karte na dasku.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: Prilagođeno skladište

Ako se projekt ne pojavi u potrazi, otvori **Postavke → Tržište → Dodaj putem linka** i daj sljedeće: GitHubAdresa:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Spajanje na poziv GitHubOdaberite tip ako je potrebno. **Dashboard** Zatim instaliraj unos.

<a name="manuell-ohne-marktplatz"></a>

### Ručno bez tržnice

1. Učitaj datoteku [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Dolje.
2. Pohrani ih `/config/www/stromkosten-manager/stromkosten-manager.js`. U slučaju da je direktorij `www` preuredi, pokreni Home Assistant Novo.
3. Otvori **Postavke → Dashboards →** s masenim udjelom masti većim od 10% `/local/stromkosten-manager/stromkosten-manager.js` od **JavaScriptModuli** Dodatno. Ako je potrebno, aktiviraj prošireni način rada u korisničkom profilu.
4. Ažuriraj preglednik sa **Strg + F5**.

Ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne, ne. JavaScript-Datoteka treba biti uključena samo jednom. Nemojte koristiti ručno i instalirano na tržištu istovremeno.

## Dashboard

1. Otvori dashboard i izaberi **Uredi → Dodaj karticu**.
2. Izaberi jednu od tri karte.
3. Stavi je u uređivač kartica i spremi kartu.

| Kartica | Sadržaj |
| --- | --- |
| **Stromkosten Manager** | Troškovi električne energije, proračunske ampule, detalji troškova, prognoza i mjesečni pregled |
| **Energetski tok** | Energija protoka trenutnog dana u usporedbi s jučer |
| **Energetski tok - mjesec** | Tok energije u tekućem mjesecu u usporedbi s prethodnim mjesecom |

<a name="einblicke"></a>

### Uvid

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

U uređivaču kartice, postavit ćete mjesečni pad ili proračun, osnovnu cijenu, vrijeme i valutu, a troškovi električne energije će se preuzeti iz energetske ploče. Proračunska ampula je zelena ispod 80%, narančasta od 80%, a crvena u slučaju prekoračenja proračuna.

Prognoza troškova koja se može otvoriti po defaultu je aktivirana, zahtijeva najmanje tri dovršena dana s potpunim troškovima tekućeg mjeseca, a za godišnju prognozu potrebno je i prije mjesec dana. Godišnji proračun iznosi 12 tekućih mjesečnih proračuna.

<a name="energiefluss"></a>

### Tok energije

Obje kartice s protokom energije prikazuju mrežnu pokrivenost, solarnu proizvodnju, pohranu, infiltaciju mreže, kućnu potrošnju i konfigurirane pojedinačne uređaje. U uređivaču kartica možete podesiti naslove, način prikaza, usporedbu potrošnje i broj pojedinih uređaja (1.24, standard 8).

| Pogled | Sadržaj |
| --- | --- |
| Energija | Potrošnja u kWh |
| Trošak | Troškovi mreže i predvidljive procjene troškova uređaja |
| Udio % | Udio ukupne energetske bilance |

Širina dijagrama protoka uvijek odgovara količini energije u kWh. Uređaji se mogu kliknuti kako bi se prikazali dodatni detalji potrošnje. Ako postoji entitet, mogu se otvoriti i detalji senzora.

Usklađenost potrošnje koristi se istim završenim satima prethodnog dana ili istog završenog kalendarskog dana prethodnog mjeseca. Najveći izmjereni porast uređaja se povećava od 25% i 0,2 kWh (dan) i 1. kWh (mjesec). Za prethodnu nultu potrošnju dovoljan je apsolutan prag.

<details>
<summary>Opcionalno YAML-Naprimjer.</summary>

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

Osnovna cijena: `day`, `month` ili `year`. Vrsta proračuna: `payment` ili `budget`. Prazna valuta preuzima kućnu asistant valutu.

**Energetski tok**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energetski tok - mjesec**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Dostupni načini: `energy`, `cost` i `percent`. s `title` Možete postaviti vlastiti naslov kartice.

U slučaju ručnog upravljanja resursima putem YAML Dodajte postojeći popis resursa:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Ugradnjom na tržištu YAML-Uprava resursa umjesto toga koristi unos resursa prikazan u instalacionom dijalogu.

</details>

<a name="kostenberechnung"></a>

## Izračuni troškova

| Primjer | Iznos |
| --- | ---: |
| Mjesečni udar | 25,00 € |
| Mjesečna osnovna cijena | 10,90 € |
| U skladu s člankom 21. stavkom 3. | 14,10 € |
| Prosječni troškovi rada po zaposleniku (EUR/tona) | 0,84 € |
| Ukupan trošak | **11,74 €** |
| Preostali proračun | **13,26 €** |
| Opterećenje proračuna | 5,96 % |

Ukupni troškovi mreže plus osnovna cijena umanjena za potpuno procijenjenu jediničnu cijenu. Osnovna cijena ne smije biti već uključena u navedene troškove. Dnevne cijene pomnožene su s stvarnim kalendarskim datumima, godišnje cijene podijeljene s dvanaest.

<details>
<summary>Dodatne informacije o izračunu i kvaliteti podataka</summary>

- Proračun za potrošnju jednak je mjesečnom proračunu umanjenom za mjesečnu osnovnu cijenu. Proračunski troškovi odnose se na neto troškove mreže u slučaju pozitivnog proračuna za potrošnju, a iznosi najmanje nula posto.
- Prognoze se temelje na linearnom računanju završenih dana, a godišnja prognoza uzima u obzir postojeće završene mjesece. Povijesne i buduće osnovne cijene temelje se na trenutnoj konfiguraciji. Prognoze ne zamjenjuju račune električne energije.
- Solarna ušteđevina je proizvedena od solarne proizvodnje umanjena za investiciju mreže i prosječne troškove mreže po kWh Procijenjeno. Preduvjet je potpuna energetska statistika, pozitivna mreža i bez konfigurirane baterije. Neće se odbiti od ukupnih troškova.
- Troškovi uređaja procijenjeni su udjeli zabilježenih troškova mreže, bez osnovne cijene ili naknade za užinu. Povećanje potrošnje nije dokaz kvara uređaja.
- Poznati podbrojači se ne prebrojavaju dvaput. Razlike u mjerenju i nedostatku vrijednosti uređaja prikazane su zasebno. Statistika se provodi otprilike svakih pet minuta. Recorder- Podaci mogu biti odgođeni.

</details>

<a name="sprachen-und-währungen"></a>

## Jezici i valute

Sve tri kartice i uređivači kartica slijede jezik Home Assistant. Podržava se 42 jezična koda, uključujući sva 24 službena jezika EU-a.

<details>
<summary>Podržani jezici</summary>

Albanski, Baskijski, Bjelarusski, bosanski, bugarski, danski, njemački, engleski, estonski, finski, francuski, Galički, grčki, Irski, Islandski, talijanski, katalonski, hrvatski, latvijski, litvanski, Luksemburgski, malteški, makedonski, nizozemski, norveški (Bokmål i Nynorsk), poljski, portugalski, rumunjski, ruski, švedski, srpski (Ćirilica i latinski), slovački, slovenski, španjolski, češki, turski, ukrajinski, mađarski i velški. `no` i podržava se.

</details>

Za nepodržane jezike koristi se engleski. Izbornik jezika ovisi o Home Assistant od. Prijevodi su provjereni na potpunost, ali nisu svi matički lektori.

Valuta se može birati neovisno o jeziku, na primjer EUR, CHF, GBP, USD ili PLN. Odabrana valuta mora biti u skladu s snimljenim podacima o troškovima. Preračunavanje valuta se ne događa.

<a name="fehlerbehebung"></a>

## Rješavanje grešaka

| Problem | Otopina |
| --- | --- |
| Nedostaju nove funkcije ili kartice | Provjeri instalirano proširenje i preglednike s **Strg + F5** & Osvježi |
| Bez troškova električne energije | Provjerite troškove mreže u dasci za energiju |
| Nedostaju zasebni uređaji | Postavite uređaje kao pojedinačne potrošače u energetsku ploču i provjerite statističke podatke |
| Bez prognoze troškova | Pregledajte sve podatke o troškovima tekućeg mjeseca i, prema potrebi, jedinične naknade |
| Bez godišnje prognoze | Provjeruju se potrebni potpuni predujmovi |

<a name="aktualisierungen-und-support"></a>

## Ažuriranje i podrška

Ažuriranja su dostupna na: **Postavke → Ažuriranja**. Kada ručno instaliraš, zamijenit ćeš ih. JavaScript-Sama datoteka.

- [Trenutna objava i preuzimanja](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Povijest promjene](CHANGELOG.md)
- [Prijavite pogreške i predložite poboljšanja](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Crta

Samostalno razvijeno od strane [mirkohd1999](https://github.com/mirkohd1999) s JavaScript, SVG za uporabu u proizvodnji robe iz poglavlja 87 Home Assistant. Karte ne zahtijevaju dodatne knjižnice s karticama ili usluge u oblaku. Automatizirani logični i prevodilački testovi podržavaju razvoj.

Ovaj nezavisni projekt zajednice je ispod [MIT- Licenca](LICENSE) i nije službeni proizvod Home Assistant.
