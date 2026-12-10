---
title: Auditing reference
description: The fields of each log, how the filters and following work, permissions, the extension contents and troubleshooting
slug: /extensions/auditing/reference
sidebar_position: 4
tags: [extension, auditing, reference, audit, logs]
---

# Auditing reference

---

## The fields of each log

Use these names in **More conditions** on the Logs tab, for example `{"status": "failed", "target": "odsl.email"}`. Times are filtered with UTC text such as `"2026-11-12T08:00:00"`, which the platform turns into a date.

| Log | Read from | Ordered by | Main fields |
|-|-|-|-|
| Process runs | `process-exec/v1` (`service` not Integration) | `start` | `_id` (shown as **Execution id**, with a copy button), `name`, `service`, `status`, `trigger`, `reason`, `start`, `end`, `message`, `runAs`, `job` (the Azure Batch job it ran on, shown as **Batch job**), `stage`, `environment`, `phases` (`name`, `status`, `log`), `trace` |
| Integration runs | `process-exec/v1` (`service` Integration) | `start` | The same as Process runs: the runs of the Integration extension's group processes (`INTEGRATION_<GROUP>` and the corrections, confirmations and cutoff processes) |
| Schedules fired | `crontablog/v1` | `timestamp` | `name`, `trigger` (when it was due), `timestamp` (when it fired), `event`, `invocationId`; for scheduled automations also `queue`, `messageId`, `sent` (`sent` or `failed`), `sentAt`, `error` |
| Script runs | `scriptlog/v1` | `timestamp` | `script`, `function`, `region`, `scriptType`, `status`, `message`, `trigger`, `log`, `invocationId`, `rootInvocationId` |
| Automations | `automationlog/v1` | `timestamp` | `automation`, `target`, `service`, `source`, `key`, `action`, `ondate`, `status`, `message`, `method`, `reason`, `invocationId`, `rootInvocationId`, `trace`, `steps` (each `step`, `status`, `at`, `ms`, `detail`) |
| Queue messages | `queuelog/v1` | `timestamp` | `queue`, `subject`, `contentType`, `contentId`, `status` (`success` or `fail` for a message sent; `received` or `skipped` for one received, which also has `direction` `received`), `statusMessage`, `origin`, `reason`, `size`, `invocationId`, `messageId`, `trace` |
| Changes | `audit/v1/private` | `timestamp` | `service`, `source`, `key`, `action`, `status` (HTTP status, 400 or more when refused), `user`, `description`, `changes` (`kind`, `path`, `lhs`, `rhs`), `logs` (the stack trace of a refused change), `invocationId`. Events saved together have one record per event list and action: `key` is the event list (`OBJECT:LIST`), `description` says how many events (and changes) and `changes` holds the first 25 changes, each path starting with its event id |
| Dataset events | `datasetlog/v1/private` | `timestamp` | `dsid`, `feedid`, `ondate`, `source` (where the dataset lives), `event` (`delivery`, `complete`, `late`, `missing`, `holiday`, `marked_complete`, `marked_waiting`, `quality`, `critical`, `correction`), `level` (`info`, `warning`, `severe`), `status` (the delivery status after it), `previous`, `message`, `tenors` (new tenors in a delivery), `user`, `origin`, `invocationId`, `trace`, `execution` (the process run that delivered), `details`, `shared` (copied from a common or public dataset) |
| Alerts | `alert/v1/private` | `created.at` | `title`, `message`, `status`, `severity`, `agent`, `category`, `issue`, `key`, `subject` (`service`, `id`, `ondate`), `created`, `closed`, `timeline`, `root`, `trace`, `traces` |
| Fusion AI runs | `airun/v1` | `_created` | `playbook`, `task`, `name`, `user`, `status`, `mode`, `trigger`, `current`, `steps`, `tokens`, `error` |
| API requests | `metric/v1` | `timestamp` | `method`, `service`, `key`, `action`, `httpstatus`, `duration` (ms), `responseSize`, `application`, `user`, `dsid`, `invocationId` |

---

## How the filters work

| Filter | Logs and fields |
|-|-|
| **Time window** | The log's ordering field above |
| **Item** | Matches the start of: Process runs and Integration runs `name`; Schedules `name`; Script runs `script`; Automations `key`, `automation` or `target`; Queue messages `contentId`, `subject` or `queue`; Changes `key`; Dataset events `dsid`; Alerts `subject.id` or `key`; Fusion AI runs `playbook`, `task` or `name`; API requests `key` or `dsid` |
| **User** | Changes `user`, Process runs and Integration runs `runAs`, Dataset events `user` (deliveries marked by hand), Alerts `created.by`, Fusion AI runs `user`, API requests `user`. Any part, any case |
| **Service** | Changes `service`, API requests `service`, Automations `service` (the service of the item that triggered it), Alerts `subject.service`. The whole name, one or several separated by commas |
| **Problems only** | Process runs, Integration runs, Script runs, Automations and Fusion AI runs with a failed, error, warning or stopped status; Queue messages `fail`; Changes with status 400 or more; Dataset events with level `warning` (late, partial, values corrected, check warnings) or `severe` (missing, failed checks); every Alert; API requests with status 400 or more; Schedules fired whose run message could not be sent |

