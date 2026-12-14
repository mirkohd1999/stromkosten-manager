<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Traduzione automatica. Fa fede il README tedesco. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**La vostra energia elettrica costa a colpo d'occhio – direttamente in Home Assistant.**

Tieni d’occhio il tuo consumo energetico e il tuo budget, stima i costi energetici futuri e visualizza il flusso energetico della tua famiglia.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Contenuto

- [Funzioni](#funktionen)
- [Installazione](#installation)
- [Dashboard](#dashboard)
- [Calcolo dei costi](#kostenberechnung)
- [Lingue e Valute](#sprachen-und-währungen)
- [Correzione errore](#fehlerbehebung)
- [Aggiornamenti e Supporto](#aktualisierungen-und-support)
- [Licence](#lizenz)

<a name="funktionen"></a>

## Funzioni

| Settore | Opportunità |
| --- | --- |
| Costi dell'elettricità | Costi giornalieri, costi mensili totali e fino a 12 mesi con statistiche disponibili |
| Bilancio | Sconto mensile o proprio bilancio di elettricità con importo residuo e luce di traffico di bilancio |
| Tariffa elettrica | prezzo base al giorno, mese o anno; costi registrati dal cruscotto energetico, anche per tariffe dinamiche |
| Previsioni | Spese mensili e annuali stimate e bilancio residuo previsto |
| Flusso energetico | SankeyGrafico per oggi e il mese attuale in kWh, costo o percentuale |
| Attrezzatura | Dispositivi cliccabili, quote di consumo, tasso di copertura e confronti |
| Fotovoltaico | Produzione solare, alimentazione griglia, tariffa di alimentazione disponibile e risparmio stimato |
| Deposito della batteria | Energia di carica e scarico nel flusso di energia |
| Dashboard | Tre schede indipendenti, editor di schede grafiche, disegni luminosi e scuri, display compatto su smartphone |
| Lingue | Selezione automatica della lingua con 42 codici di lingua e selezione di valute indipendenti |

**Limiti:** Le previsioni e i costi delle attrezzature sono stime. Se le statistiche sono mancanti o in conflitto, non vengono generati valori misurati sostitutivi. Le stime dei costi dell'attrezzatura non sono disponibili per l'archiviazione della batteria, il feed-in della griglia, i dati mancanti dei costi o l'equilibrio energetico inconsistente.

<a name="installation"></a>

## Installazione

<a name="voraussetzungen"></a>

### Condizioni

- Home Assistant Con l'installazione [Protezione dell'energia](https://www.home-assistant.io/docs/energy/)
- Costi di riferimento di rete registrati per indicatori e previsioni di costo
- [Mercato](https://www.home-assistant.io/integrations/marketplace/) Per l'installazione consigliata

The Stromkosten Manager sono considerati: **Estensione Dashboard** installato. Non sono necessari ulteriori helper o una struttura sotto “Dispositivi e servizi”.

<a name="direkt-über-den-marktplatz"></a>

### Direttamente sul mercato

1. Apertura **Impostazioni → Marketplace** Oppure utilizzare il pulsante di installazione sopra.
2. Ricerca per **Stromkosten Manager**Aprire il colpo e scegliere **Installazione**.
3. Aggiornare il browser con **Strg + F5** Aggiungere le carte desiderate al cruscotto.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: repository personalizzato

Se il progetto non appare nella ricerca, apri **Impostazioni → Marketplace → Aggiungere tramite link** e dare il seguente GitHubIndirizzo:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Invita te stesso quando hai chiamato GitHub-Account. Selezionare il tipo se necessario **Dashboard** Quindi installare la voce.

<a name="manuell-ohne-marktplatz"></a>

### Manuale senza mercato

1. Caricare il file [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) giù.
2. Salvali sotto `/config/www/stromkosten-manager/stromkosten-manager.js`. Se hai la cartella `www` Ricreato, inizio Home Assistant nuovo.
3. Apertura **Impostazioni → Dashboards → ⋮ → Risorse** e unirsi `/local/stromkosten-manager/stromkosten-manager.js` come **JavaScriptModulo** Inoltre. Se necessario, attivare la modalità avanzata nel profilo utente.
4. Aggiornare il browser con **Strg + F5**.

The JavaScript-File deve essere integrato solo una volta. Non utilizzare contemporaneamente un'installazione manuale e una gestita attraverso il mercato.

## Dashboard

1. Aprire una dashboard e scegliere **Modifica → Aggiungi mappa**.
2. Seleziona una delle tre carte.
3. Impostare l'editor della scheda e salvare la scheda.

| Carta carta | Contenuto |
| --- | --- |
| **Stromkosten Manager** | Costi energetici, semafori di bilancio, dettagli sui costi, previsioni e panoramica mensile |
| **Flusso energetico – Oggi** | Flusso energetico della giornata attuale rispetto a ieri |
| **Flusso energetico – Mese** | Flusso energetico del mese attuale rispetto al mese precedente |

<a name="einblicke"></a>

### Visite

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

Nell'editor di carte, si imposta lo sconto mensile o il tuo budget, il prezzo di base, il suo periodo e la valuta. I costi dell'elettricità vengono prelevati dal cruscotto energetico. Il semaforo di bilancio è verde al di sotto dell'80%, arancione al di sopra dell'80% e rosso se il bilancio è superato.

La previsione del costo pieghevole viene attivata per impostazione predefinita. Richiede almeno tre giorni completi con i dati di costo completo del mese corrente. Per le previsioni annuali, devono essere disponibili anche i mesi precedenti necessari. Il bilancio annuale corrisponde a dodici bilanci mensili correnti.

<a name="energiefluss"></a>

### Flusso energetico

Entrambe le mappe del flusso energetico mostrano il riferimento della griglia, la produzione solare, l'archiviazione, l'alimentazione della griglia, il consumo domestico e i dispositivi individuali configurati. Nell'editor della mappa, è possibile impostare il titolo, la modalità di visualizzazione, il confronto dei consumi e il numero di singoli dispositivi (1-24, standard 8).

| Vista | Contenuto |
| --- | --- |
| Energia | Consumo kWh |
| Costi | Costi di acquisto della rete e stime dei costi delle attrezzature prevedibili |
| Percentuale | Quota del saldo energetico totale |

La larghezza del diagramma scorre sempre corrisponde alla quantità di energia in kWh. I dispositivi possono essere cliccati su per visualizzare ulteriori dettagli di consumo. Se l'entità è presente, i dettagli del sensore possono anche essere aperti.

I confronti di consumo devono utilizzare le stesse ore complete del giorno precedente o le stesse giornate di calendario completate del mese precedente. Il maggior aumento del dispositivo misurato è del 25% e 0.2 kWh (giorno) o 1 kWh (mese) evidenziata. Con un precedente consumo zero, la soglia assoluta è sufficiente.

<details>
<summary>Facoltativo YAMLEsempi</summary>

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

Periodo di base: `day`, `month` o `year`. Tipo di bilancio: `payment` o `budget`. Un'indicazione di valuta vuota prende il controllo della valuta dell'assistente di casa.

**Flusso energetico – Oggi**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Flusso energetico – Mese**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Modalità disponibili: `energy`, `cost` e `percent`. `title` È possibile impostare il proprio titolo di carta.

Per la gestione manuale delle risorse, oltre YAML Aggiungi l'elenco delle risorse esistenti a:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Nel caso di un'installazione di mercato con YAMLGestione risorse utilizza invece la voce delle risorse visualizzata nella finestra di dialogo di installazione.

</details>

<a name="kostenberechnung"></a>

## Calcolo dei costi

| Esempio | Importo |
| --- | ---: |
| Sconto mensile | 25,00 € |
| Prezzo mensile di base | 10,90 € |
| Bilancio del consumo | 14,10 € |
| Costi dei consumi precedenti | 0,84 € |
| Costi totali | **11,74 €** |
| Bilancio restante | **13,26 €** |
| Utilizzazione del bilancio | 5,96 % |

I costi totali risultano dai costi di acquisto della rete più il prezzo base meno la tariffa di alimentazione completamente coperta. Il prezzo di base non deve già essere incluso nei costi registrati. I prezzi quotidiani di base sono moltiplicati per i giorni di calendario effettivi, i prezzi annuali di base divisi per dodici.

<details>
<summary>Ulteriori indicazioni sul calcolo e sulla qualità dei dati</summary>

- Il bilancio di consumo corrisponde al bilancio mensile meno il prezzo mensile di base. Nel caso di un bilancio di consumo positivo, l'utilizzo del bilancio si riferisce ai costi di acquisto della griglia netta ed è specificato almeno come zero per cento.
- Le previsioni si basano su una proiezione lineare di giorni chiusi. Le previsioni annue tengono conto dei mesi compiuti. I prezzi di base storici e futuri si basano sulla configurazione attuale. Le previsioni non sostituiscono la fatturazione dell'elettricità.
- I risparmi solari sono derivati dalla produzione solare meno griglia di alimentazione e costi di acquisto media della griglia all'anno. kWh stimato. Il prerequisito è statistiche energetiche complete, alimentazione positiva e nessuna batteria configurata. Non è dedotto dal costo totale di nuovo.
- I costi dell'attrezzatura sono stimati sulle quote dei costi di acquisto della rete registrati, esclusi i prezzi di base o le tariffe di alimentazione. Un aumento del consumo non è la prova di un dispositivo difettoso.
- I subconti noti non sono contati due volte. Le differenze di misura e i valori del dispositivo mancanti sono mostrati separatamente. La query statistica avviene circa ogni cinque minuti. The RecorderI dati possono essere ritardati.

</details>

<a name="sprachen-und-währungen"></a>

## Lingue e Valute

Tutte e tre le carte e gli editor di carte seguono la lingua di Home Assistant. Supporta 42 codici di lingua tra cui tutte le 24 lingue ufficiali dell'UE.

<details>
<summary>Lingue supportate</summary>

Albanese, basco, bielorusso, bosniaco, bulgaro, danese, olandese, inglese, estone, finlandese, francese, galiziano, greco, irlandese, islandese, italiano, lettone, lituano, lussemburghese, maltese, macedone, norvegese (Bokmål e Nynorsk), polacco, portoghese, rumeno, russo, serbo (cirillico e latino), slovacco, slovacco, spagnolo, ceco, ceco, turco, turco, turco, turco, ucrano. Il codice di lingua norvegese `no` È anche supportato.

</details>

Per le lingue non supportate, l'inglese viene utilizzato. La selezione nel menu della lingua dipende dal Home Assistant ab. Le traduzioni sono verificate per completezza, ma non tutte sono bozze nella lingua madre.

La valuta è selezionabile indipendentemente dalla lingua, ad esempio EUR, CHF, GBP, USD o PLN. La valuta selezionata deve corrispondere ai dati dei costi registrati. Una conversione di valuta non avviene.

<a name="fehlerbehebung"></a>

## Correzione errore

| Problematiche | Soluzione |
| --- | --- |
| Mancano nuove funzioni o carte | Controllare l'estensione installata e il browser con **Strg + F5** Aggiornamento |
| Nessun costo di elettricità | Controllare i costi di acquisto della rete nel cruscotto energetico |
| Dispositivi individuali mancanti | Impostare i dispositivi come singoli consumatori nel cruscotto energetico e controllare le statistiche |
| Nessuna previsione di costo | Controllare i dati dei costi completi per il mese corrente e le tariffe di feed-in se applicabile |
| Nessuna previsione annuale | Controllare i mesi precedenti richiesti |

<a name="aktualisierungen-und-support"></a>

## Aggiornamenti e Supporto

Gli aggiornamenti possono essere trovati sotto **Impostazioni → Aggiornamenti**. Con l'installazione manuale, si sostituisce il JavaScript- Si figuri.

- [Pubblicazione e download correnti](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Cambia corso](CHANGELOG.md)
- [Segnala errori e suggerisci miglioramenti](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licence

sviluppato autonomamente da [mirkohd1999](https://github.com/mirkohd1999) con JavaScript, SVG e le interfacce di Home Assistant. Le schede non richiedono librerie di carte aggiuntive o servizi cloud. La logica automatizzata e i test di traduzione supportano lo sviluppo.

Questo progetto di comunità indipendente [MITLicence](LICENSE) e non è un prodotto ufficiale Home Assistant.
