---
title: Next hour and problems
description: What the Operations Monitor expects in the next hour, what each item waits on and why it may be at risk, the latest changes, and the problems tab
slug: /extensions/operations-monitor/next-hour-and-problems
sidebar_position: 4
tags: [extension, operations monitor, next hour, problems, late, held up]
---

# Next hour and problems

---

## The next hour

The **Next hour** tab lists what is expected in the next hour, in time order, then everything that is late now. The number on the tab is how many items are due.

![The Next hour tab at 06:22](/img/extensions/operations-monitor/next-hour.png)

| Column | What it shows |
|-|-|
| **When** | When it now looks like happening (or when it was expected), and how long until then |
| **What** | The item and its kind. A process has buttons to edit it, run it now and copy its id |
| **State** | Due, expected, late or held up |
| **Waiting on** | What leads to it, with how each one stands now. *Not seen yet* means it has no item in the window |
| **At risk** | Why it may not happen on time: something it waits on failed, was missed, is late or held up; it looks like happening more than 15 minutes after expected; or a run is taking longer than usual |

At Northgate at 06:22, both integrations are due at 06:45, but the THE and PEG curves they send are held up, so both are at risk. The ICE Endex smart loader, its dataset and the curve built from it are on time.

**Late now** lists what should have happened already. Items that are **Held up** show what they are waiting on: follow that to the first item that is **Late**, **Failed** or **Missed**, or to a run taking longer than usual. That is the one to deal with.

Select a row to see it on the timeline.

### Latest changes

The panel on the right lists the last 50 changes that arrived while the page was open, newest first. It says **(live)** while changes are arriving.

---

## Problems

The **Problems** tab lists what is late, missed or failed in the window, and runs taking longer than usual, newest first. Items done with a warning are not listed: they show in dark amber on the timeline. Items that are only held up by these are left out, and counted at the top.

![The Problems tab: a failed validation and the gas loader running longer than usual](/img/extensions/operations-monitor/problems.png)

| Column | What it shows |
|-|-|
| **When** | When it was expected, or when it happened |
| **What** | The item and its kind. A process has buttons to edit it, run it now and copy its id |
| **State** | Late, missed, failed, or running |
| **Detail** | The message from the platform (for example the validation result), and why it is at risk |
| **Part of** | The activities it belongs to |

Select a row to see it on the timeline, with its details open.

| You see | Where to look next |
|-|-|
| A data loader or process **Failed** | Its run history and log on the process, or the **Data Loader Runs** insight |
| A scheduled run **Missed** | Whether the process is enabled and its schedule is right (the **Cron Schedule Diagnostics** insight of the Automations extension) |
| A dataset **Late** with its loader **Done** | The loader ran but did not deliver this dataset: the dataset's deliveries, or the source |
| A run **running longer than usual** | Its log while it runs |
| A curve or validation **Failed** | The curve build status, or the record on the **Validation** dashboard |

---

## Next

[Relationships](/docs/extensions/operations-monitor/relationships)
