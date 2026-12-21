---
title: Spreadsheet uploads
description: Load a workbook by hand with a spreadsheet upload loader. Describe its layout once, then drop each new workbook on the page to make its master data records, events and series
slug: /extensions/etl/uploads
sidebar_position: 6.7
tags: [extension, data loaders, etl, upload, spreadsheet, excel, xlsx, master data, events, calculated fields, series sets]
---

# Spreadsheet uploads

Some data never comes from a URL. Someone keeps it in a workbook, adds a column for a new product or a row for a new month, and loads it when it changes. A **spreadsheet upload** loader is made for this. You describe the workbook's layout once. After that, anyone drops the latest workbook on the page, checks what it makes, and loads it.

An upload loader is never deployed or scheduled. The workbook drives everything: each row of its master data records sheet becomes a master data record, each value becomes an event on that record, and a set of series can be made on every master data record.

---

## When to use it

| | Scheduled loader | Spreadsheet upload |
|-|-|-|
| Where the data comes from | A URL, an API or your own ODSL | A workbook on your computer, dropped on the page |
| When it runs | On a schedule, or **Run now** | Each time someone uploads a workbook |
| Master data records | One record, or a record for each value of a field | A master data record for each row of the master data records sheet, with its properties |
| Built with | The seven steps | One screen |
| Run reports and alerts | Yes | No: the loader keeps a list of its uploads |

---

## The workbook

An upload loader reads one of two layouts:

- **Three sheets**: dataset information, a row for each master data record, and the values with a column for each record and a row for each date. See the example below.
- **One sheet, a row for each value**: each row has the master data record's properties, the date and the value in its columns. See [One sheet with a row for each value](#one-sheet-with-a-row-for-each-value).

The three-sheet example is a workbook of monthly fuel prices published by a statistics agency, in euros per 1000 litres:

**Dataset**: a name in column A and its value in column B. Every one is put on every record. Anything in other columns, such as notes, is ignored.

| A | B |
|-|-|
| SourceName | Stats Agency |
| SourceFullName | Example National Statistics Agency |
| SourceID | 260 |
| SourceLink | https://www.example.org/statistics/fuel-prices |

**Products**: a row for each master data record, with the property names as headings. One column holds the id that the values sheet uses.

| ProductID | Name | Currency | Factor | ExternalID |
|-|-|-|-|-|
| 101 | Diesel | EUR | 0.001 | `<empty>` |
| 102 | Petrol | EUR | 0.001 | `<empty>` |
| 109 | Ethanol | EUR | 0.001 | `<empty>` |

**Values**: a column for each master data record, with its id as the heading, and a row for each month. The year and month are in the first two columns. Row 2 describes each column and has no date, so it is left out.

| Y | M | 101 | 102 | ... | 109 |
|-|-|-|-|-|-|
| | | Diesel (per 1000 l) | Petrol (per 1000 l) | ... | Ethanol (per 1000 l) |
| 2021 | 1 | 1284 | 1420 | ... | 871 |
| 2021 | 2 | 1338 | 1480 | ... | 908 |

The sheet names, the id column and the date columns can be anything: you set them once.

---

## Making an upload loader

Select **New data loader**, choose **Spreadsheet upload, by hand**, and give it a name and a code.

![The New data loader dialog with the two kinds of loader: from a file or API on a schedule, or a spreadsheet upload by hand](/img/extensions/etl/upload-new.png)

Then drop the first workbook on the page, or click the drop area to choose it. The layout is worked out from it. When it does not have the three sheets but has a sheet with headings such as `Year` and `Month` (or a date) and a column of numbers, it is read as one sheet with a row for each value. For three sheets:

- the three sheets, by their names (else their order)
- the first heading of the master data records sheet as the id column
- the heading row of the values sheet: the first row with master data record ids in it
- the year, month and day columns by their headings (`Y`, `Year`, `M`, `Month`, `D`, `Day`), or else a date column
- the master data _id from the id column, and the master data name from a property with "name" in it

Check the settings below the preview, change what you need, and load.

---

## How the workbook is laid out

