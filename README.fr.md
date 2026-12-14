<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Traduction automatique. Le README allemand fait référence. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Votre électricité coûte en un coup d'oeil – directement dans Home Assistant.**

Gardez un œil sur votre consommation d'énergie et votre budget, évaluez les coûts futurs de l'électricité et visualisez le flux énergétique de votre ménage.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Contenu

- [Fonctions](#funktionen)
- [Installation](#installation)
- [Tableau de bord](#dashboard)
- [Calcul des coûts](#kostenberechnung)
- [Langues et devises](#sprachen-und-währungen)
- [Correction d'erreur](#fehlerbehebung)
- [Mises à jour et soutien](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Fonctions

| Domaine | Possibilités |
| --- | --- |
| Coûts de l'électricité | Coûts quotidiens, coûts mensuels totaux et jusqu'à 12 mois avec les statistiques disponibles |
| Budget | Réduction mensuelle ou budget propre de l'électricité avec le montant restant et le feu de circulation budget |
| Tarif de l'électricité | prix de base par jour, mois ou année; coûts enregistrés à partir du tableau de bord énergétique, même pour les tarifs dynamiques |
| Prévisions | Coûts mensuels et annuels estimatifs et budget résiduel prévu |
| Flux d'énergie | SankeyGraphiques pour aujourd'hui et le mois en cours kWh, coût ou pourcentage |
| Matériel | Dispositifs cliquables, parts de consommation, taux de couverture et comparaisons |
| Photovoltaïque | Production solaire, alimentation en réseau, tarifs disponibles et économies estimées |
| Stockage des batteries | Énergie de charge et de décharge dans le flux d'énergie |
| Tableau de bord | Trois cartes indépendantes, éditeurs de cartes graphiques, designs lumineux et sombres, affichage compact sur smartphones |
| Langues | Sélection automatique de la langue avec 42 codes de langue et sélection de devises indépendante |

**Limites:** Les prévisions et les coûts du matériel sont des estimations. Si les statistiques sont manquantes ou contradictoires, aucune valeur mesurée de remplacement n'est produite. On ne dispose pas d'estimations du coût de l'équipement pour le stockage des batteries, l'alimentation du réseau, l'absence de données sur les coûts ou l'incohérence du bilan énergétique.

## Installation

<a name="voraussetzungen"></a>

### Conditions

- Home Assistant Avec configuration [Tableau de bord de l'énergie](https://www.home-assistant.io/docs/energy/)
- Coûts de référence du réseau enregistrés pour les indicateurs de coûts et les prévisions
- [Marché](https://www.home-assistant.io/integrations/marketplace/) Pour l'installation recommandée

Les Stromkosten Manager sont réputées: **Extension du tableau de bord** installé. Il n'est pas nécessaire de recourir à des aides supplémentaires ou à une installation dans le cadre d'un programme de services et d'appareils.

<a name="direkt-über-den-marktplatz"></a>

### Directement via le marché

1. Ouverture **Paramètres → Marché** Ou utilisez le bouton d'installation ci-dessus.
2. Rechercher **Stromkosten Manager**Ouvrez le bouton et choisissez **Installation**.
3. Mettre à jour le navigateur avec **Strg + F5** Ajouter les cartes souhaitées au tableau de bord.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternative : dépôt personnalisé

Si le projet n'apparaît pas dans la recherche, ouvrir **Paramètres → Marché → Ajout via un lien** et donner ce qui suit: GitHubAdresse:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Invitez-vous quand vous appelez GitHub- Compte. Sélectionnez le type si nécessaire **Tableau de bord** Puis installez l'entrée.

<a name="manuell-ohne-marktplatz"></a>

### Manuel sans marché

1. Chargez le fichier [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) A terre.
2. Sauvez-les sous `/config/www/stromkosten-manager/stromkosten-manager.js`. Si vous avez le dossier `www` Recréé, début Home Assistant Nouveau.
3. Ouverture **Paramètres → Tableaux de bord → ☆ → Ressources** et de joindre `/local/stromkosten-manager/stromkosten-manager.js` comme **JavaScriptModule** en outre. Si nécessaire, activez le mode avancé dans le profil utilisateur.
4. Mettre à jour le navigateur avec **Strg + F5**.

Les JavaScript- Le dossier ne doit être intégré qu'une seule fois. N'utilisez pas simultanément une installation manuelle et une gestion sur le marché.

<a name="dashboard"></a>

## Tableau de bord

1. Ouvrir un tableau de bord et choisir **Modifier → Ajouter une carte**.
2. Sélectionnez une des trois cartes.
3. Configurez-le dans l'éditeur de carte et enregistrez la carte.

| Carte | Contenu |
| --- | --- |
| **Stromkosten Manager** | Coûts de l'électricité, feux de circulation budgétaires, détails des coûts, prévisions et aperçu mensuel |
| **Flux énergétique – Aujourd'hui** | Flux d'énergie de la journée actuelle par rapport à hier |
| **Flux énergétique – Mois** | Flux d'énergie du mois en cours par rapport au mois précédent |

<a name="einblicke"></a>

### Vues

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Dans l'éditeur de carte, vous fixez la réduction mensuelle ou votre budget, le prix de base, sa période et la monnaie. Les coûts d'électricité sont repris du tableau de bord de l'énergie. Le feu de circulation budgétaire est vert au-dessous de 80%, orange au-dessus de 80% et rouge si le budget est dépassé.

Les prévisions de coûts pliables sont activées par défaut. Il faut au moins trois jours complets avec des données complètes sur les coûts du mois en cours. Pour les prévisions annuelles, les mois précédents nécessaires doivent également être disponibles. Le budget annuel correspond à douze budgets mensuels courants.

<a name="energiefluss"></a>

### Flux d'énergie

Les deux cartes des flux d'énergie montrent la référence du réseau, la production solaire, le stockage, l'alimentation du réseau, la consommation domestique et les appareils individuels configurés. Dans l'éditeur de cartes, vous pouvez définir le titre, le mode d'affichage, la comparaison de consommation et le nombre d'appareils individuels (1-24, standard 8).

| Affichage | Contenu |
| --- | --- |
| Énergie | Consommation kWh |
| Coûts | Coûts d ' achat du réseau et prévisions de dépenses prévisibles concernant le matériel |
| Pourcentage | Part du bilan énergétique total |

La largeur des flux du diagramme correspond toujours à la quantité d'énergie en kWh. Les appareils peuvent être cliqués sur pour afficher d'autres détails de consommation. Si l'entité est présente, les détails du capteur peuvent également être ouverts.

Les comparaisons de consommation utilisent les mêmes heures complètes du jour précédent ou les mêmes jours civils complets du mois précédent. La plus forte augmentation de l'appareil mesurée est de 25 % et 0,2 kWh (jour) ou 1 kWh (mois) souligné. Avec une consommation zéro antérieure, le seuil absolu est suffisant.

<details>
<summary>Facultatif YAMLExemples</summary>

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

Période de prix de base: `day`, `month` ou `year`. Type de budget: `payment` ou `budget`. Une indication de monnaie vide reprend la monnaie de l'assistant à domicile.

**Flux énergétique – Aujourd'hui**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Flux énergétique – Mois**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Modes disponibles: `energy`, `cost` et `percent`. Avec `title` Vous pouvez définir votre propre titre de carte.

Pour la gestion manuelle des ressources, YAML Ajouter la liste des ressources existantes à :

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Dans le cas d'une installation de marché avec YAMLLa gestion des ressources utilise plutôt l'entrée des ressources affichée dans la boîte de dialogue d'installation.

</details>

<a name="kostenberechnung"></a>

## Calcul des coûts

| Exemple | Montant |
| --- | ---: |
| Réduction mensuelle | 25,00 € |
| Prix mensuel de base | 10,90 € |
| Budget de consommation | 14,10 € |
| Coûts de consommation antérieurs | 0,84 € |
| Coûts totaux | **11,74 €** |
| Budget restant | **13,26 €** |
| Utilisation du budget | 5,96 % |

Les coûts totaux résultent des coûts d'achat du réseau plus le prix de base moins le tarif d'alimentation entièrement couvert. Le prix de base ne doit pas déjà être inclus dans les coûts enregistrés. Les prix journaliers de base sont multipliés par les jours civils réels, les prix annuels de base divisés par douze.

<details>
<summary>Autres directives sur le calcul et la qualité des données</summary>

- Le budget de consommation correspond au budget mensuel moins le prix mensuel de base. Dans le cas d'un budget de consommation positif, l'utilisation du budget se réfère aux coûts nets d'achat du réseau et est spécifiée au moins comme zéro pour cent.
- Les prévisions sont basées sur une projection linéaire des jours clos. Les prévisions annuelles tiennent compte des mois écoulés. Les prix de base historiques et futurs sont basés sur la configuration actuelle. Les prévisions ne remplacent pas la facturation de l'électricité.
- Les économies d'énergie solaire proviennent de la production d'énergie solaire moins les coûts d'alimentation du réseau et les coûts moyens d'achat du réseau par an. kWh estimée. La condition préalable est des statistiques énergétiques complètes, une alimentation positive et aucune batterie configurée. Il n'est pas à nouveau déduit du coût total.
- Les coûts d'équipement sont des parts estimées des coûts d'achat du réseau enregistrés, à l'exclusion du prix de base ou du tarif de rachat. Une augmentation de la consommation n'est pas une preuve d'un dispositif défectueux.
- Les sous-compteurs connus ne sont pas comptés deux fois. Les différences de mesure et les valeurs manquantes du dispositif sont indiquées séparément. La requête statistique a lieu environ toutes les cinq minutes. Les RecorderLes données peuvent être retardées.

</details>

<a name="sprachen-und-währungen"></a>

## Langues et devises

Les trois éditeurs de cartes et de cartes suivent le langage de Home Assistant. Il soutient 42 codes linguistiques, y compris les 24 langues officielles de l'UE.

<details>
<summary>Langues prises en charge</summary>

albanais, basque, biélorusse, bosniaque, bulgare, danois, néerlandais, anglais, estonien, finnois, français, galicien, grec, irlandais, islandais, italien, letton, lituanien, luxembourgeois, maltais, macédonien, norvégien (Bokmål et Nynorsk), polonais, portugais, roumain, russe, serbe (cyrillique et latin), slovaque, slovène, espagnol, tchèque, turc, ukrainien, hongrois et gallois. Code norvégien `no` Elle est également soutenue.

</details>

Pour les langues non soutenues, l'anglais est utilisé. La sélection dans le menu de langue dépend de Home Assistant Ab. Les traductions sont vérifiées pour être complètes, mais toutes ne sont pas relues dans la langue maternelle.

La monnaie est sélectionnable quelle que soit la langue, par exemple EUR, CHF, GBP, USD ou PLN. La devise sélectionnée doit correspondre aux données de coût enregistrées. Une conversion de devises n'a pas lieu.

<a name="fehlerbehebung"></a>

## Correction d'erreur

| Problème | Solution |
| --- | --- |
| Nouvelles fonctions ou cartes manquantes | Vérifiez l'extension installée et le navigateur avec **Strg + F5** Mise à jour |
| Pas de frais d'électricité | Vérifiez les coûts d'achat du réseau dans le tableau de bord énergie |
| Dispositifs individuels manquants | Configurer les appareils en tant que consommateurs individuels dans le tableau de bord énergétique et vérifier les statistiques |
| Pas de prévisions de coûts | Vérifier les données complètes sur les coûts pour le mois en cours et les tarifs de rachat, le cas échéant. |
| Aucune prévision annuelle | Vérifier les mois précédents complets requis |

<a name="aktualisierungen-und-support"></a>

## Mises à jour et soutien

Des mises à jour peuvent être trouvées sous **Paramètres → Mises à jour**. Avec installation manuelle, vous remplacez JavaScript- Je me sers.

- [Publication et téléchargements actuels](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Changer de cap](CHANGELOG.md)
- [Signaler les erreurs et suggérer des améliorations](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licence

développement indépendant par [mirkohd1999](https://github.com/mirkohd1999) avec JavaScript, SVG et les interfaces de Home Assistant. Les cartes ne nécessitent pas d'autres bibliothèques de cartes ou services cloud. Les tests automatisés de logique et de traduction soutiennent le développement.

Ce projet communautaire indépendant [MITLicence](LICENSE) et n'est pas un produit officiel de Home Assistant.
