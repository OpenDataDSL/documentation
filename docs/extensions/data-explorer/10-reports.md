---
title: Reports
description: Find the reports your organisation has set up with the Reports kind, read them for any date as their page or their data, and see the reports a master data record holds
slug: /extensions/data-explorer/reports
sidebar_position: 5.7
tags: [extension, data explorer, reports, stored reports]
---

# Reports

Reports are one of the kinds in **Explore**: the morning price sheet, end of day positions, a weekly summary or a composition kept on an analytics area, read for whichever date it was stored. Reports are set up, scheduled and built in [Report Management](/docs/extensions/report-management/overview); here you read them.

![The Reports kind with the reports of Northgate Energy](/img/extensions/data-explorer/reports-list.png)

---

## Finding a report

Select **Reports** under **Kind**. Reports are listed on their own: choosing another kind leaves them, and choosing Reports leaves the other kinds.

| Control | What it does |
|-|-|
| **Private** / **Public** | Your own reports, or the public ones |
| Search, Id contains | The platform search, as for data (words, `#tag`, `field=value` on the master data); part of the report id |
| **Report category** | Only the reports of one category, for example `Gas`. It shows in **Narrowed by** like the other conditions |
| Master data filters | Only the reports kept on the master data records that match, for example **Type** `analytics_area` for the compositions on your analytics areas |

The results show each report's kind (report, fixed, dynamic, insight, composition), its category, the master data record it is kept on, if any, and its description. The data properties (currency, units, calendar) do not apply to reports, so they are hidden while Reports is the kind. The list shows the reports that have stored dates. Insight and widget reports, which are never stored, are run from where they belong: an item's **Insights** tab, or Report Management.

---

## Reading a report

Select a report to open it. The **Report** tab shows the newest stored report, and **Configuration** shows how it is set up.

![The Daily gas prices report for 24 November](/img/extensions/data-explorer/reports.png)

| Control | What it does |
|-|-|
| Ondate list and arrows | The stored ondates, newest first, and the report before and after |
| Date box | Any other date. A dynamic report is built when you read a date that is not stored yet |
| **Page** / **Data** | The page the report's template makes, or its data as tables. Your choice is remembered |
| Refresh, **Download**, new window | Read it again; download the page (HTML) or the data (CSV); open the page in a new window to print or save as PDF |
| Fill the window | The report fills the whole window; select it again or press **Esc** to go back |
| **Open its master data** | For a report kept on a record: opens the record |
| **Manage** | When Report Management is installed: opens the report there, to change it, build it or see its schedule |

Insight and widget reports have no ondates: they run as soon as you open them.

---

## Reports on master data

Some reports are kept on a master data record, such as the compositions Composer keeps on an analytics area. A record that holds reports has a **Reports** tab with a card for each: select one to open it.

![The Reports tab of the record NGE_AREA](/img/extensions/data-explorer/record-reports.png)
