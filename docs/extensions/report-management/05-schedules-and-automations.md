---
title: Schedules and automations
description: Build reports on a schedule, turn schedules on and off, and send reports on when they are built
slug: /extensions/report-management/schedules-and-automations
sidebar_position: 5
tags: [extension, report management, reports, schedule, cron, automations]
---

# Schedules and automations

---

## Schedules

A report runs on its own when it has a schedule (a cron) and **Build it on its schedule** is ticked. Set both in the editor's **Schedule** section. The common schedules are:

| Schedule | Cron |
|-|-|
| Weekdays at 08:00 UK time | `0 8 * * MON-FRI * EU1` |
| Weekdays at 18:00 UK time | `0 18 * * MON-FRI * EU1` |
| Weekdays at 19:30 UK time | `30 19 * * MON-FRI * EU1` |
| Weekdays at 07:00 Central European time | `0 7 * * MON-FRI * EU2` |
| Every day at 06:00 UTC | `0 6 * * * * UTC` |
| Mondays at 08:00 UK time | `0 8 * * MON * EU1` |
| The first of each month at 08:00 UK time | `0 8 1 * * * EU1` |

The parts are minute, hour, day of month, month, day of week, year and timezone. See [cron](/docs/kb/cron) for everything a cron can say.

To stop a report for a while without losing its schedule, untick **Build it on its schedule**, or tick several reports in the list and select **Schedule off**. The **Scheduled but off** schedule filter lists the reports in that state.

:::note
A scheduled report that is never stored is built for nothing: the editor warns about it.
:::

---

## Automations

Select **Automations** on a report, on either its **Report** or **Configuration** side, to open the same automations panel as the portal, for this report. For example, Priya adds **Email a report** so the daily gas prices are emailed to the gas desk each time a report is built.

![The automations of Daily gas prices](/img/extensions/report-management/automations.png)

Cards in use show a coloured edge: green when they are on and complete, amber when a setting is missing, grey when they are off. **Configure...** sets the automation's parameters and **Enabled**; **x** deletes one. Automations on a report run when a report is stored for an ondate (update) and when a build succeeds or fails. See [automations](/docs/topics/automations/basics) for what they can do.

---

## Next

[Reference](/docs/extensions/report-management/reference)
