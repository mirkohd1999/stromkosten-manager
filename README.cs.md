<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatický překlad. Rozhodující je německá verze README. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Vaše náklady na elektřinu na první pohled - přímo v Home Assistant.**

Dávejte pozor na spotřebu energie a rozpočet, odhadněte budoucí náklady na elektřinu a vizualizujte tok energie vaší domácnosti.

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

- [Funkce](#funktionen)
- [Instalace](#installation)
- [Přístrojová deska](#dashboard)
- [Výpočet nákladů](#kostenberechnung)
- [Jazyky a měny](#sprachen-und-währungen)
- [Oprava chyb](#fehlerbehebung)
- [Aktualizace a podpora](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Funkce

| Oblast | Možnosti |
| --- | --- |
| Náklady na elektřinu | Denní náklady, celkové měsíční náklady a až 12 měsíců s dostupnými statistikami |
| Rozpočet | Měsíční sleva nebo vlastní rozpočet na elektřinu se zbývajícími částkami a rozpočtovým světlem |
| Sazba za elektřinu | základní cena za den, měsíc nebo rok; zaznamenané náklady z palubní desky, a to i pro dynamické tarify |
| Předpověď | Odhadované měsíční a roční náklady a očekávaný zbývající rozpočet |
| Energetický tok | SankeyGrafy pro dnešek a aktuální měsíc v kWh, náklady nebo procento |
| Zařízení | Klikatelná zařízení, podíly na spotřebě, míra pokrytí a srovnání |
| Fotokinetika | Výroba solárních článků, rozvodné sítě, dostupné vstupní suroviny a odhadovaná úspora |
| Skladování baterií | Energie nabíjení a vypouštění v toku energie |
| Přístrojová deska | Tři nezávislé karty, grafické karty editory, jasné a tmavé vzory, kompaktní displej na smartphonech |
| Jazyky | Automatický výběr jazyka s 42 jazykovými kódy a nezávislým výběrem měny |

**Omezení:** Odhady a náklady na vybavení jsou odhady. Pokud statistiky chybí nebo jsou protichůdné, nejsou generovány žádné náhradní naměřené hodnoty. Odhady nákladů na zařízení nejsou k dispozici pro skladování baterií, přívod do sítě, chybějící údaje o nákladech nebo nekonzistentní energetickou bilanci.

<a name="installation"></a>

## Instalace

<a name="voraussetzungen"></a>

### Podmínky

- Home Assistant S nastaveným [Energetická přístrojová deska](https://www.home-assistant.io/docs/energy/)
- Zaznamenané náklady na nákup sítě pro ukazatele nákladů a prognózy
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) Pro doporučenou instalaci

Př Stromkosten Manager se považuje za: **Rozšíření přístrojové desky** instalováno. Žádné další pomocníky nebo zařízení pod "Zařízení a služby" nejsou nutné.

<a name="direkt-über-den-marktplatz"></a>

### Přímo přes trh

1. Otevírání **Nastavení → Obchodní místo** Nebo použij instalační tlačítko nahoře.
2. Hledat **Stromkosten Manager**Otevřít hit a vybrat **Instalace**.
3. Aktualizovat prohlížeč **Strg + F5** Přidat požadované karty do palubní desky.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: Vlastní úložiště

Pokud se projekt v hledání neobjeví, otevřete **Nastavení → Marketplace → Přidání přes odkaz** a dát následující GitHubAdresa:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Pozvěte je na vaši žádost. GitHub- Účet. V případě potřeby vyberte typ **Přístrojová deska** Pak nainstalujte záznam.

<a name="manuell-ohne-marktplatz"></a>

### Příručka bez trhu

1. Načíst soubor [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Dolů.
2. Uložit je pod `/config/www/stromkosten-manager/stromkosten-manager.js`. Pokud máte složku `www` Znovu vytvořen, start Home Assistant nové.
3. Otevírání **Nastavení → Přístrojové desky → Automaticky → Zdroje** a spojení `/local/stromkosten-manager/stromkosten-manager.js` jako **JavaScriptModul** kromě toho. V případě potřeby aktivujte pokročilý režim v uživatelském profilu.
4. Aktualizovat prohlížeč **Strg + F5**.

Př JavaScript-Soubor musí být integrován pouze jednou. Nepoužívat současně manuál a řízenou instalaci přes trh.

<a name="dashboard"></a>

## Přístrojová deska

1. Otevřít palubní desku a vybrat **Editace → Přidání mapy**.
2. Vyberte jednu ze tří karet.
3. Nastavte ji v editoru karet a kartu uložte.

| Karta | Obsah |
| --- | --- |
| **Stromkosten Manager** | Náklady na elektřinu, rozpočtové semafory, údaje o nákladech, prognózy a měsíční přehled |
| **Energetický tok - dnes** | Energetický tok současného dne oproti včerejšku |
| **Energetický tok - měsíc** | Energetický tok běžného měsíce ve srovnání s předchozím měsícem |

<a name="einblicke"></a>

### Náhledy

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

V editoru karet nastavíte měsíční slevu nebo rozpočet, základní cenu, období a měnu. Náklady na elektřinu jsou převzaty z palubní desky. Kontrolní světlo rozpočtu je zelené pod 80%, oranžové nad 80% a červené v případě překročení rozpočtu.

Skládací prognóza nákladů se aktivuje ve výchozím nastavení. Vyžaduje nejméně tři dokončené dny s úplnými údaji o nákladech běžného měsíce. Kromě toho musí být pro roční prognózu k dispozici nezbytné předchozí měsíce. Roční rozpočet odpovídá dvanácti současným měsíčním rozpočtům.

<a name="energiefluss"></a>

### Energetický tok

Na obou mapách toku energie je uveden odkaz na síť, výroba solární energie, skladování, síťové napájení, domácí spotřeba a konfigurovaná jednotlivá zařízení. V editoru mapy můžete nastavit název, režim zobrazení, srovnání spotřeby a počet jednotlivých zařízení (1-24, standard 8).

| Pohled | Obsah |
| --- | --- |
| Energie | Spotřeba v kWh |
| Náklady | Náklady na nákup sítě a odhady nákladů na předvídatelné vybavení |
| Procento | Podíl celkové energetické bilance |

Šířka průtoků diagramu vždy odpovídá množství energie v kWh. Zařízení lze kliknout na zobrazení dalších údajů spotřeby. Pokud je subjekt přítomen, lze také otevřít údaje o čidlech.

Srovnání spotřeby se použije na stejné dokončené hodiny předchozího dne nebo stejné dokončené kalendářní dny předchozího měsíce. Největší nárůst měřeného zařízení je z 25% a 0,2 kWh (den) nebo 1 kWh (měsíc) zvýrazněno. S předchozí nulovou spotřebou je absolutní prahová hodnota dostatečná.

<details>
<summary>Nepovinné YAMLPříklady</summary>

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

Základní cenové období: `day`, `month` nebo `year`. Druh rozpočtu: `payment` nebo `budget`. Prázdný údaj měny přebírá domácí asistent měny.

**Energetický tok - dnes**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energetický tok - měsíc**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

dostupné režimy: `energy`, `cost` a `percent`S `title` Můžete si nastavit vlastní kartový titul.

Pro ruční správu zdrojů, přepínám YAML Přidat stávající seznam zdrojů do:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

V zařízení na trhu, které zahrnuje: YAMLSpráva zdrojů místo toho používá položku zdroje zobrazenou v instalačním dialogu.

</details>

<a name="kostenberechnung"></a>

## Výpočet nákladů

| Příklad | Částka |
| --- | ---: |
| Měsíční snížení | 25,00 € |
| Základní měsíční cena | 10,90 € |
| Rozpočet na spotřebu | 14,10 € |
| Předchozí náklady na spotřebu | 0,84 € |
| Celkové náklady | **11,74 €** |
| Zbývající rozpočet | **13,26 €** |
| Využití rozpočtu | 5,96 % |

Celkové náklady vyplývají z nákladů na nákup sítě plus základní cena minus plně pokrytá vstupní sazba. Základní cena nesmí být již zahrnuta do zaznamenaných nákladů. Základní denní ceny se násobí skutečnými kalendářními dny, základní roční ceny se vydělí dvanácti.

<details>
<summary>Další pokyny pro výpočet a kvalitu údajů</summary>

- Rozpočet na spotřebu odpovídá měsíčnímu rozpočtu sníženému o základní měsíční cenu. V případě kladného rozpočtu na spotřebu se vytížení rozpočtu vztahuje na čisté náklady na nákup sítě a je specifikováno nejméně jako nula procent.
- Prognózy vycházejí z lineární projekce uzavřených dnů. Roční prognóza zohlední stávající dokončené měsíce. Historické a budoucí základní ceny vycházejí z aktuální konfigurace. Prognózy nenahrazují vyúčtování elektřiny.
- Solární úspory se odvozují z výroby solární energie minus síťové krmivo a průměrné náklady na nákup rozvodné sítě za rok. kWh odhadem. Předpokladem jsou kompletní energetické statistiky, pozitivní přístup k síti a bez nastavené baterie. Z celkových nákladů se znovu neodečítá.
- Náklady na vybavení jsou odhadnutými podíly na zaznamenaných nákladech na nákup sítě, s výjimkou základní ceny nebo vstupní ceny. Zvýšení spotřeby není důkazem vadného zařízení.
- Známé ponorky se nepočítají dvakrát. Rozdíly v měření a chybějící hodnoty zařízení jsou uvedeny samostatně. Statistický dotaz se koná přibližně každých pět minut. Př RecorderÚdaje mohou být odloženy.

</details>

<a name="sprachen-und-währungen"></a>

## Jazyky a měny

Všechny tři karty a karty editory podle jazyka Home AssistantPodporuje 42 jazykových kódů včetně všech 24 úředních jazyků EU.

<details>
<summary>Podporované jazyky</summary>

Albánské, baskické, běloruské, bosenské, bulharské, dánské, nizozemské, anglické, estonské, finské, francouzské, galicijské, řecké, irské, islandské, italské, lotyšské, litevské, atlantské, maltské, makedonské, norské (Bokmål a Nynorsk), polské, portugalské, rumunské, ruské, srbské (cyrilice a latiny), slovenské, slovinské, španělské, české, turecké, ukrajinské, maďarské a velšské. Kód norského jazyka `no` Je také podporována.

</details>

Pro nepodporované jazyky se používá angličtina. Výběr v jazykovém menu závisí na Home Assistant Ab. Překlady jsou ověřeny pro úplnost, ale ne všechny jsou korektury v rodném jazyce.

Měna je volitelná bez ohledu na jazyk, například EUR, CHF, GBP, USD nebo PLN. Zvolená měna musí odpovídat zaznamenaným údajům o nákladech. Měnová konverze se neprovádí.

<a name="fehlerbehebung"></a>

## Oprava chyb

| Problém | Řešení |
| --- | --- |
| Chybí nové funkce nebo karty | Zkontrolujte nainstalované rozšíření a prohlížeč s **Strg + F5** Aktualizovat |
| Žádné náklady na elektřinu | Zkontrolujte náklady na nákup sítě v přístrojové desce energie |
| Chybějící jednotlivá zařízení | Vytvoření zařízení jako jednotlivých spotřebitelů v přístrojové desce a kontrola statistik |
| Žádná prognóza nákladů | Zkontrolovat údaje o celkových nákladech za běžný měsíc a případně vstupní sazby |
| Žádná roční prognóza | Požadovaná kompletní kontrola předchozích měsíců |

<a name="aktualisierungen-und-support"></a>

## Aktualizace a podpora

Aktualizace naleznete pod **Nastavení → Aktualizace**. Při manuální instalaci, nahradíte JavaScript- Složte se.

- [Aktuální publikace a stahování](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Změnit kurz](CHANGELOG.md)
- [Hlásit chyby a navrhnout zlepšení](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licence

nezávisle vyvinuté [mirkohd1999](https://github.com/mirkohd1999) s JavaScript, SVG a rozhraní Home Assistant. Karty nevyžadují další karty knihovny nebo cloud služby. Automatizované logické a překladatelské testy podporují vývoj.

Tento nezávislý komunitní projekt je v rámci [MITLicence](LICENSE) a není úředním produktem Home Assistant.
