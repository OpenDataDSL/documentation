---
title: Scheduling and runs
description: Build a group's matrices on a schedule, now, or for every weekday of a past period, and follow the runs
slug: /extensions/matrix-generator/scheduling
sidebar_position: 5
tags: [extension, matrix generator, schedule, process, history]
---

# Scheduling and runs

The matrices are built by a process that runs the Matrix Generator's script for the group. The **Schedule and runs** tab sets it up.

![The Schedule and runs tab](/img/extensions/matrix-generator/schedule.png)

---

## The schedule

| Field | Notes |
|-|-|
| **When** | Weekdays at 18:00 UK time, 20:00 UK time, 07:00 UK time, 19:00 Central European time, Mondays, the first of the month, **Another time** ([cron](/docs/kb/cron)), or **Not scheduled: run by hand** |
| **Switched on** | Untick to stop the schedule without removing it |

Select **Save the schedule**. The process is called `MATRIX_` and the group's name (`MATRIX_NORTHGATE_HUBS`); the group's settings name it, so renaming the group later is fine. **Remove the process** stops the matrices being built; the settings and the matrices already saved are kept.

The process only says which group to build: the run reads the group's settings when it starts. Saving on the Matrices or Items tab is enough for the next run to use the change.

The ondate of a scheduled run is the day it runs (in UTC), or the weekday before when the group is set to **The weekday before**.

---

## Running now

Select **Run now** to build and save the matrices straight away, for example after changing the settings. Leave **Ondate** empty for the ondate a scheduled run would use, or choose one to rebuild an earlier date. If the group has no process yet, one is made that runs only by hand. Unsaved settings are saved first.

---

## Building the history

To have the matrices for past dates too (to compare with, or to chart how a correlation has moved), give **From** and **To** and select **Build every weekday**. One run builds and saves every matrix for each weekday in between, at most 130 dates at a time; split a longer period. The values are read once, so a history run is much quicker than one run per date.

:::caution
Building the history replaces the matrices already saved for those dates.
:::

---

## Runs

The **Runs** card lists the latest runs of the process: when, the status, what started it (the schedule or a person) and the message. A successful run says what it saved:

```text
Saved on NGE.RISK for 2026-11-27: CORRELATION: 6 items, 59 observations; COVARIANCE: 6 items, 59 observations;
CORR_WEEKLY: 6 items, 26 observations; STATISTICS: 7 items, 19 statistics
```

A matrix that could not be built is named with the reason, and the others are still saved. A run fails only when nothing could be saved (no settings, no record, or no matrix with enough data). The **Matrix Generator** screen shows each group's last run, and **Only groups whose last run failed** finds the ones to look at; the Home task **Check the matrix runs** opens that view. The process also shows in the Operations Monitor like any other.