![How the workbook is laid out: the three sheets, the master data record id column, the texts that mean empty, the heading row, the field the values go to, and the year and month columns](/img/extensions/etl/upload-layout.png)

| Setting | What it is |
|-|-|
| **Dataset information sheet** | Name and value pairs put on every record. Leave it empty if the workbook has none. |
| **Master data records sheet** | A row for each master data record, with the property names as the headings in row 1. Each heading becomes a property name: letters, digits and `_` (other characters become `_`). |
| **Master data record id column** | The column of the master data records sheet whose values are the headings of the values sheet. |
| **Texts that mean empty** | Cells with these texts are left out, for example `<empty>, n/a`. |
| **Values sheet** | A column for each master data record and a row for each date. |
| **Heading row of the values sheet** | The row with the master data record ids. Rows below it with no date are left out. |
| **Field the values go to** | The event field each value is saved in, for example `input_price`. |
| **The date of each row** | A year column and a month column (the 1st of the month), year, month and day columns, or one date column with its format. Excel dates are read as dates. |

### One sheet with a row for each value

Some workbooks have everything on one sheet, a row for each value. Baker Hughes' worldwide rig count report has five sheets, but only **WW Monthly** is needed: its headings are in row 12, and each row below has a region, country, what is drilled for, the location, the rig status, the year, the month and the rig count. Beside the data, rows 1 to 11 hold a summary table, which is not read.

| Region | Country | DrillFor | Location | Rig Status | Year | Month | Rig Count Value |
|-|-|-|-|-|-|-|-|
| Africa | ALGERIA | Gas | Land | Active Rigs | 2024 | 1 | 10 |
| Africa | ALGERIA | Oil | Land | Active Rigs | 2024 | 1 | 30 |

Choose **One sheet, a row for each value** (the first workbook usually chooses it for you):

![One sheet with a row for each value: the data sheet WW Monthly with headings in row 12, and what each column is: Region, Country, DrillFor and Location are master data properties, Rig Status another event field, Year and Month the date, Rig Count Value the value](/img/extensions/etl/upload-rows-layout.png)

| Setting | What it is |
|-|-|
| **Data sheet** | The only sheet read, for example `WW Monthly`. |
| **Heading row** | The row with the column headings, for example `12`; the data is below it. Columns with no heading in this row, such as a table beside the data, are not read. |
| **Dataset information sheet** | Optional, as for three sheets. |
| **The columns** | For each column: **A master data property**, **The value**, **Another event field** or **Not used**. The date columns show as the date. |
| **Field the values go to** | The event field of the value column, for example `rigs`. |

Each row's properties make its master data record: the **Master data _id** template decides which rows share a record, so put in it the properties that tell records apart, for example `BH_RIGS_{Country}_{DrillFor}_{Location}`. Each row is an event on its record, with the value and any other event fields. When rows of one record have different property values (in this report, `Inland Waters` and `Inland waters` make the same _id in capitals), the preview warns and the first row's values are saved. A column whose value changes from row to row for the same record, such as a status, is better as another event field.

![The preview of the rig count: 212 master data records and 4654 events from 2024-01-01 to 2026-10-01, a warning about records whose rows have different properties, the records with their properties, and the events of the first record](/img/extensions/etl/upload-rows-preview.png)

---

## What each upload makes

