---
title: What is Report Management?
description: An introduction to the Report Management extension, one place to set up, schedule and read your reports
slug: /extensions/report-management/overview
sidebar_position: 1
tags: [extension, report management, reports, reporting, schedules, templates]
---

# What is Report Management?

Reports turn your data into something people read every day: the morning gas price sheet, the end of day power positions, a weekly market summary, a check of which curves are missing tenors. Each report has a configuration that says how it is built, which template makes its page, when it runs and where it is kept, and every run stores a report for an ondate. As the number of reports grows, the questions grow too:

- Which reports do we have, and which of them run on a schedule?
- Why did the daily report not arrive this morning: is its schedule turned off?
- What did the report say last Thursday, and was it changed after it was first built?
- Can I try a change to a report before anyone sees it?
- Can we build the missing days of last week again?

**Report Management** answers these in one screen. Throughout these pages we follow Northgate Energy, a fictional gas and power trader. Its analyst Priya Shah looks after the `NGE_DAILY_GAS_PRICES` report, which builds the settlement prices for TTF, NBP, THE and PEG every weekday at 08:00 UK time.

![Report Management with the Daily gas prices report selected](/img/extensions/report-management/overview.png)

---

## Key ideas

| Idea | What it means |
|-|-|
| Report configuration | The definition of a report: its id, name, type, script and expression, template, schedule, storage and properties. Kept in the report configuration service, in private (yours) or public, or on a master data record (for example `NGE_AREA:MONTHLY_PNL`) |
| Stored report | What one run made for one ondate: the data, the ondate and the range of data it used. A report configuration can have a stored report for every ondate |
| Ondate | The date a report is for, for example `2026-11-24` |
| Type | How the report gets its data. **Default**: built by its expression. **Fixed**: its data is saved by a script, process or the API. **Dynamic**: built when someone reads an ondate. **Insight** and **Widget**: a page made each time it is run, never stored |
| Template | The Mustache script that turns the data into a page |
| Schedule | A cron that builds the report, for example `0 8 * * MON-FRI * EU1`, with a switch to turn it on and off |
| Storage | When a built report is kept: when it is built (the default), never, by its schedule only, or by another application |

---

## What you get

| Screen | What it is for |
|-|-|
| Left pane | **New report**; private, public or both; views (All reports, Favourites, Recently opened, Scheduled, Schedule off, Behind schedule, On master data) with how many each holds; categories and types to narrow the list |
| Middle pane | One list of every report, those kept on master data records included: whether it is up to date with its schedule, its name, id, type, category, schedule and latest stored date. Find one by typing; select several to turn schedules on or off, or delete them |
| Right pane, **Report** | A month calendar of the stored reports (and the days its schedule missed); the report for an ondate as its page, its data as tables or JSON; earlier versions; build, delete, download or open it in a new window |
| Right pane, **Configuration** | How the report is built, its schedule and storage. Edit, copy, build, automations, JSON and delete |
| Editor | The fields of a configuration in sections, its script and template in a code editor, Fusion AI to create or improve the report, and a test run that saves nothing |
| Home page tasks | **Set up and schedule your reports** and **Read your reports** |

The extension adds **Report Management** to the **Reports** menu. In the Data Explorer, the **Reports** kind lists the reports to read, and its **Manage** button opens a report here.

---

## Where next

- [Finding reports](/docs/extensions/report-management/configurations): the views, the list, copying and deleting
- [Creating and editing](/docs/extensions/report-management/creating-and-editing): make a new report and test it
- [Reading reports](/docs/extensions/report-management/reading-reports): the stored reports, versions and building
- [Schedules and automations](/docs/extensions/report-management/schedules-and-automations): run reports on time and send them on
- [Reference](/docs/extensions/report-management/reference): where things are kept, the platform calls and good to know
