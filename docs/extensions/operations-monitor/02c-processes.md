---
title: Processes
description: The Processes tab of the Operations Monitor lists every process, filters and searches them, enables, disables or deletes several at once, and creates and edits processes with their automations
slug: /extensions/operations-monitor/processes
sidebar_position: 2.6
tags: [extension, operations monitor, processes, automations]
---

# Processes

The **Processes** tab lists every process in your environment: data loaders, integrations, scheduled tasks and any other process. From here you can find a process, switch several on or off at once, delete them, create a new process and set up what happens when one succeeds, fails or ends with a warning.

![The Processes tab with two processes ticked](/img/extensions/operations-monitor/processes.png)

---

## Finding a process

| Control | What it does |
|-|-|
| **Search by id, name or description** | Only processes whose id, name or description contains the text |
| **Type** | The group the process is listed under: **ETL**, **Integration**, **TASK**, **DATASET** and so on, with how many processes each has |
| **Enabled and disabled** | All processes, only the enabled ones, or only the disabled ones |

Select a column heading to sort by it, and again to sort the other way.

| Column | What it shows |
|-|-|
| **Process** | The process id, with its buttons to edit it, run it now and copy its id |
| **Type** | Its group |
| **Description** | Its description |
| **Runs** | The script it runs, or the workflow |
| **Schedule** | Its cron, with a calendar mark when its scheduled runs are skipped on the holidays of a calendar |
| **Enabled** | **On** or **Off**. A process that is off does not run on its schedule or when triggered |
| **Last run (7 days)** | The status and time of its latest run in the last 7 days |

Select a process to open it in the panel on the right (see [Editing a process](/docs/extensions/operations-monitor/process-runs#editing-a-process)).

---

## Changing several at once

Tick the processes you want, or tick the box in the heading to tick every process shown. Ticks are kept when you change the filters, so you can tick processes from several types. A bar above the list then shows how many are ticked:

| Button | What it does |
|-|-|
| **Enable** | Switches them on |
| **Disable** | Switches them off |
| **Delete** | Deletes them |
| **Clear** | Unticks them all |

Enabling or disabling more than one process asks you first, with the list. Deleting always asks: it cannot be undone, their schedules stop and anything that runs them (an automation or a workflow) will fail. Their past runs are kept. If a process cannot be changed or deleted (for example you are not allowed to), the others still are, and a message says which ones were not done and why; those stay ticked.

---

## Creating a process

Select **New process** to open an empty process in the panel on the right. Give it a name (its id: letters, digits, `_`, `.` and `-`, and it cannot be changed later), choose the script or workflow it runs, and fill in the rest of its settings as when [editing a process](/docs/extensions/operations-monitor/process-runs#editing-a-process). **Create process** creates it: a name already in use is refused. The panel then becomes the panel of the new process, so you can run it and add its automations straight away.

---

## Automations

The panel of a process lists its automations: what happens **when it succeeds**, **when it ends with a warning** and **when it fails**. For example, email the gas desk when the loader fails, run the integration when it succeeds, or raise an alert when it ends with a warning.

![The automations of the gas broker price loader](/img/extensions/operations-monitor/process-automations.png)

Select **Add or change automations** to open the Automations panel, the same one the portal shows. It offers every automation that can run for a process; **Configure...** fills in its settings and **Save** adds it, and **x** deletes one in use. The colour down the side of each automation says whether it is on and complete (green), missing a setting (amber or red) or switched off (grey). When you close the Automations panel, the list in the process panel is read again.

---

## Where next

- [Process runs](/docs/extensions/operations-monitor/process-runs): every run as it happens, with its phases and logs
- [Reference](/docs/extensions/operations-monitor/reference): the calls the extension makes
