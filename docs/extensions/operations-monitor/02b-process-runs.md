---
title: Process runs
description: The live list of process runs that the Operations Monitor opens with, how to filter it by type, trigger and status, and what the details of a run show, including its phases, logs and warnings
slug: /extensions/operations-monitor/process-runs
sidebar_position: 2.5
tags: [extension, operations monitor, process runs, process executions, logs, monitoring]
---

# Process runs

The **Process runs** tab is the first thing you see when you open the Operations Monitor. It lists every process run in your environment, newest first, as it happens: data loaders, smart loaders, integrations, curve builds, reports, scheduled tasks and processes run by hand.

![The Process runs tab at 06:22, with the gas broker price loader still running](/img/extensions/operations-monitor/process-runs.png)

The tab updates by itself. A new run appears at the top as soon as it starts, and a run's status, time and message change as it goes. The number on the tab is how many runs are running now or triggered and waiting to start.

---

## Filtering the runs

| Control | What it does |
|-|-|
| **Window** | How far back: the last hour, the last 6 hours, today (the default), the last 24 hours, the last 3 days or the last 7 days |
| **Type** | The kind of process: **ETL**, **Integration**, **TASK**, **DATASET** and so on, plus **Curve build**, **Report** and **Alert**. Each choice shows how many runs it has in the window |
| **Trigger** | What started the run: **Schedule**, **Smart loader**, **Automation**, **Subscription**, **Manual** or **Rescheduled** |
| **Status** | **Running**, **Triggered** (waiting to be picked up), **Failed**, **Warning**, **Success** or **Rescheduled** |
| **Filter by process name** | Only runs whose process name contains the text |
| **Show what is coming up** | Also lists the scheduled runs that are due, over the next hour to the next 24 hours (see [What is coming up](#what-is-coming-up)) |

The status boxes under the filters count the runs in the window for the type and trigger you chose. Select a box to show only those runs, and select it again to show them all. **Refresh** reads the runs again.

The page shows the newest 100 runs. Select **Show older runs** at the end of the list to see more.

| Column | What it shows |
|-|-|
| **Started** | When the run started, in your local time (with the date when it was not today) |
| **Process** | The process name: for a curve build, the curve. The buttons beside it edit the process, run it now and copy its id (see [Working with a process](#working-with-a-process)) |
| **Type** and **Trigger** | As above. Hover over the trigger to see the platform's reason, for example the schedule or smart loader that started it |
| **Status** | Running, Triggered, Failed, Warning, Success or Rescheduled |
| **Took** | How long it took, or how long it has been running so far |
| **Message** | The message the run ended with |
| *(buttons)* | Copy the run id, and analyse the run with Fusion AI |

---

## What is coming up

Tick **Show what is coming up** to see, above the runs, every scheduled run that is due in the next 6 hours (choose from the next hour to the next 24 hours). The page remembers your choice.

![The scheduled runs due in the next 6 hours, above the runs of the day](/img/extensions/operations-monitor/process-runs-upcoming.png)

They are listed latest first, so the next one is just above the most recent run. Each shows when it is due and how long until then, what it is (a process, a report, an alert, a scheduled automation, a curve export or a Fusion AI playbook), and its schedule. A process has its buttons to edit it, run it now and copy its id, and a calendar mark when its scheduled runs are skipped on the holidays of a calendar. A run leaves the list once its time has passed, and appears under **Runs** when it starts.

Select one to see its schedule, timezone, description, holiday calendar and its next 6 runs. The type and name filters apply to them too; with a trigger other than **Schedule**, or a status chosen, they are not shown.

They come from the scheduler's own entries, so they show what will really be fired: a process that is switched off but still has an entry is still listed, and says so. Holidays are not taken off: a run on a holiday of its calendar is listed but skipped when the time comes. Smart loaders are not scheduled this way, so they are not listed (the [timeline](/docs/extensions/operations-monitor/timeline) shows when they are expected).

---

## Swimlanes

Select **Swimlanes** at the start of the filters to see the runs as three lanes on one time line, with now in the middle:

| Lane | What it shows |
|-|-|
| **Coming up** | The scheduled runs due in the next minutes, at the time they are due, and the runs that have been triggered and are waiting to be picked up (amber when they have waited more than 30 minutes) |
| **Running** | Every run going now, as a bar from when it started to now |
| **Finished** | The runs that ended in the last minutes, as a bar from start to end, green for success, amber for a warning and red for a failure |

Choose how far ahead **Coming up** looks and how long a run stays in **Finished**: 10, 15, 20, 30, 45 or 60 minutes (30 by default). **Failures from** sets how far back a failure that has not been dismissed is kept: from the last hour to the last 7 days (the last 24 hours by default). The page remembers your choices, and whether you last used the list or the swimlanes (see [Your choices are remembered](#your-choices-are-remembered)). The type, trigger and name filters and **Hide service tasks** apply here too.

The lanes move with the clock: a run moves from Coming up to Running when it starts and to Finished when it ends, and drops off the Finished lane when its time has passed.

A scheduled run can take a few minutes to be picked up after its time. Until it is, it stays at the Now line in **Coming up**, marked **due** with the time it was scheduled for, and is then replaced by the run itself. If no run has started 10 minutes after its time, it is no longer shown. While something is due, running or waiting, the lanes are read again every 10 seconds (otherwise every 30 seconds), as well as whenever a run changes.

### Failed runs stay until they are dismissed

A run that failed stays in the **Finished** lane after its time has passed, so a failure is not missed. Failures that ended before the window, within the hours chosen in **Failures from**, are listed at the bottom of the lane (for example **Failed in the last 24 hours, not dismissed**). Older failures are not shown there, dismissed or not.

When you have dealt with a failure, dismiss it: select the **x** on the run, or open the run and select **Dismiss**. It then leaves the lane like any other run. The run shows who dismissed it and when, and **Undo** puts it back. Dismissing changes nothing else about the run: it is still a failed run in the list, its logs are kept, and automations are not run again.

### The details of a run in the swimlanes

Select a run in any lane to open it in a panel at the side, with the same details as in the list (see below): it keeps updating while the run goes. Select a scheduled run to see its schedule and its next runs. Close the panel with the **x** or Esc.

---

## The details of a run

Select a run to see everything about it under its row. Select it again to close it.

![A running run of the gas broker price loader, with the log of the phase that is running](/img/extensions/operations-monitor/process-run-detail.png)

| Part | What it shows |
|-|-|
| **Message** | The message the run ended with, in red when it failed and amber when it ended with a warning |
| **Facts** | The process (with its buttons), the type, the trigger and when it was triggered, the reason, when it started and ended, how long it took, who it ran as, the job, the environment, the run id (with its copy and Fusion AI buttons), the run that started it (select it to open that run), the trace id, the platform version and any tags |
| **Warnings** | Each warning the run recorded |
| **Phases** | Each phase in order (for example EXTRACT, TRANSFORM and SEND), with its status, when it started, how long it took, its message and a bar showing where it fell within the run |
| **Log** | Each phase's log, with the time of each line in your local time and its level (debug, info, warn, error). Select **Log** on a phase to open it, or **Open all logs** to open every phase's log |
| **Links** | Any links the run recorded |

The logs of failed phases, phases with a warning and the phase that is running open by themselves. **Edit process**, **Run now** and **Analyse with Fusion AI** at the top of the details work as the buttons below.

### A triggered run

A run is **Triggered** from the moment it is started until the scheduler picks it up and its first phase begins, usually a few seconds. Its details say which job it is waiting on. A run that has been triggered for more than 30 minutes is shown in amber with a note that it may never start: the task may have been lost.

### Watching a run that is running

While a run is running, its details show **Live** and update as it goes: new phases appear, the phase that is running shows how long it has taken so far, and new log lines are added to the end of its log. If you leave the log scrolled to the end, it follows the new lines. When the run ends, the details are read again, so they show its final message, warnings and links.

---

## Working with a process

Wherever the Operations Monitor shows a process (on this tab, on the timeline, in the next hour, the problems and the relationships), it has these buttons beside its name:

| Button | What it does |
|-|-|
| **Edit** (pencil) | Opens the process in a panel on the right, to change it (see below) |
| **Run** (play) | Runs the process now. When the process has inputs, it first asks for them (see below) |
| **Copy** (clipboard) | Copies the process id to the clipboard |
| **Timeline** (bars) | Opens the timeline with only this process and what comes before and after it (see [One process on its own](/docs/extensions/operations-monitor/timeline#one-process-on-its-own)). Not shown on the timeline itself |

Wherever it shows a run of a process, it has two more:

| Button | What it does |
|-|-|
| **Copy run id** (clipboard with a pulse) | Copies the run's id (its process execution id) to the clipboard |
| **Analyse** (purple stars) | Asks Fusion AI what happened in the run and why (see below) |

Curve builds, reports and alerts are not processes, so their runs only have the copy and analyse buttons. The [Processes](/docs/extensions/operations-monitor/processes) tab lists every process, to change several at once or create a new one.

### Editing a process

![Editing the gas broker price loader in the panel on the right](/img/extensions/operations-monitor/process-edit.png)

The panel shows the process id, and its version and who saved it last. **Settings** has the description, what it runs (a script or a workflow: choose which, then give its id, with the ids of your scripts or workflows suggested as you type; a process runs one or the other, so saving keeps only the one chosen), whether it is enabled, its schedule (a cron), its holiday calendar, its group, its maximum run time, how many times a failed run is retried, the batch job its runs are queued on, its tags (separated by commas, and copied onto its runs), and the inputs given to every run, one field each: change a value, remove an input with its cross, or add one with **Add an input**. Numbers, true, false and JSON are read as they are; anything else is text. **Whole process (JSON)** shows the whole process, for anything the settings do not cover: switching to it carries over what you changed in the settings.

**Save** saves the tab you are on. If someone else saved the process after you opened it, you are asked before your changes replace theirs. **Run now** runs it. **Recent runs** lists its last runs: select one to open it on the Process runs tab. If you close the panel with unsaved changes, you are asked first. Press Esc to close it.

### Running a process now

**Run** starts the process straight away when it has no inputs. When it has inputs, a dialog shows each one with its saved value: change any of them for this run only, leave one empty to leave it out, or add more input as a JSON object. Numbers, true, false and JSON are read as they are; anything else is text. The new run appears at the top of the Process runs tab once it has started.

### Analysing a run with Fusion AI

![Fusion AI explaining a failed run of the ECB FX rates loader](/img/extensions/operations-monitor/process-analyse.png)

**Analyse** opens a Fusion AI conversation about the run in the panel on the right. Fusion AI is given the run (its facts, message, warnings, each phase and the end of its log), the process definition and the last 10 runs of the same process, and is asked what happened, the most likely cause of any failure, warning or slowness (with the log lines that show it), and what to do about it. Ask follow-up questions in the box at the bottom. When Fusion AI needs to ask you something, it shows the choices as buttons.

The conversation is kept with your other Fusion AI conversations, in the category **operations**. Analysing a run uses Fusion AI, so it counts towards your organisation's Fusion AI usage.

---

## How it stays up to date

The platform sends each saved process run to the portal as it happens, so the list and the details change without a reload. If the portal is not connected for realtime updates (the dot next to **Refresh** is not green), the list is read again every 15 seconds and the details of a running run every 5 seconds. With a connection, the list is still read again every minute.

The timeline controls and the KPIs at the top only apply to the other tabs, so they are hidden on this tab.

---

## Where next

- [The timeline](/docs/extensions/operations-monitor/timeline): what should have happened and what is about to, linked from loader to integration
- [Reference](/docs/extensions/operations-monitor/reference): the calls the extension makes and the view properties

## Your choices are remembered

The Operations Monitor remembers how you last left it: the tab you were on, **List** or **Swimlanes**, the time windows, **Failures from**, the type, trigger and status filters, **Hide service tasks** and **Show what is coming up** on this tab, the filters and sort order on the **Processes** tab, and the time window, grouping, **Problems only** and shown activity types on the **Timeline**. They are saved with your user, so they are the same in any browser or on any computer you sign in on. The name filters are not kept.
