---
title: The timeline
description: Reading and using the Operations Monitor timeline, from the controls and the KPIs to the rows, the marks, the details of an item and live changes
slug: /extensions/operations-monitor/timeline
sidebar_position: 3
tags: [extension, operations monitor, timeline, monitoring]
---

# The timeline

Open **Monitor > Operations Monitor**. The first time, the timeline shows the links from your definitions (schedules, smart loader feeds, validation configurations, integration groups) and says that the platform is learning from the history in the background. The links found in the history appear within 15 minutes, or select **Learn again now** on the [Relationships](/docs/extensions/operations-monitor/relationships) tab to learn from it at once.

---

## The controls

![The controls at the top of the Operations Monitor](/img/extensions/operations-monitor/controls.png)

| Control | What it does |
|-|-|
| **Loaders** / **Integrations** | How the activities are grouped: see [Two ways to look at it](#two-ways-to-look-at-it) |
| Time window | **Today and the next 3 hours** (the default), **6 hours either side of now**, **Today 05:00 to 20:00**, **Yesterday, today and the next 3 hours**, or **From ... to ...** (at most 7 days). Your choice is remembered |
| **Filter by name** | Shows the activities whose name matches, or the items within them that match. Every word you type must appear |
| Kinds | **Smart loaders**, **Processes**, **Datasets**, **Curves and series**, **Validation**, **Integrations**: select one to hide it, select it again to show it |
| **Problems only** | Only the activities and items that are late, missed, failed, held up or at risk. Items done with a warning are not problems and are left out |
| **Refresh** | Reads everything again |
| Live state | **Live**: changes arrive as they happen. **Reloads every minute**: realtime updates are not available, so the page reads again every minute. **Offline, retrying**: the connection dropped |
| Learned | When the platform last learned the links, from how many days, and how many links it knows. Until it has learned from the history, it says it is learning from the history in the background |
| **Help** | This documentation |

Times are shown in your own time zone.

---

## The KPIs

![The KPI cards: done, running, late, held up, failed or missed, next hour and later](/img/extensions/operations-monitor/kpis.png)

| Card | Counts |
|-|-|
| **Done** | Items done in the window, including those with a warning |
| **Running** | Runs in progress, and how many are taking longer than usual |
| **Late** | Items that should have happened and that nothing before them is holding up |
| **Held up** | Items late only because something before them has not happened |
| **Failed or missed** | Failed runs, builds and validation, and scheduled runs that never started |
| **Next hour** | Items due in the next hour |
| **Later** | Items expected later in the window |

In the **Integrations** view the cards count only the integration runs and what leads to what the groups send (see [Integrations](#integrations)).

At 06:22 at Northgate, the gas loader has been running for 22 minutes when it usually takes 11, so it shows as **1 longer than usual**. Two datasets and everything after them are **Held up** by it, and one validation has **Failed**.

---

## Two ways to look at it

![Loaders and Integrations, the two ways to group the timeline](/img/extensions/operations-monitor/focus.png)

Choose how the activities are grouped with **Loaders** or **Integrations** at the top left. Your choice is remembered.

| View | Levels |
|-|-|
| **Loaders** | Provider (for example `ICE`), then feed (`NDEX`), then each loader, then its steps (Datasets, Curves and series, Validation, Integrations), then each item |
| **Integrations** | Integration system (for example Molecule), then each group it sends, then the loaders that lead to what the group sends, then their steps and items |

**Open all** and **Close all**, at the right above the timeline, open or close every row of the tree in the view you are in.

---

## Loaders

![The Loaders view: provider, feed, loader, steps and items](/img/extensions/operations-monitor/timeline.png)

Each **activity** is a loader: a data loader, a smart loader or another process, with everything learned after it. It is placed under the provider and feed of the datasets it loads: the dataset id `NGE.GAS.TTF` is provider `NGE`, feed `GAS`. A smart loader belongs to its own feed. Processes that load no dataset the platform knows of, such as *ECB FX rates, loaded by hand*, are under **Not from a dataset feed**.

Select the arrow before a row's name to open or close it. The providers and feeds start open, so you see every loader straight away; open a loader to see its **steps**, and a step to see each **item**. The coloured numbers after a name count the items under it: green done, dark amber done with a warning, red late, missed or failed, light amber held up, grey still to come or running.

A closed row still shows a small tick for every item under it, at the time it happened or is expected, so a closed provider or feed shows its whole day at a glance.

Curves, series and validations that nothing leads to and that lead to nothing are put together under **Other**, one row per kind.

---

## Integrations

![The Integrations view: the Molecule system, its group, and the loader that leads to what the group sends](/img/extensions/operations-monitor/integrations.png)

Each integration system has a row, and under it each group it sends. The group's row shows its own runs: here the Molecule group *NGE gas mid and bid curves* is due at 06:45. Select the group's name to see those runs and why any of them failed (see [The details of an item](#the-details-of-an-item)); its arrow opens the loaders under it.

Under each group are the loaders that lead to what the group sends, with only the datasets, curves and validation on the way. The gas broker price loader builds 16 curves, but the Molecule group only sends the 8 mid and bid curves, so only those 8 curves and their validation show here (all 4 datasets show, as each of them builds one of the 8). This shows straight away whether everything a system is about to be sent is ready, and what is holding it up.

A loader's own state is not counted in the group or the system: a smart loader serves its whole feed, so it can be late or failed because of datasets the group never sends. Its run is drawn in red only when one of the datasets it loads for the group that day is not loaded; otherwise it is drawn grey (**not for this group** in the legend), and hovering over it says why. When it matters to the group, it also shows on the datasets that lead to what the group sends, as late or held up.

In this view the KPIs at the top count only the integration runs and what leads to what the groups send, not the loaders' own runs.

Curves and series a group sends that no loader is learned before are put together under **Not linked to a loader**. Integrations that do not belong to a system are under **Other integrations**.

---

## The marks

![The timeline legend](/img/extensions/operations-monitor/legend.png)

| Mark | Meaning |
|-|-|
| Grey diamond | When it is expected |
| Blue diamond | Expected in the next hour |
| Red diamond | Expected, and now late or missed |
| Amber diamond | Expected, and held up |
| Dashed amber line | From when it was expected to when it now looks like happening |
| Bar | A run, from its start to its end. Striped blue while it is running |
| Dot | Something that happened at one moment: a dataset loaded, a curve built, validation run |
| Red line | Now |
| Shaded band | The next hour |

Colours of bars and dots: green done, amber warning, red failed, blue running.

Hover over any mark for its details:

![The details of THE broker prices: held up, expected at 06:10, waiting on the gas loader](/img/extensions/operations-monitor/tooltip.png)

---

## The details of an item

Select the name of an item, a loader or an integration group to see its details under the row. Select it again to close them. On a row that also opens (a loader, a group), only the arrow opens and closes it.

Hover over the row of a process (a data loader, an integration or any other process) to see its buttons: edit the process, run it now and copy its id. They are also beside its id in the details, and each of its runs has buttons to copy the run id and analyse the run with Fusion AI (see [Working with a process](/docs/extensions/operations-monitor/process-runs#working-with-a-process)).

![The details of THE broker prices, with what comes before it and what it leads to](/img/extensions/operations-monitor/item-detail.png)

| Part | What it shows |
|-|-|
| Facts | The kind and id, when it usually starts or is usually done, how long it usually takes, how many times it was seen and when it last ran |
| Items | Each item in the window: the day, when it was expected and why, when it now looks like happening, what happened, its state and any risk |
| **Runs** | For a loader, an integration or another process: each run in the window, newest first, with when it started, how long it took, its state and the message it ended with. **Log** shows the run's phases and their log. The message of a failed run, or one with a warning, is read as soon as you open the details |
| **Comes after** | What leads to it, how the link was learned, on how many days it was seen and the usual delay |
| **Leads to** | What it leads to |

**Hide** and **Pin** on a link work as on the [Relationships](/docs/extensions/operations-monitor/relationships) tab.

---

## Live changes

When the live state says **Live**, changes appear as soon as the platform records them: a run starting or finishing, a dataset delivery, a curve build, a validation result. The item changes on the timeline (it flashes briefly), the KPIs update, and the change is shown under the KPIs and added to **Latest changes** on the Next hour tab.

![The KPIs and the latest change just after THE broker prices loaded](/img/extensions/operations-monitor/live-change.png)

Here *THE broker prices* has just loaded. Its four curves are no longer held up by it: they are now simply late until they build, which usually takes about a minute. A few seconds after a change the timeline is read again, so the times expected for everything after it are brought up to date.

:::note
The platform only sends changes for an environment while someone has the Operations Monitor open there: each open page asks for them for the next two hours, and asks again every 20 minutes while it stays open. Changes to shared datasets only appear when the dataset is on your timeline.
:::

---

## One process on its own

The timeline button beside a process on the [Process runs](/docs/extensions/operations-monitor/process-runs) and [Processes](/docs/extensions/operations-monitor/processes) tabs opens the timeline with only the rows that process is in: the loader it belongs to, or that leads to it, with everything before and after it. In the Integrations view it shows the group it sends, or the groups it leads to. The rows down to the process are opened and its details shown. **Only** with the process name shows at the top while this is on; select its cross to show everything again.

If the process is not on the timeline yet (the monitor learns a process from its schedule and its runs), the timeline says so.

## Opening the timeline on one item

Another screen, a Home page task or a link can open the Operations Monitor with these view properties:

| Property | Example | What it does |
|-|-|-|
| `WINDOW` | `around` | The time window: `today`, `around`, `workday` or `yesterday` |
| `NODE` | `dataset:NGE.GAS.THE` | Opens the timeline with this item's row open and selected (the first place it appears). The ids are on the [Relationships](/docs/extensions/operations-monitor/relationships) tab |
| `FOCUS` | `integrations` | How the activities are grouped: `loaders` or `integrations` |

---

## Next

[Next hour and problems](/docs/extensions/operations-monitor/next-hour-and-problems)
