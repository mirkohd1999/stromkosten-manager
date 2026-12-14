<!-- readme-translation-sha256: 511db285c27be37ec3f7dbcdf6f9a34ac8f90036b995dd13674780c0e313ae38 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Suomi](README.fi.md) · [Български](README.bg.md) · [Ελληνικά](README.el.md) · [Eesti](README.et.md) · [Gaeilge](README.ga.md) · [Hrvatski](README.hr.md) · [Magyar](README.hu.md) · [Lietuvių](README.lt.md) · [Latviešu](README.lv.md) · [Malti](README.mt.md) · [Română](README.ro.md) · [Slovenčina](README.sk.md) · [Slovenščina](README.sl.md)
<!-- readme-languages:end -->

> Traducción automática. El README alemán es la referencia. [Deutsch](README.md).

# ⚡ Stromkosten Manager

**Su electricidad cuesta de un vistazo – directamente en Home Assistant.**

Vigila tu consumo de energía y tu presupuesto, estima los costos futuros de electricidad y visualiza el flujo energético de tu hogar.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/stromkosten-manager?label=Version)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/stromkosten-manager/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/stromkosten-manager/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
[![Lizenz: MIT](https://img.shields.io/badge/Lizenz-MIT-blue.svg)](LICENSE)
[![JavaScript-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/test.yml)
[![HACS-Prüfung](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml/badge.svg)](https://github.com/mirkohd1999/stromkosten-manager/actions/workflows/hacs.yml)
![Sprachcodes: 42](https://img.shields.io/badge/Sprachcodes-42-blue)


[![Im Marktplatz öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=stromkosten-manager&category=plugin)


<a name="inhalt"></a>

## Índice

- [Funciones](#funktionen)
- [Instalación](#installation)
- [Dashboard](#dashboard)
- [Cálculo de costos](#kostenberechnung)
- [Idiomas y curvas](#sprachen-und-währungen)
- [Corrección de errores](#fehlerbehebung)
- [Actualizaciones y apoyo](#aktualisierungen-und-support)
- [Licencia](#lizenz)

<a name="funktionen"></a>

## Funciones

| Zona | Oportunidades |
| --- | --- |
| Gastos de electricidad | Gastos diarios, gastos mensuales totales y hasta 12 meses con estadísticas disponibles |
| Presupuesto | Descuento mensual o presupuesto de electricidad con la cantidad restante y el semáforo presupuestario |
| Electricidad arancelaria | precio básico por día, mes o año; costos registrados del panel de energía, incluso para tarifas dinámicas |
| Forecast | Gastos mensuales y anuales estimados y presupuesto residual previsto |
| Flujo de energía | SankeyGráficos para hoy y el mes actual en kWh, costo o porcentaje |
| Equipo | Dispositivos, acciones de consumo, tasa de cobertura y comparaciones |
| Fotovoltaica | Producción solar, alimentación de red, tarifa disponible y ahorros estimados |
| Almacenamiento de batería | Carga y descarga de energía en el flujo energético |
| Dashboard | Tres tarjetas independientes, editores de tarjetas gráficas, diseños brillantes y oscuros, pantalla compacta en smartphones |
| Idiomas | Selección automática de idiomas con 42 códigos de idiomas y selección de moneda independiente |

**Limits:** Los pronósticos y los gastos de equipo son estimaciones. Si las estadísticas faltan o son conflictivas, no se generan valores medidos sustitutos. No se dispone de estimaciones de gastos de equipo para el almacenamiento de baterías, la entrada de cuadrícula, los datos de costos perdidos o el equilibrio energético inconsistente.

<a name="installation"></a>

## Instalación

<a name="voraussetzungen"></a>

### Condiciones

- Home Assistant Configurado [Energy Dashboard](https://www.home-assistant.io/docs/energy/)
- Gastos registrados de referencia de la red para los indicadores de costos y pronósticos
- [Mercado](https://www.home-assistant.io/integrations/marketplace/) Para la instalación recomendada

El Stromkosten Manager se considerará que: **Extensión del panel** instalado. No se necesitan ayudantes adicionales ni instalaciones bajo “Devices &quot; Services”.

<a name="direkt-über-den-marktplatz"></a>

### Directamente a través del mercado

1. Apertura **Ajustes → Mercado** O utilice el botón de instalación arriba.
2. Búsqueda **Stromkosten Manager**Abrir el golpe y elegir **Instalación**.
3. Actualizar el navegador con **Strg + F5** Agregue las tarjetas deseadas al tablero.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternativa: Repositorio personalizado

Si el proyecto no aparece en la búsqueda, abre **Ajustes → Mercado → Agregar a través de enlace** y dar lo siguiente GitHubDirección:

```text
https://github.com/mirkohd1999/stromkosten-manager
```

Invítese a usted mismo cuando se llame GitHub- Cuenta. Seleccione el tipo si es necesario **Dashboard** Luego instala la entrada.

<a name="manuell-ohne-marktplatz"></a>

### Manual sin mercado

1. Cargar el archivo [`stromkosten-manager.js`](https://github.com/mirkohd1999/stromkosten-manager/releases/latest/download/stromkosten-manager.js) abajo.
2. Sálvalos bajo `/config/www/stromkosten-manager/stromkosten-manager.js`. Si tienes la carpeta `www` Recreado, comienza Home Assistant nuevo.
3. Apertura **Ajustes → Dashboards → ⋮ → Recursos** y unirse `/local/stromkosten-manager/stromkosten-manager.js` como **JavaScriptMódulo** Además. Si es necesario, active el modo avanzado en el perfil del usuario.
4. Actualizar el navegador con **Strg + F5**.

El JavaScript- El archivo sólo tiene que ser integrado una vez. No utilice simultáneamente una instalación manual y una gestionada a través del mercado.

## Dashboard

1. Abra un panel y elija **Editar → Añadir mapa**.
2. Seleccione una de las tres cartas.
3. Configurarlo en el editor de tarjetas y guardar la tarjeta.

| Tarjeta | Índice |
| --- | --- |
| **Stromkosten Manager** | Gastos de electricidad, semáforos presupuestarios, detalles de los costos, pronóstico y panorama mensual |
| **Flujo de energía – Hoy** | Flujo de energía del día actual en comparación con ayer |
| **Flujo de energía – Mes** | Flujo de energía del mes actual en comparación con el mes anterior |

<a name="einblicke"></a>

### Vistas

<p align="center"><img src="docs/preview.webp" alt="Stromkosten Manager – Dashboard-Vorschau" width="420"></p>

### Stromkosten Manager

En el editor de tarjetas, establece el descuento mensual o su presupuesto, el precio base, su período y la moneda. Los costos de electricidad son tomados del panel de energía. El semáforo presupuestario es verde por debajo del 80%, naranja por encima del 80% y rojo si el presupuesto es superado.

El pronóstico del coste plegable se activa por defecto. Requiere al menos tres días completos con datos de coste completo del mes en curso. Para el pronóstico anual, también deben estar disponibles los meses anteriores necesarios. El presupuesto anual corresponde a doce presupuestos mensuales actuales.

<a name="energiefluss"></a>

### Flujo de energía

Ambos mapas de flujo energético muestran referencia a la red, producción solar, almacenamiento, alimentación de red, consumo de hogar y dispositivos individuales configurados. En el editor de mapas, puede establecer título, modo de visualización, comparación de consumo y el número de dispositivos individuales (1-24, estándar 8).

| Vista | Índice |
| --- | --- |
| Energy | Consumo en kWh |
| Costos | Costos de compra de redes y estimaciones de costos previsibles del equipo |
| Porcentaje | Porcentaje del saldo total de energía |

El ancho del diagrama fluye siempre corresponde a la cantidad de energía en kWh. Los dispositivos se pueden hacer clic en para mostrar más detalles de consumo. Si la entidad está presente, también se pueden abrir los detalles del sensor.

Las comparaciones de consumo utilizarán las mismas horas completadas del día anterior o los mismos días calendarios terminados del mes anterior. El mayor aumento del dispositivo medido es de 25% y 0.2 kWh (día) o 1 kWh (mes) destacado. Con un consumo previo cero, el umbral absoluto es suficiente.

<details>
<summary>Facultativo YAMLEjemplos</summary>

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

Período básico de precios: `day`, `month` o `year`Tipo de presupuesto: `payment` o `budget`Una indicación de la moneda vacía se hace cargo de la moneda auxiliar de casa.

**Flujo de energía – Hoy**

```yaml
type: custom:stromkosten-sankey-daily
max_devices: 8
mode: energy
show_trend: true
```

**Flujo de energía – Mes**

```yaml
type: custom:stromkosten-sankey-monthly
max_devices: 8
mode: energy
show_trend: true
```

Modos disponibles: `energy`, `cost` y `percent`Con `title` Puedes establecer tu propio título de tarjeta.

Para la gestión manual de los recursos, YAML Añádase la lista de recursos existente a:

```yaml
- url: /local/stromkosten-manager/stromkosten-manager.js
  type: module
```

En el caso de una instalación de mercado con YAMLGestión de recursos en su lugar utiliza la entrada de recursos mostrada en el diálogo de instalación.

</details>

<a name="kostenberechnung"></a>

## Cálculo de costos

| Ejemplo | Monto |
| --- | ---: |
| Descuento mensual | 25,00 € |
| Precio mensual básico | 10,90 € |
| Presupuesto consumo | 14,10 € |
| Gastos de consumo anteriores | 0,84 € |
| Total de gastos | **11,74 €** |
| Presupuesto restante | **13,26 €** |
| Utilización del presupuesto | 5,96 % |

Los costos totales son resultado de los costos de compra de la red más el precio base menos los aranceles de entrada totalmente cubiertos. El precio básico no debe incluirse ya en los costos registrados. Los precios diarios básicos se multiplican por los días calendario reales, los precios anuales básicos divididos por doce.

<details>
<summary>Orientación adicional sobre el cálculo y la calidad de los datos</summary>

- El presupuesto de consumo corresponde al presupuesto mensual menos el precio mensual básico. En el caso de un presupuesto de consumo positivo, la utilización del presupuesto se refiere a los costos de compra neta y se especifica al menos como cero por ciento.
- Los pronósticos se basan en una proyección lineal de días cerrados. El pronóstico anual tendrá en cuenta los meses ya concluidos. Los precios de base históricos y futuros se basan en la configuración actual. Los pronósticos no reemplazan la facturación de electricidad.
- Los ahorros solares se derivan de alimentación de producción solar menos cuadrícula y costos promedio de compra de cuadrícula por año. kWh estimado. El requisito es estadísticas completas de energía, alimentación positiva y batería no configurada. No se deduce del costo total de nuevo.
- Los gastos de equipo se calculan como acciones de los costos de compra de la red registrados, excluyendo el precio básico o el arancel de entrada de alimentos. Un aumento del consumo no es evidencia de un dispositivo defectuoso.
- Los contadores conocidos no cuentan dos veces. Las diferencias de medición y los valores de dispositivo perdidos se muestran por separado. La consulta estadística tiene lugar aproximadamente cada cinco minutos. El RecorderLos datos pueden retrasarse.

</details>

<a name="sprachen-und-währungen"></a>

## Idiomas y curvas

Los tres editores de tarjetas y tarjetas siguen el idioma de Home AssistantEs compatible con 42 códigos de idiomas, incluidos los 24 idiomas oficiales de la UE.

<details>
<summary>Idiomas compatibles</summary>

Albanés, vasco, bielorruso, bosnio, búlgaro, danés, holandés, inglés, estonio, finlandés, francés, gallego, griego, irlandés, islandés, italiano, letón, lituano, luxemburgués, maltés, macedonio, noruego (Bokmål y Nynorsk), polaco, portugués, rumano, ruso, serbio (cilico y latino), eslovaco, eslovaco, eslovaco, eslovaco, esloveno, esloveno, esloveno, esloveno, eslovaco, eslovaco, esloveno, español, checo, checo, checo, checo, checo, turco, hún y húngico, húngaro, húngaro, húngaro, húngaro, húngaro. El código de idioma noruego `no` También es compatible.

</details>

Para idiomas no compatibles, se utiliza el inglés. La selección en el menú del idioma depende de Home Assistant ab. Las traducciones son comprobadas para la integridad, pero no todas son comprobadas en el idioma nativo.

La moneda es seleccionable independientemente del idioma, por ejemplo EUR, CHF, GBP, USD o PLN. La moneda seleccionada debe coincidir con los datos de costos registrados. No se produce una conversión monetaria.

<a name="fehlerbehebung"></a>

## Corrección de errores

| Problema | Solución |
| --- | --- |
| Faltan nuevas funciones o tarjetas | Compruebe la extensión instalada y el navegador con **Strg + F5** Actualización |
| Sin gastos de electricidad | Compruebe los costos de compra de la red en el panel de energía |
| Dispositivos individuales desaparecidos | Configurar dispositivos como consumidores individuales en el panel de energía y comprobar estadísticas |
| Pronóstico de costos | Comprobar los datos de costo completo para el mes actual y los aranceles de entrada de alimentos si son aplicables |
| No se prevén anualmente | Comprobar los meses anteriores requeridos |

<a name="aktualisierungen-und-support"></a>

## Actualizaciones y apoyo

Las actualizaciones se pueden encontrar bajo **Ajustes → Actualizaciones**. Con la instalación manual, usted reemplaza el JavaScript- Sí.

- [Publicación actual y descargas](https://github.com/mirkohd1999/stromkosten-manager/releases/latest)
- [Curso de cambio](CHANGELOG.md)
- [Informar errores y sugerir mejoras](https://github.com/mirkohd1999/stromkosten-manager/issues)

<a name="lizenz"></a>

## Licencia

desarrollados independientemente [mirkohd1999](https://github.com/mirkohd1999) con JavaScript, SVG y las interfaces de Home Assistant. Las tarjetas no requieren bibliotecas de tarjetas adicionales o servicios en la nube. Pruebas de lógica y traducción automatizadas apoyan el desarrollo.

Este proyecto comunitario independiente está bajo [MITLicencia](LICENSE) y no es un producto oficial de Home Assistant.