---

## How a run is linked

| From | To | Through |
|-|-|-|
| Schedule fired | Process run | The fire id is the run's execution id |
| Process run | Script runs, automations | Their `rootInvocationId` is the run's execution id |
| Process run | Changes saved in the run | Their `invocationId` |
| Process run | Automations, queue messages, alerts | The run's `trace`, carried by everything it sets off |
| Automation | Queue messages it sent | Its `invocationId` and `trace` |
| Process run | Dataset events of the data it loaded | Their `execution` is the run's execution id, and they carry its `trace` |
| Schedule fired (scheduled automation) | The run message received, the automation | The queue entry's `messageId` and `trace`, and the automation's `rootInvocationId`, are the fire id; the queue entry's `invocationId` is the automation's |

---

## The events of a save

A save of events (from a loader, a script or the API) writes one **Changes** record for each event list: one for the events it created and one for those it updated. Open the record and select **Show the events** to see them.

Every event keeps the invocation id of the save that last wrote it, so the viewer finds them from the record:

| Where | What it shows |
|-|-|
| `event` | Events not changed since the save, marked **current** |
| `event_archive` | Events changed since, as the save wrote them, marked **changed since** |

It looks in your own events and in common and public ones, and only shows the events you can read. Select an event to see all of it; the list shows 50 at a time. An event deleted since is not shown. Older records (one per event) show their one event.

The viewer reads `GET event/v1/all/{key}?_function=saved&invocationId={id}&_skip=0&_limit=50`, where the key is the event list (or one event's id). The platform indexes `event` and `event_archive` on `event` and `_invocationId` the first time it is used, and when you check the log indexes (see [Indexes](#indexes)).

## Permissions

Every log is read through the normal platform services with your own access, so you see the same records you could read through the API. Process runs, schedules, Fusion AI runs and API requests are limited to your company. Alerts are read from your private data: shared alerts are not included; use the **Alerts** extension for shared alerts.

The menu item and the two tabs are features of the feature policy `extension.odsl.auditing`, which gives them to everyone when installed.

---

## Extension contents

| Kind | Id |
|-|-|
| Extension | `odsl.auditing` |
| Feature policy | `extension.odsl.auditing` (features `odsl.auditing.manage`, `odsl.auditing.master_data`, `odsl.auditing.data`) |
| Menu view | **Monitor > Auditing** |
| Tabs | **Auditing** on the **Data** and **Master Data** screens |
| Home page tasks | `odsl.auditing.problems`, `odsl.auditing.follow`, `odsl.auditing.changes` |

The menu view takes these properties, for links and Home page tasks:

| Property | Example | What it does |
|-|-|-|
| `TAB` | `timeline` | Opens `overview`, `timeline`, `logs` or `follow` |
| `WINDOW` | `24h` | `1h`, `6h`, `24h`, `3d`, `7d` or `30d` |
| `ITEM` | `ICE.ENDEX.TTF` | Fills in **Item** |
| `USER` | `tom.clarke` | Fills in **User** |
| `SERVICE` | `object,curve` | Fills in **Service** |
| `PROBLEMS` | `true` | Ticks **Problems only** |
| `LOGS` | `process-exec,automationlog` | The logs shown |
| `LOG` | `audit` | The log on the Logs tab |
| `TRACE` | an id | Opens **Follow a run** and follows it |

---

## Indexes

The logs grow quickly, so the platform keeps indexes on the fields Auditing filters, sorts and follows by: each log's time field, its item fields, status, user, service and correlation ids (`invocationId`, `rootInvocationId`, `trace`, `traces`, `messageId`). It creates them the first time a log is read, in the background, so the first searches on a big log can be slower while they are built.

To make sure of them now, select **Check the log indexes** at the bottom of the **Overview**. It lists each log collection with the indexes made and any that could not be. Your company's own logs are checked for you; the shared logs (API requests, schedules, Fusion AI runs, shared dataset deliveries and alerts) are looked after by OpenDataDSL.

The same check through the API:

```
GET https://api.opendatadsl.com/api/audit/v1/private?_function=ensureIndexes&force=true
```

---

## Troubleshooting

| You see | Why, and what to do |
|-|-|
| A log chip with a warning sign | That log could not be read. Hover the sign, or read the status line, for the platform's reason (often a missing permission) |
| **n/a** on a log chip | The log cannot answer the filters: it records no user, or no failures for **Problems only** |
| **many** instead of a count | The platform did not count the matches. Narrow the window |
| **Follow a run** finds nothing | Check the id, and that the portal is on the data environment the run was in |
| The first search on a log is slow | Its indexes are being built. Wait a minute and search again, or select **Check the log indexes** on the Overview |
| Problems over time is not shown | The platform refused the aggregation; the reason is shown. The rest of the overview still works |
