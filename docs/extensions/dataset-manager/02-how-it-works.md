---
title: How the Dataset Manager works
description: Deliveries and their statuses, how schedules decide when a delivery is late and missing, common and public datasets, quality and critical checks, and the dataset log
slug: /extensions/dataset-manager/how-it-works
sidebar_position: 2
tags: [extension, dataset manager, datasets, deliveries, schedule, statuses]
---

# How the Dataset Manager works

The platform keeps one **delivery** record for each dataset and ondate. Data saved with a dataset id counts towards its delivery, the platform compares what arrived with what is expected, and a regular lateness check marks deliveries late or missing when their time passes. The Dataset Manager shows these records and lets you change what drives them.

---

## A delivery's life

```mermaid
flowchart LR
    W[waiting] -->|some tenors arrive| P[partial]
    W -->|everything arrives| L[loaded]
    P -->|the rest arrives| L
    W -->|late time passes| T[late]
    P -->|late time passes| T
    T -->|everything arrives| L
    T -->|missing time passes| M[missing]
    M -->|everything arrives| L
```

1. **The delivery is created** when the platform starts monitoring its ondate, as `waiting`, with the times it is expected, late and missing worked out from the dataset's schedule. On a day the calendar does not include it is a `holiday` instead. A monthly dataset's delivery is created at the start of the month, or ahead of it when the data is for the next month.
2. **Data arrives.** Each save counts the tenors by type (months, quarters, seasons and so on) and compares them with the expected tenors. Fewer than expected makes the delivery `partial`; all of them makes it `loaded`.
3. **The late time passes.** A delivery that is not loaded becomes `late`. Its score drops as it gets later (under 1 hour, under 4 hours, more), and an alert is raised.
4. **The missing time passes.** If a missing time is set, the delivery becomes `missing` and a severe alert is raised.
5. **Data arrives late.** The delivery still becomes `loaded`, and how late it was is kept with it.

Lateness is checked against each delivery's own times, so a delivery stays on the list until it arrives or goes missing, even when its ondate is weeks ago. That is what makes monthly datasets work.

---

## Delivery statuses

| Status | Meaning |
|-|-|
| `waiting` | Nothing has arrived yet and it is not late |
| `partial` | Some tenors arrived, fewer than expected |
| `loaded` | Everything expected arrived (or someone marked it complete) |
| `late` | Not loaded and past its late time |
| `missing` | Not loaded and past its missing time |
| `holiday` | The dataset's calendar expects no data on this ondate |

---

## The schedule

Three times decide a delivery's day:

| Time | What it does |
|-|-|
| **Expected from** | When data starts to be expected |
| **Late after** | After this, a delivery that is not loaded is late |
| **Missing after** | Optional. After this, a delivery that is not loaded is missing |

A dataset either has its own schedule or uses its feed's.

### Daily, by calendar

The dataset has a delivery on each day its calendar includes, such as `BUSINESS` (weekdays) or an exchange's trading calendar. Each time is a time of day on the ondate, or a number of days after it: Northgate's NBP broker quotes are expected from 17:00 UK time, late after 18:30 and missing at 09:00 the next day.

### Monthly, quarterly, half-yearly and yearly

The dataset has one delivery a period (a month, quarter, half year or year), dated the first day of the period its data is for, however late it arrives. Each time has a rule, like a recurring meeting: a day of a month, the nth business day or weekday of a month, or a number of days after the time before it. The month is counted from the period, so the data can be about a period that has ended, is going on or is still to come:

| Example | Late after |
|-|-|
| Gas demand statistics for a month, published in the next | Day 10 of the following month, 09:00 |
| LNG statistics for a quarter, published in the month after | 10 business days after the fifth business day of the month after the quarter |
| Next month's wind forecast, published before it | Day 25 of the month before, 12:00 |
| A capacity statement for a year, published in March | The last business day of the 3rd month after the year |

[Monthly, quarterly and yearly datasets](/docs/extensions/dataset-manager/monthly-datasets) walks through them.

### Times and time zones

Times are UTC unless you choose UK (`EU1`) or Western Europe (`EU2`) time. Business days skip weekends and the holidays of the dataset's calendar.

---

## Active, inactive and discontinued

Every dataset you monitor is in one of three states:

| State | Deliveries | When to use it |
|-|-|-|
| **Active** | Created, checked for lateness and checked by your quality and critical checks | A dataset you have set up |
| **Inactive** | None: no deliveries, no lateness, no alerts. Data still loads | A dataset not set up yet, or paused while you change how it is loaded |
| **Discontinued** | None, and it is hidden from the datasets list | A dataset that will not arrive any more |

When data arrives for a dataset id the platform has never seen, it creates the dataset for you, **inactive**, so a new feed does not start raising late alerts against a schedule nobody has set. Set its schedule and expected tenors, then make it active. Deliveries start from the next ondate (or straight away for **What each dataset is working on now**).

Inactive replaces the older **untracked** setting: a dataset marked untracked is shown and treated as inactive, and is saved as inactive the next time you save it.

---

## Your datasets, and common and public ones

Everything you monitor is a record in your own (private) data:

| Kind | Who sets the schedule and expected tenors | What you set |
|-|-|-|
| **Private** (your own data, such as `NGE.BROKER.NBP`) | You | Everything |
| **Common or public** (loaded by OpenDataDSL, such as `ICE.ENDEX.TTF` or `ECB.FX.RATES`) | The provider | Name, category, priority, alerts and your own quality and critical checks |

The delivery of a common dataset is shared by everyone who monitors it, but the results of your checks are yours alone.

---

## Quality and critical checks

Checks are ODSL expressions run against the delivery's data each time it is updated, and whenever you run them from a delivery. A check is either a function in one of your scripts, called with an expression such as `priceRange(#EVENTS, 5, 250)`, or a check group that holds several checks.

| | Quality checks | Critical checks |
|-|-|-|
| Purpose | Report problems with the data | Gate the data: it should not be used until they pass |
| Results | `valid`, `warning`, `failed` or `severe` | `valid` or `failed`, each check keeping when it first passed |
| Alerts | `failed` raises a high alert, `severe` a critical one | |

---

## The dataset log

Every delivery has a log of what happened to it: data arriving, becoming complete, going late or missing, check results, values corrected, and deliveries marked by hand with who did it. It is shown in each delivery's detail, and in the [Auditing](/docs/extensions/auditing/overview) extension as **Dataset events**, next to the process runs, automations and alerts of the same run. Records of the common and public datasets you monitor are copied into your own log.

---

## Next

[Deliveries and what is outstanding](/docs/extensions/dataset-manager/deliveries)
