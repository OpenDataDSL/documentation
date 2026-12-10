---
title: Quick reference
description: The composition format, ids, column types and the REST calls behind Composer
slug: /extensions/composer/reference
sidebar_position: 8
tags: [extension, composer, reference, api]
---

# Quick reference

## Ids

| Item | Stored as | Id |
|-|-|-|
| Library template | Public report configuration, `reportType: CompositionTemplate` | `#CT_<NAME>` |
| Your template | Private report configuration, `reportType: CompositionTemplate` | `CT_<NAME>` |
| Composition | Report configuration (`reportType: Composition`) held on a private master data record | `OBJECTID:KEY` |
| Build of a composition | Report output | `OBJECTID:KEY:ONDATE` |
| Composed curve | `VarComposedCurve` data item on a private master data record | `OBJECTID:DATAID` |
| Composed timeseries | `VarComposedTimeSeries` data item on a private master data record | `OBJECTID:DATAID` |
| Analytics area | Master data record of type `analytics_area` | for example `GAS_ANALYTICS` |

---

## Composition format

```json
{
  "_id": "COLIN_HARTLEY_BRENT_WTI",
  "_type": "VarReportConfiguration",
  "reportType": "Composition",
  "name": "Brent WTI",
  "template": "#composition-default-template",
  "enabled": true,
  "cacheOptions": {"type": "OnDemand", "store": "private"},
  "properties": {
    "composition": {
      "meta": {"owner": "colin.hartley@opendatadsl.com", "stage": "dev"},
      "scripts": [],
      "elements": [
        {"_id": "A", "_type": "CompositionDataElement", "caption": "Brent", "id": "ICE.IFEU.B:SETTLE",
         "options": {"display": {"grid": true, "chart": true, "excel": true,
           "chartOptions": {"type": "line", "colour": "#1B4F8A", "style": "Solid", "axis": 1}}}},
        {"_id": "W", "_type": "CompositionLinkElement", "caption": "WTI",
         "element": "OIL_ANALYTICS:COLIN_HARTLEY_WTI_USD/WTI"},
        {"_id": "SPREAD", "_type": "CompositionExpressionElement", "caption": "Spread", "expression": "A - W"}
      ],
      "options": {
        "index": "curve",
        "tenors": [{"type": "Month", "count": 12}, {"type": "Quarter", "count": 4}],
        "conversion": {"currency": "USD"},
        "display": {"layout": "table+chart"}
      },
      "fromTemplate": {"template": "#CT_CURVE_SPREAD", "name": "Curve spread", "revision": 1,
        "values": {"curveA": "ICE.IFEU.B:SETTLE"}}
    }
  }
}
```

A template has the same `properties.composition`, with input placeholders such as `@{input.curveA}`, plus `properties.template` with its `category`, `icon`, `tags`, `featured`, `revision`, `inputs` and, for a copy, `copiedFrom`.

---

## Column types

| `_type` | Field | Value |
|-|-|-|
| `CompositionDataElement` | `id` | A curve, timeseries or options id. On a timeseries worksheet, `CURVE:TENOR` is one tenor of a curve as a timeseries, for example `ICIS.ESGM.NL.TTF.ASS.FUT:MID:GM01`, and `OPTIONS:TENOR:STRIKE:C\|P[:COLUMN]` one option, for example `#ICE.NDEX.EFO:OPTIONS:2026M12:85:C:OPTION_VOLATILITY`. On curve and options worksheets an options id comes with `options.option` (see Settings). |
| `CompositionExpressionElement` | `expression` | An ODSL expression using the ids of earlier columns (in a table of values, worked out row by row) |
| `CompositionLinkElement` | `element` | `COMPOSITION/COLUMN`, a column of another composition's stored build for the same ondate |

---

## Chart indicators

`properties.composition.indicators` is a list of indicators, each with an `id`, a `type`, an optional `label`, `colour` and `style`, and these settings:

| `type` | Settings |
|-|-|
| `trend` | `points`: two `{x, y}`, where `x` is a tenor or date of the index; `extend` (default true); `axis` (1 or 2) |
| `level` | `value`; `axis` |
| `sma`, `ema` | `column` (a column id); `period` |
| `bollinger` | `column`; `period`; `deviations` |
| `regression` | `column` |
| `donchian` | `column`; `period` (20) |
| `psar` | `column`; `step` (0.02); `max` (0.2) |
| `var` | `column`; `confidence` (95, a percentage); `period` (20, the window); `horizon` (1) |
| `rsi` | `column`; `period` (14) |
| `macd` | `column`; `fast` (12); `slow` (26); `signal` (9) |
| `stochastic` | `column`; `period` (14, %K); `smooth` (3, %D) |
| `momentum` | `column`; `period` (10) |

