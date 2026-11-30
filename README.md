# Stromkosten Manager – Dashboard-Karte 0.3.1 Beta

Eigenständige deutsche Karte für Home Assistant. Sie nutzt die vorhandenen Kostenstatistiken des Energie-Dashboards. Keine Python-Integration, keine Helfer, kein YAML.

## Wechsel von Version 0.1.x

Die alte Integration in Geräte & Dienste entfernen, falls eingerichtet. Das alte HACS-Repository (Kategorie Integration) deinstallieren und Home Assistant neu starten. Anschließend als Dashboard-Repository hinzufügen.

## Installation

[In HACS öffnen](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)

1. In HACS das Repository https://github.com/mirkohd1999/stromkosten-manager unter Benutzerdefinierte Repositorys als Dashboard hinzufügen.
2. Herunterladen und Browser neu laden.
3. Dashboard bearbeiten, Karte hinzufügen, Stromkosten Manager auswählen.
4. Abschlag und Grundpreis eingeben. Fertig.

Voraussetzung: Im Energie-Dashboard muss Netzbezug mit Stromkosten eingerichtet sein. Die Karte liest dessen Kostenstatistik, einschließlich historischer Arbeitspreise. Einspeisevergütung wird nicht abgezogen. Grundpreis wird jeweils vollständig addiert und darf nicht bereits in der Kostenstatistik enthalten sein. Historische Grundpreise werden nicht gespeichert. Fehlende Monatsdaten werden nicht als null dargestellt.

Beta: Noch nicht in einem echten Home Assistant getestet. Nicht im offiziellen HACS-Katalog.

Die Budgetanzeige wechselt zwischen Grün (unter 80 %), Orange (ab 80 % bis 100 %) und Rot (Abschlag überschritten). Betrag, Status und Balken verwenden dieselbe Farbe.

## International edition

![Illustrative preview with example values](docs/preview.svg)

Automatically uses Home Assistant's language and currency. All 24 EU official languages plus Norwegian, Icelandic, Ukrainian, Russian, Turkish, Catalan, Serbian, Albanian and Macedonian. Other languages fall back to English. Translations are not professionally reviewed. Currency formatting does not convert values: configure budget and fixed fee in the currency used by your Energy dashboard.

[Install with HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin). Add the repository as a dashboard if needed. No YAML required.
