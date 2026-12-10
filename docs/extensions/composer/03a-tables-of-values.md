---
title: Tables of values
description: A composition whose rows are markets or other things and whose cells are single values, each read from its own curve or timeseries for the build date
slug: /extensions/composer/tables-of-values
sidebar_position: 3.5
tags: [extension, composer, composition, table, publications]
---

# Tables of values

Most compositions have a row for each date or each tenor. A **table of values** has a row for each thing you report on, such as a market or a country, and a column for each measure. Every cell is one value, read for the date the table is built for:

| Country | Baseload Oct-26 | Previous month | YtD | Solar capture | Solar rate |
|-|-|-|-|-|-|
| GB | 144.9 | 134.4 | 106.9 | 128.6 | 89% |
| PT | 168.9 | 143.9 | 83.8 | 92.6 | 55% |

Use it for the summary tables of a market report: last month's averages beside the month before and the year to date, capture prices and rates, front month prices, storage spreads. It is built and stored like any composition, so it can be built automatically every day or month, and a [publication](/docs/extensions/report-publisher/overview) can show it in a table block.

![A table of values in Composer](/img/extensions/composer/values-table.png)

---

## Creating one

Click **New composition** and choose **Blank table of values**, or change the **Type** of a composition to **Table of values** in **Properties**. A table of values opens on the **Rows** tab, and is shown as a table.

---

## Rows

Each row is one thing in the table. It has:

| Setting | What it is |
|-|-|
| Code | A short code, such as `PT` or `DK1`, used in patterns as `{row}`. Letters, digits, dots, dashes and underscores |
| Label | What the table shows; the code when empty |
| Group | Rows with the same group share a heading row, such as Iberia or SEE |
| An id for each source | The curve or timeseries this row uses for that source |

**Sources** are the kinds of id each row has, for example `base`, `spot` and `solar`. A data column chooses a source and takes that id from every row, so the ids of a market can come from different places: EEX for one market, OMIP for another, your own calculations for a third. Add, rename and remove sources at the top of the Rows tab.

![The Rows tab](/img/extensions/composer/values-rows.png)

To fill the rows from Excel, click **Paste rows** and paste a range with the columns code, label, group, then one id for each source in the order of the sources. A row whose code is already in the table is updated. Click **Find** beside an id to find a curve or timeseries by its dimensions; a curve tenor such as `CURVE:M01` can also be used.

---

## Columns

A data column reads one value for every row. Its id is found, most specific first:

1. **The cell's own id**, set under **Cells with an id of their own**.
2. **The row's id for the column's source**.
3. **The column's pattern**, with the row filled in. In a pattern, `{row}` is the row's code, `{label}` its label, `{group}` its group, and `{base}` (any source name) the row's id for that source. For example `EEX.{row}.BASE:SETTLE`.

Then the column says which value to take:

| From | Setting | What it takes |
|-|-|-|
| A curve | **From a curve: the tenor** | One tenor, relative (`M01`, `Q01`) or absolute (`2026M12`). Empty: `M01`. Gas tenors line up as in other compositions (`GM01` is `M01`). On a weekend or holiday the latest curve before the date is used |
| A timeseries | **From a timeseries: take** and **Over** | The latest value on or before the date, or the average, sum, lowest, highest, first, last or count of the values over a period |

The periods are counted from the build date:

| Period | Covers |
|-|-|
| `D-1` | The day before |
| `W-1`, `W0` | Last week (Monday to Sunday), this week to date |
| `M-1`, `M-2`, `M0` | Last month, the month before, this month to date (`MTD`) |
| `Q-1`, `Q0` | Last quarter, this quarter to date (`QTD`) |
| `Y-1`, `Y0` | Last year, this year to date (`YTD`) |
| `last(30)` | The 30 days up to the date |
| `2026-10` | A whole month |

With a period and nothing chosen under **take**, the column takes the average.

An **expression column** is worked out row by row: the ids of the columns before it are that row's values. A capture rate is `SOLAR / BASE`, a spread `BASE - PREV`, and `#ROW` is the row's code. Linked columns cannot be used in a table of values.

