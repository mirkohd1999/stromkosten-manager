<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Aistriúchán uathoibríoch. Is é an README Gearmáinise an bunleagan. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Do chostais leictreachais ar amharc – go díreach i Home Assistant.**

Coinnigh súil ar do thomhaltas cumhachta agus buiséad, meastachán costais leictreachais sa todhchaí agus a shamhlú do theaghlach sreabhadh fuinnimh.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Clár na dToghthóirí

- [Feidhmeanna agus Feidhmeanna](#funktionen)
- [Suiteáil agus Suiteáil](#installation)
- [Cairt Tuismitheoiri](#dashboard)
- [Ríomh costais](#kostenberechnung)
- [Teangacha agus Airgeadraí](#sprachen-und-währungen)
- [Ceartú Earráid](#fehlerbehebung)
- [Nuashonruithe agus Tacaíocht](#aktualisierungen-und-support)
- [Ceadúnas Madraí ar Líne](#lizenz)

<a name="funktionen"></a>

## Feidhmeanna agus Feidhmeanna

| Amharc ar gach eolas | Deiseanna Fostaíochta |
| --- | --- |
| Costais leictreachais | Costais laethúla, costais mhíosúla iomlána agus suas le 12 mhí le staitisticí atá ar fáil |
| Buiséad an AE | Lascaine míosúil nó buiséad leictreachais féin le méid agus solas tráchta buiséid eile |
| taraif an leictreachais | praghas bunúsach in aghaidh an lae, mí nó bliain; costais taifeadta ón Painéal na nIonstraimí fuinnimh, fiú le haghaidh taraifí dinimiciúil |
| Réamhaisnéis | Costais mheasta mhíosúla agus bhliantúla agus buiséad iarmharach ionchais |
| Sreabhadh fuinnimh | SankeyCairteacha don lá atá inniu ann agus an mhí reatha i kWh, costas nó céatadán |
| Trealamh Trealamh Trealamh | feistí Clickable, scaireanna tomhaltais, ráta clúdach agus comparáidí |
| Amharc ar gach eolas | Táirgeadh gréine, beatha greille-i, ar fáil beatha-i taraife agus coigiltis mheasta |
| stóráil ceallraí | Muirear agus fuinneamh a urscaoileadh sa sreabhadh fuinnimh |
| Cairt Tuismitheoiri | Trí cártaí neamhspleácha, eagarthóirí cárta grafach, dearaí geal agus dorcha, taispeáint dhlúth ar fhóin chliste |
| Teangacha | Roghnú teanga uathoibríoch le cóid teanga 42 agus roghnú airgeadra neamhspleách |

**Teorainneacha:** Meastacháin agus costais trealaimh. Má tá staitisticí ar iarraidh nó salach, ní ghintear aon luachanna tomhais ionaid. Níl meastacháin costais trealaimh ar fáil le haghaidh stóráil ceallraí, greille beatha-i, sonraí costais ar iarraidh nó cothromaíocht fuinnimh neamhréireach.

<a name="installation"></a>

## Suiteáil agus Suiteáil

<a name="voraussetzungen"></a>

### irl - Library Service

- Home Assistant Le bunú [Trealamh agus Diúscairt Fuinnimh](https://www.home-assistant.io/docs/energy/)
- Costais tagartha líonra taifeadta le haghaidh táscairí costais agus réamhaisnéisí
- [Marketplace](https://www.home-assistant.io/integrations/marketplace/) Maidir leis an suiteáil molta

An bhfuil Stromkosten Manager measfar: **síneadh Painéal na nIonstraimí** suiteáilte. Níl gá le cúntóirí breise ná le saoráid faoi “Devices & Services”.

<a name="direkt-über-den-marktplatz"></a>

### Go díreach tríd an margadh

1. irl - Library Service **Socruithe → Marketplace** Nó bain úsáid as an gcnaipe suiteála thuas.
2. Cuardaigh le haghaidh **Stromkosten Manager**Oscail an hit agus roghnaigh **Suiteáil agus Suiteáil**.
3. Nuashonrú an bhrabhsálaí le **Strg + F5** Cuir na cártaí atá ag teastáil leis an Painéal na nIonstraimí.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Malartach: stór an Chustaim

Mura bhfuil an tionscadal le feiceáil sa chuardach, oscailte **Socruithe → Marketplace → Ag cur trí nasc** agus an méid seo a leanas a thabhairt GitHubSeoladh:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Tabhair cuireadh duit féin Nuair Glaoite GitHub-Cuntas. Roghnaigh an cineál más gá **Cairt Tuismitheoiri** Ansin a shuiteáil an iontráil.

<a name="manuell-ohne-marktplatz"></a>

### Lámhleabhar gan mhargadh

1. Luchtaigh an comhad [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) síos.
2. Sábháil iad faoi `/config/www/stromkosten-manager/stromkosten-manager.js`. Má tá tú an fillteán `www` Ath-chruthaithe, tús Home Assistant nua.
3. irl - Library Service **Socruithe → Dashboards → Acmhainní →** agus a cheanglaíonn `/local/stromkosten-manager/stromkosten-manager.js` mar atá **JavaScriptirl - Library Service** ina theannta sin. Más gá, ghníomhachtú an modh chun cinn sa phróifíl úsáideora.
4. Nuashonrú an bhrabhsálaí le **Strg + F5**.

An bhfuil JavaScript-Ní mór ach amháin a chomhtháthú uair amháin. Ná húsáid ag an am céanna suiteáil láimhe agus ceann a bhainistiú tríd an margadh.

<a name="dashboard"></a>

## Cairt Tuismitheoiri

1. Oscail Painéal na nIonstraimí agus roghnaigh **Cuir léarscáil leis**.
2. Roghnaigh ceann de na trí cártaí.
3. Socraigh sé suas sa eagarthóir cárta agus an cárta a shábháil.

| Cárta Cárta Cárta Cárta | Clár na dToghthóirí |
| --- | --- |
| **Stromkosten Manager** | Costais leictreachais, soilse tráchta buiséid, sonraí costais, réamhaisnéis agus forbhreathnú míosúil |
| **Sreabhadh Fuinnimh - Inniu** | Sreabhadh fuinnimh an lae reatha i gcomparáid le inné |
| **Fuinneamh Shreabhadh – Mí** | Sreabhadh fuinnimh na míosa reatha i gcomparáid leis an mí roimhe sin |

<a name="einblicke"></a>

### Féach ar

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Sa eagarthóir cárta, leag tú an lascaine mhíosúil nó do bhuiséad, an praghas bonn, a thréimhse agus an t-airgeadra. Na costais leictreachais a ghlacadh thar an Painéal na nIonstraimí fuinnimh. Tá an solas tráchta buiséid glas faoi bhun 80%, oráiste os cionn 80% agus dearg má sháraítear an buiséad.

Tá an réamhaisnéis costas foldable i ngníomh de réir réamhshocraithe. Éilíonn sé trí lá iomlán ar a laghad le sonraí costais iomlána na míosa reatha. Maidir leis an réamhaisnéis bhliantúil, ní mór na míonna roimhe is gá a bheith ar fáil freisin. Freagraíonn an buiséad bliantúil do dhá bhuiséad míosúil reatha.

<a name="energiefluss"></a>

### Sreabhadh fuinnimh

Léiríonn an dá léarscáileanna sreabhadh fuinnimh tagairt greille, táirgeadh gréine, stóráil, beatha greille, tomhaltas baile agus feistí aonair cumraithe. Sa eagarthóir léarscáil, is féidir leat teideal a shocrú, modh taispeána, comparáid tomhaltais agus líon na bhfeistí aonair (1-24, caighdeán 8).

| Féach ar an roghchlár | Clár na dToghthóirí |
| --- | --- |
| Fuinneamh Fuinnimh | Tomhaltas i kWh |
| Deontais Ardoideachais (DAO) | Costais ceannaigh líonra agus meastacháin costais trealaimh intuartha |
| Céatadán Céatadán | Scair den iarmhéid fuinnimh iomlán |

Freagraíonn leithead na sreabha léaráid i gcónaí leis an méid fuinnimh i kWh. Is féidir feistí a chliceáil ar shonraí breise tomhaltais a thaispeáint. Má tá an t-eintiteas i láthair, is féidir na sonraí braiteoir a oscailt freisin.

Úsáidfidh comparáidí tomhaltais na huaireanta iomlána céanna den lá roimhe sin nó na laethanta féilire críochnaithe céanna den mhí roimhe sin. Is é an méadú gléas tomhaiste is mó ó 25% agus 0.2 kWh (lá) nó 1 kWh (mí) béim. Le tomhaltas nialasach roimh ré, is leor an tairseach iomlán.

<details>
<summary>Rogha YAMLSamplaí</summary>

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

Tréimhse praghas bunúsach: `day`, `month` nó `year`. Cineál an bhuiséid: `payment` nó `budget`. Bíonn léiriú airgeadra folamh thar an airgeadra cúntóir bhaile.

**Sreabhadh Fuinnimh - Inniu**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Fuinneamh Shreabhadh – Mí**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Modhanna ar fáil: `energy`, `cost` agus `percent`. Le `title` Is féidir leat a leagtar do theideal cárta féin.

Le haghaidh bainistíochta acmhainní láimhe, níos mó YAML Cuir an liosta acmhainní atá ann cheana le:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

I gcás suiteáil margadh le YAMLBainistíocht Acmhainní ina ionad sin úsáideann an iontráil acmhainní ar taispeáint sa dialóg a shuiteáil.

</details>

<a name="kostenberechnung"></a>

## Ríomh costais

| Samplaí | Méid an |
| --- | ---: |
| lascaine mhíosúil | 25,00 € |
| Praghas Meánach | 10,90 € |
| Buiséad Tomhaltas | 14,10 € |
| Costais tomhaltais roimhe seo | 0,84 € |
| Iomlán na gcostas | **11,74 €** |
| An buiséad atá fágtha | **13,26 €** |
| Úsáid an bhuiséid | 5,96 % |

Mar thoradh ar chostais iomlána ó chostais a cheannach líonra móide praghas bonn lúide clúdaithe go hiomlán fo-i taraife. Ní mór an praghas bunúsach a áireamh cheana féin sna costais taifeadta. Déantar praghsanna laethúla bunúsacha a iolrú faoi na laethanta féilire iarbhír, praghsanna bliantúla bunúsacha arna roinnt ar dhá cheann déag.

<details>
<summary>Treoir breise maidir le ríomh agus cáilíocht sonraí</summary>

- Freagraíonn an buiséad tomhaltais don bhuiséad míosúil lúide an praghas míosúil bunúsach. I gcás buiséad tomhaltais dearfach, tagraíonn an úsáid buiséid do na costais ceannaigh greille glan agus tá sé sonraithe ar a laghad mar nialas faoin gcéad.
- Tá Réamhaisnéisí bunaithe ar réamh-mheastachán líneach de laethanta dúnta. Cuirfear san áireamh sa réamhaisnéis bhliantúil míonna críochnaithe atá ann cheana. Tá praghsanna bonn stairiúil agus sa todhchaí bunaithe ar an chumraíocht reatha. Ní athmhúnlaithe in ionad billeála leictreachais.
- Na coigiltis gréine a dhíorthaítear ó tháirgeadh gréine beatha greille lúide agus costais a cheannach greille meán in aghaidh na bliana. kWh measta. Is é an réamhriachtanas staitisticí fuinnimh iomlán, soláthar cumhachta dearfach agus aon cheallraí cumraithe. Ní dhéantar é a asbhaint ón gcostas iomlán arís.
- Meastar go bhfuil costais trealaimh ina scaireanna de na costais a bhaineann le ceannach líonra taifeadta, gan bonnphraghas nó taraif bheatha a áireamh. Níl méadú ar thomhaltas fianaise ar fheiste lochtach.
- Ní áirítear fochomhraitheoirí aitheanta faoi dhó. Taispeántar difríochtaí tomhais agus luachanna feistí ar iarraidh ar leithligh. Bíonn an cheist staitistiúil ar siúl thart ar gach cúig nóiméad. An bhfuil RecorderFéadfar moill a chur ar shonraí.

</details>

<a name="sprachen-und-währungen"></a>

## Teangacha agus Airgeadraí

Gach trí cártaí agus eagarthóirí cárta a leanúint ar an teanga Home Assistant. Tacaíonn sé le 42 cód teanga lena n-áirítear gach 24 theanga oifigiúla de chuid an AE.

<details>
<summary>Teangacha tacaíochta</summary>

Albáinis, Basque, Bealarúisis, Bhoisnia, Bulgáiris, Danmhairgis, Ollainnis, Béarla, Eastóinis, Fionlainnis, Fraincis, Galician, Gréigis, Gaeilge, Íoslainnis, Iodáilis, Laitvis, Liotuáinis, Lucsamburgach, Máltais, Macadóinis, Ioruais (Bokmål agus Nynorsk), Polainnis, Portaingéilis, Rómáinis, Rúisis, Seirbia (Cyrillic and Latin), Slóvaicis, Slóivéinis, Spáinnis, Seice, Tuircis, Úcráinis, Ungáiris agus Breatnaise. An cód teanga na hIorua `no` Tá sé tacaíocht freisin.

</details>

Maidir le teangacha gan tacaíocht, úsáidtear Béarla. Braitheann an rogha sa roghchlár teanga ar Home Assistant ab. Déantar na haistriúcháin a sheiceáil le haghaidh iomláine, ach ní léir iad a phromhadh sa teanga dúchais.

Tá an t-airgeadra inroghnaithe beag beann ar an teanga, mar shampla EUR, CHF, GBP, USD nó PLN. Ní mór don airgeadra roghnaithe na sonraí costais taifeadta a mheaitseáil. Ní dhéantar comhshó airgeadra.

<a name="fehlerbehebung"></a>

## Ceartú Earráid

| Fadhb Fadhb | Sábháil |
| --- | --- |
| Tá feidhmeanna nó cártaí nua ar iarraidh | Seiceáil síneadh suiteáilte agus bhrabhsálaí le **Strg + F5** Déan Teagmháil Linn |
| Gan costais leictreachais | Seiceáil costais a cheannach líonra sa Painéal na nIonstraimí fuinnimh |
| feistí aonair ar iarraidh | feistí a bhunú mar thomhaltóirí aonair sa Painéal na nIonstraimí fuinnimh agus staitisticí a sheiceáil |
| Níl aon réamhaisnéis costais | Seiceáil sonraí costais iomlána don mhí reatha agus taraifí beatha más infheidhme |
| Níl aon réamhaisnéis bliantúil | Seiceáil na míonna roimhe seo is gá |

<a name="aktualisierungen-und-support"></a>

## Nuashonruithe agus Tacaíocht

Is féidir Nuashonruithe a fháil faoi **Socruithe →**. Le suiteáil láimhe, cuir tú in ionad an JavaScript-file féin.

- [Foilseacháin reatha agus íoslódálacha](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Cúrsa Gaeilge](CHANGELOG.md)
- [Earráidí Tuarascáil agus feabhsuithe a mholadh](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Ceadúnas Madraí ar Líne

forbartha go neamhspleách ag [mirkohd1999](https://github.com/mirkohd1999) le JavaScript, SVG agus na comhéadan Home Assistant. Ní gá na cártaí leabharlanna cárta breise nó seirbhísí scamall. loighic Uathoibrithe agus tástálacha aistriúcháin tacaíocht a fhorbairt.

Tá an tionscadal pobail neamhspleách faoi [MITCeadúnas Madraí ar Líne](LICENSE) agus nach táirge oifigiúil de Home Assistant.
