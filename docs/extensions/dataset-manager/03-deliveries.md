---
title: Deliveries and what is outstanding
description: The Deliveries tab, the detail of a delivery with its tenors, checks, dataset log and timeline, and the Outstanding tab for everything not loaded yet
slug: /extensions/dataset-manager/deliveries
sidebar_position: 3
tags: [extension, dataset manager, deliveries, late, missing, outstanding]
---

# Deliveries and what is outstanding

Open **Monitor > Datasets**. It starts on the **Deliveries** tab.

---

## The Deliveries tab

It is Thursday 10 December, 10:15. Northgate's NBP broker quotes for Wednesday are late and short of tenors, the November gas demand statistics went late at 09:00, December's site meter readings are missing, and the ICE Endex NBP settlements arrived but failed Northgate's price range check.

![The Deliveries tab on Thursday morning](/img/extensions/dataset-manager/deliveries.png)

| Control | What it does |
|-|-|
| **Show** | **What each dataset is working on now**: each dataset's current delivery (for a daily dataset the last ondate due, for a monthly dataset the month whose window is open). **The deliveries of a date**: every delivery with that ondate |
| **Status** | Only one status, **Not loaded yet** (waiting, partial or late), or **Quality or critical check problems** |
| **Priority** | Only datasets of one priority |
| **Provider**, **Feed** | Only the datasets of one provider (`NGE`) or one feed (`NGE.STATS`). The choice is shared by every tab and remembered, so you can work through one provider's or feed's datasets on each tab in turn. The numbers are how many datasets each has |
| **Filter** | Words that must all appear in the id, name, status or information |
| **Refresh**, **CSV** | Read the deliveries again; download the rows shown |

The KPI cards count the deliveries by status. Select a card to show only those; select **Deliveries** to show them all again.

![Only the deliveries not loaded yet](/img/extensions/dataset-manager/deliveries-open.png)

| Column | What it shows |
|-|-|
| **Dataset** | The id (with a copy button) and name |
| **Source** | `private` for your own datasets, `common` or `public` for those OpenDataDSL loads |
| **Ondate** | The delivery's ondate. For a monthly dataset, the month the data is for, with the ondate below it |
| **Status**, **Information** | The status, what it means for this delivery (such as `15h 45m late`) and any missing tenors |
| **Tenors** | Tenors loaded against tenors expected |
| **Late after** | When the delivery is (or was) late, with its time zone |
| **Quality**, **Critical** | The results of your checks |
| **Alerts** | Open alerts on the delivery |

Select a row to open the delivery.

---

## A delivery

The NBP broker quotes for 9 December: 20 of the 24 tenors arrived at 17:41, the seasons and years did not, and a retry at 07:02 brought nothing new.

![The NBP broker quotes delivery for 9 December](/img/extensions/dataset-manager/delivery.png)

| Part | What it shows |
|-|-|
| **Delivery** | Status and information, score, the dataset, when it is expected from, late after and missing after (with the time setting they come from), when it loaded, open alerts, and when the delivery was created |
| **Tenors** | Expected and loaded tenors by type; a type short of what is expected is red. The issues are listed below |
| **Quality checks**, **Critical checks** | Each check's result |
| **What arrived** | Each save of data: when, from which process, why, and how many new tenors |
| **Loaded by and used by** | What the [Operations Monitor](/docs/extensions/operations-monitor/overview) learned: the process that loads the dataset and the curves and integrations that wait for it (see [Loaded by and used by](/docs/extensions/dataset-manager/datasets#loaded-by-and-used-by)) |
| **Dataset log** | What happened to the delivery, newest first (see below) |
| **Timeline** | The platform's own messages about the delivery |

### The dataset log

![The dataset log of the NBP delivery](/img/extensions/dataset-manager/delivery-log.png)

Each row is one event: **Delivery received**, **Complete**, **Late**, **Missing**, **Quality checks**, **Critical checks**, **Values corrected**, **Holiday**, **Marked complete** or **Marked waiting**. Green is information, amber a warning (late, partial, corrected), red severe (missing, a failed check). **Delivery** shows the status before and after, and **By** the process that delivered, the platform's monitoring, or the person who marked it.

The same records are in the [Auditing](/docs/extensions/auditing/overview) extension as **Dataset events**, where you can follow the run that delivered the data to everything else it did.

### Actions

| Button | What it does |
|-|-|
| **Mark complete** | Sets the delivery to `loaded`, for example when a short delivery is all the provider will send today. Logged with your name |
| **Mark waiting** | Sets it back to `waiting`, for example to have it checked again after a reload |
| **Run quality checks**, **Run critical checks** | Run your checks on the delivery now |
| **Dataset settings** | Opens the dataset |

:::note
**Mark complete** and **Mark waiting** are only offered on your own datasets. The delivery of a common or public dataset belongs to its provider; your check results on it are still yours to run.
:::

### A common dataset

The ICE Endex NBP settlements loaded complete, but Northgate's own `price_range` check failed. The log shows the provider's **Complete**, copied from the common dataset, and Northgate's **Quality checks** result.

![The ICE Endex NBP delivery with a failed quality check](/img/extensions/dataset-manager/delivery-common.png)

---

## The Outstanding tab

**Deliveries** shows one day. **Outstanding** shows every delivery not loaded yet (waiting, partial or late) and every missing one, over the last 2 weeks to 4 months, whatever its ondate. It is sorted by the late time, so what went late first is at the top.

![The Outstanding tab](/img/extensions/dataset-manager/outstanding.png)

| Control | What it does |
|-|-|
| **Ondates in the last** | How far back to look: 2 weeks, 45 days, 3 months or 4 months |
| **Status** | **Past the late time** (late ones, and waiting or partial ones whose late time has passed, in amber), or one status |
| **Monthly, quarterly and yearly only** | Only datasets on a monthly or longer schedule. Their deliveries are dated the first day of their period, so for them the ondates go back a further 400 days |
| **Provider**, **Feed** | As on the Deliveries tab |
| **Filter**, **Refresh**, **CSV** | As on the Deliveries tab |

Here the broker's TTF quotes for 27 November never arrived, the meter readings for December went missing on 8 December, and January's wind forecast is waiting, not due until 25 December.

:::tip
Look at **Outstanding** after a holiday or a weekend: anything that arrived on no fixed day, or was retried and never completed, is still here.
:::

---

## Next

[Managing datasets](/docs/extensions/dataset-manager/datasets)
