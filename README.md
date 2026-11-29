# Stromkosten Manager

Eigenständige deutschsprachige Home-Assistant-Integration – Beta 0.1.0.

## Installation ohne YAML

[![In HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=integration)

1. In HACS unter den drei Punkten „Benutzerdefinierte Repositorys“ wählen.
2. https://github.com/mirkohd1999/stromkosten-manager eintragen, Kategorie Integration auswählen.
3. Stromkosten Manager herunterladen und Home Assistant neu starten.
4. Einstellungen → Geräte & Dienste → Integration hinzufügen → Stromkosten Manager.
5. Netzbezugszähler auswählen und monatlichen Abschlag, Grundpreis und Arbeitspreis eingeben.
6. Die erzeugten Sensoren über „Zum Dashboard hinzufügen“ anzeigen.

## Berechnung

Monatskosten = Netzbezug in kWh × Arbeitspreis + voller monatlicher Grundpreis.
Verbleibender Abschlag = Abschlag − Monatskosten.
Die Integration nutzt Langzeitstatistiken des Recorders und aktualisiert alle zehn Minuten.
Erforderlich ist ein kumulativer Energiezähler mit Summenstatistik. Fehlende Daten werden nicht als null ausgegeben. Der erste Monat kann unvollständig sein. Jahreswerte beziehen sich auf das Kalenderjahr. Der Abschlag ist ein Budget, keine bestätigte Zahlung. Tarifänderungen berechnen historische Monate rückwirkend neu. Keine Einspeisevergütung. Prognosen sind Schätzungen.

## Beta-Status

Noch nicht in einem echten Home Assistant getestet. Keine automatische Dashboard-Erstellung. Noch keine Aufnahme in den offiziellen HACS-Katalog. Tarifhistorie und weitere Tests stehen aus.
