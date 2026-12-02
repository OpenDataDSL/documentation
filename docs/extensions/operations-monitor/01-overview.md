---
title: What is the Operations Monitor?
description: An introduction to the Operations Monitor extension, a live timeline of everything that should have happened and is about to happen in your environment
slug: /extensions/operations-monitor/overview
sidebar_position: 1
tags: [extension, operations monitor, monitoring, timeline, data loaders, datasets, curves]
---

# What is the Operations Monitor?

The **Operations Monitor** shows everything that should have happened today and everything that is about to happen, on one live timeline. It answers the questions an operations team asks every morning:

- Has the gas price loader run, and did it load every dataset?
- Which datasets are still missing, and which curves are waiting for them?
- Did every curve build and pass validation?
- Will the integrations to Molecule and the data lake have what they need when they run at 06:45?
- What is due in the next hour, and is any of it at risk?
- Is something late because it failed, or only because something before it is late?

Time runs across the top and activities run down the page. Each activity is a **chain**: a data loader or process, the datasets it loads, the curves and series built from them, their validation and the integrations that send them on. The platform learns these chains for you and keeps them up to date, so the dashboard knows that when the gas loader runs late, 16 curves, their validation and two integrations will be late too.

![The Operations Monitor timeline at 06:22, with the gas broker price loader open](/img/extensions/operations-monitor/overview.png)

Changes arrive as they happen: when a dataset is loaded or a curve is built, the timeline updates without a reload.

---

## Key ideas

| Idea | What it means |
|-|-|
| **Activity** | A row on the timeline: a data loader, a smart loader or a process, with everything that follows from it |
| **Provider and feed** | In the **Loaders** view, activities are grouped by the provider and feed of the datasets they load, for example `ICE` and `NDEX` |
| **System and group** | In the **Integrations** view, activities are grouped by integration system and the groups it sends, and only show what leads to each group |
| **Step** | A group within an activity: Datasets, Curves and series, Validation, Integrations |
| **Item** | One thing that happens once: a run of a process, a dataset delivery, the build of a curve for an ondate, the validation of a curve |
| **Expected** | When an item should happen, from its schedule, the time it usually happens, the dataset's expected time, or what comes before it |
| **Link** | What the platform has learned leads to what, for example *Northgate gas broker prices* loads *TTF broker prices*, which builds `NGE_GAS_TTF:MID` |
| **Held up** | Late, but only because something before it has not happened yet. The thing holding it up is the one to look at |

---

## What you get

| Screen | What it shows |
|-|-|
| **Process runs** | The page opens here: every process run as it happens, filtered by type, trigger and status. Select a run to see its phases, logs and warnings, live while it runs |
| **Processes** | Every process: search and filter them, tick several to enable, disable or delete, create a new process, and edit one with its automations for when it succeeds, fails or ends with a warning |
| **Timeline** | Every activity in the window, expected times and what actually happened, with the next hour shaded and a line at now. Group it by loader (provider, feed, loader) or by integration (system, group, loader) |
| **Next hour** | What is expected in the next hour, what each item is waiting on and whether it is at risk, then what is late now |
| **Problems** | What is late, missed or failed, and runs taking longer than usual |
| **Relationships** | Every link the platform has learned, where it learned it, how often it saw it and the usual delay. Hide a link that is wrong, pin one that is right |

The extension also adds a Home page task, **See what is due in the next hour**.

The examples in these pages follow the market data team at Northgate Energy (a fictional company) at 06:22 on a Monday morning. Their data loader **Northgate gas broker prices** runs at 06:00 and loads four datasets (TTF, NBP, THE and PEG broker prices). Each dataset builds four curves (mid, bid, ask and settle), every curve is validated, and two integrations send them on at 06:45: the mid and bid curves to Molecule, and all of them to the Northgate data lake. The shared ICE Endex smart loader runs at 07:00, and someone loads the ECB FX rates by hand at about 07:30.

---

## Where next

- [How it works](/docs/extensions/operations-monitor/how-it-works): what is shown, how the links are learned, where expected times come from and what each state means
- [Process runs](/docs/extensions/operations-monitor/process-runs): the live list of runs the page opens with, and the details of a run
- [Processes](/docs/extensions/operations-monitor/processes): every process, changing several at once, new processes and automations
- [The timeline](/docs/extensions/operations-monitor/timeline): reading and using the timeline
- [Next hour and problems](/docs/extensions/operations-monitor/next-hour-and-problems): what is coming, what it waits on, and what went wrong
- [Relationships](/docs/extensions/operations-monitor/relationships): checking, correcting and refreshing what was learned
- [Reference](/docs/extensions/operations-monitor/reference): the service, where things are kept, realtime messages and troubleshooting
