<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Automatically translated. The German README is authoritative. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Your electricity costs at a glance – directly in Home Assistant.**

Keep an eye on your power consumption and budget, estimate future electricity costs and visualize your household’s energy flow.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Content

- [Functions](#funktionen)
- [Installation](#installation)
- [Dashboard](#dashboard)
- [Cost calculation](#kostenberechnung)
- [Languages and Currencies](#sprachen-und-währungen)
- [Error correction](#fehlerbehebung)
- [Updates and Support](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Functions

| Area | Opportunities |
| --- | --- |
| Electricity costs | Daily costs, total monthly costs and up to 12 months with available statistics |
| Budget | Monthly discount or own electricity budget with remaining amount and budget traffic light |
| Electricity tariff | basic price per day, month or year; recorded costs from the energy dashboard, even for dynamic tariffs |
| Forecast | Estimated monthly and annual costs and expected residual budget |
| Energy flow | SankeyCharts for today and the current month in kWh, cost or percentage |
| Equipment | Clickable devices, consumption shares, coverage rate and comparisons |
| Photovoltaics | Solar production, grid feed-in, available feed-in tariff and estimated savings |
| Battery storage | Charge and discharge energy in the energy flow |
| Dashboard | Three independent cards, graphical card editors, bright and dark designs, compact display on smartphones |
| Languages | Automatic language selection with 42 language codes and independent currency selection |

**Limits:** Forecasts and equipment costs are estimates. If statistics are missing or conflicting, no substitute measured values are generated. Equipment cost estimates are not available for battery storage, grid feed-in, missing cost data or inconsistent energy balance.

## Installation

<a name="voraussetzungen"></a>

### Conditions

- Home Assistant With set up [Energy Dashboard](https://www.home-assistant.io/docs/energy/)
- Recorded network reference costs for cost indicators and forecasts
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) For the recommended installation

The Stromkosten Manager shall be deemed to: **Dashboard extension** installed. No additional helpers or a facility under “Devices & Services” are required.

<a name="direkt-über-den-marktplatz"></a>

### Directly via the marketplace

1. Opening **Settings → Marketplace** Or use the installation button above.
2. Search for **Stromkosten Manager**Open the hit and choose **Installation**.
3. Update the browser with **Strg + F5** Add the desired cards to the dashboard.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternative: Custom repository

If the project does not appear in the search, open **Settings → Marketplace → Adding via link** and give the following GitHubAddress:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Invite Yourself When Called GitHub-Account. Select the type if necessary **Dashboard** Then install the entry.

<a name="manuell-ohne-marktplatz"></a>

### Manual without marketplace

1. Load the file [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) down.
2. Save them under `/config/www/stromkosten-manager/stromkosten-manager.js`. If you have the folder `www` Re-created, start Home Assistant new.
3. Opening **Settings → Dashboards → ⋮ → Resources** and joining `/local/stromkosten-manager/stromkosten-manager.js` as **JavaScriptModule** in addition. If necessary, activate the advanced mode in the user profile.
4. Update the browser with **Strg + F5**.

The JavaScript-File only needs to be integrated once. Do not simultaneously use a manual installation and one managed through the marketplace.

## Dashboard

1. Open a dashboard and choose **Edit → Add map**.
2. Select one of the three cards.
3. Set it up in the card editor and save the card.

| Card | Content |
| --- | --- |
| **Stromkosten Manager** | Electricity costs, budget traffic lights, cost details, forecast and monthly overview |
| **Energy Flow – Today** | Energy flow of the current day compared to yesterday |
| **Energy Flow – Month** | Energy flow of the current month compared to the previous month |

<a name="einblicke"></a>

### Views

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

In the card editor, you set the monthly discount or your budget, the base price, its period and the currency. The electricity costs are taken over from the energy dashboard. The budget traffic light is green below 80%, orange above 80% and red if the budget is exceeded.

The foldable cost forecast is activated by default. It requires at least three completed days with full cost data of the current month. For the annual forecast, the necessary previous months must also be available. The annual budget corresponds to twelve current monthly budgets.

<a name="energiefluss"></a>

### Energy flow

Both energy flow maps show grid reference, solar production, storage, grid feed, home consumption and configured individual devices. In the map editor, you can set title, display mode, consumption comparison and the number of individual devices (1-24, standard 8).

| View | Content |
| --- | --- |
| Energy | Consumption in kWh |
| Costs | Network purchase costs and predictable equipment cost estimates |
| Percentage | Share of total energy balance |

The width of the diagram flows always corresponds to the amount of energy in kWh. Devices can be clicked on to display further consumption details. If the entity is present, the sensor details can also be opened.

Consumption comparisons shall use the same completed hours of the previous day or the same completed calendar days of the previous month. The largest measured device increase is from 25% and 0.2 kWh (day) or 1 kWh (month) highlighted. With a prior zero consumption, the absolute threshold is sufficient.

<details>
<summary>Optional YAMLExamples</summary>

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

Basic price period: `day`, `month` or `year`. Type of budget: `payment` or `budget`. An empty currency indication takes over the home assistant currency.

**Energy Flow – Today**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Energy Flow – Month**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Modes available: `energy`, `cost` and `percent`. With `title` You can set your own card title.

For manual resource management, over YAML Add the existing resource list to:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

In the case of a marketplace installation with YAMLResource Management instead uses the resource entry displayed in the installation dialog.

</details>

<a name="kostenberechnung"></a>

## Cost calculation

| Example | Amount |
| --- | ---: |
| Monthly discount | 25,00 € |
| Basic Monthly Price | 10,90 € |
| Consumption budget | 14,10 € |
| Previous consumption costs | 0,84 € |
| Total costs | **11,74 €** |
| Remaining budget | **13,26 €** |
| Budget utilisation | 5,96 % |

Total costs result from network purchase costs plus base price minus fully covered feed-in tariff. The basic price must not already be included in the recorded costs. Basic daily prices are multiplied by the actual calendar days, basic annual prices divided by twelve.

<details>
<summary>Further guidance on calculation and data quality</summary>

- The consumption budget corresponds to the monthly budget minus the basic monthly price. In the case of a positive consumption budget, the budget utilization refers to the net grid purchase costs and is specified at least as zero percent.
- Forecasts are based on a linear projection of closed days. The annual forecast shall take into account existing completed months. Historical and future base prices are based on the current configuration. Forecasts do not replace electricity billing.
- The solar savings are derived from solar production minus grid feed and average grid purchase costs per year. kWh estimated. The prerequisite is complete energy statistics, positive power supply and no configured battery. It is not deducted from the total cost again.
- Equipment costs are estimated shares of the recorded network purchase costs, excluding base price or feed-in tariff. An increase in consumption is not evidence of a defective device.
- Known subcounters are not counted twice. Measurement differences and missing device values are shown separately. The statistical query takes place approximately every five minutes. The RecorderData may be delayed.

</details>

<a name="sprachen-und-währungen"></a>

## Languages and Currencies

All three cards and card editors follow the language of Home Assistant. It supports 42 language codes including all 24 EU official languages.

<details>
<summary>Supported languages</summary>

Albanian, Basque, Belarusian, Bosnian, Bulgarian, Danish, Dutch, English, Estonian, Finnish, French, Galician, Greek, Irish, Icelandic, Italian, Latvian, Lithuanian, Luxembourgish, Maltese, Macedonian, Norwegian (Bokmål and Nynorsk), Polish, Portuguese, Romanian, Russian, Serbian (Cyrillic and Latin), Slovak, Slovenian, Spanish, Czech, Turkish, Ukrainian, Hungarian and Welsh. The Norwegian language code `no` It is also supported.

</details>

For unsupported languages, English is used. The selection in the language menu depends on Home Assistant ab. The translations are checked for completeness, but not all are proofread in the native language.

The currency is selectable regardless of the language, for example EUR, CHF, GBP, USD or PLN. The selected currency must match the recorded cost data. A currency conversion does not take place.

<a name="fehlerbehebung"></a>

## Error correction

| Problem | Solution |
| --- | --- |
| New functions or cards are missing | Check installed extension and browser with **Strg + F5** Update |
| No electricity costs | Check network purchase costs in the energy dashboard |
| Individual devices missing | Set up devices as individual consumers in the energy dashboard and check statistics |
| No cost forecast | Check full cost data for the current month and feed-in tariffs if applicable |
| No annual forecast | Check the required complete previous months |

<a name="aktualisierungen-und-support"></a>

## Updates and Support

Updates can be found under **Settings → Updates**. With manual installation, you replace the JavaScript-file itself.

- [Current publication and downloads](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Change course](CHANGELOG.md)
- [Report errors and suggest improvements](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licence

independently developed by [mirkohd1999](https://github.com/mirkohd1999) with JavaScript, SVG and the interfaces of Home Assistant. The cards do not require additional card libraries or cloud services. Automated logic and translation tests support development.

This independent community project is under [MITLicence](LICENSE) and is not an official product of Home Assistant.
