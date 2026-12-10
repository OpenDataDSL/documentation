---
title: Smart feeds
description: Load a feed with smart loaders that run its processes until every dataset is complete, see what each loader did on a day, run a loader now, and set up a feed's loaders, finish times and retry strategies
slug: /extensions/dataset-manager/smart-feeds
sidebar_position: 4.5
tags: [extension, dataset manager, smart feeds, smart loaders, retry strategy, processes]
---

# Smart feeds

A smart feed is a feed that the platform loads with its **smart loaders**. Each loader runs a process (the script or workflow that collects the data) from its start time, and runs it again by its retry strategy, until every dataset of the feed is complete or the loader's finish time. A dataset is complete when it passes its completeness checks: its expected tenors and any expected checks (see [Expected tenors](/docs/extensions/dataset-manager/datasets#expected-tenors)).

---

## How smart loaders run

| Step | What happens |
|-|-|
| Setting up the day | At a quarter past every hour, the platform sets up each loader of each smart feed for the day (UTC days): its start and finish times for the day, and whether the day is in its calendar. A day outside the calendar is a **holiday** and the loader does not run |
| Running | Every minute, each loader whose start time has passed and that is not complete runs. A **Smart** loader runs its process, with the ondate (`ONDATE`) and the datasets of the feed that are not complete and whose delivery has started (`DSID`, from their expected-from time), then again by its retry strategy. When there are no such datasets it waits without running. A **Once** loader runs its process once and is done |
| Finishing | A loader is complete when every dataset of the feed is complete. At its finish time it stops, complete or not, and the platform raises an alert. Loaders run for today's and yesterday's ondates only: one still open after that is no longer run |

Smart loaders run in the **production** environment. For your own feeds, your company needs smart loading turned on by OpenDataDSL.

---

## The Smart feeds tab

The **Smart feeds** tab lists every loader of every smart feed, with what it did on the ondate chosen.

![The Smart feeds tab](/img/extensions/dataset-manager/smart-feeds.png)

| Control | What it does |
|-|-|
| **Ondate** | The day to show, today by default |
| **Provider**, **Feed** | Only the feeds of one provider or one feed, the same choice as on the other tabs |
| **Status** | Only the loaders in one state (see below) |
| **Filter** | Words that must all appear in the feed, loader or process |
| **Make a feed smart** | Choose one of your feeds and add its loaders |

| Column | What it shows |
|-|-|
| **Feed**, **Loader** | The feed and the loader's id |
| **Type** | **Smart** or **Once**. **first run: all** means the loader's first run of the day collects every dataset of the feed. Any other type is shown in red: the platform does not run it |
| **Process** | The process the loader runs |
| **Starts** | The loader's start time |
| **Retries** | The retry strategy and its minutes (Smart loaders) |
| **Status** | What the loader did on the ondate |
| **Attempts**, **Last attempt** | How many times the process ran on the ondate, and when the loader last ran or checked |
| **Datasets loaded** | How many of the feed's datasets are complete for the ondate |

| Status | Meaning |
|-|-|
| **Not set up yet** | Today, before the platform has set the loader up (at a quarter past the hour) |
| **Starts HH:MM UTC** | Set up, and its start time has not come |
| **Due to run** | Its start time has passed; it runs within a minute |
| **Running** | The process has run, and the feed's datasets are not all complete |
| **Waiting: no datasets to collect yet** | No dataset of the feed has both started and not completed, so the process was not run |
| **Complete** | Every dataset of the feed is complete |
| **Ran once** | A Once loader that has run |
| **Stopped at its finish time** | The finish time came before the datasets were complete |
| **Not finished (no longer run)** | Still open for an ondate before yesterday: the platform no longer runs it |
| **Holiday** | Not a day of the loader's calendar |
| **Not run that day** | The platform did not set the loader up that day |
| **Type not supported** | The loader's type is not Smart or Once, so it never runs. Edit the feed and choose one |
| **Smart loading off** | The feed has loaders, but smart loading is turned off |
| **Run by the provider** | A common or public feed: OpenDataDSL runs its loaders and keeps what they did |

