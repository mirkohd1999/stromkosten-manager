<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatický preklad. Rozhodujúca je nemecká verzia README. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Vaše náklady na elektrinu na prvý pohľad Home Assistant.**

Sledujte svoju spotrebu energie a rozpočet, odhadnite budúce náklady na elektrinu a predstavte si svoju domácnosť a jej tok energie.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Obsah

- [Funkcie](#funktionen)
- [Inštalácia](#installation)
- [Dashboard](#dashboard)
- [Výpočet nákladov](#kostenberechnung)
- [Jazyky a meny](#sprachen-und-währungen)
- [Oprava chýb](#fehlerbehebung)
- [Aktualizácie a podpora](#aktualisierungen-und-support)
- [Licencia](#lizenz)

<a name="funktionen"></a>

## Funkcie

| Oblasť | Príležitosti |
| --- | --- |
| Náklady na elektrickú energiu | Denné náklady, celkové mesačné náklady a do 12 mesiacov s dostupnými štatistikami |
| Rozpočet | Mesačná zľava alebo vlastný rozpočet na elektrickú energiu so zostávajúcou sumou a rozpočtovým svetlom premávky |
| Tarifa za elektrickú energiu | základná cena za deň, mesiac alebo rok; zaznamenané náklady z prístrojovej dosky, a to aj pri dynamických tarifách |
| Prognóza | Odhadované mesačné a ročné náklady a očakávaný zostávajúci rozpočet |
| Prietok energie | SankeyGrafy pre dnešok a aktuálny mesiac v kWh, náklady alebo percento |
| Vybavenie | Klikateľné zariadenia, spotrebné podiely, miera pokrytia a porovnania |
| Fotovoltaika | Výroba slnečnej energie, napájanie siete, dostupné výkupné sadzby a odhadované úspory |
| Uchovávanie batérií | Energia nabíjania a vypúšťania v energetickom toku |
| Dashboard | Tri nezávislé karty, editory grafických kariet, svetlé a tmavé vzory, kompaktný displej na smartfónoch |
| Jazyky | Automatický výber jazyka so 42 jazykovými kódmi a nezávislým výberom meny |

**Limity:** Prognózy a náklady na vybavenie sú odhady. Ak štatistika chýba alebo je v rozpore, nevygenerujú sa žiadne náhradné namerané hodnoty. Odhady nákladov na zariadenie nie sú k dispozícii pre ukladanie batérií, napájanie siete, chýbajúce údaje o nákladoch alebo nekonzistentnú energetickú bilanciu.

<a name="installation"></a>

## Inštalácia

<a name="voraussetzungen"></a>

### Podmienky

- Home Assistant Nastaviteľné [Energetický panel](https://www.home-assistant.io/docs/energy/)
- Zaznamenané referenčné náklady siete pre ukazovatele nákladov a prognózy
- [Trhovisko](https://www.home-assistant.io/integrations/marketplace/) Pre odporúčanú inštaláciu

EÚ Stromkosten Manager považujú sa za: **Prípona schránky** nainštalovaný. Žiadne ďalšie pomocníci alebo zariadenie v rámci

<a name="direkt-über-den-marktplatz"></a>

### Priamo cez trh

1. Otvorenie **Nastavenie → Marketplace** Alebo použite vyššie uvedené tlačidlo inštalácie.
2. Hľadať **Stromkosten Manager**Otvoriť hit a vybrať **Inštalácia**.
3. Aktualizovať prehliadač pomocou **Strg + F5** Pridajte požadované karty do prístrojovej dosky.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatívne: Vlastný úložisko

Ak sa projekt neobjaví pri hľadaní, otvorte **Nastavenie → Marketplace → Pridanie prostredníctvom odkazu** a uveďte: GitHubAdresa:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Pozvi sa, keď ťa volajú GitHub- Účet. Vyberte typ, ak je to potrebné **Dashboard** Potom nainštalujte položku.

<a name="manuell-ohne-marktplatz"></a>

### Manuál bez trhoviska

1. Načítať súbor [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Dole.
2. Uložiť pod `/config/www/stromkosten-manager/stromkosten-manager.js`Ak máte priečinok `www` Znovu vytvorené, štart Home Assistant nový.
3. Otvorenie **Nastavenia → Tabule → → → Zdroje** a pripojenie `/local/stromkosten-manager/stromkosten-manager.js` ako **JavaScriptModul** Okrem toho. V prípade potreby aktivujte pokročilý režim v používateľskom profile.
4. Aktualizovať prehliadač pomocou **Strg + F5**.

EÚ JavaScript-File musí byť integrovaný len raz. Nepoužívajte súčasne manuálnu inštaláciu a jeden riadený cez trh.

## Dashboard

1. Otvorte prístrojovú dosku a vyberte **Upraviť → Pridať mapu**.
2. Vyberte jednu z troch kariet.
3. Nastavte ho v editore karty a uložte kartu.

| Karta | Obsah |
| --- | --- |
| **Stromkosten Manager** | Náklady na elektrickú energiu, rozpočtové svetlá, podrobnosti o nákladoch, prognóza a mesačný prehľad |
| **Energetický tok dnes** | Energetický tok súčasného dňa v porovnaní so včerajškom |
| **Tok energie Mesiac** | Energetický tok za bežný mesiac v porovnaní s predchádzajúcim mesiacom |

<a name="einblicke"></a>

### Pohľady

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

V karte editor, nastavíte mesačnú zľavu alebo váš rozpočet, základnú cenu, obdobie a menu. Náklady na elektrickú energiu sa preberajú z prístrojovej dosky. Rozpočtové svetlo je zelené pod 80%, oranžové nad 80% a červené v prípade prekročenia rozpočtu.

Predpoveď skladateľných nákladov sa automaticky aktivuje. Vyžaduje si minimálne tri ukončené dni s úplnými údajmi o nákladoch za bežný mesiac. Pre ročnú prognózu musia byť k dispozícii aj potrebné predchádzajúce mesiace. Ročný rozpočet zodpovedá dvanástim bežným mesačným rozpočtom.

<a name="energiefluss"></a>

### Prietok energie

Oba mapy toku energie ukazujú referenčné siete, solárnu výrobu, skladovanie, prenos siete, domácu spotrebu a konfigurované jednotlivé zariadenia. V editore mapy môžete nastaviť titul, režim zobrazenia, porovnanie spotreby a počet jednotlivých zariadení (1-24, štandard 8).

| Zobraziť | Obsah |
| --- | --- |
| Energia | Spotreba kWh |
| Náklady | Náklady na nákup siete a predvídateľné odhady nákladov na vybavenie |
| Percentuálny podiel | Podiel celkovej energetickej bilancie |

Šírka diagramu prúdi vždy zodpovedá množstvu energie v kWh. Zariadenia môžu byť kliknuté na zobraziť ďalšie údaje o spotrebe. Ak je jednotka prítomná, možno otvoriť aj detaily snímača.

Porovnaním spotreby sa použijú rovnaké dokončené hodiny predchádzajúceho dňa alebo rovnaké dokončené kalendárne dni predchádzajúceho mesiaca. Najväčšie namerané zvýšenie zariadenia je z 25% a 0,2 kWh (deň) alebo 1 kWh (mesiac) zvýraznené. V prípade predchádzajúcej nulovej spotreby postačuje absolútna prahová hodnota.

<details>
<summary>Nepovinné YAMLPríklady</summary>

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

Základné cenové obdobie: `day`, `month` alebo `year`. Druh rozpočtu: `payment` alebo `budget`. Prázdna menová indikácia preberá domáceho asistenta meny.

**Energetický tok dnes**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Tok energie Mesiac**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Dostupné režimy: `energy`, `cost` a `percent`S `title` Môžete si nastaviť vlastný titul karty.

Pre manuálne riadenie zdrojov, cez YAML Pridať existujúci zoznam zdrojov na:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

V prípade zariadenia na trhu zahŕňajúceho: YAMLSpráva zdrojov namiesto toho používa položku zdrojov zobrazenú v dialógu inštalácie.

</details>

<a name="kostenberechnung"></a>

## Výpočet nákladov

| Príklad | Suma |
| --- | ---: |
| Mesačná zľava | 25,00 € |
| Základná mesačný cena | 10,90 € |
| Rozpočet na spotrebu | 14,10 € |
| Predchádzajúce náklady na spotrebu | 0,84 € |
| Celkové náklady | **11,74 €** |
| Zostávajúci rozpočet | **13,26 €** |
| Využitie rozpočtu | 5,96 % |

Celkové náklady vyplývajú z nákladov na nákup siete plus základná cena mínus plne pokrytá výkupná sadzba. Základná cena už nesmie byť zahrnutá do zaznamenaných nákladov. Základné denné ceny sa vynásobia skutočnými kalendárnymi dňami, základné ročné ceny sa delia dvanástimi.

<details>
<summary>Ďalšie usmernenia týkajúce sa výpočtu a kvality údajov</summary>

- Rozpočet na spotrebu zodpovedá mesačnému rozpočtu mínus základná mesačná cena. V prípade kladného rozpočtu na spotrebu sa využitie rozpočtu vzťahuje na čisté náklady na nákup siete a uvádza sa aspoň ako nula percent.
- Prognózy sú založené na lineárnej projekcii uzavretých dní. V ročnej prognóze sa zohľadnia existujúce dokončené mesiace. Historické a budúce základné ceny sú založené na aktuálnej konfigurácii. Prognózy nenahrádzajú vyúčtovanie elektriny.
- Úspory slnečnej energie sa odvodzujú od výroby slnečnej energie po odpočítaní dodávok elektrickej energie a priemerných nákladov na nákup elektrickej siete za rok. kWh odhad. Predpokladom sú kompletné energetické štatistiky, pozitívny prístup k sieti a žiadna nakonfigurovaná batéria. Opäť sa neodpočítava od celkových nákladov.
- Náklady na zariadenie sú odhadovanými podielmi zaznamenaných nákladov na nákup siete s výnimkou základnej ceny alebo výkupnej tarify. Zvýšenie spotreby nie je dôkazom chybného zariadenia.
- Známe podpulty sa nepočítajú dvakrát. Rozdiely v meraní a chýbajúce hodnoty zariadenia sú zobrazené samostatne. Štatistická otázka sa uskutočňuje približne každých päť minút. EÚ RecorderÚdaje môžu byť oneskorené.

</details>

<a name="sprachen-und-währungen"></a>

## Jazyky a meny

Všetky tri karty a kartové editory sa riadia jazykom Home AssistantPodporuje 42 jazykových kódov vrátane všetkých 24 úradných jazykov EÚ.

<details>
<summary>Podporované jazyky</summary>

albánsky, baskicko, bieloruský, bosniansky, bulharský, dánsky, holandský, anglický, estónsky, fínsky, francúzsky, galicijský, grécky, írsky, islandský, taliansky, lotyšský, litovský, luxemburský, maltský, macedónsky, nórsky (Bokmål a Nynorsk), poľský, portugalský, rumunský, ruský, srbský (kryrilický a latinský), slovenský, slovinský, španielsky, český, turecký, ukrajinský, maďarský a waleský. Nórsky kód jazyka `no` Podporuje sa aj.

</details>

Pre nepodporované jazyky sa používa angličtina. Výber v jazykovom menu závisí od Home Assistant ab. Preklady sú kontrolované pre úplnosť, ale nie všetky sú korektúry v rodnom jazyku.

Mena je voliteľná bez ohľadu na jazyk, napríklad EUR, CHF, GBP, USD alebo PLNVybraná mena musí zodpovedať zaznamenaným údajom o nákladoch. Menová premena sa neuskutoční.

<a name="fehlerbehebung"></a>

## Oprava chýb

| Problém | Roztok |
| --- | --- |
| Chýbajú nové funkcie alebo karty | Skontrolovať nainštalované rozšírenie a prehliadač pomocou **Strg + F5** Aktualizácia |
| Bez nákladov na elektrickú energiu | Skontrolujte nákupné náklady siete v palubnej doske |
| Chýbajúce jednotlivé zariadenia | Nastavenie zariadení ako jednotlivých spotrebiteľov v palubnej doske a kontrola štatistík |
| Predpoveď nákladov | Kontrola celkových údajov o nákladoch za bežný mesiac a v prípade potreby vstupných sadzieb |
| Žiadna ročná prognóza | Kontrola požadovaných úplných predchádzajúcich mesiacov |

<a name="aktualisierungen-und-support"></a>

## Aktualizácie a podpora

Aktualizácie možno nájsť v **Nastavenie → Aktualizácie**. S manuálnou inštaláciou, nahradíte JavaScript- Pošli sám.

- [Aktuálne publikovanie a sťahovanie](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Zmeniť kurz](CHANGELOG.md)
- [Nahlásiť chyby a navrhnúť zlepšenia](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licencia

nezávisle vyvinutý [mirkohd1999](https://github.com/mirkohd1999) s JavaScript, SVG a rozhrania Home Assistant. Karty nevyžadujú dodatočné kartové knižnice ani cloudové služby. Automatizované logické a prekladateľské testy podporujú vývoj.

Tento nezávislý komunitný projekt [MITLicencia](LICENSE) a nie je úradným produktom Home Assistant.
