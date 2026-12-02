---
title: Preview
description: See the matrices a group would build for any ondate, worked out in the browser, before anything is saved
slug: /extensions/matrix-generator/preview
sidebar_position: 4
tags: [extension, matrix generator, preview, correlation, covariance]
---

# Preview

The **Preview** tab works out every matrix that is switched on, for the ondate you choose, from the settings on screen (saved or not). It follows exactly the same rules as the scheduled run, so it shows what the run will save. Nothing is saved.

![The preview of the correlation matrix](/img/extensions/matrix-generator/preview.png)

---

## Using it

1. Choose the **Ondate** (it starts at the ondate a run started now would use).
2. Select **Preview the matrices**. The values are read once for the widest window of all the matrices, and kept while you change the settings, so the next preview is quick.
3. Select a matrix above the table.

| Part | What it shows |
|-|-|
| Matrix buttons | One per matrix; a warning sign marks one that would not be saved |
| Name and **saved as** | The matrix's name and the id and ondate it would be saved under |
| Grey box | The description that would be saved with it: the window, the number of observations, their first and last dates, and any items or dates left out |
| Table | The matrix, coloured as in the Data Explorer, from blue (lowest) through white to red (highest): correlations from -1 to 1, covariances from their lowest to their highest, statistics each column on its own. The legend under the table shows the values at each end |
| **Lower half only** | For a correlation or covariance, hides the half above the diagonal, which repeats the half below |
| **CSV**, **Copy table** | Download the table, or copy it to paste into Excel |
| Items that could not be read | Items not found, curves without the tenor, and items that are not a timeseries or a curve |

![The annualised covariance, lower half only](/img/extensions/matrix-generator/preview-covariance.png)

---

## When a matrix would not be saved

A red box says why, for example:

> CORRELATION would not be saved: only 11 log returns on the same dates, at least 20 needed (API2 coal has 12 values in the window, from 2026-11-12)

Raise **Leave out items with fewer than** so the short series is left out, lower **At least**, lengthen the window, or carry values over gaps.

:::note
The preview runs in your browser and reads the data with your own access.
:::
