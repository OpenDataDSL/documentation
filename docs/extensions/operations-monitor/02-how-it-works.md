---
title: How the Operations Monitor works
description: What the Operations Monitor shows, how it learns the links between loaders, datasets, curves, validation and integrations, and what each state means
slug: /extensions/operations-monitor/how-it-works
sidebar_position: 2
tags: [extension, operations monitor, monitoring, learning, states]
---

# How the Operations Monitor works

The Operations Monitor brings together records the platform already keeps about your work, links them into chains, and works out what should happen when.

---

## What is shown

| Kind | Where it comes from | One item is |
|-|-|-|
| **Processes** | Your processes, their schedules and their runs, including data loaders built with the [Data Loaders](/docs/extensions/etl/overview) extension (`ETL_<CODE>`) and processes you run by hand | One scheduled run, or one run nothing scheduled |
| **Smart loaders** | The smart loaders of your dataset feeds, and of the shared feeds your datasets come from, run by the platform's scheduler | One loader on one ondate, with its attempts |
| **Datasets** | The datasets you monitor: when each delivery is expected and when it was actually loaded. Inactive and discontinued datasets (see the [Dataset Manager](/docs/extensions/dataset-manager/how-it-works#active-inactive-and-discontinued)) are left out | One delivery (dataset and ondate). A monthly, quarterly or yearly dataset has one delivery a period, dated the first day of the period its data is for |
| **Curves and series** | Curve builds, and smart and event curves | One build (curve and ondate) |
| **Validation** | The [Validation](/docs/extensions/validation/overview) records of your curves and timeseries | The validation of one curve or series on one ondate |
| **Integrations** | The groups sent by the [Integration](/docs/extensions/integration/overview) extension (`INTEGRATION_<GROUP>`) | One run |

---

## How the links are learned

The platform learns what leads to what in two ways, and keeps learning.

**From your definitions.** These links are known straight away:

| Definition | Link |
|-|-|
| A smart loader of a dataset feed | The loader runs its process and loads every dataset of the feed you monitor |
| A data loader | Its process is named after the loader |
| A smart curve or smart timeseries | Its base curve or base series leads to it |
| An event curve or event timeseries | When the object of its event list is a dataset you monitor (event list `ICE.NDEX.NLP:FUTURES` on the dataset `ICE.NDEX.NLP`), the dataset builds it |
| A validation configuration | The curve or series is validated |
| An integration group | Each item in the group is sent by the group's integration |

**From what actually ran.** Every process run carries a trace id through everything it causes: the datasets it saves, the curves built because of them, and the processes it starts. The platform follows those trace ids to learn, for example, that *Northgate gas broker prices* loads four datasets. When a run loads several datasets, each curve is linked to the dataset that was loaded just before it was built, which is how `NGE_GAS_THE:MID` is linked to *THE broker prices* only, rather than to all four.

When a curve is built without a trace id the platform recognises (for example a curve built from a shared dataset loaded by OpenDataDSL), it looks at **timing**: a dataset that was loaded within 30 minutes before the build on at least 3 days, and before at least 60% of the builds, is linked to it.

Each link records how many days it was seen, the usual delay between the two, and when it was last seen. The usual delay is measured from the **start** of a process or smart loader, and from the **end** of anything else. For a data loader that loads yesterday's data, the link also notes that the ondate is one day before the run.

:::note
The first time anyone opens the Operations Monitor in an environment, the platform learns from your definitions only, so the timeline appears straight away. It then learns from the history of your runs in the background within 15 minutes, and again every 15 minutes for any environment where someone has looked at the Operations Monitor in the last 7 days. It learns from the last 21 days unless you choose otherwise. You can hide a link that is wrong, pin one that is right, or learn again at once: see [Relationships](/docs/extensions/operations-monitor/relationships).
:::

---

## Where expected times come from

| Expected from | Used for |
|-|-|
| **The schedule** | Processes with a schedule (cron) |
| **Learned start time** | Processes nothing schedules, such as one run by hand: when it has started within 20 minutes of the same time on at least 3 days (and on at least 40% of the days it ran), on the days of the week it ran |
| **Smart loader start** | Smart loaders: the start time set on the loader |
| **Dataset expected time** | Datasets: the time set on the dataset or its feed |
| **What leads to it** | Everything else: when the thing before it is expected, plus the usual delay. When several things lead to it, the latest |

As things happen, each item also gets a **now looks like** time: the time it will happen if the usual delays hold, worked out from what has actually happened before it. When a loader runs late, the datasets, curves and integrations after it move along with it.

---

## States

| State | Meaning |
|-|-|
| **Done** | It happened (a run succeeded, a dataset loaded, a curve built, validation passed) |
| **Warning** | It happened with a warning (a run warning, a validation warning) |
| **Failed** | A run, build or validation failed |
| **Running** | Started and not finished; a dataset partly loaded |
| **Held up** | Expected more than 10 minutes ago and not done, but only because something before it is not done yet |
| **Late** | Expected more than 10 minutes ago, not done, and nothing before it is holding it up. A dataset is late at its own late time (set on the dataset or its feed), and a dataset the platform has marked late is always late |
| **Missed** | A scheduled run that had not started 30 minutes after its time |
| **Due** | Expected in the next hour |
| **Expected** | Expected later in the window |
| **Waiting** | Not done, with no expected time |
| **Holiday** | Not expected today by its calendar, or everything before it is on holiday |

Anything else only gets an expected time from what comes before it once the platform has seen it happen: an event curve that keeps no build records, for example, is not expected (and never late), although its validation still shows. A dataset is only expected on a day when the platform has a delivery for it on that day: for a shared dataset, the status and expected time come from the shared delivery. Nothing after a dataset or loader that is on holiday is expected that day.

An item that is not done can also be **at risk**, with the reason: something it waits on failed, was missed, is late or held up; it now looks like happening more than 15 minutes after its expected time; or, for a run, it is taking longer than usual (its usual time plus half again, and at least 5 minutes more).

:::tip
Look at **Late** and **Failed or missed** first. Items that are **Held up** usually sort themselves out once the late item before them is done.
:::

The dashboard works the states out again every 30 seconds, so items turn due, late and held up as time passes, even when nothing new has arrived.

---

## Next

[The timeline](/docs/extensions/operations-monitor/timeline)
