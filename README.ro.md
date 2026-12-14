<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Traducere automată. Versiunea germană a README este cea de referință. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Costurile dvs. de energie electrică dintr-o privire direct în Home Assistant.**

Fiţi atenţi la consumul de energie şi la bugetul dumneavoastră, estimaţi costurile viitoare ale energiei electrice şi vizualizaţi fluxul de energie al gospodăriei.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Conţinut

- [Funcții](#funktionen)
- [Instalarea](#installation)
- [Tablou de bord](#dashboard)
- [Calculul costurilor](#kostenberechnung)
- [Limbi și monede](#sprachen-und-währungen)
- [Corecție de eroare](#fehlerbehebung)
- [Actualizări și sprijin](#aktualisierungen-und-support)
- [Licență](#lizenz)

<a name="funktionen"></a>

## Funcții

| Zonă | Oportunități |
| --- | --- |
| Costuri cu energia electrică | Costuri zilnice, costuri lunare totale și până la 12 luni cu statistici disponibile |
| Buget | Reducere lunară sau buget propriu al energiei electrice cu suma rămasă și semaforul bugetar |
| Tariful pentru energie electrică | preţ de bază pe zi, lună sau an; costuri înregistrate din tabloul de bord energetic, chiar şi pentru tarife dinamice |
| Prognoza | Costuri lunare și anuale estimate și bugetul rezidual preconizat |
| Fluxul de energie | SankeyGrafice pentru astăzi și luna curentă în kWh, cost sau procent |
| Echipament | Dispozitive click, cote de consum, rata de acoperire și comparații |
| Fotovoltaice | Producția solară, alimentarea cu rețea, tarifele de alimentare disponibile și economiile estimate |
| Depozitarea bateriilor | Încărcarea și descărcarea energiei în fluxul energetic |
| Tablou de bord | Trei cărți independente, editori de cărți grafice, design luminos și întunecat, ecran compact pe smartphone-uri |
| Limbi | Selecţia automată a limbii cu 42 de coduri lingvistice şi selecţia independentă a monedei |

**Limite:** Previziunile și costurile echipamentelor sunt estimări. În cazul în care statisticile lipsesc sau sunt contradictorii, nu sunt generate valori măsurate înlocuitoare. Estimările costurilor echipamentelor nu sunt disponibile pentru stocarea bateriilor, alimentarea cu rețea, datele privind costurile lipsă sau echilibrul energetic inconsecvent.

<a name="installation"></a>

## Instalarea

<a name="voraussetzungen"></a>

### Condiții

- Home Assistant Cu aranjament [Tablou de bord energetic](https://www.home-assistant.io/docs/energy/)
- Costurile de referință înregistrate ale rețelei pentru indicatorii de cost și previziuni
- [Piață](https://www.home-assistant.io/integrations/marketplace/) Pentru instalarea recomandată

ă Stromkosten Manager se consideră: **Extinderea tabloului de bord** instalat. Nu este nevoie de ajutoare suplimentare sau de o facilitate în cadrul

<a name="direkt-über-den-marktplatz"></a>

### Direct prin piata

1. Deschidere **Configurări → Marketplace** Sau utilizați butonul de instalare de mai sus.
2. Caută **Stromkosten Manager**Deschide lovitura şi alege **Instalarea**.
3. Actualizează browserul cu **Strg + F5** Adăugați cărțile dorite la bord.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativă: Depozit personalizat

Dacă proiectul nu apare în căutare, deschide **Configurări → Marketplace → Adăugarea prin link** și să dea următoarele GitHubAdresa:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Invită - te când eşti chemat GitHub- Conte. Alegeți tipul dacă este necesar **Tablou de bord** Apoi instalaţi intrarea.

<a name="manuell-ohne-marktplatz"></a>

### Manual fără piață

1. Încarcă fișierul [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Jos.
2. Salvați-le sub `/config/www/stromkosten-manager/stromkosten-manager.js`. Dacă aveți dosarul `www` Re-creat, start Home Assistant Nou.
3. Deschidere **Configurări → Tablouri de bord →** și aderarea `/local/stromkosten-manager/stromkosten-manager.js` cum **JavaScriptModul** în plus. Dacă este necesar, activați modul avansat în profilul utilizatorului.
4. Actualizează browserul cu **Strg + F5**.

ă JavaScript-Fişierul trebuie să fie integrat o singură dată. Nu utilizaţi simultan o instalaţie manuală şi una gestionată prin piaţă.

<a name="dashboard"></a>

## Tablou de bord

1. Deschide un tablou de bord și alege **Editează → Adaugă hartă**.
2. Alege una dintre cele trei cărţi.
3. Configurați-l în editorul de card și salvați cardul.

| Card | Conţinut |
| --- | --- |
| **Stromkosten Manager** | Costuri cu energia electrică, semafoare bugetare, detalii privind costurile, prognoza și prezentarea lunară |
| **Ploaia energetică de astăzi** | Fluxul energetic al zilei curente comparativ cu ieri |
| **Fluxul energetic** | Fluxul de energie al lunii în curs faţă de luna precedentă |

<a name="einblicke"></a>

### Vizualizări

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

În editorul de carduri, setați discount lunar sau bugetul, prețul de bază, perioada și moneda. Costurile energiei electrice sunt preluate din tabloul de bord al energiei. Semaforul bugetar este verde sub 80%, portocaliu peste 80% și roșu dacă bugetul este depășit.

Previziunile privind costurile pliabile sunt activate implicit. Aceasta necesită cel puțin trei zile finalizate cu date complete privind costurile lunii în curs. Pentru previziunile anuale, lunile precedente necesare trebuie, de asemenea, să fie disponibile. Bugetul anual corespunde celor douăsprezece bugete lunare curente.

<a name="energiefluss"></a>

### Fluxul de energie

Ambele hărți ale fluxului de energie prezintă referință pentru rețea, producția solară, stocarea, alimentarea cu rețele, consumul la domiciliu și dispozitivele individuale configurate. În editorul de hărți, puteți seta titlul, modul de afișare, compararea consumului și numărul de dispozitive individuale (1-24, standard 8).

| Vizualizare | Conţinut |
| --- | --- |
| Energie | Consumul în kWh |
| Costuri | Costuri de achiziție de rețea și estimări previzibile ale costurilor echipamentelor |
| Procentaj | Ponderea soldului energetic total |

Lăţimea fluxurilor diagramei corespunde întotdeauna cantităţii de energie din kWh. Dispozitivele pot fi activate pentru a afișa detalii suplimentare privind consumul. Dacă entitatea este prezentă, detaliile senzorilor pot fi, de asemenea, deschise.

Comparaţiile de consum trebuie să utilizeze aceleaşi ore completate din ziua precedentă sau aceleaşi zile calendaristice completate din luna precedentă. Cea mai mare creștere a dispozitivului măsurat este de la 25% și 0.2 kWh (zi) sau 1 kWh (luna) subliniat. În cazul consumului anterior zero, pragul absolut este suficient.

<details>
<summary>Opțional YAMLExemple</summary>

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

Perioada de preț de bază: `day`, `month` sau `year`. Tipul bugetului: `payment` sau `budget`. O indicație monetară goală preia moneda asistent acasă.

**Ploaia energetică de astăzi**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Fluxul energetic**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Moduri disponibile: `energy`, `cost` şi `percent`Cu... `title` Puteți seta propriul titlu card.

Pentru gestionarea manuală a resurselor, terminat YAML Adăugați lista de resurse existentă la:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

În cazul unei instalații de piață care cuprinde: YAMLManagementul resurselor utilizează în schimb intrarea resurselor afișată în dialogul de instalare.

</details>

<a name="kostenberechnung"></a>

## Calculul costurilor

| Exemplu | Sumă |
| --- | ---: |
| Reducere lunară | 25,00 € |
| Preț lunar de bază | 10,90 € |
| Bugetul pentru consum | 14,10 € |
| Costurile de consum anterioare | 0,84 € |
| Costuri totale | **11,74 €** |
| Bugetul rămas | **13,26 €** |
| Utilizarea bugetului | 5,96 % |

Costurile totale rezultă din costurile de achiziție a rețelei plus prețul de bază minus tariful de alimentare acoperit integral. Prețul de bază nu trebuie să fie deja inclus în costurile înregistrate. Prețurile zilnice de bază sunt înmulțite cu zilele calendaristice reale, prețurile anuale de bază împărțite la douăsprezece.

<details>
<summary>Orientări suplimentare privind calcularea și calitatea datelor</summary>

- Bugetul de consum corespunde bugetului lunar minus preţul lunar de bază. În cazul unui buget de consum pozitiv, utilizarea bugetară se referă la costurile de achiziție a rețelei nete și este specificată cel puțin ca zero la sută.
- Prognozele se bazează pe o proiecție liniară de zile închise. Previziunile anuale iau în considerare lunile finalizate existente. Prețurile de bază istorice și viitoare se bazează pe configurația actuală. Prognozele nu înlocuiesc facturarea energiei electrice.
- Economiile solare sunt derivate din producția solară minus energia din rețea și costurile medii de achiziție a rețelei pe an. kWh estimate. Premisa este statistica completă a energiei, acces pozitiv la rețea și fără baterie configurată. Nu se deduce din costul total din nou.
- Costurile cu echipamentele sunt părți estimate la costurile de achiziție a rețelei înregistrate, cu excepția prețului de bază sau a tarifului de alimentare. O creștere a consumului nu este o dovadă a unui dispozitiv defect.
- Întâlnirile cunoscute nu sunt numărate de două ori. Diferențele de măsurare și valorile lipsă ale dispozitivului sunt indicate separat. Interogarea statistică are loc aproximativ la fiecare cinci minute. ă RecorderDatele pot fi întârziate.

</details>

<a name="sprachen-und-währungen"></a>

## Limbi și monede

Toţi cei trei editori de cărţi şi cărţi urmează limbajul Home Assistant. Acesta sprijină 42 de coduri lingvistice, inclusiv toate cele 24 de limbi oficiale ale UE.

<details>
<summary>Limbi acceptate</summary>

Albaneză, bască, belarusă, bosniacă, bulgară, daneză, olandeză, engleză, estonă, finlandeză, franceză, galiciană, greacă, irlandeză, islandeză, italiană, letonă, lituaniană, luxemburgheză, malteză, macedoneană, norvegiană (Bokmål și Nynorsk), poloneză, portugheză, română, rusă, sârbă (cirilică și latină), slovacă, slovenă, spaniolă, cehă, turcă, ucraineană, maghiară și galeză. Codul lingvistic norvegian `no` Acesta este, de asemenea, sprijinit.

</details>

Pentru limbile nesusţinute, se utilizează limba engleză. Selecţia în meniul lingvistic depinde de Home Assistant ab. Traducerile sunt verificate pentru a fi complete, dar nu toate sunt corecte în limba maternă.

Moneda este selectabilă indiferent de limbă, de exemplu EUR, CHF, GBP, USD sau PLN. Moneda selectată trebuie să corespundă datelor privind costurile înregistrate. O conversie monetară nu are loc.

<a name="fehlerbehebung"></a>

## Corecție de eroare

| Problemă | Soluţie |
| --- | --- |
| Lipsesc funcţii sau cărţi noi | Verificați extensia instalată și browserul cu **Strg + F5** Actualizează |
| Fără costuri cu energia electrică | Verificarea costurilor de achiziție a rețelei în tabloul de bord al energiei |
| Dispozitive individuale lipsă | Configurarea dispozitivelor ca consumatori individuali în tabloul de bord al energiei și verificarea statisticilor |
| Nu se preconizează costuri | Verificarea datelor complete privind costurile pentru luna curentă și tarifele de alimentare, dacă este cazul |
| Nicio prognoză anuală | Verificați toate lunile anterioare necesare |

<a name="aktualisierungen-und-support"></a>

## Actualizări și sprijin

Actualizările pot fi găsite sub **Configurări → Actualizări**. Cu instalare manuală, înlocuiți JavaScript- File în sine.

- [Publicații și descărcări curente](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Schimbă cursul](CHANGELOG.md)
- [Raportează erorile și sugerează îmbunătățiri](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licență

dezvoltat independent de [mirkohd1999](https://github.com/mirkohd1999) cu JavaScript, SVG și interfețele Home Assistant. Cardurile nu necesită biblioteci de carduri suplimentare sau servicii de cloud. Logica automată și teste de traducere sprijină dezvoltarea.

Acest proiect comunitar independent este sub [MITLicență](LICENSE) și nu este un produs oficial al Home Assistant.
