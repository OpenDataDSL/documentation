---
title: Finding reports
description: Find a report in one list with views, categories and types, star your favourites, see which reports are behind schedule, copy and delete them
slug: /extensions/report-management/configurations
sidebar_position: 2
tags: [extension, report management, reports, configurations, favourites, schedules]
---

# Finding reports

Report Management is one screen in three panes. On the left, views and filters; in the middle, one list of every report; on the right, the report you chose.

![Report Management with Daily gas prices open](/img/extensions/report-management/overview.png)

---

## One list

Every report is in one list, whatever its category: you never have to open a category to find it. Type part of a name, id, category, description, script or template in the box at the top, for example `gas`. Every word must match. Press **Enter** to open the first report, or **Esc** to clear the box.

![The list of reports](/img/extensions/report-management/list.png)

Each row shows:

| Part | What it shows |
|-|-|
| Dot | **Green**: up to date with its schedule. **Light green**: scheduled, with a schedule the screen cannot check. **Red**: behind schedule, its latest expected run is not stored. **Amber**: schedule off. **Grey**: not scheduled (an empty circle when nothing is stored). **Blue**: an insight or widget report, which runs when it is opened |
| Name | With **hidden** for reports hidden from the Reports list, **public** when you list both, and a box for a report kept on a master data record |
| Id | With a copy button. A report kept on a master data record has an id such as `NGE_AREA:MONTHLY_PNL` (the record, a colon, then the report) |
| Type, category, schedule | The schedule in words, with **Off:** in front when it is turned off |
| Date on the right | The latest stored report: **Today**, **Yesterday**, a day such as **Mon 23 Nov**, or **Never** |
| Pin | Adds the report to **Pinned reports** in the portal's sidebar (under Reports), or takes it out. Not offered for composition templates |
| Star | Adds the report to your favourites, or takes it out |

Sort the list by **Last stored** (newest first, the default), **Name**, **Category** or **Last changed**. The screen remembers the sort and the source for next time.

---

## Views and filters

![The views, categories and types](/img/extensions/report-management/views.png)

| Control | What it does |
|-|-|
| **New report**, **Create with Fusion AI** | Open the editor on a new report, or describe the report and let Fusion AI propose it |
| **Private** / **Public** / **Both** | Your own reports, the public ones (ids start with `#`), or both together |
| **All reports** | Every report of the source |
| **Favourites** | The reports you starred. Favourites are kept with your settings, so they follow you to other browsers |
| **Recently opened** | The last 15 reports you opened, the latest first |
| **Pinned to the sidebar** | The reports in **Pinned reports** in the portal's sidebar, in the order they were pinned |
| **Scheduled** | Reports with a schedule that is on |
| **Schedule off** | Reports with a schedule that is turned off. They do not run: check this first when a daily report did not arrive |
| **Behind schedule** | Scheduled reports whose latest expected run is not stored, counted in red. The run is expected an hour after its time, to give it time to build |
| **On master data** | Reports kept on master data records, such as the compositions Composer keeps on an analytics area |
| Categories, Types | Tick one or more to narrow the list. They never split it: with nothing ticked you see every category and type. **Clear** unticks them. Each shows how many reports it holds in the view |
| **Show hidden and Composer** | Also lists reports hidden from the Reports list (for example run histories) and Composer compositions and templates |

Each view shows how many reports it holds. With no report open, the right pane shows the same numbers as tiles, and your recently opened reports.

:::note
Behind schedule works out the expected run from the schedule, in its timezone (`EU1` is UK time, `EU2` Central European time). It understands schedules that run at a set time on chosen days of the week, or on a day of the month, such as `0 8 * * MON-FRI * EU1` or `0 8 1 * * * EU1`. Other schedules are shown as scheduled, without a check.
:::

---

## Pinning reports to the sidebar

Pin a report (the pin in its row, or **Pin** next to its name) to add it to **Pinned reports** in the Reports group of the portal's sidebar, the same list the portal's own report screens pin to. Selecting it there opens the report in the portal's report viewer. **Pinned** (or the filled pin) takes it out again.

The sidebar keeps up to 10 pinned reports: pinning one more unpins the oldest, and the message says which. Pins are kept with your user settings, so they follow you to other browsers.

:::note
The portal reads your pinned reports when it opens, so the sidebar shows a pin or unpin made here after you refresh the browser. Refresh before pinning or unpinning anything in the portal's own report screens, or the portal saves the list it opened with and the change made here is lost.
:::

## A report

Select a report in the list to open it on the right. Its header shows the star, its name, type and source, its id (with a copy button), its category, schedule and storage, and its description. **Report** shows its stored reports (see [Reading reports](/docs/extensions/report-management/reading-reports)); **Configuration** shows how it is set up.

![The configuration of Daily gas prices](/img/extensions/report-management/details.png)

| Part | What it shows |
|-|-|
| Buttons | **Edit**; **Fusion AI** (improve it with Fusion AI, see [Creating and editing](/docs/extensions/report-management/creating-and-editing#fusion-ai)); **Copy** (or **Copy to private** for a public report); **Build...**; **Automations**; the braces show the whole configuration as JSON, ready to copy; the box opens the master data record a report is kept on in the Data Explorer; the bin deletes it |
| How it is built | Script, expression, template, default range, currency and units, category and tags, and the names of its properties |
| Schedule and storage | The schedule in words and as a cron, on or off; the latest stored report, and how far behind it is; when a built report is stored; how updates are merged for fixed reports; whether it is hidden |
| Changed | When it was last saved, by whom, and its version |

:::note
Public reports are read only. Copy one to private to change it or give it your own schedule. A report kept on a master data record can be edited and scheduled here (saving changes it on the record), but not deleted: it goes with the record, or with the app that made it. Composer compositions are changed in Composer.
:::

---

## Copying a report

1. Open the report, then **Copy** (or **Copy to private**).
2. Give the new report an id, for example `NGE_DAILY_POWER_PRICES`, and a name.
3. The copy opens in the editor with its schedule off. Change what you need and select **Save**. Nothing is saved before that.

---

## Turning schedules on and off

Select **Select** above the list. Each row gets a box: tick the reports (or select a row), or **All** for every report shown, then **On** or **Off**. Only private reports with a schedule are changed, those kept on records included; the others are left as they are. A confirmation lists the reports first. **Done** leaves select mode.

---

## Deleting reports

Open a report and select the bin, or select several in select mode and select the bin above the list.

![Deleting the Daily gas prices report](/img/extensions/report-management/delete.png)

Tick **Also delete the stored reports** to remove every stored ondate first. Left unticked, the stored reports stay and can still be read through the API.

:::caution
Deleting a configuration stops its schedule, and automations on it no longer run. It cannot be undone: copy it first if you may want it back.
:::

---

## Next

[Creating and editing](/docs/extensions/report-management/creating-and-editing)
