---
title: Reference
description: Where report configurations and stored reports are kept, the platform calls the extension makes, its contents and good to know
slug: /extensions/report-management/reference
sidebar_position: 6
tags: [extension, report management, reports, reference]
---

# Reference

---

## Where things are kept

| What | Service | Source | Id |
|-|-|-|-|
| Report configuration | `reportconfig` | private or public | The report id, for example `NGE_DAILY_GAS_PRICES` (public ids start with `#`). A report kept on a master data record is a property of the record: `RECORD:KEY`, for example `NGE_AREA:MONTHLY_PNL` |
| Stored ondates of a report | `report` | where its storage says | The report id |
| A stored report | `report` | where its storage says | `ID:ONDATE`, for example `NGE_DAILY_GAS_PRICES:2026-11-24`; earlier versions `ID:ONDATE/2` |
| Your view settings (tour, automations panel, insight properties) | `setting` | private | The setting named `Report Management` |

---

## Configuration fields

| Field | Type | What it is |
|-|-|-|
| `_id` | text | The report id |
| `name`, `description` | text | |
| `reportType` | text | `Default`, `Fixed`, `Dynamic`, `Insight`, `Widget` (and `Composition`, `CompositionTemplate` from Composer) |
| `category`, `subCategory`, `tags` | text, list | |
| `script`, `expression` | text | The ODSL script and the call that makes the data |
| `template` | text | The Mustache script that makes the page |
| `defaultRange` | text | `last(n)`, `from(date)`, `between(date, date)`, `within(date)` |
| `currency`, `units`, `timezone` | text | Read as `#REPORT.currency` and so on |
| `cron`, `enabled` | text, boolean | The schedule and whether it is on |
| `cacheOptions` | object | `type` (`OnDemand`, `Never`, `OnSchedule`, `External`) and `store` (`private`, or `public` for OpenDataDSL only: Report Management saves `private` for every other tenant) |
| `mergeUpdates`, `mergeKeys` | boolean, list | Fixed reports: merge each save into the ondate's report |
| `hideList`, `hideExcel` | boolean | Hidden from report lists and the Excel Add-in |
| `properties` | object | Settings read as `#REPORT.properties` |

---

## Platform calls

| Call | Used for |
|-|-|
| `GET reportconfig/v1/private` and `.../public` | The configurations |
| `GET report/v1/SOURCE?_filter={"hideList":false}` | The reports kept on master data records (name, description and category), whose configurations are then read with `GET reportconfig/v1/SOURCE/RECORD:KEY` |
| `POST reportconfig/v1/private` | Save (with `_type: VarReportConfiguration`) |
| `DELETE reportconfig/v1/private/ID` | Delete a configuration |
| `GET report/v1/SOURCE/ID` | The stored ondates |
| `GET report/v1/SOURCE/ID:ONDATE` | A stored report; with `Accept: text/html`, its page; `/*` its versions |
| `GET report/v1/SOURCE/ID:ONDATE?_run=true` | Build and wait |
| `PUT report/v1/private/ID:ONDATE` | Build in the background |
| `DELETE report/v1/SOURCE/ID:ONDATE` | Delete a stored report |
| `POST report/v1?_test=true&_ondate=DATE` | The editor's test run |

---

## Extension contents

| Part | Id |
|-|-|
| Extension | `odsl.report_manager` |
| View | **Report Management** in the **Reports** menu (feature `odsl.report_manager.manage`) |
| Scripts | `odsl-extensions\extensions\report_manager\odsl.report_manager.manage` and `...\odsl.report_manager.common` |
| Feature policy | `extension.odsl.report_manager` (everyone) |
| Home page tasks | `odsl.report_manager.manage` (Set up and schedule your reports), `odsl.report_manager.read` (Read your reports) |

What you can do with a report still depends on your security policies on the `reportconfig` and `report` services: a refused change shows the platform's reason.

---

## Good to know

| Situation | What to know |
|-|-|
| A report kept on a master data record | Its configuration lives on the record. It is listed and can be edited here; delete it with the record or in the app that made it (for example Composer). The record's **Reports** tab in the Data Explorer shows it too |
| A daily report did not arrive | Check **Schedule off** and the report's details: is the schedule on, is it stored, did the last build store a report for the day? |
| An ondate is missing from the list | Nothing was stored for it: build it, or for a fixed report check the script or process that saves it |
| Deleting a configuration | Its stored reports stay unless you tick **Also delete the stored reports** |