**Run now** runs the loader's process now for the ondate, as a manual run in your name, with the ondate as its `ONDATE` input (and no `DSID` list). It counts as the loader's latest attempt, so the next retry waits from then. It is there on any day the platform set the loader up, except a holiday: use it after fixing what stopped a loader, or to try again without waiting.

---

## A loader

Select a loader to see its setup, what it did on the ondate and what it did on the days before.

![What the eod loader did on 9 December](/img/extensions/dataset-manager/smart-loader.png)

| Part | What it shows |
|-|-|
| **Loader** | Its type, process, start and finish times, calendar, first run and retries, and the feed's late and missing times |
| The ondate | Its start and finish times for the day (UTC), each attempt with the run id of its process (copy it to look the run up), and the platform's notes |
| **The days before** | The last two weeks: each day's status, attempts, and first and last attempt |

In the example the loader tried eight times overnight, waiting longer after its first half hour (a **Lazy** strategy). The NBP quotes were still incomplete at its finish time, 09:00 the next day, so it stopped.

---

## Making a feed smart

1. Select **Make a feed smart** and choose the feed. Feeds are created with their first dataset, on the [Datasets](/docs/extensions/dataset-manager/datasets#creating-a-dataset) tab.
2. Fill in the first loader: its id, the process to run and when it starts.
3. Add more loaders if the feed needs more than one process, then **Save**.

---

## Editing a smart feed

Select **Edit** on a loader (or **Edit the smart feed** in its detail) to change the feed's loaders. The feed's own schedule (expected from, late after and missing after) is shown at the top for reference. Each loader has its own card: choose **Smart** or **Once** in its heading, and **Remove** takes it off. **Add a loader** adds another; **How loaders run**, under the loaders, explains the settings.

![The loaders of NGE.BROKER](/img/extensions/dataset-manager/smart-edit.png)

| Setting | What it is |
|-|-|
| **Load this feed with its smart loaders** | Untick to stop the loaders without losing them, from the next day (a loader already set up for today carries on today); tick to start them again |
| **Id** | The loader's name, unique within the feed, with no spaces or slashes |
| **Smart** or **Once** | **Smart**: runs from the start time and again by the retry strategy until the feed is complete. **Once**: runs once at the start time |
| **Process** | The process to run (suggested from your processes) |
| **Starts** | Required: a time of day, `18:30 EU1`, or with a number of days, `+08:00 EU1` for the next day and `2+08:00 EU1` for two days later. Times are in UTC, `EU1` (UK time) or `EU2` (Central European time) |
| **Finishes** | Optional, in the same form: the loader stops then, complete or not, and the platform raises an alert. Without one, a loader runs on its ondate and the day after |
| **Calendar** | The days the loader runs; empty runs every day. It does not use the feed's calendar. Type a calendar id, or select the calendar button to look one up (see below) |
| **Retry strategy** and **Retry minutes** | Smart loaders: how long to wait after each attempt (see below). The default is Linear, 10 minutes |
| **First run of the day** | Smart loaders: tick to have the first run of the day collect every dataset of the feed, not only those not complete |

The hints under the fields describe what you typed: the start and finish times in words, the calendar's name, and how the retry strategy waits.

### Looking up a calendar

Select the calendar button beside **Calendar** to choose from the built-in calendars (such as BUSINESS, Monday to Friday), your private calendars and the public ones. Type words from the id or name to narrow the list, or choose a source; click a calendar to use it, or press Enter for the first one. **Every day (no calendar)** clears it.

![Looking up a calendar for a loader](/img/extensions/dataset-manager/smart-calendar.png)

| Retry strategy | How long it waits after an attempt |
|-|-|
| **Linear** | The retry minutes each time |
| **Random** | A random time between the retry minutes and three times them |
| **Eager** | A random time between the retry minutes and twice them |
| **Lazy** | The retry minutes at first, then a random time up to four times them |

Changes to a loader apply from the next quarter past the hour. The feed's own schedule still decides when its datasets are late and missing (see [Feeds](/docs/extensions/dataset-manager/datasets#feeds)); a loader's finish time is when it gives up.

You can change the loaders of your own feeds. OpenDataDSL users can change those of common and public feeds too, for every client that uses them.

---

## Next

[Monthly, quarterly and yearly datasets](/docs/extensions/dataset-manager/monthly-datasets)
