---
title: Monthly, quarterly and yearly datasets
description: Monitor data that arrives once a month, quarter, half year or year on no fixed day, with expected, late and missing times set like a recurring meeting
slug: /extensions/dataset-manager/monthly-datasets
sidebar_position: 5
tags: [extension, dataset manager, monthly, quarterly, yearly, recurrence, schedule, late, missing]
---

# Monthly, quarterly and yearly datasets

Statistics, forecasts, capacity statements and meter readings often come once a month, a quarter or a year, on whatever day they are ready. A daily schedule cannot say "late if it is not here by the 5th business day after the quarter", and a delivery dated the day it happens to arrive would never be the one being watched.

A **recurring schedule** fixes both. It works like a recurring meeting in Outlook: you choose how often (monthly, quarterly, half-yearly or yearly), then a rule for each of the three times.

---

## How a recurring delivery works

1. **One delivery a period.** The delivery for the fourth quarter of 2026 is dated `2026-10-01`, the first day of the quarter, whatever day it arrives. Quarters and years are calendar ones: quarters start in January, April, July and October.
2. **All of the period's data counts.** Data saved with any date in the quarter counts towards that quarter's delivery, so a loader can date the data however the source does.
3. **Three times, each with a rule.** **Expected from**, **Late after** and **Missing after** are worked out for every period from their rules (see below).
4. **Watched until it arrives.** The delivery stays outstanding, and is checked for lateness, for as long as it takes, not just on its ondate.

---

## The rules

Each time has one of these rules, and a time of day:

| Rule | Example | What it means |
|-|-|-|
| **Day N** | Day `15` of the 1st month after the quarter | A day of a month. A day that does not exist, such as the 31st in November, is the last day; tick **the last day** to always use it |
| **The Nth business day** | The fifth business day of the 1st month after the quarter | Counted on the **Business days on** calendar (`BUSINESS` by default: weekdays). **last** is the last business day of the month |
| **The Nth weekday** | The last Friday of the 2nd month after the quarter | first, second, third, fourth, fifth or last Monday to Sunday of a month. A fifth that the month does not have is the last |
| **N days after** | 10 business days after the start | Days (or business days) after the time before it: **Late after** counts from **Expected from**, **Missing after** from **Late after**. Not for **Expected from** |

The month of a day or weekday rule is counted from the period:

| Month | Means | For data about |
|-|-|-|
| the **1st month after** the quarter | January, for the fourth quarter | a period that has ended (most statistics) |
| **month 2 of** the quarter | November, for the fourth quarter | the period itself (readings sent during it) |
| the **1st month before** the quarter | September, for the fourth quarter | a period still to come (forecasts) |

**Times are in** UTC, EU1 (UK and Portugal) or EU2 (most of Western Europe). **Missing after** is optional: tick **Set** to use it.

---

## A quarterly dataset

Northgate's LNG terminal statistics for a quarter are published in the month after it: expected from the fifth business day at 09:00 UK time, late 10 business days later at 17:00, and missing after the last Friday of the second month.

![A quarterly schedule with a rule for each time](/img/extensions/dataset-manager/edit-recurrence.png)

The preview lists four quarters, the current one in bold, with each time worked out. What happens to the third quarter of 2026:

| When | What happens | Status |
|-|-|-|
| Wednesday 7 October 09:00 | The delivery `NGE.STATS.LNGQ` for `2026-07-01` is created | `waiting` |
| Wednesday 21 October 17:00 | Not loaded by the late time: **Late** is logged and an alert raised | `late` |
| When the statistics arrive | Data for any date from July to September counts: **Delivery received**, then **Complete** with how late it was | `loaded` |
| Friday 27 November 17:00 | If still not loaded: **Missing** is logged and a severe alert raised | `missing` |

On the [Outstanding](/docs/extensions/dataset-manager/deliveries#the-outstanding-tab) tab it shows as **Q3 2026**, and its detail shows each time with its rule in words.

---

## A yearly dataset

Northgate's capacity statement for a year is published in March of the next year: expected from 1 March, late after the last business day of March at 18:00. It is never marked missing.

![A yearly schedule](/img/extensions/dataset-manager/edit-yearly.png)

The delivery for 2026 is dated `2026-01-01` and is created on 1 March 2027.

---

## A monthly dataset

Monthly works the same way. Northgate's UK gas demand statistics for a month are expected from day 1 of the following month, late after day 10 at 09:00 and missing after day 20 at 17:00.

![A monthly schedule](/img/extensions/dataset-manager/edit-monthly.png)

Other monthly examples:

| Data | Expected from | Late after | Missing after |
|-|-|-|-|
| Site meter readings for the month, sent early in it | Day 1 of the same month | The third business day of the same month, 12:00 | Day 8 of the same month, 17:00 |
| Next month's wind forecast, published before it | Day 15 of the month before | Day 25 of the month before, 12:00 | Day 28 of the month before, 17:00 |

![Data for the current month](/img/extensions/dataset-manager/edit-current-month.png)

![Data for the next month](/img/extensions/dataset-manager/edit-next-month.png)

A monthly schedule set before recurring schedules (the `M1D10 09:00` form) opens as a monthly pattern, with a note; select **Save** to store it that way. Until then it keeps working as before.

---

## Good to know

| Question | Answer |
|-|-|
| Which date should the loader give the data? | Any date in the period the data is for. The first day of the period is the clearest |
| Which delivery is current? | The latest one whose **Expected from** has passed. On the [Deliveries](/docs/extensions/dataset-manager/deliveries#the-deliveries-tab) tab, **What each dataset is working on now** shows it |
| What if the data comes after the missing time? | The delivery still becomes `loaded`, and the log records it |
| Do business days skip bank holidays? | Yes, those of the **Business days on** calendar. The preview only skips weekends, so a business day after a holiday falls a day later than it shows |
| Can quarters start in April (a fiscal year)? | Not yet: quarters and years follow the calendar |
| Does each dataset need its own schedule? | No: if all the datasets of a feed are recurring, set the schedule once on the feed |

---

## Next

[Reference](/docs/extensions/dataset-manager/reference)
