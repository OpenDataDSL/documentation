---
title: What is the Dataset Manager?
description: An introduction to the Dataset Manager extension, which shows whether the datasets you rely on arrived on time and complete, and manages when each one is expected, late and missing, daily or monthly
slug: /extensions/dataset-manager/overview
sidebar_position: 1
tags: [extension, dataset manager, datasets, monitoring, deliveries, data quality]
---

# What is the Dataset Manager?

Every morning someone needs to know whether yesterday's data arrived. The broker quotes, the exchange settlements, the reference rates and the monthly statistics all come in on their own schedules, and a curve built on a missing or half delivered dataset is wrong before anyone looks at it. **The Dataset Manager** watches every dataset you load or rely on, tells you what arrived, what is late and what is missing, and lets you set when each dataset is due. It answers questions like:

- Has everything we need for this morning's curves arrived?
- Which datasets are late or missing, and since when?
- Did the November gas demand statistics arrive yet, and when do they count as late?
- What exactly arrived in yesterday's NBP broker quotes, and which tenors are still missing?
- Did the price range check fail on the ICE Endex settlements?
- Who marked that delivery complete, and when?

![The Deliveries tab: every dataset's latest delivery, with KPI cards for loaded, late and missing](/img/extensions/dataset-manager/deliveries.png)

It replaces the platform's built-in dataset monitoring screens, and it is the place to set up monthly datasets that arrive on no fixed day.

---

## Key ideas

| Idea | What it means |
|-|-|
| **Dataset** | A set of data that arrives together, with an id `provider.feed.product`, such as `NGE.BROKER.NBP` (Northgate's NBP broker quotes) or `ICE.ENDEX.TTF` |
| **Feed** | The `provider.feed` part, such as `NGE.BROKER`. A feed holds the default calendar, time zone and times of its datasets |
| **Delivery** | One expected arrival of a dataset, for one ondate: `NGE.BROKER.NBP` for 2026-12-09. A monthly dataset has one delivery a month, dated the 1st of the month its data is for |
| **Schedule** | When a delivery is expected, when it is late and when it is missing. Daily datasets follow a calendar; monthly datasets are due on a day (or business day) of a month |
| **Status** | Where a delivery is: waiting, partial, loaded, late, missing or holiday. See [Delivery statuses](/docs/extensions/dataset-manager/how-it-works#delivery-statuses) |
| **Expected tenors** | How many tenors of each type a complete delivery has. A delivery with fewer is partial |
| **Quality and critical checks** | Your own checks on each delivery, run by the platform: quality checks report problems, critical checks must pass before the data is used |
| **Common and public datasets** | Datasets OpenDataDSL loads for everyone, such as exchange settlements. You choose which to monitor and add your own checks; the provider sets their schedule |
| **Active, inactive, discontinued** | Whether a dataset is monitored. A dataset created automatically when its data first arrives starts **inactive** until you set it up. See [Active, inactive and discontinued](/docs/extensions/dataset-manager/how-it-works#active-inactive-and-discontinued) |
| **Dataset log** | A record of everything that happened to each delivery, also shown in the [Auditing](/docs/extensions/auditing/overview) extension |

---

## What you get

The extension adds **Monitor > Datasets** to the portal menu, with five tabs:

| Tab | What it is for |
|-|-|
| **Deliveries** | What each dataset is working on now, or the deliveries of any date, with KPI cards and the detail of each delivery |
| **Outstanding** | Every delivery not loaded yet over the last weeks, whatever its ondate, ordered by when it is (or was) late |
| **Datasets** | The datasets you monitor: create them, set their schedule, expected tenors and checks, and start monitoring common and public datasets |
| **Feeds** | The feeds of your datasets and their default schedules |
| **Smart feeds** | The loaders that load your smart feeds: what each did today or on any date, run one now, and set them up |

It also adds a **Check today's dataset deliveries** tile to the Home page.

---

## Where next

- [How it works](/docs/extensions/dataset-manager/how-it-works): deliveries, statuses, schedules and checks
- [Deliveries and what is outstanding](/docs/extensions/dataset-manager/deliveries): the daily view, a delivery's detail and the outstanding list
- [Managing datasets](/docs/extensions/dataset-manager/datasets): creating datasets, schedules, expected tenors, checks, common datasets and feeds
- [Smart feeds](/docs/extensions/dataset-manager/smart-feeds): loaders that run a feed's processes until its datasets are complete
- [Monthly, quarterly and yearly datasets](/docs/extensions/dataset-manager/monthly-datasets): data that comes once a period, with times set like a recurring meeting
- [Reference](/docs/extensions/dataset-manager/reference): the time formats, the services and the records behind the screens
