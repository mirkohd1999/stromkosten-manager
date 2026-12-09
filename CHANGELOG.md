# Changelog

## Unreleased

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