### Cells with an id of their own

Under **Cells with an id of their own** in a data column, each row has a box for an id of its own, which wins over the source and the pattern, and a box for a period of its own. Leave both empty to use the column's settings. The id a cell would read is shown in its empty box.

![A column of a table of values](/img/extensions/composer/values-column.png)

---

## How a column looks

Under **In the table**:

| Setting | What it does |
|-|-|
| Decimals | How many decimals to show. Empty: as read |
| Show as | A number, or a percentage (0.53 shows as 53%, a whole number unless decimals are given) |
| Heading colours | Tick for a fill and text colour of the column's own heading |
| Group | Neighbouring columns with the same group share a heading over them, such as Solar, Wind or Storage |
| Colours of the group | The group heading's fill and text, also used by the headings of its columns without colours of their own |

### Headings that follow the date

A caption can name the period it shows, filled in for the build date: `Baseload {month(-1)}` shows `Baseload Oct-26` in a table built in November. You can use `{month(n)}` (Oct-26), `{quarter(n)}` (Q3-26), `{year(n)}` (2026) and `{ondate}` (26 Nov 2026), where `n` counts back (`-1`) or forward from the build date.

---

## Building and using it

A table of values is built and stored like any composition: **Build** stores it for dates, and the build automation builds it again when the data of its rows changes. In the table:

- The tip of a cell shows the id its value was read from.
- A cell with no value shows a dash, and its tip says why, for example that the row has no id for the source or that the timeseries has no values in the period.
- **CSV** has the row code and the label first.

In a publication, add a **Composition table** block and choose the table of values. It keeps its heading colours, groups and decimals on the page and in the PDF, and Write with Fusion AI reads it row by row.

![A table of values in a publication](/img/extensions/composer/values-publication.png)

---

### In the gallery

![A table of values and a dated composition shown as tables in the gallery](/img/extensions/composer/composer-gallery-tables.png)

In the Composer gallery a table of values shows as its table, with its column groups, heading colours and row groups. Select the chart button on the card to see the chart instead, with a category for each row. Saved as a dashboard with **As its card shows it**, its widget shows the table too.

## In the composition format

A table of values has `options.index` `values`, with its rows in the options and each data column's settings in `options.value`:

```json
{
  "options": {
    "index": "values",
    "rowHeading": "Country",
    "sources": ["base", "spot", "solar"],
    "rows": [
      {"code": "PT", "label": "Portugal", "group": "Iberia", "ids": {"base": "OMIP:PT_BASE", "spot": "OMIE:PT_DA", "solar": "NGE:PT_SOLAR_CAPTURE"}}
    ],
    "groups": {"Solar": {"fill": "#FFC000", "text": "#1A1A1A"}}
  },
  "elements": [
    {"_id": "BASE", "_type": "CompositionDataElement", "caption": "Baseload {month(-1)}",
      "options": {"value": {"source": "spot", "agg": "avg", "period": "M-1"}, "display": {"values": {"dp": 1}}}},
    {"_id": "SOLAR", "_type": "CompositionDataElement", "caption": "Solar capture", "id": "NGE:{row}_SOLAR_CAPTURE",
      "options": {"value": {"source": "solar", "period": "M-1", "cells": {"PT": {"id": "OMIE:PT_SOLAR_CAPTURE"}}}, "display": {"values": {"dp": 1, "group": "Solar"}}}},
    {"_id": "SRATE", "_type": "CompositionExpressionElement", "caption": "Solar rate", "expression": "SOLAR / BASE",
      "options": {"display": {"values": {"percent": true, "group": "Solar"}}}}
  ]
}
```

A build has a row for each row code, in the order of the rows, and carries the rows (`rows`) so a reader can label and group them. Each column also has `sources` (the id each row's value was read from) and `cellErrors` (why a cell has no value).

Patterns and headings use single braces, `{row}`, not `${row}`: the platform reads a whole value written as `${...}` as a variable.
