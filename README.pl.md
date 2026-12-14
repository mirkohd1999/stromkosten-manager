<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Tłumaczenie automatyczne. Wiążąca jest niemiecka wersja README. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Twoje koszty energii elektrycznej w skrócie - bezpośrednio w Home Assistant.**

Miej oko na swoje zużycie energii i budżet, oszacować przyszłe koszty energii elektrycznej i wizualizować przepływ energii gospodarstwa domowego.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Zawartość

- [Funkcje](#funktionen)
- [Instalacja](#installation)
- [Deska rozdzielcza](#dashboard)
- [Obliczanie kosztów](#kostenberechnung)
- [Języki i waluty](#sprachen-und-währungen)
- [Korekta błędów](#fehlerbehebung)
- [Aktualizacje i wsparcie](#aktualisierungen-und-support)
- [Licencja](#lizenz)

<a name="funktionen"></a>

## Funkcje

| Obszar | Możliwości |
| --- | --- |
| Koszty energii elektrycznej | Koszty dzienne, łączne koszty miesięczne i do 12 miesięcy z dostępnymi statystykami |
| Budżet | Miesięczny rabat lub własny budżet na energię elektryczną z pozostałą kwotą i budżetowym natężeniem ruchu |
| Opłata za energię elektryczną | podstawowa cena za dzień, miesiąc lub rok; rejestrowane koszty z płyty rozdzielczej energii, nawet dla taryf dynamicznych |
| Prognoza | Szacunkowe koszty miesięczne i roczne oraz spodziewany budżet rezydualny |
| Przepływ energii | SankeyWykresy na dziś i bieżący miesiąc w kWh, koszt lub wartość procentowa |
| Wyposażenie | Urządzenia przylepne, udziały konsumpcyjne, wskaźnik pokrycia i porównania |
| Fotowoltaika | Produkcja energii słonecznej, pasze do sieci, dostępne pasze do taryf i szacowane oszczędności |
| Przechowywanie baterii | Energia ładowania i wyładowania w przepływie energii |
| Deska rozdzielcza | Trzy niezależne karty, graficzne edytory kart, jasne i ciemne wzory, kompaktowy wyświetlacz na smartfonach |
| Języki | Automatyczny wybór języka z 42 kodami językowymi i niezależny wybór waluty |

**Granice:** Prognozy i koszty wyposażenia to szacunki. Jeżeli brakuje danych statystycznych lub są one sprzeczne, nie generowane są wartości mierzone zastępczo. Szacunkowe koszty wyposażenia nie są dostępne w przypadku magazynowania baterii, zasilania sieci, brakujących danych dotyczących kosztów lub niespójnego bilansu energetycznego.

<a name="installation"></a>

## Instalacja

<a name="voraussetzungen"></a>

### Warunki

- Home Assistant Z ustawieniem [Deska rozdzielcza energii](https://www.home-assistant.io/docs/energy/)
- Zapisane koszty referencyjne sieci dla wskaźników kosztów i prognoz
- [Rynek](https://www.home-assistant.io/integrations/marketplace/) Dla zalecanej instalacji

W Stromkosten Manager uznaje się, że: **Rozszerzenie tablicy rozdzielczej** zainstalowane. Nie wymaga się dodatkowych pomocników ani obiektu w ramach "Urządzenia i usługi".

<a name="direkt-über-den-marktplatz"></a>

### Bezpośrednio przez rynek

1. Otwarcie **Ustawienia → Rynek** Lub użyć przycisku instalacji powyżej.
2. Szukaj **Stromkosten Manager**Otwórz hit i wybierz **Instalacja**.
3. Aktualizuj przeglądarkę **Strg + F5** Dodaj pożądane karty do deski rozdzielczej.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternatywa: repozytorium użytkownika

Jeśli projekt nie pojawi się w wyszukiwarce, otwórz **Ustawienia → Marketplace → Dodawanie poprzez link** i dać następujące GitHubAdres:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Zaproś siebie, gdy dzwonisz GitHub- Konto. W razie potrzeby należy wybrać typ **Deska rozdzielcza** Następnie zainstaluj wpis.

<a name="manuell-ohne-marktplatz"></a>

### Podręcznik bez rynku

1. Wczytaj plik [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) W dół.
2. Zapisz je pod `/config/www/stromkosten-manager/stromkosten-manager.js`. Jeśli masz folder `www` Odtworzony, start Home Assistant Nowy.
3. Otwarcie **Ustawienia → Deski rozdzielcze → Resources** i połączenie `/local/stromkosten-manager/stromkosten-manager.js` jako **JavaScriptModuł** dodatkowo. W razie potrzeby aktywuj zaawansowany tryb w profilu użytkownika.
4. Aktualizuj przeglądarkę **Strg + F5**.

W JavaScript-Plik musi być zintegrowany tylko raz. Nie używać jednocześnie instalacji ręcznej i jednej zarządzanej przez rynek.

<a name="dashboard"></a>

## Deska rozdzielcza

1. Otwórz deskę rozdzielczą i wybierz **Edycja → Dodaj mapę**.
2. Wybierz jedną z trzech kart.
3. Ustaw go w edytorze kart i zapisz kartę.

| Karta | Zawartość |
| --- | --- |
| **Stromkosten Manager** | Koszty energii elektrycznej, budżetowe światła drogowe, szczegóły kosztów, prognoza i przegląd miesięczny |
| **Przepływ energii - dzisiaj** | Przepływ energii dnia bieżącego w porównaniu do wczoraj |
| **Przepływ energii - miesiąc** | Przepływ energii w bieżącym miesiącu w porównaniu z poprzednim miesiącem |

<a name="einblicke"></a>

### Widok

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

W edytorze kart ustawiasz miesięczny rabat lub swój budżet, cenę bazową, okres i walutę. Koszty energii elektrycznej są przenoszone z deski rozdzielczej energii. W przypadku przekroczenia budżetu światło drogowe jest zielone poniżej 80%, pomarańczowe powyżej 80% i czerwone.

Składana prognoza kosztów jest domyślnie aktywowana. Wymaga to co najmniej trzech ukończonych dni z pełnymi danymi kosztowymi bieżącego miesiąca. W odniesieniu do rocznej prognozy muszą być również dostępne niezbędne wcześniejsze miesiące. Roczny budżet odpowiada dwunastu bieżącym budżetom miesięcznym.

<a name="energiefluss"></a>

### Przepływ energii

Oba mapy przepływu energii pokazują odniesienia do sieci, produkcji energii słonecznej, magazynowania, zasilania sieci, zużycia domu i skonfigurowanych urządzeń indywidualnych. W edytorze map można ustawić tytuł, tryb wyświetlania, porównanie zużycia oraz liczbę poszczególnych urządzeń (1- 24, standard 8).

| Widok | Zawartość |
| --- | --- |
| Energia | Zużycie kWh |
| Koszty | Koszty zakupu sieci i szacunkowe koszty przewidywalnego sprzętu |
| Procent | Udział całkowitego bilansu energetycznego |

Szerokość diagramu zawsze odpowiada ilości energii w kWh. Urządzenia mogą być włączone, aby wyświetlić dalsze szczegóły zużycia. Jeżeli jednostka jest obecna, można również otworzyć szczegóły czujników.

Porównanie zużycia stosuje te same godziny, które zostały ukończone w poprzednim dniu lub te same dni kalendarzowe w poprzednim miesiącu. Największy zmierzony wzrost urządzenia wynosi od 25% i 0,2 kWh (dzień) lub kWh (miesiąc) podkreślone. W przypadku wcześniejszego zerowego zużycia, próg bezwzględny jest wystarczający.

<details>
<summary>Opcjonalnie YAMLPrzykłady</summary>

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

Okres ceny bazowej: `day`, `month` lub `year`Rodzaj budżetu: `payment` lub `budget`. Puste wskazanie waluty przejmuje walutę asystenta domu.

**Przepływ energii - dzisiaj**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Przepływ energii - miesiąc**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Dostępne sposoby: `energy`, `cost` oraz `percent`Z `title` Możesz ustawić własny tytuł karty.

Dla manualnego zarządzania zasobami, over YAML Dodaj istniejącą listę zasobów do:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

W przypadku instalacji rynkowej obejmującej: YAMLZarządzanie zasobami wykorzystuje natomiast wpis zasobów wyświetlany w oknie instalacji.

</details>

<a name="kostenberechnung"></a>

## Obliczanie kosztów

| Przykład | Kwota |
| --- | ---: |
| Miesięczny rabat | 25,00 € |
| Podstawowa cena miesięczna | 10,90 € |
| Budżet konsumpcyjny | 14,10 € |
| Poprzednie koszty konsumpcji | 0,84 € |
| Koszty ogółem | **11,74 €** |
| Pozostały budżet | **13,26 €** |
| Wykorzystanie budżetu | 5,96 % |

Całkowite koszty wynikają z kosztów zakupu sieci powiększonych o cenę bazową pomniejszoną o w pełni pokrytą stawkę celną. Cena podstawowa nie może być już uwzględniona w odnotowanych kosztach. Podstawowe dzienne ceny są mnożone przez rzeczywiste dni kalendarzowe, podstawowe roczne ceny podzielone przez dwanaście.

<details>
<summary>Dalsze wytyczne dotyczące obliczania i jakości danych</summary>

- Budżet konsumpcyjny odpowiada budżetowi miesięcznemu pomniejszonemu o podstawową cenę miesięczną. W przypadku pozytywnego budżetu konsumpcyjnego wykorzystanie budżetu odnosi się do kosztów zakupu netto sieci i jest określone co najmniej jako zero procent.
- Prognozy opierają się na liniowej projekcji zamkniętych dni. W prognozie rocznej uwzględnia się istniejące ukończone miesiące. Historyczne i przyszłe ceny bazowe opierają się na obecnej konfiguracji. Prognozy nie zastępują rozliczeń za energię elektryczną.
- Oszczędności energii słonecznej pochodzą z produkcji energii słonecznej minus pasza sieciowa i średnich kosztów zakupu sieci rocznie. kWh oszacowano. Warunkiem wstępnym jest pełna statystyka energetyczna, pozytywny dostęp do sieci i brak skonfigurowanej baterii. Nie jest on ponownie odliczany od kosztów całkowitych.
- Koszty wyposażenia są szacowanymi udziałami zarejestrowanych kosztów zakupu sieci, z wyłączeniem ceny bazowej lub subwencji taryfowej. Wzrost konsumpcji nie jest dowodem wadliwego urządzenia.
- Znane podliczniki nie są liczone dwa razy. Różnice w pomiarach i brakujące wartości urządzenia są wykazywane oddzielnie. Zapytanie statystyczne odbywa się około co pięć minut. W RecorderDane mogą być opóźnione.

</details>

<a name="sprachen-und-währungen"></a>

## Języki i waluty

Wszystkie trzy karty i edytorów kart postępuj zgodnie z językiem Home Assistant. Obsługuje 42 kody językowe, w tym wszystkie 24 języki urzędowe UE.

<details>
<summary>Obsługiwane języki</summary>

Albański, baskijski, białoruski, bośniacki, bułgarski, duński, holenderski, angielski, estoński, fiński, francuski, galicyjski, grecki, irlandzki, islandzki, włoski, łotewski, litewski, luksemburski, maltański, macedoński, norweski (Bokmål i Nynorsk), polski, portugalski, rumuński, rosyjski, serbski (cyrylica i łacina), słowacki, słoweński, hiszpański, czeski, turecki, ukraiński, węgierski i walijski. Kod języka norweskiego `no` Jest również wspierany.

</details>

Dla języków nieobsługiwanych używa się języka angielskiego. Wybór w menu językowym zależy od Home Assistant ab. Tłumaczenia są sprawdzane pod względem kompletności, ale nie wszystkie są sprawdzane w języku ojczystym.

Waluta jest wybierana niezależnie od języka, na przykład EUR, CHF, GBP, USD lub PLN. Wybrana waluta musi odpowiadać zapisanym kosztom. Konwersja waluty nie ma miejsca.

<a name="fehlerbehebung"></a>

## Korekta błędów

| Problem | Roztwór |
| --- | --- |
| Brak nowych funkcji lub kart | Sprawdź zainstalowane rozszerzenie i przeglądarkę **Strg + F5** Aktualizacja |
| Brak kosztów energii elektrycznej | Sprawdź koszty zakupu sieci w desce rozdzielczej energii |
| Brak poszczególnych urządzeń | Ustaw urządzenia jako indywidualnych konsumentów w pulpicie rozdzielczym energii i sprawdź statystyki |
| Brak prognozy kosztów | Sprawdzić pełne dane dotyczące kosztów za bieżący miesiąc oraz, w stosownych przypadkach, wprowadzić taryfy |
| Brak prognozy rocznej | Sprawdź wymagane pełne poprzednie miesiące |

<a name="aktualisierungen-und-support"></a>

## Aktualizacje i wsparcie

Aktualizacje można znaleźć pod **Ustawienia → Aktualizacje**. Ręczną instalację, można zastąpić JavaScript- Złóż sam.

- [Bieżąca publikacja i pobieranie](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Zmień kurs](CHANGELOG.md)
- [Zgłaszanie błędów i proponowanie ulepszeń](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licencja

niezależnie opracowane przez [mirkohd1999](https://github.com/mirkohd1999) z JavaScript, SVG oraz interfejsów Home Assistant. Karty nie wymagają dodatkowych bibliotek kart lub usług w chmurze. Automatyczne testy logiczne i tłumaczeniowe wspierają rozwój.

Ten niezależny projekt wspólnotowy jest pod [MITLicencja](LICENSE) i nie jest oficjalnym produktem Home Assistant.
