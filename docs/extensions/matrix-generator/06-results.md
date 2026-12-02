---
title: Saved matrices
description: Read the matrices saved on a master data record for any ondate, compare them with an earlier date and download them
slug: /extensions/matrix-generator/results
sidebar_position: 6
tags: [extension, matrix generator, results, master data, correlation]
---

# Saved matrices

Each matrix is kept on the record for every ondate it was built for. You can read them in three places: the **Saved matrices** tab of a group, the **Matrices** tab on master data, and the Data Explorer.

---

## The Saved matrices tab

The tab lists the group's matrices (and any other matrices on the record) as buttons. Select one to see its latest ondate.

![The saved correlation matrix](/img/extensions/matrix-generator/results.png)

| Control | What it does |
|-|-|
| **Ondate** | The matrix for another date (the last 120) |
| **Compare with** | Shows the change in each cell since another ondate (this value less that one), signed and coloured by size |
| **Lower half only** | Hide the half above the diagonal, which repeats the half below |
| **Colours** | How the cells are coloured, as in the Data Explorer: from blue (lowest) through white to red (highest). **Automatic** uses -1 to 1 for a correlation, centred on nought for changes, lowest to highest for a covariance, and each column on its own for statistics. You can also pick **Lowest to highest**, **Centred on nought**, **From -1 to 1**, **Each column on its own** or **No colours**. The legend above the table shows the values at each end |
| **CSV**, **Copy table** | Download the table shown, or copy it to paste into Excel |

![Changes in the correlations over a week](/img/extensions/matrix-generator/compare.png)

Over the week to 27 November, Brent moved closer to every other price, most of all to German power (+0.165).

A statistics matrix has one row per item:

![The statistics of the year to date](/img/extensions/matrix-generator/statistics.png)

---

## The Matrices tab on master data

On the **Master Data** screen (and on a record in the Data Explorer), the **Matrices** tab shows the matrices kept on the record, with the same controls, and names the groups whose matrices are saved there.

![The Matrices tab on master data](/img/extensions/matrix-generator/master-data.png)

---

## Using the matrices elsewhere

They are platform matrices, so you can also:

- Open them in the [Data Explorer](/docs/extensions/data-explorer/viewing-data#matrices).
- Read them in ODSL: `m = ${data:"NGE.RISK:CORRELATION:2026-11-27"}` then `m.getValueAt("TTF front month", "NBP front month")`.
- Read them through the REST API: `GET /data/v1/private/NGE.RISK:CORRELATION:2026-11-27`, or `NGE.RISK:CORRELATION?_range=last(30)` for the list of ondates.
