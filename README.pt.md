<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Tradução automática. O README em alemão é a referência. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Seu custo de eletricidade em um relance – diretamente em Home Assistant.**

Fique de olho no seu consumo de energia e orçamento, calcule os custos futuros de eletricidade e visualize o fluxo de energia da sua família.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Conteúdo

- [Funções](#funktionen)
- [Instalação](#installation)
- [Painel](#dashboard)
- [Cálculo dos custos](#kostenberechnung)
- [Línguas e moedas](#sprachen-und-währungen)
- [Correcção de erro](#fehlerbehebung)
- [Atualizações e Suporte](#aktualisierungen-und-support)
- [Licença](#lizenz)

<a name="funktionen"></a>

## Funções

| Área | Possibilidades |
| --- | --- |
| Custos de electricidade | Custos diários, custos mensais totais e até 12 meses com estatísticas disponíveis |
| Orçamento | Desconto mensal ou orçamento próprio de eletricidade com quantidade remanescente e semáforo orçamental |
| Tarifa de electricidade | preço básico por dia, mês ou ano; custos registrados do painel de energia, mesmo para tarifas dinâmicas |
| Previsão | Custos mensais e anuais estimados e orçamento residual previsto |
| Fluxo de energia | SankeyGráficos de hoje e do mês atual em kWh, custo ou percentagem |
| Equipamento | Dispositivos clicáveis, ações de consumo, taxa de cobertura e comparações |
| Fotovoltaicos | Produção solar, alimentação em rede, tarifa de alimentação disponível e poupança estimada |
| Armazenamento da bateria | Carga e descarga de energia no fluxo de energia |
| Painel | Três cartões independentes, editores de cartões gráficos, desenhos brilhantes e escuros, display compacto em smartphones |
| Línguas | Seleção automática de idiomas com 42 códigos de idioma e seleção independente de moeda |

**Limites:** As previsões e os custos do equipamento são estimados. Se as estatísticas estiverem ausentes ou conflitantes, não são gerados valores medidos substitutos. As estimativas de custos do equipamento não estão disponíveis para armazenamento de bateria, alimentação da rede, dados de custo ausentes ou balanço de energia inconsistente.

<a name="installation"></a>

## Instalação

<a name="voraussetzungen"></a>

### Condições

- Home Assistant Com configuração [Painel de energia](https://www.home-assistant.io/docs/energy/)
- Custos de aquisição da rede registados para indicadores de custos e previsões
- [Mercado](https://www.home-assistant.io/integrations/marketplace/) Para a instalação recomendada

A Stromkosten Manager Considera-se: **Extensão do painel** instalado. Não são necessários ajudantes adicionais ou uma instalação sob "Dispositivos e Serviços".

<a name="direkt-über-den-marktplatz"></a>

### Diretamente através do mercado

1. Abertura **Configurações → Marketplace** Ou use o botão de instalação acima.
2. Procurar **Stromkosten Manager**Abra o hit e escolha **Instalação**.
3. Atualizar o navegador com **Strg + F5** Adicione as cartas desejadas ao painel.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: repositório personalizado

Se o projeto não aparecer na pesquisa, abra **Configurações → Marketplace → Adicionando via link** e dar o seguinte GitHubEndereço:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Convide-os para o seu pedido. GitHub- Conta. Se necessário, selecione o tipo **Painel** Em seguida, instale a entrada.

<a name="manuell-ohne-marktplatz"></a>

### Manual sem mercado

1. Carregar o ficheiro [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) Para baixo.
2. Salve-os sob `/config/www/stromkosten-manager/stromkosten-manager.js`. Se você tem a pasta `www` Recriado, iniciar Home Assistant novo.
3. Abertura **Configurações → Painéis → □ → Recursos** e de adesão `/local/stromkosten-manager/stromkosten-manager.js` como **JavaScriptMódulo** Além disso. Se necessário, ative o modo avançado no perfil do usuário.
4. Atualizar o navegador com **Strg + F5**.

A JavaScript- O arquivo só precisa ser integrado uma vez. Não use simultaneamente um manual e uma instalação gerenciada através do mercado.

<a name="dashboard"></a>

## Painel

1. Abra um painel e escolha **Edição → Adicionar mapa**.
2. Selecione uma das três cartas.
3. Configure-o no editor de cartões e salve o cartão.

| Cartão | Conteúdo |
| --- | --- |
| **Stromkosten Manager** | Custos de eletricidade, semáforos orçamentais, detalhes de custos, previsão e visão geral mensal |
| **Fluxo de Energia – Hoje** | Fluxo de energia do dia atual com comparação com ontem |
| **Fluxo de Energia – Mês** | Fluxo de energia do mês corrente em comparação com o mês anterior |

<a name="einblicke"></a>

### Vistas

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

No editor de cartões, você define o desconto mensal ou orçamento, o preço base, seu período e a moeda. Os custos de eletricidade são tomados a partir do painel de energia. O semáforo orçamental é verde abaixo de 80%, laranja acima de 80% e vermelho se o orçamento for ultrapassado.

A previsão de custos dobrável é ativada por padrão. Requer pelo menos três dias completos com dados de custo total do mês atual. Além disso, os meses anteriores necessários devem estar disponíveis para as previsões anuais. O orçamento anual corresponde a doze orçamentos mensais correntes.

<a name="energiefluss"></a>

### Fluxo de energia

Ambos os mapas de fluxo de energia mostram referência de grade, produção solar, armazenamento, alimentação de grade, consumo doméstico e dispositivos individuais configurados. No editor de mapas, você pode definir o título, modo de exibição, comparação de consumo e o número de dispositivos individuais (1-24, padrão 8).

| Ver | Conteúdo |
| --- | --- |
| Energia | Consumo em kWh |
| Custos | Custos de aquisição da rede e estimativas previsíveis dos custos dos equipamentos |
| Percentagem | Parte do balanço energético total |

A largura dos fluxos de diagrama sempre corresponde à quantidade de energia em kWh. Os dispositivos podem ser clicados para exibir mais detalhes de consumo. Se a entidade estiver presente, os detalhes do sensor também podem ser abertos.

As comparações de consumo devem utilizar as mesmas horas completas do dia anterior ou os mesmos dias de calendário completos do mês anterior. O maior aumento do dispositivo medido é de 25% e 0,2 kWh (dia) ou 1 kWh (mês) realçado. Com o consumo anterior de zero, o limiar absoluto é suficiente.

<details>
<summary>Opcional YAMLExemplos</summary>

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

Período de preço de base: `day`, `month` ou `year`Tipo de orçamento: `payment` ou `budget`. Uma indicação de moeda vazia assume a moeda do assistente doméstico.

**Fluxo de Energia – Hoje**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Fluxo de Energia – Mês**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

modos disponíveis: `energy`, `cost` e `percent`Com `title` Você pode definir o seu próprio título de cartão.

Para gestão manual de recursos, acima YAML Adicionar a lista de recursos existente a:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

Numa instalação de mercado que inclui: YAMLO gerenciamento de recursos usa o item de recursos exibido na janela de instalação.

</details>

<a name="kostenberechnung"></a>

## Cálculo dos custos

| Exemplo | Montante |
| --- | ---: |
| Redução mensal | 25,00 € |
| Preço mensal de base | 10,90 € |
| Orçamento para o consumo | 14,10 € |
| Custos de consumo anteriores | 0,84 € |
| Custos totais | **11,74 €** |
| Orçamento restante | **13,26 €** |
| Utilização orçamental | 5,96 % |

Os custos totais resultam dos custos de aquisição da rede, mais o preço de base, menos a tarifa de alimentação totalmente coberta. O preço de base não deve já ser incluído nos custos registados. Os preços diários básicos são multiplicados pelos dias de calendário reais, os preços anuais básicos divididos por doze.

<details>
<summary>Outras orientações sobre o cálculo e a qualidade dos dados</summary>

- O orçamento de consumo corresponde ao orçamento mensal menos o preço mensal de base. No caso de um orçamento de consumo positivo, a utilização do orçamento refere-se aos custos de compra da rede e é especificado pelo menos como zero por cento.
- As previsões baseiam-se numa projeção linear de dias fechados. As previsões anuais devem ter em conta os meses completos existentes. Os preços de base históricos e futuros baseiam-se na configuração actual. As previsões não substituem a facturação da electricidade.
- As economias solares são derivadas da produção solar menos alimentação da rede e custos médios de compra da rede por ano. kWh estimado. O pré-requisito são estatísticas de energia completas, acesso à rede positiva e nenhuma bateria configurada. Não é novamente deduzido do custo total.
- Os custos de equipamento são estimados em partes dos custos de aquisição da rede registados, excluindo o preço de base ou a tarifa de alimentação. Um aumento no consumo não é evidência de um dispositivo defeituoso.
- Os subcontadores conhecidos não são contados duas vezes. As diferenças de medição e os valores do dispositivo em falta são apresentados separadamente. A consulta estatística ocorre aproximadamente a cada cinco minutos. A RecorderOs dados podem ser atrasados.

</details>

<a name="sprachen-und-währungen"></a>

## Línguas e moedas

Todos os três cartões e editores de cartões seguem a linguagem de Home AssistantApoia 42 códigos linguísticos, incluindo todas as 24 línguas oficiais da UE.

<details>
<summary>Línguas apoiadas</summary>

Albanês, basco, bielorrusso, bósnio, búlgaro, dinamarquês, holandês, inglês, estónio, finlandês, francês, galego, grego, irlandês, islandês, italiano, letão, lituano, luxemburguês, maltês, macedónio, norueguês (Bokmål e Nynorsk), polaco, português, romeno, russo, sérvio (cirílico e latino), eslovaco, esloveno, espanhol, checo, turco, ucraniano, húngaro e galês. Código da língua norueguesa `no` Também é apoiada.

</details>

Para idiomas não suportados, o inglês é usado. A seleção no menu de idioma depende Home Assistant ab. As traduções são verificadas para completude, mas nem todas são revisadas na língua nativa.

A moeda é selecionável independentemente da língua, por exemplo EUR, CHF, GBP, USD ou PLN. A moeda selecionada deve corresponder aos dados de custo registrados. Uma conversão de moeda não ocorre.

<a name="fehlerbehebung"></a>

## Correcção de erro

| Problema | Solução |
| --- | --- |
| Faltam novas funções ou cartas | Verifique a extensão e o navegador instalados com **Strg + F5** Actualizar |
| Sem custos de electricidade | Verifique os custos de compra da rede no painel de energia |
| Faltam dispositivos individuais | Configure dispositivos como consumidores individuais no painel de energia e verifique estatísticas |
| Sem previsão de custos | Verificar os dados relativos ao custo total do mês em curso e as tarifas de alimentação, se aplicável |
| Nenhuma previsão anual | Verificação obrigatória dos meses anteriores |

<a name="aktualisierungen-und-support"></a>

## Atualizações e Suporte

Atualizações podem ser encontradas em **Configurações → Atualizações**. Quando instalado manualmente, você substitui o JavaScript- Arquive-se sozinho.

- [Publicação atual e downloads](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Mudar curso](CHANGELOG.md)
- [Relatar erros e sugerir melhorias](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licença

independentemente desenvolvido por [mirkohd1999](https://github.com/mirkohd1999) com JavaScript, SVG e as interfaces de Home Assistant. Os cartões não requerem bibliotecas de cartões adicionais ou serviços em nuvem. Os testes de lógica e tradução automatizados suportam o desenvolvimento.

Este projecto comunitário independente está no âmbito [MITLicença](LICENSE) e não é um produto oficial de Home Assistant.
