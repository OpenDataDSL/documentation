---
title: The chart board
description: Chart several curves, curve ondates, tenor histories and timeseries together, line curves up by period or tenor, save boards and save a board as a Composer composition
description: Chart several curves, curve ondates, tenor histories and timeseries together, line curves up by period or tenor, save boards and save a board as a Composer composition
slug: /extensions/data-explorer/chart-board
sidebar_position: 5
tags: [extension, data explorer, chart, compare, curves, timeseries, themes, tenor, composer, composition, tenor, composer, composition]
---

# The chart board

The **Chart board** tab puts several curves and timeseries on one chart. The number beside the tab is how many series it holds. The board is kept for you as it is, on any computer you sign in to.

![Two TTF curves and the THE curve on the chart board, with the TTF changes](/img/extensions/data-explorer/board.png)

---

## Adding series

- In Explore, tick curves and timeseries and select **Chart** (or **Chart them** on the selection bar).
- Open an item and select **Add to the board**; on a curve's **Curve** tab it goes on as it is shown (latest, an ondate, or against the previous curve), and **Tenor history** adds the chosen tenors.
- On a record's **Overview**, **Chart them** adds all its curves and timeseries.
- On an option chain, select a strike to add its history.
- On the board, **Add** takes a data id: a curve, a timeseries, or a curve id followed by a tenor (`NGE.GAS.TTF:FORWARD:M01`) for that tenor's history.

The board holds at most 24 series.

---

## The series

Each series has a row on the right, coloured as on the chart.

| Control | What it does |
|-|-|
| The tick | Shows or hides it |
| What to show (curves) | **Latest curve**, **On an ondate** (choose the date: the curve on it or the last one before), **Against the previous curve** (the previous curve is drawn dashed, and a What changed card is shown below the chart), or **Tenor history** (type the tenor) |
| Drawn as | For curves **Periods**, **Line**, **Column**, **Area** or **Points**; for timeseries and histories **Line**, **Column**, **Area**, **Steps** or **Points** |
| Axis | **Auto axis** puts a series on the right axis when its currency or units differ from the first series, or its values are of a very different size; **Left** or **Right** to choose |
| The colour | Any colour |
| Open | Opens it in Explore |
| The cross | Takes it off the board |

When the board has curves, everything is drawn on one date axis by delivery period, and a timeseries is drawn as a line through its values. With timeseries and tenor histories only, the axis is their dates. The range above the chart (**1M** to **5Y**, **All** or **Dates**) applies to timeseries and tenor histories.

---

## Lining curves up by period or by tenor

When the board has two or more curves (a curve against its previous curve counts as two), **By period** and **By tenor** choose how they line up, as **Line up by** does on a curve's **Curve** tab.

- **By period** (the default): each curve is drawn over its own delivery periods, so December is compared with December, whatever [tenor](/docs/odsl/calendar/period-code) it had on each ondate.
- **By tenor**: each [tenor](/docs/odsl/calendar/period-code) is compared with the same tenor, for example to see how the front month moved over a month end, when `M01` rolls from November to December. The newest curve on the board (the first one, when several have the same ondate) is the one the others are drawn over: each curve's `M01` is drawn over the newest curve's `M01`. A note under the board names that curve.

By tenor also lines up the table, **CSV**, **Copy table** and the **What changed** cards, with a row per tenor. Intraday tenors are matched without their timezone offset, so `QH01[+02]` lines up with `QH01[+01]`. Tenors the newest curve does not have are in the table but not the chart, and the note says how many. Curve series (values at delivery times) and curves without tenors always line up by delivery period, and timeseries and tenor histories are not affected.

The board remembers the choice, and saved boards keep it.

![The TTF forward curve on three ondates, lined up by tenor](/img/extensions/data-explorer/board-by-tenor.png)

---

## Lining curves up by period or by tenor

When the board has two or more curves (a curve against its previous curve counts as two), **By period** and **By tenor** choose how they line up, as **Line up by** does on a curve's **Curve** tab.

- **By period** (the default): each curve is drawn over its own delivery periods, so December is compared with December, whatever [tenor](/docs/odsl/calendar/period-code) it had on each ondate.
- **By tenor**: each [tenor](/docs/odsl/calendar/period-code) is compared with the same tenor, for example to see how the front month moved over a month end, when `M01` rolls from November to December. The newest curve on the board (the first one, when several have the same ondate) is the one the others are drawn over: each curve's `M01` is drawn over the newest curve's `M01`. A note under the board names that curve.

