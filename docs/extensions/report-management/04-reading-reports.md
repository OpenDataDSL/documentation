---
title: Reading reports
description: Read a stored report for any ondate as its page, its data or JSON, look at earlier versions, and build, delete or download reports
slug: /extensions/report-management/reading-reports
sidebar_position: 4
tags: [extension, report management, reports, stored reports, build]
---

# Reading reports

Choose a report in the list and its **Report** side opens on the right with the newest stored report.

![The Daily gas prices report for 24 November](/img/extensions/report-management/reports.png)

---

## The calendar

Above the report is a calendar of one month, so you can see at a glance which days are stored.

![The calendar of Daily gas prices for November](/img/extensions/report-management/calendar.png)

| Day | What it means |
|-|-|
| Blue | A report is stored for this ondate: select it to read it. The day you are reading is dark blue |
| Red | The report's schedule should have stored a report for this day, and none is stored. Select it to build it or run it |
| Grey | A weekend |
| Plain | Nothing stored, and none expected. Select it to build or run it |
| Faded | A day still to come |

The arrows go to the month before and after, and **Latest** goes back to the newest stored report. The header counts the stored and missing days of the month. Missing days are counted from the first stored report (or the day the configuration was last changed, when nothing is stored yet) to the latest expected run.

![A weekly report with two Mondays missing](/img/extensions/report-management/behind.png)

---

## Choosing the date and the view

| Control | What it does |
|-|-|
| Ondate list | Every stored ondate, newest first. The arrows on either side go to the report before and after |
| Date box | Any other date. A date with no stored report offers to build it (see below) |
| **Page** | The page the report's template makes, as people receive it |
| **Data** | The report's data as tables: each list of rows as a table, with the plain values above it |
| **JSON** | The stored report exactly as it is kept |
| Version list | Shown when the report for this ondate was saved more than once: choose an earlier version to see what it said then |
| Refresh, Build (hammer), Delete (bin), Download, New window | Read it again; build this date again; delete the stored report for this date; download the page (HTML), the data (CSV) or JSON; open the page in a new window to print or save as PDF |
| Fill the window | The report fills the whole window, to read a long page (the calendar and buttons step aside). Select it again, or press **Esc**, to go back |

![The data of the report as tables](/img/extensions/report-management/reports-data.png)

**Configuration** shows how the report is set up, and **Automations** opens its automations.

---

## Building a report

Use **Build...** above the report, the hammer next to the date, or **Build it** on a date that is not stored.

![Building Daily gas prices for a week](/img/extensions/report-management/build.png)

| Field | Notes |
|-|-|
| Ondate, To | One date, or a range. With **Weekdays only**, weekends are left out |
| Build again dates already stored | Without it, dates already stored are skipped |
| Range of data | Overrides the default range for this build |

How it runs depends on the report's storage:

| Storage | What Build does |
|-|-|
| Stored when it is built | Builds each date in turn and waits for it, at most 100 dates at a time. A progress bar shows each date, with **Stop** |
| Stored by its schedule, or by another application | Sends each date to be built in the background, at most 31 at a time. Refresh after a minute or two |
| Never stored | Cannot be stored. **Run it now** on a date shows the data without storing it |

Fixed reports have no Build unless they have an expression: their data is saved by a script, process or the API.

---

## Dynamic, insight and widget reports

- A **dynamic** report is built when you read an ondate that is not stored yet; today is always in the list.
- An **insight** or **widget** report is not stored and has no ondates. It runs as soon as you choose it, with the properties you used last for it. To run it with others, type them as JSON, for example `{"ID": "NGE.GAS.TTF:MID", "SOURCE": "private"}`, and press Enter. Their toolbar has no Run, Download or New window button.

---

## Deleting a stored report

Select the date, then the bin next to it. The stored report for that ondate is deleted with all its versions; the configuration stays, so it can be built again.

:::tip
In the Data Explorer, choose the **Reports** kind to find and read reports too, for people who only read them. Its **Manage** button opens the report here.
:::

---

## Next

[Schedules and automations](/docs/extensions/report-management/schedules-and-automations)
