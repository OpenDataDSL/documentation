---
title: Operations Monitor reference
description: The Operations Monitor service, where its data is kept, the ids it uses, realtime messages, access and troubleshooting
slug: /extensions/operations-monitor/reference
sidebar_position: 6
tags: [extension, operations monitor, reference, rest api, signalr]
---

# Operations Monitor reference

---

## The service

Every call is a function on the `opsmonitor` service and works on your own tenant and environment only.

| Call | What it does |
|-|-|
| `GET /opsmonitor/v1?_function=timeline&from=...&to=...` | The timeline of a window. `from` and `to` are date-times (ISO, or milliseconds since 1970); the default is midnight UTC today to three hours from now, and the window can be at most 7 days. It never learns from the history: the first time, it learns from your definitions only |
| `GET /opsmonitor/v1?_function=graph` | Everything learned: every node and link |
| `GET /opsmonitor/v1?_function=node&id=dataset:NGE.GAS.THE` | One node, with the links into and out of it |
| `POST /opsmonitor/v1?_function=learn&days=21` | Learns again now, from 1 to 60 days of history, within about 90 seconds. Answers with the state: `partial` is true and `problems` lists what could not be read in time, and what was learned before is kept for it |
| `POST /opsmonitor/v1?_function=edge` | Hides or pins a link. Body: `from`, `to`, and `hidden` and/or `pinned` (true or false) |
| `POST /opsmonitor/v1?_function=subscribe` | Joins the realtime groups. Body: `_id`, the SignalR connection id. Changes are sent for the next two hours |
| `POST /opsmonitor/v1?_function=unsubscribe` | Leaves them |

The timeline answers with:

| Field | What it holds |
|-|-|
| `now`, `from`, `to` | Times in milliseconds |
| `kpis` | The number of items in each state |
| `items` | One per item: `id`, `node`, `day`, `state`, `expected`, `expectedBy`, `forecast`, `start`, `end`, `status`, `detail`, `count`, `runs`, `risk` |
| `nextHour` | The items due or late now: `id`, `node`, `time`, `state`, `atRisk` |
| `nodes` | The nodes the items belong to, and everything before them: `kind`, `name`, `key`, `sub`, typical times and durations, and for an integration its `system` and `group` |
| `edges` | The links between those nodes |
| `roots` | The activities, in time order |
| `learned` | When it was learned, from how many days, how many nodes and links, `history` (false until it has learned from the history), `partial` (some history could not be read in time) and `stale` (not learned in the last 30 minutes) |
| `truncated` | True when there were more than 4000 items: choose a shorter window |
| `problems` | Records that could not be read |

---

## Ids

| Id | What it is |
|-|-|
| `process:NAME` | A process, for example `process:ETL_NGE_GAS` (a data loader) or `process:INTEGRATION_NGE_MOLECULE_GAS` (an integration) |
| `loader:FEED\|ID` | A smart loader of a dataset feed, for example `loader:ICE.ENDEX\|eod` |
| `dataset:DSID` | A dataset, for example `dataset:NGE.GAS.TTF` |
| `data:ID` | A curve or series, for example `data:NGE_GAS_TTF:MID` |
| `validation:ID` | The validation of a curve or series, for example `validation:NGE_GAS_TTF:MID` |

`expectedBy` is `cron` (the schedule), `learned` (learned start time), `feed` (smart loader start), `delivery` (dataset expected time), `late` (the late time of a dataset delivery from an earlier ondate, such as a monthly one) or `upstream` (what leads to it). Dataset items also have `lateAt` and `missingAt`, the late and missing times from the dataset's schedule. States are described in [How it works](/docs/extensions/operations-monitor/how-it-works#states).

---

## Where things are kept

| What | Where |
|-|-|
| What was learned | Collection `opsmonitor` in your environment's database: one document per node and link, and a `state` document (when it was learned, from how many days, what was read) |
| Which environments use it | `opsmonitor_tenants` in the platform's accounts database: when the Operations Monitor was last opened, until when changes are sent, and when it was last learned |

Learning again replaces the nodes and links, keeping the ones you have hidden or pinned.

---

## Realtime messages

The platform sends changes over SignalR (hub `odsl`) to the target `OnOpsMonitorChange`:

```json
{"changes": [{"kind": "dataset", "key": "NGE.GAS.THE", "node": "dataset:NGE.GAS.THE", "day": "2026-11-23",
  "state": "done", "status": "loaded", "at": 1795414920000}]}
```

| Field | What it holds |
|-|-|
| `kind`, `key`, `node` | What changed |
| `day` | The ondate, or the day of a run |
| `state`, `status` | The new state, and the platform's own status |
| `at` | When, in milliseconds |
| `run`, `start`, `end`, `trace`, `triggerTime` | For process runs |
| `count` | For validation: how many records were stored |
| `shared` | True for a shared dataset delivery |

There are two groups: one for your environment, and one for shared dataset deliveries, which only carries the dataset id, ondate and status.

---

## Process runs

The **Process runs** tab reads the platform's process executions directly (the `process-exec` service), so it works without the `opsmonitor` service:

