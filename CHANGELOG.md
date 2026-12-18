# Changelog

## Unreleased

- Optional recurring annual billing period with configurable start date, leap-day handling and prorated fixed fees.
- Estimated billing costs, additional payment or refund and suggested monthly instalment within the existing forecast section. Payment estimates assume twelve current instalments; no payment history is inferred.
- Preserve the original calendar-month/year forecasts, card layout, themes and energy-flow cards.
- Localize the new billing settings and labels across all 42 locale codes; add date, statistics, editor and rendering regression tests.

## v1.5.1

- Complete UI translations across 42 European locale codes, covering all 24 official EU languages and additional languages and script variants.
- Localize the original cost card, cost forecast, both Sankey cards, card editors, warning messages, comparisons and percentage mode.
- New Belarusian, Bosnian, Luxembourgish, Norwegian Nynorsk, Welsh, Basque, Galician and Serbian Latin support; normalize regional language codes and retain the Norwegian `no` alias.
- Bundled translations work offline without new dependencies; English fallback for unsupported languages.
- Added localization completeness, placeholder and regional language resolution tests (26 tests total). No changes to energy and cost calculations or existing card configurations.

## v1.5.0

- Optional calendar-based monthly and annual cost projections from complete recorded days and available preceding months.
- Percentage mode, measured device coverage, clickable device details and responsive compact Sankey layout.
- Matched completed-hour/day consumption and recorded-cost comparisons with measured device increase detection.
- Preserve expanded flow details, bypass cache on manual refresh, and cache repeated comparisons.
- Suppress device cost estimates during grid export; protect forecasts from missing import or compensation data.
- Original implementation without third-party card libraries; German and English new labels with fallback.
- Added regression tests; existing three card types and configurations remain supported.

## v1.4.0

- Two independent daily and monthly energy Sankey cards in the same HACS bundle.
- Grid, solar, battery, export, home and configured devices; grouped devices and explicit missing-data handling.
- Energy and estimated cost labels, visual editor, theme support and regression tests.
- Original Stromkosten Manager card and configurations remain unchanged.

## v1.3.0

- Automatic or manually selected currency with localized formatting (no conversion).
- Daily, monthly and annual fixed fees, including calendar-aware historical totals.
- Monthly payment or custom electricity budget.
- Backward-compatible defaults and currency-specific rounding.
- New editor labels in eight languages, English fallback elsewhere.

## v1.2.0

- Today's grid consumption and recorded electricity costs directly from the Energy dashboard.
- Consumption budget excludes the monthly fixed fee; progress and budget colors reflect that budget.
- Missing daily data is indicated; dates use the Home Assistant time zone.
- Localized labels and preserved solar/export accounting.

## v1.1.0

- Automatic solar and grid export detection.
- Deduct recorded export compensation when complete.
- Estimated solar savings and energy statistics in expandable cost details.
- Missing-data indicators and English fallback for new solar labels.

## v1.0.1

- HACS repository validation passed with all checks enabled.
- Catalog submission preparation; no changes to cost calculation.

## v1.0.0

- Public international edition with 33 languages.
- Monthly electricity costs including fixed fee and remaining budget.
- Automatic budget colors, collapsible cost details and monthly history.
- Visual configuration, automatic locale and currency, light and dark themes.
- HACS-compatible dashboard distribution.