For OpenDataDSL users, the screen starts with **Where the events are kept**: private, common or public, as for [scheduled loaders](/docs/extensions/etl/building#where-the-events-are-kept-opendatadsl). With **Public**, each master data _id gets a `#` at the start.

![What each upload makes: the master data _id STATS_{ProductID}, the master data name, the event list PRICES, the event _id {ProductID}_{year}{month}, more master data properties (region, commodity and label, label from a template), and the calculated field real_price](/img/extensions/etl/upload-makes.png)

| Setting | What it is |
|-|-|
| **Master data _id** | A template of the master data record's properties in braces, for example `STATS_{ProductID}` gives `STATS_101`. **In capitals** makes it capitals; clear it to keep the case as typed, so `Stats.{SourceID}.{Name}` gives `Stats.260.Diesel`. Characters an id cannot have (anything but letters, digits, `.`, `_` and `-`) become `_`. |
| **Master data name** | Optional: the name shown for each master data record, for example `{Name}`. |
| **Event list** | The list on each master data record the events go to, for example `PRICES`, so `STATS_101:PRICES`. |
| **Event _id** | A template of the properties and the date, `ID_{eventtime}` to start with (`ID_20210101000000`): `{eventtime}` (`20210101000000`), `{date}` (`20210101`), `{year}`, `{month}` and `{day}`. For example `{ProductID}_{year}{month}` gives `101_202101`, so the event's full _id is `STATS_101:PRICES:101_202101`. Loading a workbook again replaces the events with the same _id. |
| **_dsid** | Optional dataset id of the events, for dataset monitoring. It can use the properties, for example `{SourceName}`. |
| **Time zone** | The time zone of the dates. |

Click a property above the settings to add it to the template you were last in. Each template shows the _id it makes for the first master data record and event, and the preview of the upload shows them all.

### More master data properties

Every master data record gets the dataset information and its row's properties from the workbook. To put more properties on them, add them under **More master data properties**:

- With a master data type chosen, **Add the properties of TYPE not in the workbook** adds a row for each property of the type that the workbook does not fill, dimensions included, with the type's data type. A dimension is text unless the type gives it a qualifier, such as `Dimension (number)`.
- **Add a property** adds any other property, one that is not on the type (a dynamic property).

Each property has a value (its value on every master data record shows in the preview of the upload): a fixed value such as `National`, or a template of the properties in braces such as `{Name} ({SourceName})`. Choose its type: text, number or boolean. A value that comes out empty is left out. The last column shows the value on the first master data record.

These properties can be used like the workbook's own: in the master data _id and name templates, the event _id, the `_dsid`, the series set's currency and units, and the calculated fields. A property with the same name as one in the workbook replaces the workbook's value.

### Calculated fields

A calculated field is worked out for each event from the value field and the record's properties, with `+`, `-`, `*`, `/` and brackets. In the example, the values go to `input_price` and each record has a `Factor`, which turns the price per 1000 litres into a price per litre:

| Field | Expression |
|-|-|
| `real_price` | `input_price * Factor` |

So Diesel's first event has `input_price` 1284 and `real_price` 1.284. A calculated field can use the ones above it. When a property it uses has no value, it is left out of that event. Names with spaces are written in braces, such as `{Conversion Factor}`.

### The series set

With a [set of series](/docs/extensions/etl/curves-and-series#sets-of-series) chosen, its series are made on every master data record. The set shows right under the **Data series set** list, at the top of the screen: its series, then the **Value field** its event timeseries read, the **Source currency** and **Source units**, and the **Calendar**. The currency and units can be a property of the master data record in braces, so `{Currency}` gives each one its own currency. Once a workbook is dropped, the table shows the series made on the first master data record.

To change the series for this upload loader only, select **Edit the series for this upload**. The set's series become a table you can change, and you can add and remove series:

| Column | What it is |
|-|-|
| **Id**, **Kind** | The series id, such as `SOURCE_PRICE`, and event timeseries or smart timeseries. |
| **Based on and expression, or the event field** | For an event timeseries, the event field it reads: the value field, unless you choose another, such as `real_price`. For a smart timeseries, the series it is based on and its expression: `BASE` (that series, converted to its own currency and units) unless you change it, for example `BASE * 1.1`. |
| **Calendar**, **Currency**, **Units**, **Name** | As in the set. Empty calendars use the calendar below. |

![The series set changed for this upload: SOURCE_PRICE reads input_price, PRICE is SOURCE_UNIT_CNV in USD per KG with the expression BASE * 1.1](/img/extensions/etl/upload-set.png)

The set itself is not changed: the badge **changed for this upload** shows that this loader uses its own copy. Then:

| Choose | What happens |
|-|-|
| **Update the set** | Saves the changed series as the set, after you confirm. Every loader and upload that uses the set makes them from now on; series already made stay as they are until they are made again. |
| **Save as a new set** | Saves the changed series as a new set with its own code and name, and chooses it for this upload. The set you started from is not changed. |
| **Use the set as saved** | Drops the changes. |

Choosing another set also drops the changes. **New** next to the set makes a new set from scratch.

---

## The dataset template

A dataset template makes each upload create or keep up to date a [dataset](/docs/extensions/dataset-manager/overview) for the workbook, with its feed, and puts the dataset id on every event (`_dsid`) and on every master data record. Choose it under **Dataset template** at the top of the screen. Its fields show right below, where this loader gives its own values:

![The shipped Manual price source template chosen: the dataset id {DSID} gives STATS.FUEL.NATIONAL, its name, the feed STATS.FUEL with the calendar MONTHLY, the record properties DatasetID and datasetName, and the fields manual, frequency and owner (required), sourceLinks, notes, lag, expectedNth and anchor](/img/extensions/etl/upload-dataset.png)

| Part | What it does |
|-|-|
| **Dataset id** | A template of the records' properties, such as `{DSID}` from the dataset information sheet. It must have three parts separated by dots, `provider.feed.product`, and is put in capitals. Records that give the same id share one dataset, so one template can make a dataset for each product or one for the whole workbook. |
| **Dataset name** | A template, such as `{DatasetName}`. |
| **Dataset fields** | Fields of the dataset, each with a type (text, number, whole number, yes or no, one of a list, links or a date), a value (fixed, or a template such as `{SourceLink}`) and whether it is required. Each loader can give its own value; an empty one takes the template's. **Set** says when the upload sets the field on a dataset that is there already: **When new or empty** (the default, so changes made in the dataset later are kept) or **Every upload**. |
| **Feed** | The calendar, the time the data is expected, when it is late, and its time zone, for the feed `provider.feed` (the first two parts of the dataset id). A new feed gets them; a feed that is there already only gets the ones it lacks. Leave them all empty to make no feed. |
| **On every master data record** | Properties put on each record, such as `DatasetID` = `{dsid}`. `{dsid}` and `{datasetName}` are the record's dataset. |
| **Monitor new datasets** | Unticked (the default), a new dataset is made inactive: it is not monitored until someone sets up its schedule in the [Dataset Manager](/docs/extensions/dataset-manager/overview). |

A required field without a value, a value that is not of its type (such as `x` for a whole number) or a dataset id without three parts is a problem in the preview, and stops the upload.

The extension ships one template, **Manual price source**, for price sources that people keep up to date by hand with no scheduled loader: the dataset id `{DSID}` and name `{DatasetName}` from the workbook, the fields `manual` (true), `frequency` (`D`, `W`, `2W`, `M`, `Q` or `Y`, default `M`), `owner` (required), `sourceLinks` (`{SourceLink}`), `notes`, `lag`, `expectedNth` and `anchor`, a monthly feed, and `DatasetID` and `datasetName` on every record. It cannot be changed: **Copy it to change it** opens a copy to save under your own code.

**New** next to **Dataset template** makes a template of your own, and **Edit the template** changes one. Templates are kept for the whole company, so every upload loader that uses one makes its datasets the new way from its next upload.

![The dataset template editor: code, name and description, the dataset id and name, monitor new datasets, the dataset fields with their types, values, choices, required and when they are set, the feed's calendar, times and time zone, and the properties put on every master data record](/img/extensions/etl/dataset-template.png)

---

## Uploading a workbook

At the top of the screen, choose what each upload makes:

| Setting | What it is |
|-|-|
| **Master data type** | The type of every master data record. Leave it empty for `#Object` on new ones; existing ones keep their type. **New** makes a master data type from the workbook's properties. |
| **Event type** | The type of the events. **New** makes an event type from the value field and the calculated fields. |
| **Data series set** | The set of series made on every master data record, or none. Its series show below it. **New** makes a new set; [The series set](#the-series-set) explains how to change one for this upload. |
| **Dataset template** | The dataset each upload makes or keeps up to date, or none. See [The dataset template](#the-dataset-template). |

![A new event type FuelPrice made from the fields input_price and real_price](/img/extensions/etl/upload-event-type.png)

Then drop the workbook on the drop area. Nothing is saved yet: a line under the drop area says how many master data records and events it makes and whether there are problems. Check the settings below it (how the workbook is laid out, what each upload makes), then go to **Check and load** at the bottom of the screen:

![Check and load: 9 new master data records and 621 events from 2021-01-01 to 2026-09-01, the new dataset STATS.FUEL.NATIONAL with its fields and the new feed STATS.FUEL, the row with no date left out, the records with their properties, and the events of the first record with input_price and real_price](/img/extensions/etl/upload-preview.png)

- The number of master data records (and how many are new), events, the dates, and the set.
- With a dataset template, the **Dataset**: its id and name, **new** or **there already**, the fields the upload sets (on a dataset there already, only the ones it sets; the rest is kept), and its feed.
- What is left out: rows with no date, values that are not numbers, calculated fields with no value.
- Warnings: columns of the values sheet that are not a master data record, master data records with no column, a `{marker}` in a template that is no property (such as `{OZ}` in the units, which comes out empty: type `OZ` without braces), and the properties that change on master data records there already.
- Problems, which stop the upload: a missing sheet or column, a master data _id or event _id made twice, an expression that cannot be worked out, a required dataset field with no value.
- The **Master Data Records**, marked **new** or **there already**, with some of the workbook's properties and a column (marked with a plus) for each of the more master data properties, so you can check their values. Click one to see its events, with their _id.

Select **Load** to save it all: the dataset and its feed first, then each master data record with its events and series. A progress bar shows the master data records and events saved; **Stop** ends the upload after the current request. If the dataset cannot be saved, nothing else is. A master data record that cannot be saved is listed, and the others still load.

![The upload made the dataset STATS.FUEL.NATIONAL with its feed STATS.FUEL, and loaded 9 master data records (9 new), 621 events and 36 series](/img/extensions/etl/upload-done.png)

The **Uploads** list below shows each upload: when, who, the workbook, the master data records, events and series, and the dates it covered.

---

## What is saved

| What | Where |
|-|-|
| The dataset | With a dataset template: `dataset/v1/info`, private, with the template's fields; a new one is inactive unless the template monitors new datasets. Its feed `provider.feed` in `dataset/v1/feed`. |
| Each master data record | Master data, private, with the dataset information, the row's properties, the more master data properties and the dataset template's record properties. On a record there already, only the properties whose values change are sent; its other data stays. |
| Its events | `_id:LIST:EVENT_ID`, with the event type, the value field, the calculated fields and the dataset id `_dsid`. |
| Its series | The set's series (or this upload's changed copy) on the master data record, made again (with the same ids) each upload. |
| The upload | The loader's list of its last 20 uploads. |

---

## Things to know

- The workbook must be an `.xlsx` file. Save an older `.xls` file as `.xlsx` in Excel first.
- The workbook is read in your browser and the values are saved from it, so the calculated fields keep every decimal.
- A value in the values sheet that is not a number is left out, and listed.
- Uploads do not appear in the [Data Loader Runs](/docs/public/insights/data-loader-runs) insight and do not raise alerts.
- To change what earlier uploads made, change the settings and upload the workbook again: events with the same _id are replaced. Changing an _id template makes new master data records or events; the old ones stay.
- Uploading the same workbook again changes nothing on the master data records. Values are compared as the master data type's property types, so `2` in the workbook and a stored `"2"` are the same.
- Changing a property that the master data type declares, on a record there already, needs the policy action `editPrivateTypeProperties` (`editPublicTypeProperties` for a public type). The preview lists those properties before you load; an administrator can add the action to one of your security policies.
- Before 21 December 2026, uploads saved the `_dsid` template in a field called `dsid`, which the platform does not read as the dataset id. Upload those workbooks again to give their events `_dsid`.
- Each save of an upload loader is a version. **Versions** at the top of the screen lists, compares and restores them, and **Delete** can remove just the latest version; see [Versions](/docs/extensions/etl/running#versions) and [Deleting](/docs/extensions/etl/running#deleting).
