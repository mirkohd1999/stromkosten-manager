<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatikus fordítás. A német README az irányadó. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**A villamos energia ára egy pillantásra - közvetlenül Home Assistant.**

Tartsa szemmel energiafogyasztását és költségvetését, becsülje meg a jövőbeni villamosenergia-költségeket, és képzelje el a háztartás energiaáramlását.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Tartalom

- [Függvények](#funktionen)
- [Telepítés](#installation)
- [Hajódeszka](#dashboard)
- [Költségszámítás](#kostenberechnung)
- [Nyelvek és pénznemek](#sprachen-und-währungen)
- [Hiba korrekció](#fehlerbehebung)
- [Frissítések és támogatás](#aktualisierungen-und-support)
- [Engedély](#lizenz)

<a name="funktionen"></a>

## Függvények

| Terület | Lehetőségek |
| --- | --- |
| Villamosenergia- költségek | Napi költségek, havi összköltség és legfeljebb 12 hónap, rendelkezésre álló statisztikákkal |
| Költségvetés | Havi árengedmény vagy saját villamosenergia-költségvetés, fennmaradó összeggel és költségvetési forgalommal |
| Villamosenergia-tarifa | alapár / nap, hónap vagy év; az energia műszerfalának rögzített költségei, még a dinamikus tarifák esetében is |
| Előrejelzés | Becsült havi és éves költségek és várható fennmaradó költségvetés |
| Energiaáramlás | SankeyA mai és a jelenlegi hónapban kWh, költség vagy százalék |
| Berendezések | Megtámadható eszközök, fogyasztási részesedések, lefedettségi arány és összehasonlítások |
| Fényképészeti eszközök | A napenergia-termelés, a hálózati bevitel, a rendelkezésre álló árbevétel és a becsült megtakarítások |
| Akkumulátor tárolás | Töltési és kisülési energia az energiaáramban |
| Hajódeszka | Három független kártya, grafikus kártya szerkesztők, világos és sötét design, kompakt kijelző okostelefonokon |
| Nyelvek | Automatikus nyelvválasztás 42 nyelvi kóddal és független valutaválasztás |

**Határértékek:** Az előrejelzések és a berendezések költségei becslések. Ha a statisztikák hiányoznak vagy ellentmondóak, nem keletkezik helyettesítő mért érték. A berendezések költségbecslései nem állnak rendelkezésre az akkumulátor tárolására, a hálózati bevitelre, a hiányzó költségadatokra vagy a következetlen energiamérlegre.

<a name="installation"></a>

## Telepítés

<a name="voraussetzungen"></a>

### Feltételek

- Home Assistant Felszereléssel [Energia műszerfal](https://www.home-assistant.io/docs/energy/)
- A költségmutatók és előrejelzések rögzített hálózati referenciaköltségei
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) Az ajánlott telepítéshez

A Stromkosten Manager úgy kell tekinteni, hogy: **A műszerfal kiterjesztése** telepítve. Nincs szükség további segítőkre vagy létesítményre az "Eszközök és szolgáltatások" alatt.

<a name="direkt-über-den-marktplatz"></a>

### Közvetlenül a piacon keresztül

1. Megnyitás **Beállítások → Marketplace** Vagy használja a fenti telepítő gombot.
2. Keresés **Stromkosten Manager**Nyissa meg a találatot és válasszon **Telepítés**.
3. Frissítse a böngészőt **Strg + F5** Adja hozzá a kívánt kártyákat a műszerfalhoz.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatív: Egyéni adattár

Ha a projekt nem jelenik meg a keresésben, nyissa meg **Beállítások → Marketplace → Hozzáadás linken keresztül** és adja meg a következőket: GitHubCím:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Hívd meg magad, ha hívsz. GitHub- Számla. Válassza ki a típust, ha szükséges **Hajódeszka** Aztán telepítse a bejegyzést.

<a name="manuell-ohne-marktplatz"></a>

### Kézikönyv piac nélkül

1. A fájl betöltése [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Le.
2. Mentsd meg őket! `/config/www/stromkosten-manager/stromkosten-manager.js`. Ha van a mappa `www` Újjáalkotás, indítás Home Assistant új.
3. Megnyitás **Beállítások → Dashboard →** és csatlakozik `/local/stromkosten-manager/stromkosten-manager.js` a **JavaScriptModul** Továbbá. Ha szükséges, aktiválja a fejlett üzemmódot a felhasználói profilban.
4. Frissítse a böngészőt **Strg + F5**.

A JavaScript- A fájlt csak egyszer kell integrálni. Ne használja egyszerre a kézi telepítés és az egyik kezeli a piacon.

<a name="dashboard"></a>

## Hajódeszka

1. Nyisson egy műszerfalat és válasszon **Szerkesztés → Térkép hozzáadása**.
2. Válassza ki a három lap egyikét.
3. Rakja be a kártyaszerkesztőbe, és mentse el a kártyát.

| Kártya | Tartalom |
| --- | --- |
| **Stromkosten Manager** | Villamosenergia-költségek, költségvetési forgalmi fények, költségadatok, előrejelzés és havi áttekintés |
| **Energia áramlás - Ma** | Az aktuális nap energiaáramlása a tegnaphoz képest |
| **Energia áramlás - hónap** | A folyó hónap energiaáramlása az előző hónaphoz képest |

<a name="einblicke"></a>

### Nézetek

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

A kártyaszerkesztőben a havi engedményt vagy a költségvetést, az alapárat, annak időszakát és a valutát kell megadni. A villamosenergia-költségeket az energiaelosztó műszerfalból veszik át. A költségvetési jelzőlámpa 80% alatt zöld, 80% felett narancssárga, a költségvetés túllépése esetén piros.

A lehajtható költségek előrejelzése alapértelmezés szerint aktiválódik. Legalább három befejezett napot igényel a folyó havi teljes költségadatokkal. Az éves előrejelzéshez a szükséges megelőző hónapoknak is rendelkezésre kell állniuk. Az éves költségvetés tizenkét havi költségvetésnek felel meg.

<a name="energiefluss"></a>

### Energiaáramlás

Mindkét energiaáramlási térkép a hálózati referenciát, a napenergiát, a tárolást, a hálózati takarmányt, az otthoni fogyasztást és a konfigurált egyedi eszközöket mutatja. A térképszerkesztő a címet, a megjelenítési módot, a fogyasztás összehasonlítását és az egyes eszközök számát (1-24, standard 8) határozza meg.

| Nézet | Tartalom |
| --- | --- |
| Energia | Felhasználás kWh |
| Költségek | Hálózati beszerzési költségek és a berendezések várható költségbecslései |
| Százalék | A teljes energiamérleg aránya |

A szélesség a diagram áramlások mindig megfelel az energia mennyisége kWh. Eszközöket lehet kattintva megjeleníteni további fogyasztási adatok. Ha az egység jelen van, az érzékelő adatai is megnyithatók.

A fogyasztás összehasonlítása az előző nap ugyanazon befejezett óráit vagy az előző hónap ugyanazon befejezett naptári napjait használja. A legnagyobb mért eszköznövekedés 25% és 0,2% között van. kWh (nap) vagy kWh (hónap) kiemelve. Előzetes nulla fogyasztással az abszolút küszöbérték elegendő.

<details>
<summary>Választható YAMLPéldák</summary>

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

Alapáridőszak: `day`, `month` vagy `year`. A költségvetés típusa: `payment` vagy `budget`. Egy üres valutajelzés veszi át az otthoni asszisztens valuta.

**Energia áramlás - Ma**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energia áramlás - hónap**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Modes elérhető: `energy`, `cost` és `percent`. A `title` Beállíthatod a saját kártyád.

Kézi erőforrás kezeléshez, vége YAML A meglévő forráslista hozzáadása:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

A piaci létesítmény esetében: YAMLA Resource Management ehelyett a telepítési párbeszédablakban megjelenő erőforrás-bejegyzést használja.

</details>

<a name="kostenberechnung"></a>

## Költségszámítás

| Példa | Összeg |
| --- | ---: |
| Havi engedmény | 25,00 € |
| Alaphavi ár | 10,90 € |
| Fogyasztási költségvetés | 14,10 € |
| Korábbi fogyasztási költségek | 0,84 € |
| Összes költség | **11,74 €** |
| Fennmaradó költségvetés | **13,26 €** |
| Költségvetési felhasználás | 5,96 % |

A teljes költség a hálózati beszerzési költségekből és az alapárból adódik, levonva belőle a teljes mértékben fedezett átvételi díjat. Az alapárat még nem szabad figyelembe venni a megállapított költségekben. Az alapnapi árakat megszorozzák a tényleges naptári napokkal, az éves alapárakat elosztva tizenkettővel.

<details>
<summary>További iránymutatás a számításról és az adatok minőségéről</summary>

- A fogyasztási költségvetés megfelel a havi költségvetésnek mínusz az alaphavi ár. Pozitív fogyasztási költségvetés esetén a költségvetés felhasználása a nettó hálózati beszerzési költségekre vonatkozik, és legalább nulla százalékos.
- Az előrejelzések a zárt napok lineáris előrejelzésén alapulnak. Az éves előrejelzés figyelembe veszi a már befejezett hónapokat. A történelmi és jövőbeli alapárak a jelenlegi konfiguráción alapulnak. Az előrejelzések nem helyettesítik a villamosenergia-számlázást.
- A napenergia-megtakarítások a napenergia-termelésből és a hálózati betáplálásból, valamint az éves átlagos hálózati beszerzési költségekből származnak. kWh Becsült érték. Az előfeltétel a teljes energiastatisztika, a pozitív energiaellátás és a beállított akkumulátor hiánya. A teljes költségből nem vonják le újra.
- A berendezések költségei a nyilvántartott hálózati beszerzési költségek becsült részei, kivéve az alapárat vagy a tarifában kifejezett alapárat. A fogyasztás növekedése nem bizonyít hibás eszközt.
- Az ismert számlálókat nem számoljuk kétszer. A mérési különbségek és a hiányzó eszközértékek külön kerülnek feltüntetésre. A statisztikai lekérdezés körülbelül ötévente történik. A RecorderAz adatok késhetnek.

</details>

<a name="sprachen-und-währungen"></a>

## Nyelvek és pénznemek

Mind a három kártya és kártyaszerkesztő követi a nyelv Home Assistant42 nyelvi kódot támogat, köztük mind a 24 uniós hivatalos nyelvet.

<details>
<summary>Támogatott nyelvek</summary>

Albán, baszk, fehérorosz, boszniai, bolgár, dán, holland, észt, finn, francia, galíciai, görög, ír, izlandi, olasz, lett, litván, luxemburgi, máltai, macedón, norvég (Bokmål és Nynorsk), lengyel, portugál, román, orosz, szerb (cirill és latin), szlovák, szlovén, spanyol, cseh, török, ukrán, magyar és walesi. Norvég nyelvkód `no` Támogatást is kap.

</details>

A nem támogatott nyelvek, angol. A választás a nyelvi menüben függ Home Assistant ab. A fordítások ellenőrzése a teljesség, de nem minden proofread az anyanyelven.

A valuta választható, függetlenül a nyelv, például EUR, CHF, GBP, USD vagy PLN. A kiválasztott pénznemnek egyeznie kell a rögzített költségadatokkal. Valutaváltás nem történik.

<a name="fehlerbehebung"></a>

## Hiba korrekció

| Probléma | Oldatos injekció |
| --- | --- |
| Új funkciók vagy kártyák hiányoznak | A telepített kiterjesztés és böngésző ellenőrzése **Strg + F5** Frissítés |
| Nincs villamosenergia-költség | A hálózati beszerzési költségek ellenőrzése a műszerfalon |
| Hiányzó egyedi eszközök | Eszközök létrehozása egyéni fogyasztóként az energiaelosztó műszerfalban és a statisztikák ellenőrzése |
| Nincs költségelőrejelzés | Az adott hónapra vonatkozó teljes költségadatok és adott esetben a tarifák bevitele ellenőrzése |
| Nincs éves előrejelzés | Ellenőrizze az előírt teljes előző hónapok |

<a name="aktualisierungen-und-support"></a>

## Frissítések és támogatás

Frissítések találhatók **Beállítások → Frissítések**. A kézi telepítés, helyettesíti a JavaScript- Önmagát.

- [Jelenlegi közzététel és letöltések](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Irányváltás](CHANGELOG.md)
- [Hibák bejelentése és javításokat javasol](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Engedély

független fejlesztésű: [mirkohd1999](https://github.com/mirkohd1999) és JavaScript, SVG és a kapcsolódási pontok Home Assistant. A kártyák nem igényelnek további kártyakönyvtárak vagy felhőszolgáltatások. Automatizált logikai és fordítási tesztek támogatják a fejlődést.

Ez a független közösségi projekt [MITEngedély](LICENSE) és nem hivatalos termék Home Assistant.