A setting that is left out takes its default, shown in brackets. `rsi`, `macd`, `stochastic` and `momentum` are drawn in a pane of their own below the chart.

| Field | Meaning |
|-|-|
| `from` | The ondate it was added on. Not shown on earlier ondates. Empty: every ondate. |
| `carry` | `true` (default): also shown on every later ondate. `false`: only on `from`. |
| `removedFrom` | Not shown on this ondate or later. |

```json
"indicators": [
  {"id": "ind1", "type": "trend", "from": "2026-10-13", "carry": true, "axis": 1,
   "points": [{"x": "M02", "y": 73.52}, {"x": "M06", "y": 76}], "extend": true},
  {"id": "ind2", "type": "sma", "from": "2026-10-13", "carry": true, "column": "SPREAD", "period": 3}
]
```

---

## Settings

| Setting | Field |
|-|-|
| Worksheet type | `options.index`: `curve`, `timeseries`, `options` or `values` (a [table of values](/docs/extensions/composer/tables-of-values)) |
| Option chain tenor (options) | `options.tenor`: an absolute or relative tenor; empty: the first tenor |
| Options column | a column's `options.option`: `side` (`C` or `P`), `column` (empty: the main value; `#STRIKE` on a curve worksheet: the strike), on a curve worksheet `strike` (`atm`, `delta:0.25` or a strike price) and `tenorCode` (`relative` or `absolute`), on an options worksheet `tenor` |
| Tenor types (curve) | `options.tenors`: a list of `type` and `count` |
| Table of values | `options.rows` (`code`, `label`, `group`, `ids` by source), `options.sources`, `options.rowHeading`, `options.groups` (`fill`, `text` by group); a column's `options.value` (`source`, `tenor`, `agg`, `period`, `cells` by row code) and `options.display.values` (`dp`, `percent`, `fill`, `text`, `group`). See [Tables of values](/docs/extensions/composer/tables-of-values#in-the-composition-format) |
| Fixed ondate (curve and options) | `options.ondate` |
| Calendar and range (timeseries) | `options.calendar`, `options.range` |
| Observed (timeseries) | `options.observed`, or a column's `options.observed` |
| Conversion | `options.conversion` (worksheet) or a column's `options.conversion`: `fx`, `currency`, `units`, `timezone`, `precision`, `rounding`, `factors.density`, `factors.timefactor`, `factors.heatRate` and custom unit factors |
| Chart | a column's `options.display.chartOptions`: `type`, `colour`, `style`, `axis`, `layer` (`back` or `front`; empty: the column order) |
| Portal layout | `options.display.layout`: `table`, `table+chart` or `chart` |
| Curve view | `options.display.tenorLabel`: `absolute` or `both` (empty: relative); `options.display.rowOrder`: `type` or `start` (empty: as built); `options.display.chartAlign`: `period` (empty: by tenor). A dashboard widget parameter of the same name overrides each one |
| Automatic builds | `options.autoBuild`: `false` turns the build automation off |
| Scripts | `scripts`: the scripts whose functions the expressions use |
| Meta data | `meta.owner`, `team`, `stage`, `commodity`, `product`, `location` |

---

## REST calls

| Call | What it does |
|-|-|
| `POST report/v1?_test=true&_ondate=2026-10-08` with a composition in the body | Run a composition without saving it (what **Run** does) |
| `GET report/v1/private/OBJECTID:KEY:2026-10-08?_run=true` | Build and store a saved composition for an ondate (what **Build** does) |
| `GET report/v1/private/OBJECTID:KEY:2026-10-08` | Read the stored build for an ondate |
| `GET report/v1/private/OBJECTID:KEY` | The ondates the composition has been built for |
| `GET report/v1/private/OBJECTID:KEY:2026-10-08?_element=SPREAD` | One column of a build, as a curve or a timeseries |
| `GET data/v1/private/OBJECTID:DATAID:2026-10-08` | A composed curve for an ondate |
| `GET data/v1/private/OBJECTID:DATAID` | A composed timeseries from all the builds (`_range` limits the dates, `_ondate` reads one build) |

---

## Automation

| | |
|-|-|
| Build automation | One per composition, kept by the platform when it is saved: target `odsl.composition`, `properties.report` = `OBJECTID:KEY` |
| Triggers | An update of each data item its columns read (`OBJECTID:DATAID`), and a build of each composition it links to |
| What it does | Builds the composition for the ondate of the update, or today when the update has none |
| Composed curves and timeseries | Their automations run each time a build of their composition is stored |
