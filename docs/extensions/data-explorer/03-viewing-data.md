---
title: Looking at data
description: Open a curve, timeseries, matrix or master data record to chart it, compare it with its previous curve or ondate, see what changed, edit a metric timeseries and run insight reports
slug: /extensions/data-explorer/viewing-data
sidebar_position: 3
tags: [extension, data explorer, curves, timeseries, matrices, correlation, master data, changes, metrics, insights]
---

# Looking at data

Select a result to open it in place. The header shows its name, kind, id, source and its main facts (currency and units, calendar, timezone, the event list it is built from). **Results** goes back to the list as you left it.

| Button | What it does |
|-|-|
| The star | Stars it or unstars it (see [Starred items](/docs/extensions/data-explorer/finding-data#starred-items)) |
| **Add to the board** | Puts a curve or timeseries on the [chart board](/docs/extensions/data-explorer/chart-board) |
| **Add to group** | Adds it to a group or a new group |
| **Add an automation** | Something the platform does when it changes (see [Automations](/docs/extensions/data-explorer/actions#automations)) |
| **More** | What other extensions do with it, **Open its master data** and **Copy the id** |

The tabs depend on what it is: the Data Explorer's own tabs come first, then the tabs other extensions add (their extension is named beside the tab), then **Documentation**, **Insights** and **Details**. See [What other extensions add](/docs/extensions/data-explorer/extensions).

---

## Curves

A curve opens on the **Curve** tab with its latest curve compared with the previous one. Priya opens `NGE.POWER.DE:BASE`, the German power base curve:

![The German power base curve against the previous curve](/img/extensions/data-explorer/curve.png)

| Control | What it does |
|-|-|
| **Ondate** | Any date, from the calendar: the curve on that date, or the latest curve before it when there is none (the tab says so). There is no limit on how far back you go |
| **&lt;** and **&gt;** | The curve before and the curve after the one shown |
| Ondates line | Under the controls: how many ondates the curve has, and the first and last of them, for example **1,987 ondates, the first 2019-01-02, the last 2026-12-16**. Select the first or last date to show that curve |
| **Latest**, **Today**, **Yesterday** | The latest curve, today's curve and the curve of the previous business day (Friday on a Monday). When there is no curve for that day yet, the latest before it is shown and the tab says so |
| **Compare with** | **Nothing**, **The previous curve** (the last curve before this one, so Friday for a Monday), or **Other ondates** |
| **Add an ondate** | With **Other ondates**: add as many ondates to compare with as you like, from the last 90 or any date from the calendar beside it. Each one is shown as a chip under the controls; select a chip to stop comparing with it. One ondate is drawn grey and dashed; with several, each curve has its own colour |
| **Line up by** | When comparing: **Delivery period** (the same month with the same month) or **Tenor** (`M01` with `M01`, even when it was a different month on the other ondate) |
| **Style** | How each curve is drawn: **Periods** (a flat line over each delivery period), **Line**, **Column**, **Area** or **Points** |
| **Covered periods** | Untick to hide quarters and years whose months are all shown |
| **CSV** | The grid below the chart as a CSV file |
| **Copy table** | The grid, to paste into Excel: each value lands in its own cell |
| **Filter** | Show only some of the contracts (see [Filtering the contracts](#filtering-the-contracts)) |
| **Smart curve from tenors** | A smart curve that keeps only the tenors you choose (see [A smart curve from some tenors](#a-smart-curve-from-some-tenors)) |

Contracts are drawn over their delivery periods, so months, quarters and years line up on one date axis: the shorter periods are on top and the longer ones thinner and lighter behind them. Periods of a week or less get a marker. Intraday and gas periods are shown in the curve's timezone. The grid lists every contract by period type, with its start, end and length, and a column per curve. Each curve's column heading is filled with its colour on the chart, with the name on one line and the ondate under it (marked **previous** for the previous curve). The headings stay at the top while you scroll through the contracts, in the grid and in **What changed**. Values implied from another tenor (for example months shaped from a quarter) are in italics.

### Vendor ids

When the contracts of a curve carry properties of their own, such as the vendor's id of each contract (`EEXID` for EEX data), the grid has a column for each of them after **Period**, for every absolute and [relative tenor](/docs/odsl/calendar/period-code). Use them to check a curve point against the vendor's source data. **CSV** and **Copy table** include them.

### Filtering the contracts

Long curves are easier to check a part at a time. The **Filter** row above the grid narrows the contracts shown in the chart, the grid, **CSV**, **Copy table** and **What changed**:

| Filter | What it keeps |
|-|-|
| Period types | Select **Months**, **Quarters**, **Years** and so on (each with its number of contracts) to keep only those; select one again to remove it. None selected keeps them all |
| **Delivery** | Contracts delivering on any day between the two dates |
| **Tenor** | [Tenors](/docs/odsl/calendar/period-code) or periods that are, or start with, any of the words: `M01 M02` for two months, `Q` for every quarter, `2027` for every 2027 period |
| **Vendor id** | Contracts whose own properties (such as `EEXID`) contain any of the words. Shown when the contracts have properties |

The tab says how many of the contracts are shown, and **Clear** removes every filter. The filter stays while you change ondates and comparisons, until you open other data.

![The German power base curve filtered to its quarters](/img/extensions/data-explorer/curve-filter.png)

### A smart curve from some tenors

Different teams often need different views of one curve, for example only its months. **Smart curve from tenors** makes a [smart curve](/docs/extensions/smart-data/overview) with this curve as its base that keeps only the tenors you choose, for every ondate:

1. Tick the period types to keep, add any single [tenors](/docs/odsl/calendar/period-code) (`M01, Q01`), and check the name. Relative tenors roll each day, so a period type (all the months) keeps the same view as the curve rolls. The types ticked to start with are those of the filter, and the line under the fields says what it keeps today.
2. **Continue in Smart Data** opens Smart Data with the definition ready and previewed: the expression is `selectTenors(BASE, "Month", "")`.
3. Save it there. It is stored on the base curve's own master data record unless you choose another one, so it sits next to the curve it comes from.

Each contract keeps its properties, so the vendor ids are on the smart curve too. This needs the Smart Data extension. A curve series has no tenors, so it does not have the button.

![Choosing the tenors of a smart curve](/img/extensions/data-explorer/curve-smart-tenors.png)

### What changed

When the curve is compared with one other curve (the previous curve, or one other ondate), **What changed** below it shows how many contracts were compared, how many went up and down, the average change and the biggest move, a chart of the change of each contract (**Change** or **%**), and a table with both values, the change and the change in percent. Contracts that are new or gone are marked. **CSV** downloads the table and **Copy table** copies it, to paste into Excel.

![What changed in the German power base curve](/img/extensions/data-explorer/changes.png)

When you compare with more than one ondate, **What changed** is not shown: the chart and the grid have a column for each curve instead.

![The German power base curve compared with three earlier ondates](/img/extensions/data-explorer/curve-compare.png)

### Lining up by tenor

By default the two curves line up by delivery period: December is compared with December, whatever tenor it had on each ondate. Choose **Line up by** **Tenor** to compare each tenor with the same tenor instead, for example to see how the front month moved over a month end, when `M01` rolls from November to December. The earlier curve is then drawn over the delivery periods of the curve shown (its `M01` over this `M01`), and the grid and **What changed** have a row per tenor. **What changed** adds a **Was** column with the period the tenor had on the earlier ondate, highlighted where it differs. Intraday tenors are matched without their timezone offset, so `QH01[+02]` lines up with `QH01[+01]` across a clock change. Tenors the earlier curve has that this one does not are in the tables but not the chart. The choice is kept as you change ondates, and **CSV** and **Copy table** follow it.

![What changed by tenor over the November month end](/img/extensions/data-explorer/changes-by-tenor.png)

:::tip
To watch a curve change every day, put it on the chart board **Against the previous curve**: the board shows its changes too, next to other curves.
:::

### Curve series

A curve series is a curve whose ondates each hold values at delivery times (hourly, half hourly or daily) instead of tenors. Each one can be large, so it opens with **Compare with** set to **Nothing**: only the curve itself is read. Choose **The previous curve** or an ondate to compare it. A curve series has no **Tenor history** tab, because it has no tenors.

![A curve series of hourly values](/img/extensions/data-explorer/curve-series.png)

---

## Tenor history

**Tenor history** shows how the value of tenors moved from one ondate to the next. The first three tenors of the latest curve are chosen; select tenors to add or remove them, or type another (for example `2027M01`) and select **Add**. Relative tenors such as `M01` and `Q01` roll forward with the ondate; absolute ones such as `2027M01` are one contract. Choose the range above the chart. **Add to the board** puts the chosen tenors on the chart board.

![The history of the front months and next year](/img/extensions/data-explorer/tenor-history.png)

---

## Timeseries

A timeseries opens on **Chart**, with its values over the last year and the table below. Choose **1M** to **5Y**, **All**, or **Dates** for a range of your own, and how it is drawn: **Line**, **Column**, **Area**, **Steps** or **Points**. The table's heading, filled with the line's colour, stays at the top while you scroll through the values. **CSV** downloads the values and **Copy table** copies them, to paste into Excel.

#### Scaling to another calendar

The calendar list beside **Style** shows the values on another calendar, scaled by the platform as it reads them, without changing what is stored. **As stored** (the default) names the series' own calendar, for example *As stored (QUARTERHOURLY)*. Once you choose a calendar, two more lists appear beside it for the observed setting and the distribution.

| Control | What it does |
|-|-|
| **Calendar** (As stored) | **Suggested** calendars suit the series' own: daily, weekly and monthly for intraday data, weekly, monthly and yearly for daily data, and so on. **Other calendars** has the rest of the standard calendars (hourly, business days, gas days and the finer intraday ones). **Another calendar...** takes any calendar id, with the calendars you can see offered as you type |
| **Observed** | How the values in each new period become one: **Beginning**, **End**, **Averaged**, **Summed**, **High**, **Low**, **Delta** or **None**. It starts as the series' own observed setting |
| **Distribution** | How a value is spread when scaling to a shorter calendar (monthly to daily, say): **Constant**, **Linear**, **Cubic** or **None**; **Default distribution** uses the platform's setting |

A note under the controls says what was scaled and how many values came back. The chart, the table, **CSV** and **Copy table** show the scaled values, and the column heading says the calendar and observed setting. **Add to the board** adds the series as stored. A curve tenor opened as a timeseries is read differently by the platform and is not scaled: the note says so.

![OMIE quarter hour prices scaled to daily averages](/img/extensions/data-explorer/timeseries-scaled.png)

A tenor of a curve kept in a group (see [Groups](/docs/extensions/data-explorer/finding-data#groups)) opens here too, with its value on each ondate. Its header says which curve it comes from.

### Metric timeseries

A metric timeseries is built by the platform from what it measures, for example how many data requests your team made each hour. Besides **Chart**, it has a **Metric** tab to see and change what it measures. Priya keeps `NGE.PLATFORM:READS`, the data reads of the Northgate team:

![The Metric tab of a metric timeseries](/img/extensions/data-explorer/metric.png)

| Field | What it is |
|-|-|
| **Provider** | Where the measurements come from: **Platform requests** (ODSLRequest), **Processes** (ODSLProcess), or Azure Service Bus, Azure Batch or the Azure web server farm |
| **Metric** | What is measured. The list is read from the provider: for platform requests ReadRequests, ReadRequestDuration, ReadRequestResponseSize, WriteRequests and DeleteRequests; for processes RunRequests, RunRequestDuration and PhaseDuration |
| **Phase** | For PhaseDuration: the name of the process phase to time |
| **Filter** | Which requests or processes to count, as ODSL query text or JSON |
| **Calendar** | The interval of each value, HOURLY if empty |
| **Observed** | How the measurements in one interval are combined: summed, averaged, beginning, end, high or low |
| **Timezone**, **Fill value** | The timezone of the intervals, and the value for an interval with nothing to measure (0 if empty) |
| **Name**, **Units**, **Description** | How it is described |

**Save** keeps the changes on its master data record; the platform checks that the metric belongs to the provider. **Undo changes** shows it as it was saved. **Recent values** charts the last 24, 48 or 168 values the platform builds from the saved settings, so save first to see the effect of a change.

:::note
Saving a field empty leaves the value the platform already has, so a filter cannot be removed by clearing it here. Use the Details tab to see what is stored.
:::

A metric timeseries has no **Edit** tab from Data Management: the **Metric** tab replaces it. Public metric timeseries, and those you cannot update, are shown but cannot be changed.

---

## Matrices

A matrix (a `VarMatrix`) is a table of numbers with labels down the side and across the top, kept for each ondate as a curve is. It is usually a correlation or covariance matrix, but it can be any table of statistics. A matrix opens on the **Matrix** tab with its latest ondate.

The line above the table says how big it is and what it looks like: **a correlation matrix** when it is symmetric with ones on the diagonal, **a covariance matrix** when it is symmetric with variances on the diagonal, otherwise **a table**. Hover over a cell for its row and column. A value the matrix does not have (stored as `NaN`) is left empty. When the matrix has a precision, its values are shown to that many decimal places.

| Choice | What it does |
|-|-|
| **Ondate** | The matrix of another ondate; **Latest** is the newest |
| **Compare with** | **The previous ondate** or any other: the table shows the change in each value, and **The biggest changes** lists the largest moves with what they were and are now |
| **Show** | For a covariance matrix: **As correlations** divides each covariance by the two standard deviations |
| **Colours** | How the cells are coloured. **Automatic** colours a correlation matrix from -1 to 1, changes centred on nought, a statistics table each column on its own, and anything else from its lowest to its highest value; **No colours** turns it off |
| **Lower half only** | For a symmetric matrix: hides the half above the diagonal, which repeats the half below |
| **CSV** | Downloads what is shown, with the labels: the values, or the changes when comparing |
| **Copy table** | Copies the same, to paste into Excel |

Priya opens `NGE.RISK:CORRELATION`, the correlations of the hub prices, with the lower half only:

![The hub price correlations](/img/extensions/data-explorer/matrix-correlation.png)

She compares it with the previous ondate. The correlation of German power with TTF fell the most:

![The changes in the correlations since the previous ondate](/img/extensions/data-explorer/matrix-changes.png)

A statistics table is not square: here each hub has a row and each statistic a column, so each column is coloured on its own. FR BASE has no skew:

![A table of statistics for each hub](/img/extensions/data-explorer/matrix-statistics.png)

### Charts of a matrix

The buttons above the choices switch between the **Table** and five charts. The explorer remembers the one you used last and opens the next matrix with it. **Ondate**, **Compare with** and **Show** work for every chart; **Colours** and **Lower half only** are for the table and the heatmap. **CSV** and **Copy table** always give the matrix itself.

| View | What it shows |
|-|-|
| **Heatmap** | The matrix as a chart, coloured as the table is. Hover over a cell for its row, column and value; the values are written in the cells when the matrix has 16 rows or fewer |
| **Correlation groups** | Each pair as a bubble, packed into four groups by its correlation. Only for a correlation matrix, or a covariance matrix shown **As correlations** |
| **Ranked pairs** | The pairs as bars, highest at the top: **The strongest either way**, **The highest** or **The lowest**, 10, 20, 40 or all of them |
| **Profile** | One item against all the others (for a table that is not square, one row or one column), highest first if you like |
| **Distribution** | How the values of the pairs are spread, with their mean, median and range. A correlation matrix is counted in steps of 0.1 from -1 to 1 |

A symmetric matrix counts each pair once (the diagonal is left out); a square matrix that is not symmetric counts every cell off the diagonal, and a table every cell. When you compare with another ondate, the heatmap, ranked pairs, profile and distribution show the changes; the correlation groups keep the values of the ondate shown, and each bubble's tip says what it was.

#### Correlation groups

The four groups are **Highly correlated**, **Mildly correlated**, **Mildly uncorrelated** and **Highly uncorrelated**. A pair goes in the first group its value reaches: by default 0.70 and above, 0.30 and above, 0 and above, and anything below 0. Beside each group is how many pairs it holds.

| Setting | What it does |
|-|-|
| **Name** | Rename a group, for example "Negative" for the last one |
| **from** | The lowest value of the first three groups. They must go down: the first group's boundary is the highest |
| **By strength** | Groups by the size of the correlation and ignores its sign, so -0.8 counts as 0.8. Boundaries below 0 mean nothing then, so they change to 0.70, 0.40 and 0.20 |
| **Bubble size** | **By strength**: the stronger the correlation, the bigger the bubble. **All the same**: every bubble the same size, to compare the number of pairs in each group |
| **Defaults** | Back to the settings above |

Your group settings are kept with your Data Explorer settings, so every correlation matrix you open uses them. Hover over a bubble for the pair and its value; click a group in the legend to hide it. The bubbles move into place when the chart opens; with a few hundred pairs this takes a few seconds. A matrix with more than 800 pairs shows the 800 strongest.

Priya opens the correlations as groups. The gas hubs are highly correlated with each other, and Brent moves against the power hubs:

![The correlations packed into four groups](/img/extensions/data-explorer/matrix-groups.png)

The heatmap of the lower half:

![The correlations as a heatmap](/img/extensions/data-explorer/matrix-heatmap.png)

The 20 strongest pairs, coloured by their group:

![The strongest pairs ranked](/img/extensions/data-explorer/matrix-ranked.png)

How Brent correlates with each of the others:

![Brent against the others](/img/extensions/data-explorer/matrix-profile.png)

And how the correlations are spread:

![The spread of the correlations](/img/extensions/data-explorer/matrix-distribution.png)

---

## Master data

A master data record opens on **Overview**: its data on the left (select one to open it, or **Chart them** to put its curves and timeseries on the chart board) and its properties and tags on the right. Select a tag to find everything with that tag.

When a record has more than one data item, type in the box under **Its data** to show only the items whose id, name, kind, currency, units or calendar contain every word you type, for example `settle eur`. The box says how many of them are shown, and **Chart them** charts only those.

![The TTF record with the tabs and actions other extensions add](/img/extensions/data-explorer/record.png)

---

## Definitions

Curve series, matrices, event curves, event timeseries and event options have a **Definition** tab to change how they are defined. **Save** keeps the changes on the item's master data record; **Undo changes** shows it as it was saved. Public items, and those you cannot update, are shown but cannot be changed.

### Curve series and matrices

Their values are saved by the processes that load or build them, so the definition only describes them.

![The Definition tab of a curve series](/img/extensions/data-explorer/definition.png)

| Field | Curve series | Matrix |
|-|-|-|
| **Name**, **Source**, **Description** | Yes | Yes |
| **Currency**, **Units**, **Timezone** | Yes | Yes |
| **Calendar of the values** | The interval of the values in each curve, for example HOURLY | |
| **Expiry calendar** | The calendar that sets each ondate, needed to save a curve | |

A field saved empty keeps the value the platform already has, so it cannot be removed here.

### Event curves, timeseries and options

Their values are built from the events of an event list, so the definition says which events and how. The fields are grouped: **Events** (the event list and where it is, the event properties to read and a filter), then **Curve**, **Timeseries** or **Options**, and for event options **Positions** (an optional event list of the options held, so that only those are returned).

![The Definition tab of an event curve](/img/extensions/data-explorer/event-definition.png)

| Field | Event curve | Event timeseries | Event options |
|-|-|-|-|
| **Event list**, **Source of the events**, **Filter** | Yes | Yes | Yes (the filter as JSON) |
| Event properties | **Value property**, **Tenor property** | **Value property**, **Date field** (start if empty) | **Tenor**, **Strike**, **Call or put** property, **Call value**, **Put value**, **Main value property**, **Columns** (separated by commas) |
| Calendars | **Expiry calendar**, **Holiday calendar** | **Calendar** | **Expiry calendar**, **Holiday calendar** |
| Other | **Currency**, **Units**, **Value transformation**, **Include** | **Timezone**, **Currency**, **Units** | **Timezone**, **Currency**, **Units**, and the **Positions** fields |

An event curve or event options saved with a field empty loses it, so its default applies (shown under each field). An event timeseries keeps the value it had, as curve series and matrices do. A filter stored as JSON must be saved as valid JSON. The **Event list** tab of the Event Data extension opens the event list itself.

Which tab changes what:

| Kind of data | Where to change it |
|-|-|
| Stored curve, timeseries | **Edit** (Data Management): the definition and the values |
| Smart curve, smart timeseries | **Smart Data** |
| Event curve, event timeseries, event options | **Definition**; the events in **Event list** (Event Data) |
| Event list | **Events** (Event Data) |
| Metric timeseries | **Metric** |
| Composed curve, composed timeseries | **Composer** |
| Curve series, matrix | **Definition** |


---

## Documentation

**Documentation** is where you write down what an item is, where it comes from, how it is used and who to ask about it. Documents are written in markdown and kept in the platform's documentation service, so the portal shows them too.

![The documentation of the TTF forward curve](/img/extensions/data-explorer/documentation.png)

### Writing a document

1. Open the item and select **Documentation**.
2. Select **Edit**. A new document starts with what is already known about the item (its id, kind, currency, units and calendar) and headings to fill in: **What it is**, **Where it comes from**, **How it is used**, **Checks and known issues** and **Contacts**.
3. Write in the left pane; the right pane shows the result as you type. Use **Write** or **Preview** for one pane only.
4. Select **Save**, or press **Ctrl+S**.

![Writing a document, with the preview beside it](/img/extensions/data-explorer/documentation-edit.png)

The toolbar adds bold and italic text, headings, bulleted, numbered and task lists, quotes, links, code, tables and dividers. **Enter** continues a list, and **Tab** and **Shift+Tab** indent a list item. **Download** saves the document as a markdown file, and **Delete** deletes it.

If you leave the tab, open another item or go back to the results with changes that are not saved, you are asked whether to discard them.

### A data item's document

A curve, timeseries, matrix or event list has one document of its own. It is also listed on the **Documentation** tab of its master data record, marked **About its data**, so the record shows everything written about it and its data. A curve's tenor has no Documentation tab: document the curve.

A smart curve or timeseries shows the same document on the **Documentation** tab of the Smart Data extension.

### A master data record's documents

A record can have several documents. They are listed on the left; select one to read or change it. Select **New document**, give it a title and choose what to start from: **About this record** (what is known about the record, and the same headings as a data item's document) or one of the starters (**Notes**, **Meeting notes**, **Requirements**, **Design**, **Runbook** and others). The dialog shows the name the document is saved under, made from the title.

![A record's documents: one about its data, and one of its own](/img/extensions/data-explorer/documentation-record.png)

![A new document for a record](/img/extensions/data-explorer/documentation-new.png)

### Public and common data

Public and common items show their **Published documentation**, if there is any, which you can read and download but not change. Linked documents (a page on the provider's website, for example) are shown as the platform renders them.

Below it, **Your notes** is a document of your own about the item, kept in your organisation's documentation: only your organisation sees it.

![The published documentation of a public curve, with your notes below it](/img/extensions/data-explorer/documentation-public.png)

### Who can change documents

You can write and change the documents of private items you are allowed to update; otherwise you can read them but not change them. Anyone can write their own notes on public and common items.

---

## Identities

Every curve, timeseries, options, matrix and event list has an **Identities** tab: the codes other systems know it by, one per system (for example `molecule` `TTF_FWD`). Integrations use them to send the data on.

- **Add an identity**, choose or type the system and type its code, then **Save**.
- Change a code in place, or select the bin to remove an identity (clearing a code removes it too). **Undo changes** goes back to what is saved.
- The funnel beside an identity lists all the data with an identity for that system; the magnifier lists the data with the same code.

System names use letters, digits, `_` and `-`. Identities of public data can be viewed but not changed, and a tenor has its curve's identities.

To set the identities of many items at once, tick them in the results and choose **More > Edit identities**: a grid with a row per item and a column per system. Add a column for a new system, type or clear codes (**Enter** moves down a row), and **Save** changes only the cells you changed.

---

## Insights

**Insights** lists the platform's insight reports for the item, as cards: the reports for its kind of data first, then the reports for any item. Select a card to run the report here, with the item filled in; **All insights** goes back to the cards and **Refresh** runs the report again. The report stays open while you look at the item's other tabs.

![The insight reports for a curve](/img/extensions/data-explorer/insights.png)

| Reports | For |
|-|-|
| **Audit Report**, **Usage**, **Your Access Rights**, **Relationships**, **Tracer**, **Automations**, **Automation Logs** | Any data item: who changed it and when, how much it is used, your rights on it, what it is linked to, and its automations |
| **Data Report** | Any data item |
| **Curve Ondate History** | Curves (including curve series): each ondate's tenors, front value and average, the tenors that came and went, and missing weekdays |
| **Curve Dependency Report** | Curves and smart timeseries: what it is built from |
| **Seasonality Chart** | Timeseries and curves with tenors (not metric or composed timeseries, nor curve series) |
| **Timeseries Profile** | Timeseries: the spread of the values, averages by month, the largest moves and the gaps |
| **Event Analysis** | Event lists |

The reports are those of the portal's data screens (the **Item Insights** and **Data Insights** categories), so the reports your team adds there show here too.

![The Curve Ondate History report of the TTF forward curve](/img/extensions/data-explorer/insight-open.png)

---

## Details

**Details** lists the item's properties and shows it as it is stored, as JSON, with **Copy**.

---

## Next

[Options](/docs/extensions/data-explorer/options)