| Call | What it does |
|-|-|
| `GET /process-exec/v1?_filter=...&_sort={"start":-1}&_skip=0&_limit=100&_project={"phases":0,"versionInfo":0,"links":0}` | One page of runs, newest first. The filter has `start` (`$gte` the start of the window) and, when chosen, `service` or `type`, `trigger`, `status` (`$in` the statuses of the group) and `name` (a case-insensitive match) |
| `GET /process-exec/v1?_aggregate=...` | The counts by status, trigger, service and type in the window, for the status boxes and the choices |
| `GET /process-exec/v1/{id}` | One run, with its phases, logs, warnings and links |

| Status group | Statuses |
|-|-|
| **Running** | running, start, started, retrying |
| **Triggered** | triggered, waiting, queued |
| **Failed** | failed, error, fatal |
| **Warning** | warning |
| **Success** | success, ok, complete, completed |
| **Rescheduled** | reschedule, rescheduled |

The buttons beside a process and a run use:

| Call | What it does |
|-|-|
| `GET /process/v1/{name}` | The process, for the edit panel and to find its inputs before running it |
| `GET /script/v1` and `GET /workflow/v1` (`_project={"_id":1}`) | The ids suggested for what a process runs |
| `POST /process/v1` | Saves the process (the whole process, without the platform's own fields such as `_version`) |
| `POST /process-exec/v1` | Runs the process now. Body: `{"_id": name, "name": name, "body": input}` |
| `GET /process-exec/v1?_filter={"name": name}` | The recent runs of the process |
| `GET /process/v1?_limit=-1&_project=...` | The **Processes** tab: every process, filtered and searched in the browser |
| `DELETE /process/v1/{name}` | Deletes a process (Processes tab, four at a time) |
| `GET /process-exec/v1?_aggregate=...` | The last run of each process in the last 7 days (`$match` start, `$sort`, `$group` by name with `$last`) |
| `GET /process/v1/{name}?_function=listAutomations` | The automations of a process, and those it can have (the Automations panel) |
| `POST /automation/v1`, `DELETE /automation/v1/{id}` | Saves and deletes an automation (the Automations panel) |
| `GET /crontab/v1?_limit=-1` | The scheduler's entries, for what is coming up. Their fire times are worked out in the browser with a copy of the Automations extension's cron engine, which follows the scheduler's rules |
| `GET /process/v1?_limit=-1&_project=...` | The processes' group, holiday calendar, description and whether they are enabled, for what is coming up |
| `POST /aichat` on the Fusion AI service | Analyses a run: one conversation per panel, category `operations` |

Live updates come from the platform's SignalR target `OnExecutionMessage`, which carries a run each time it is saved (with its phases and their logs, but not its warnings or links), and from the process changes in `OnOpsMonitorChange` (the `run` field). Runs from another data environment are ignored.

---

## What the extension contains

| Part | Id |
|-|-|
| Extension | `odsl.operations_monitor` |
| Menu item | **Monitor > Operations Monitor** |
| Feature and policy | `odsl.operations_monitor.manage`, policy `extension.odsl.operations_monitor` |
| Home page task | `odsl.operations_monitor.next-hour`, **See what is due in the next hour** |

The view takes these properties:

| Property | What it does |
|-|-|
| `TAB` | The tab to open with: `runs` (the default), `procs` (Processes), `timeline`, `next`, `problems` or `relations` |
| `WINDOW` | The timeline window: `today` (the default), `around`, `workday` or `yesterday` |
| `FOCUS` | How the timeline is grouped: `loaders` (the default) or `integrations` |
| `NODE` | A node to open on the timeline, for example `process:ETL_NGE_GAS`: the page then opens on the timeline |

---

## Access

The feature policy `extension.odsl.operations_monitor` lets everyone in the tenant open the Operations Monitor. It shows every process, dataset, curve, validation and integration in the environment by name and status (not the data itself). To limit who sees it, change the policy's members.

---

## Troubleshooting

| You see | Why, and what to do |
|-|-|
| *This platform does not have the Operations Monitor service yet* | The platform has not been updated for the extension yet: ask OpenDataDSL |
| Few links the first time | The platform has only learned from your definitions so far: the links from the history appear within 15 minutes, or select **Learn again now** on the Relationships tab |
| *Some records could not be read in time* | A read took more than 25 seconds and was left out, so parts of the timeline may be missing. Choose a shorter window, or ask OpenDataDSL to check the indexes of the collection named |
| **Learned** says some history could not be read in time | A read ran out of time while learning: what was learned before is kept. It is tried again every 15 minutes |
| An activity is missing | It has not run in the window and has no schedule or learned start time, or its kind is hidden by the kind buttons |
| A process run by hand has no expected time | It needs to have started at about the same time on at least 3 days |
| A chain is shorter than expected | The missing links have not been seen yet, or one is hidden. See [Relationships](/docs/extensions/operations-monitor/relationships) |
| A shared dataset shows as late although it loaded, or on a holiday | Its delivery status is read from the shared copy (common or public). Check that the dataset's monitoring record says where it comes from (its source) |
| A curve is linked to the wrong dataset | Hide the wrong link and pin the right one, if it is there |
| The live state says **Reloads every minute** | Realtime updates are not available for this page: the timeline is read again every minute instead |
| Some records could not be read | The message lists them: the rest of the timeline is still shown |