By tenor also lines up the table, **CSV**, **Copy table** and the **What changed** cards, with a row per tenor. Intraday tenors are matched without their timezone offset, so `QH01[+02]` lines up with `QH01[+01]`. Tenors the newest curve does not have are in the table but not the chart, and the note says how many. Curve series (values at delivery times) and curves without tenors always line up by delivery period, and timeseries and tenor histories are not affected.

The board remembers the choice, and saved boards keep it.

---

## Themes, table and CSV

Choose a theme for the chart: **House**, **Midnight** (dark), **Paper** or **Neon**.

Three buttons choose what the board shows: **Chart**, **Table** (the values, a row per delivery period or date and a column per series) or **Both** (the chart with the table under it). In the table, each column heading is filled with its series' colour on the chart, so you can tell which column is which line; a previous curve, dashed on the chart, has a lighter heading with a dashed edge.

The table's headings stay at the top while you scroll through its rows, so you can always see which column is which.

**Name** and **Id** beside them choose the table's column headings: each series' name, or its id (a tenor history's id with its [tenor](/docs/odsl/calendar/period-code)). The name or id is on one line, using the width it needs, with the curve's ondate under it (marked **previous** for the previous curve, **Tenor history** for a tenor history). Hover over a heading for the other one. **CSV** and **Copy table** put both on one line. The board remembers both choices.

**CSV** downloads the table and **Copy table** copies it, to paste into Excel, with the same headings.

![The chart and the table, the headings in the series colours](/img/extensions/data-explorer/board-table.png)

![Spot prices and a front month history on the Midnight theme](/img/extensions/data-explorer/board-midnight.png)

---

## What changed on the board

Every curve shown **Against the previous curve** gets a card below the chart: how many contracts went up and down, the biggest move and the average change, and the change of each contract.

![What changed in the TTF forward curve on the board](/img/extensions/data-explorer/board-changes.png)

---

## Saved boards

**Save** keeps the board under a name, such as `Morning gas check`: its series, range, theme and how its curves line up. Select a saved board to open it again (it replaces what is on the board), or its cross to delete it. **Clear** empties the board.

---

## Saving to a composition

**Save to composition** turns the board into a [Composer](/docs/extensions/composer/overview) composition, so it can be built every day, shared as a report, linked from other compositions and kept on a dashboard. Composer must be installed to open it.

![Saving the morning gas check board as a curve composition](/img/extensions/data-explorer/board-composition.png)

Choose:

| Field | What it is |
|-|-|
| Kind of composition | Only asked when the board has both curves and timeseries: a composition is either a curve composition or a timeseries composition. The series that do not fit the kind you choose are left out |
| Analytics area | One of your analytics areas (your private master data records of type `analytics_area`), or **New analytics area...** with an id (for example `GAS_ANALYTICS`) and an optional name. The area you used last is chosen next time |
| Composition id | The id of the composition in the area, so its full id is `AREA:ID`. It is suggested from your email and the name, as Composer does, for example `PRIYA_SHAH_MORNING_GAS_CHECK`. Letters, digits and `_` only, starting with a letter or `_` |
| Name | The composition's name (the board's name to start with) |

The dialog shows how many columns the composition will have and lists any series left out, and why. If the area already has something with that id, the save is refused and **Replace what is saved with this id** appears: tick it to save over it.

How the series become columns:

| On the board | Column |
|-|-|
| A latest curve | The curve on the composition's ondate (`CURVE`) |
| A curve on an ondate | That curve, always on that ondate (`CURVE:2026-11-30`) |
| A curve against the previous curve | Two columns: the curve, and the curve before the composition's ondate (`CURVE:<ONDATE`), dashed |
| A tenor history | The [tenor](/docs/odsl/calendar/period-code)'s history (`CURVE:M01`), on a timeseries composition |
| A timeseries | The timeseries, on a timeseries composition |

Each column keeps the series' colour, axis and how it is drawn, hidden series are left out, and the composition shows the chart, the table or both, as the board does. A curve composition lined up **By period** on the board is charted by delivery period in Composer; **By tenor** uses Composer's own default, by tenor. A timeseries composition uses the business day calendar, and the board's range becomes a number of business days before the ondate (**1Y** is the last 261), so it moves with the ondate; **Dates** keeps the dates and **All** leaves it to the platform (the 31 days up to the ondate).

When it is saved, the board shows the composition's id with a copy button. Open it in Composer to run it, build it for a range of ondates, and save it there to add the automation that builds it when its data changes (see [Builds and automation](/docs/extensions/composer/builds-and-automation)).

---

## Next

[GEO Data](/docs/extensions/data-explorer/geo-data)
