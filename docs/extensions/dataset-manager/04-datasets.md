---
title: Managing datasets
description: Create the datasets you load, set when they are expected, late and missing, their expected tenors and their quality and critical checks, monitor common and public datasets, and set the defaults of a feed
slug: /extensions/dataset-manager/datasets
sidebar_position: 4
tags: [extension, dataset manager, datasets, schedule, quality checks, critical checks, feeds]
---

# Managing datasets

---

## The Datasets tab

The **Datasets** tab lists every dataset you monitor: your own, and the common and public ones you chose.

![The Datasets tab](/img/extensions/dataset-manager/datasets.png)

| Control | What it does |
|-|-|
| **Source** | Only your own (private), common or public datasets |
| **Schedule** | Only daily (by calendar) or monthly datasets |
| **Provider**, **Feed** | Only the datasets of one provider (`NGE`) or one feed (`NGE.STATS`). The choice is shared by every tab and remembered, so you can work through one provider's or feed's datasets on each tab in turn. The numbers are how many datasets each has |
| **Filter** | Words that must all appear in the id, name, category or schedule |
| **State** | **Active and inactive** (the default), only **Active**, only **Inactive, not set up yet**, **Discontinued** or **All**, each with how many datasets it has (of the provider and feed chosen). See [Active, inactive and discontinued](/docs/extensions/dataset-manager/how-it-works#active-inactive-and-discontinued) |
| **New dataset** | Create one of your own datasets |
| **Monitor a common or public dataset** | Choose a dataset OpenDataDSL loads to monitor |
| **CSV** | Download the rows shown, with each dataset's time settings |

The **Schedule** column describes when each dataset is late and missing in words, says **From the feed** when the dataset uses its feed's schedule, or **Not monitored** for an inactive dataset. Select a row to edit the dataset.

To find the datasets still to set up, choose **Inactive, not set up yet** in **State** (see [Setting up an inactive dataset](#setting-up-an-inactive-dataset)). Tick the boxes at the left to [change many datasets at once](#changing-many-datasets-at-once).

### Working on one provider or feed

Choose a **Provider** and a **Feed** to list only their datasets. Here Northgate's `NGE.STATS` feed has two datasets, one of them still inactive. The same choice applies on the **Deliveries**, **Outstanding** and **Feeds** tabs until you set it back to **All**.

![The datasets of the NGE.STATS feed](/img/extensions/dataset-manager/datasets-feed.png)

---

## Creating a dataset

Northgate starts loading the monthly UK LNG send-out statistics. They describe the previous month and are published early in the following month, so they are late after the 5th business day at noon UK time, and missing after the 15th at 17:00.

### 1. Details

Select **New dataset** and fill in:

| Field | Example | Notes |
|-|-|-|
| **Dataset id** | `NGE.STATS.LNGSENDOUT` | `provider.feed.product`. The data you save carries this id. The feed is `NGE.STATS` |
| **Name** | `UK LNG send-out statistics` | |
| **Category** | `Fundamentals` | Free text, for your own grouping |
| **Priority** | `medium` | `low`, `medium`, `high` or `critical`: the severity of the alerts raised when it is late or missing |
| **Time zone of the data** | | The zone of the data's dates. Blank uses the feed's, or UTC |
| **State** | `Active (monitored)` | **Active**, **Inactive (not set up yet)** or **Discontinued (no more deliveries)** |
| **Raise alerts...** | ticked | Untick to stop alerts for this dataset |

### 2. The schedule

Untick **Use the feed's schedule**, choose **Monthly** and set **Times are in** to **EU1 (UK, Portugal)**. Set **Expected from** to day `1` of the 1st month after, at `00:00`; **Late after** to the fifth business day of the 1st month after, at `12:00`; and tick **Set** on **Missing after**, day `15` of the 1st month after, at `17:00`. The preview shows the deliveries around now and when each will be late and missing.

### 3. Expected tenors and save

Add the tenor type `*` (all tenors) with `4`: the statistics have four series. Select **Save**.

![A new monthly dataset with its schedule and expected tenors](/img/extensions/dataset-manager/new-dataset.png)

---

## Setting up an inactive dataset

On Tuesday 8 December the first UK power demand statistics were loaded with the id `NGE.STATS.POWERDEMAND`. The platform created the dataset, inactive, so nothing is checked until Northgate says when it is due.

![Inactive datasets: one created when its data first arrived, one paused](/img/extensions/dataset-manager/datasets-inactive.png)

Open it from the list. The note at the top says it is inactive and when it was created.

![An inactive dataset created when its data first arrived](/img/extensions/dataset-manager/edit-inactive.png)

1. Give it a **Name** and **Category**.
2. Set its [schedule](#the-schedule), or leave **Use the feed's schedule** ticked if its feed already has one.
3. Add its [expected tenors](#expected-tenors), or select **Work out from the last 60 days** once a few deliveries have arrived.
4. Set **State** to **Active** and select **Save**.

To pause monitoring a dataset for a while, set its **State** to **Inactive**: its open deliveries stop being checked for lateness and no new ones are made until you make it active again.

---

## Loaded by and used by

The [Operations Monitor](/docs/extensions/operations-monitor/overview) learns how your work hangs together: which process or smart loader loads each dataset, and which curves, timeseries, validations and integrations come after it. The dataset editor shows what it has learned about the dataset.

![What loads the NBP broker quotes and what they build](/img/extensions/dataset-manager/edit-ops.png)

| Part | What it shows |
|-|-|
| **Usually complete by** | The typical time the dataset is complete, from the deliveries seen (daily datasets only). **Use ... as the late time** sets **Late after** to 30 minutes after it, as a starting point for the schedule; it is saved when you save the dataset |
| **Loaded by** | The processes and smart loaders that load it |
| **Used by** | What it builds or feeds, with how long after it is complete |
| How it was learned | From the definitions, from the same runs (the run that loaded the dataset carried on to build the curve), from timing (it kept happening shortly after), and on how many days |

Add to what it knows:

| Button | What it does |
|-|-|
| **Confirm** | The link is right: it is kept however learning goes (shown **confirmed**) |
| **Not right** | The link is wrong: it is no longer used, here and on the Operations Monitor's timeline (shown **not right**). **Show again** brings it back |

The delivery detail shows the same links, so you can see what a late delivery holds up. Nothing shows until the Operations Monitor has learned about the dataset; it learns every 15 minutes while it is in use.

---

## Changing many datasets at once

Tick the box beside each dataset to change, or the box in the heading to select every dataset the filters show. A bar above the list says how many are selected (and how many of them the filters hide), with:

| Button | What it does |
|-|-|
| **Make active** | Monitors them: clears inactive and discontinued |
| **Make inactive** | Stops monitoring them until they are made active again |
| **Discontinue** | No more deliveries are expected; they are hidden from the list |
| **Stop monitoring** | Removes your settings and checks for the selected common and public datasets (shown only when the selection has some) |
| **Clear the selection** | Unticks them all |

![Four datasets selected, with the bulk actions](/img/extensions/dataset-manager/datasets-bulk.png)

Each action asks before it changes anything, then reports how many datasets changed. Only your own records change: making a common dataset inactive pauses your monitoring of it, not anyone else's.

**Stop monitoring** applies only to common and public datasets: when the selection also has your own datasets, the button says how many it will act on, and your own datasets are left as they are. The provider's dataset and its data are not changed, and you can monitor it again later. To delete one of your own datasets, open it and select **Delete the dataset**.

:::tip
To start monitoring a whole new feed, choose it in **Feed** and **Inactive, not set up yet** in **State**, set the feed's schedule on the **Feeds** tab (the feed stays chosen there), then come back, select them all and choose **Make active**.
:::

---

## Editing a dataset

Select a dataset on the **Datasets** tab. The editor has the same parts as a new dataset, and **Recent deliveries** at the bottom: the last 40 deliveries with their status, tenors and check results. Select one to open it.

![Recent deliveries of the NBP broker quotes](/img/extensions/dataset-manager/edit-history.png)

**Delete** removes one of your own datasets: its settings and checks go, the data already loaded stays. For a common or public dataset the button is **Stop monitoring**.

---

## The schedule

### Using the feed's schedule

With **Use the feed's schedule** ticked the dataset has no times of its own, and its feed's apply. Most datasets of one feed arrive together, so set the times once on the feed (see [Feeds](#feeds)).

![A dataset using its feed's schedule](/img/extensions/dataset-manager/edit-feed-schedule.png)

### Daily, by calendar

| Field | What it means |
|-|-|
| **Calendar** | The days a delivery is expected: `BUSINESS`, `DAILY`, an exchange calendar or one of your own holiday calendars. Other days are holidays |
| **Times are in** | UTC, EU1 (UK and Portugal) or EU2 (most of Western Europe) |
| **Expected from**, **Late after**, **Missing after** | A number of days after the ondate (usually `0`) and a time. Tick **business days** to count days of the calendar rather than every day. Tick **Set** on **Missing after** to use it |

Northgate's NBP broker quotes have their own schedule: expected from 17:00 UK time, late after 18:30, missing at 09:00 the next day.

![A daily schedule](/img/extensions/dataset-manager/edit-daily.png)

### Monthly, quarterly, half-yearly and yearly

Choose **Monthly**, **Quarterly**, **Half-yearly** or **Yearly**: one delivery a period, dated the first day of the period the data is for (quarters and years from January).

| Field | What it means |
|-|-|
| **Business days on** | The calendar business days are counted on, `BUSINESS` (weekdays) by default; a holiday calendar skips its holidays too |
| **Times are in** | UTC, EU1 (UK and Portugal) or EU2 (most of Western Europe) |
| **Expected from**, **Late after**, **Missing after** | A rule each, like a recurring meeting: **Day** N, **The** first to fifth or last business day or weekday, of a month counted from the period (the 1st month after it, a month of it, or the 1st month before it); or, for late and missing, a number of days or business days after the time before. And a time. Tick **Set** on **Missing after** to use it |

![A quarterly schedule](/img/extensions/dataset-manager/edit-recurrence.png)

The preview describes the schedule in words and lists four periods, the current one in bold, with the date and time each one is expected, late and missing. A month that is not in the period (month 4 of a quarter) is not offered, and a late time before the expected time is shown as a problem. [Monthly, quarterly and yearly datasets](/docs/extensions/dataset-manager/monthly-datasets) has an example of each.

:::note
The preview skips weekends for business days. The platform also skips the holidays of the **Business days on** calendar, so a business day after a bank holiday falls a day later than the preview shows.
:::

---

## Expected tenors

How many tenors of each type a complete delivery has: `*` for all tenors, and types such as `Month`, `Quarter`, `Season`, `Year`, `Day` or `Custom`. A delivery with fewer of any type is partial, and the shortfall is listed as an issue (`Missing 2 Seasons`).

![Expected tenors of the NBP broker quotes](/img/extensions/dataset-manager/edit-tenors.png)

**Work out from the last 60 days** sets them from what actually arrived recently (the smaller of the typical and the latest delivery for each type) and saves them.

---

## Quality and critical checks

Checks run on each delivery when it is updated, and when you run them from a delivery. Each check has a name and is either:

| Type | Fields | What runs |
|-|-|-|
| **Script** | The script that holds your check functions, and the expression to run, such as `priceRange(#EVENTS, 5, 250)` | The expression, with the script's functions. `#EVENTS` is the delivery's data, `#DSID` and `#ONDATE` its dataset and ondate, `#DATASET` the dataset |
| **Check group** | The name of a check group | Every check of the group |

![The quality checks of the NBP broker quotes](/img/extensions/dataset-manager/edit-quality.png)

A quality check returns `valid`, `warning`, `failed` or `severe`. A critical check passes or fails; critical checks are for the data that must be right before it is used, such as the front month being there.

![A critical check](/img/extensions/dataset-manager/edit-critical.png)

Saving checks sets up the automations that run them. Names must be unique within each list.

---

## Monitoring a common or public dataset

OpenDataDSL loads many datasets for everyone, such as exchange settlements and reference rates. To monitor some, select **Monitor a common or public dataset** and search for them. Only the datasets you do not monitor yet are listed; a note under the list says how many that match are monitored already.

Tick the datasets to monitor (or click their rows), or the box in the heading to select them all, then select **Monitor the selected**. Tick **as inactive** to add them without monitoring them yet, so you can set them up first and then make them active from the Datasets tab.

![Searching for EEX power datasets to monitor](/img/extensions/dataset-manager/monitor.png)

Each one is added to your datasets with the provider's schedule. Open it to set your own name, category, priority, alerts and checks; the schedule and expected tenors are shown but belong to the provider.

![A common dataset: the schedule is the provider's, the checks are yours](/img/extensions/dataset-manager/edit-common.png)

---

## Changing common and public datasets (OpenDataDSL users)

Common and public datasets are read only for clients. Users of the OpenDataDSL company manage them: the header shows **OpenDataDSL: common and public datasets can be changed**, and opening a common or public dataset gives the full editor.

![A common dataset opened by an OpenDataDSL user](/img/extensions/dataset-manager/edit-common-admin.png)

| What | Whose |
|-|-|
| **Schedule**, **Time zone of the data**, calendar, **Expected tenors** (and **Work out from the last 60 days**) | The provider's: saved to the common or public record, for every client that monitors the dataset |
| **Name**, **Description** | The provider's when you change them |
| **Priority**, alerts, **State**, quality and critical checks | Your own monitoring of it, as for any client |

They can also:

- create a common or public dataset: **New dataset** has a **Source** (`private`, `common` or `public`),
- edit the feeds of common and public datasets on the **Feeds** tab, for every client whose datasets use them,
- **Mark complete** and **Mark waiting** the deliveries of common and public datasets.

:::caution
A change to a common or public dataset or feed applies to every client that monitors it, from its next delivery. **State** offers only **Active** and **Inactive** here: discontinuing a common dataset is a change for everyone, so it is not done from this screen.
:::

Whether you are an OpenDataDSL user is decided by the platform, not by your role: client administrators see common and public datasets read only.

---

## Feeds

The **Feeds** tab lists the feeds of your datasets, with their calendar, time zone and times, and how many of your datasets each has. A dataset that has no schedule of its own uses its feed's. Feeds of common and public datasets belong to their provider. A feed marked **smart** is loaded by its smart loaders (see [Smart feeds](/docs/extensions/dataset-manager/smart-feeds)).

![The Feeds tab](/img/extensions/dataset-manager/feeds.png)

Select one of your own feeds to edit its name, the time zone of its data and its schedule, daily or monthly, in the same way as a dataset's. OpenDataDSL users can edit common and public feeds too (see [Changing common and public datasets](#changing-common-and-public-datasets-opendatadsl-users)).

![The NGE.BROKER feed](/img/extensions/dataset-manager/feed.png)

---

## Next

[Smart feeds](/docs/extensions/dataset-manager/smart-feeds)
