---
title: What is the Matrix Generator?
description: An introduction to the Matrix Generator extension, which builds correlation, covariance and statistics matrices of the items in a group on a schedule
slug: /extensions/matrix-generator/overview
sidebar_position: 1
tags: [extension, matrix generator, matrices, correlation, covariance, statistics, risk]
---

# What is the Matrix Generator?

Risk models, hedge ratios and market commentary all start from the same few tables: how the prices you follow move together, how much each one moves, and how that is changing. Building them in a spreadsheet every evening is slow and easy to get wrong. The **Matrix Generator** builds them for you from the curves and timeseries in a group, every day, and keeps them on master data next to the rest of your data. It answers questions like:

- How closely do TTF, NBP and German power move together over the last 90 days?
- What is the annualised covariance of our hub prices, ready for a value at risk model?
- What are the volatility, range and skew of each price this year?
- How have the correlations changed since last week?

![The Matrix Generator screen](/img/extensions/matrix-generator/manage.png)

---

## Key ideas

| Idea | What it means |
|-|-|
| **Group** | The curves and timeseries in the matrices. You fill a group on the Groups screen; the Matrix Generator keeps all its settings on that group |
| **Matrix** | One table to build: a **correlation** matrix, a **covariance** matrix or a **statistics** matrix (one row per item, one column per statistic). A group can build several, each with its own settings |
| **Key** | The name a matrix is saved under on the record, such as `CORRELATION`: the matrix is then `NGE.RISK:CORRELATION` |
| **Record** | The master data record the matrices are saved on, which you choose |
| **Ondate** | The date a matrix is built for. Each run saves a new copy for its ondate, so you keep the history, like a curve |
| **Schedule** | A process that builds and saves the matrices, for example every weekday at 18:00 UK time |

---

## What you get

| Screen | What it is for |
|-|-|
| **Data > Matrix Generator** | Every group that builds matrices, its record, schedule and last run, and **Set up a group** |
| **Groups > Apps > Matrix Generator** | The settings of one group: the matrices, the items, a preview, the schedule and runs, and the saved matrices |
| **Master Data > Matrices** | The matrices kept on a record, for any ondate, compared with an earlier one (also a tab on records in the Data Explorer) |
| **Home** | Two tasks: Build correlation and covariance matrices, and Check the matrix runs |

The matrices are ordinary platform matrices, so the [Data Explorer](/docs/extensions/data-explorer/viewing-data#matrices) shows them too, and you can read them in ODSL, Python or Excel like any other data.

---

## Where next

- [How it works](/docs/extensions/matrix-generator/how-it-works): how values are lined up, changed and turned into each matrix
- [Setting up a group](/docs/extensions/matrix-generator/setting-up): a walk-through, from a group of hub prices to saved settings
- [Preview](/docs/extensions/matrix-generator/preview): see the matrices before you save anything
- [Scheduling and runs](/docs/extensions/matrix-generator/scheduling): build them every day, now, or for past dates
- [Saved matrices](/docs/extensions/matrix-generator/results): read, compare and download them
- [Reference](/docs/extensions/matrix-generator/reference): the settings, what is saved where, and troubleshooting
