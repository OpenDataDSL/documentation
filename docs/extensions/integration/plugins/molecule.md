---
title: The Molecule plug-in
description: Sends curves and timeseries to the Molecule ETRM marks API as marks, one per contract or per quarter hour, including clock changes
slug: /extensions/integration/plugins/molecule
sidebar_position: 1
catalog_title: Molecule ETRM
catalog_image: /img/extensions/integration/molecule-card.png
plugin_id: odsl.molecule
plugin_sends: [Curves, Timeseries]
tags: [extension, integration, molecule, etrm, quarter hours, plug-in]
---

# The Molecule plug-in

The Molecule ETRM Integration extension (`odsl.molecule`) is a plug-in for the Molecule ETRM. It sends curves and timeseries to the Molecule marks API as marks: one value per contract, or per quarter hour.

---

## What it needs

Once installed, add a system that sends with it: select **New system** and choose **Molecule** under **Sends with**. The plug-in's codes, settings and secrets are listed on the system's **System setup** tab. Each system on the plug-in has its own secrets, groups and daily report, and its own codes when you choose them (see [The codes a system sends with](/docs/extensions/integration/how-it-works#the-codes-a-system-sends-with)).

![The System setup tab of a system on Molecule with its identities, group settings, data properties and secrets](/img/extensions/integration/plugin.png)

| Kind | Name | What it is |
|-|-|-|
| Identity, required | `molecule` | The Molecule product the marks are sent to, such as `M.TTF.F`. |
| Identity | `molecule_curve_source` | The Molecule mark level (curve source) for this curve or timeseries: see [Mark levels](#mark-levels). |
| Group setting | **Send to Molecule** | Untick for a dry run: the marks are built and checked, nothing is sent. Each item shows as skipped with the number of marks it would have sent, and **Preview** on the daily report shows the payload with its first 24 marks (each send of [blended curves](#blended-curves) in turn). |
| Group setting | **Use the Molecule test environment** | Sends to the Molecule test environment instead of production. |
| Group setting | **Default mark level** | The mark level for items with no `molecule_curve_source`; `vendor` unless you change it. |
| Group setting | **Mark level of corrections** | The mark level of [corrections](/docs/extensions/integration/corrections), for every item. Left empty, corrections go with the item's usual mark level. |
| Group setting | **Timezone** | The clock quarter hours are counted in, for timeseries with no `molecule_timezone`, and for the months of [blended curves](#blended-curves). Curves' own contracts use the curve's timezone. |
| Group setting | **Month to send (timeseries)** | Which month of a monthly timeseries to send, counted from the month of the date sent: `0` the same month, `1` the month after. |
| Group setting | **As-of shift (days)** | Days added to the date sent for the Molecule as-of date. |
| Transformation | **Standard marks** (`export`) | The default: one mark per contract, as below. |
| Transformation | **Blended curves** (`exportBlendedCurves`) | Curves as intraday contracts plus months as quarter hours, with the parameters **Months** (`count`, 12) and **Skip** (`skip`, 0). See [Blended curves](#blended-curves). |
| Transformation | **Timeseries as the day's quarter hours** (`exportDayQuarterHours`) | Timeseries: the value for the ondate, or for its month, as the quarter hours of the ondate. See [The day's quarter hours](#the-days-quarter-hours). |
| Data property | `molecule_timezone` | The timezone of this item's quarter hours, instead of the group's. |
| Data property | `molecule_mode` | For a timeseries: `quarterhours` (the default) or `values`. |
| Secret, kept in `molecule_user` | **Molecule user** | The email address of the Molecule API user, sent as `x-email`. |
| Secret, kept in `molecule_production` | **Production API key** | The API key for Molecule production. |
| Secret, kept in `molecule_apikey` | **Test API key** | The API key for the Molecule test environment, used when a group has **Use the Molecule test environment** ticked. |

For a timeseries, the timezone used is its `molecule_timezone`, else the group's **Timezone**, else the timeseries' own timezone, else UTC. Northgate gives its German capture prices `Europe/Berlin` and its Dutch ones `Europe/Amsterdam`.

For a curve, the timezone used is its `molecule_timezone`, else the curve's own timezone, else the group's **Timezone**, else UTC, as the earlier Molecule export did. A curve's sub-daily contracts start at fixed times in its own timezone: a GB day-ahead curve held in CET starts each day at 23:00 UK time, so counting it in `Europe/London` would put the first hour on the day before. The run log says which timezone each item used and where it came from, for example `timezone Europe/Paris (from the curve; the group's Europe/London is not used for curves)`. The months of [blended curves](#blended-curves) are the exception: they are counted in the group's **Timezone** when the curve has no `molecule_timezone`.

The plug-in signs in to Molecule with the user and the production API key, or the test API key for the test environment. Set their values in the **Secrets** part of the system's **System setup** tab (see [Getting started](/docs/extensions/integration/getting-started#2-set-the-secrets)). A group can use another Molecule account by naming its own secret records on its **Settings** tab. A run that has to send stops with, for example, `Set the secret molecule_production (Molecule production API key) on the System setup tab of the Integrations screen` when one it needs is not set; a dry run does not need them.

The Molecule plug-in sends curves and timeseries. [Options](/docs/extensions/integration/plugins/generic-content#options-and-traded-options) in a group set up for Molecule are not sent: they fail with `Molecule does not take options: it takes curves and timeseries`.

---

## Mark levels

Molecule keeps marks at a **mark level**, its `mark_level`, which Northgate sets from the curve source. It is one of `user`, `vendor`, `prelim`, `prelim_copy`, `user_estimate` and `copy`, chosen from a list wherever it is set:

![The Molecule settings of a group: vendor as the default mark level and user as the mark level of corrections](/img/extensions/integration/molecule-mark-levels.png)

The mark level of an item is, in this order:

1. for a [correction](/docs/extensions/integration/corrections), the group's **Mark level of corrections**, when it is set;
2. the item's `molecule_curve_source` identity, set on the group's **Items** tab;
3. the group's **Default mark level**;
4. `vendor`.

---

## How curves are sent

Each contract of the curve for the date that has a value becomes one mark, dated by the contract's start. Contracts with sub-daily tenors (quarter hours `QH`, half hours `HH` and hours `H`) are dated by their day in the timezone and given an interval ending: the end of the period on that day's clock, `0015`, `0030` ... `2400` for quarter hours. A day the curve covers only partly keeps its clock times: a curve in UTC whose first half hour is 23:00 to 23:30 sends it as `2330` on that day, and the next as `2400`. On the days the clocks change, the periods are counted on through the day, so a day of quarter hours ends at `2300` or `2500`.

---

## Blended curves

Choose a group's **Transformation** on its **Settings** tab. **Standard marks** sends curves as above. **Blended curves** sends the same marks as the export group function `exportBlendedCurves(count, skip)` of the older `molecule-export-curves` script, for curves that Molecule takes as quarter hours, half hours or hours:

1. The curve's intraday contracts (quarter hours, half hours, hours) are sent first, as they are, as marks like the standard ones. A first day in half hours is sent as 48 half hours. A curve without any fails with `No Intraday contracts found`, and its months are not sent.
2. Then each monthly contract, from the one after **Skip** up to **Months**, is sent as **Months as** says, for every day of its month, every one with the month's value: **quarter hours** (the default, 96 a day, interval endings `0015` to `2400`), **half hours** (48 a day, `0030` to `2400`) or **hours** (24 a day, `0100` to `2400`). On the days the clocks change a day has one hour less or more (92 or 100 quarter hours, 46 or 50 half hours, 23 or 25 hours), as in [How timeseries are sent](#how-timeseries-are-sent). The months are counted in the market's timezone: the curve's `molecule_timezone`, else the group's **Timezone**, else the curve's own timezone. Set one of the first two for a curve kept in UTC, which has no clock changes, or Molecule refuses the day the clocks change (`Invalid hour, it must be in the range of 01..24`). The intraday contracts are dated in the curve's own timezone. Each month is its own send. With **Months** `12` and **Skip** `0` that is M01 to M12; with **Skip** `1` it starts at M02. A curve with fewer months sends the months it has, and a month without a value is left out. A month's marks are only made when its turn comes and are sent in batches of 1,000 (the most Molecule takes in one request), so a long curve, such as 240 months of quarter hours (about 700,000 marks), is sent one month at a time without running out of memory. Expect about a second per batch: 240 months of quarter hours take around 15 minutes.

The first send Molecule refuses stops the item, with the part that failed in its message, such as `month 2027M01: batch 2 of 3: Unknown product`. In a dry run the item shows the number of marks and sends it would have made. Timeseries are sent as standard marks with this transformation.

The export group function `exportShifted`, which dates the marks a day after the ondate, is the group setting **As-of shift (days)** set to `1`.

---

## The day's quarter hours

With the transformation **Timeseries as the day's quarter hours**, a timeseries is sent as the quarter hours of the ondate, every one with the same value:

- a daily (or any other) timeseries: its value for the ondate, read in the timeseries' own timezone;
- a monthly timeseries (its calendar is monthly, such as `MONTHLY`): its value for the ondate's month.

The day has 96 quarter hours, `0015` to `2400`, or 92 and 100 on the days the clocks change in the timezone, as in [How timeseries are sent](#how-timeseries-are-sent). The marks are dated by the ondate; the as-of date still follows **As-of shift (days)**. A timeseries without a value for the day (or the month) fails with `No value for 2026-11-03` (or `No value for 2026-11`), or `The value for ... is missing` when the value is empty. Run it every day, or use a [history export](/docs/extensions/integration/how-it-works#history-exports) to send a range of days. Curves are sent as standard marks, and a timeseries' `molecule_mode` is not used.

---

## How timeseries are sent

In `quarterhours` mode the plug-in sends one month of a monthly timeseries as quarter hours, every one with the month's value. Northgate's capture prices group has **Month to send (timeseries)** set to `1` and runs on the 25th, so the run on 25 November sends December.

Every day has 96 quarter hours, apart from the days the clocks change in the timezone:

| Day | Quarter hours | Interval endings |
|-|-|-|
| An ordinary day | 96 | `0015` to `2400` |
| The day the clocks go forward (29 March 2026 in Europe) | 92 | `0015` to `2300` |
| The day the clocks go back (25 October 2026 in Europe) | 100 | `0015` to `2500` |

So March 2026 in Warsaw has 2,972 quarter hours, October 2,980 and December 2,976. A month the timeseries has no value for fails with `No value for 2026-12`, or `The value for 2026-12 is missing` when the value is empty.

In `values` mode every value of the timeseries is sent as a mark dated by its own date.

---

## Sending

Molecule takes at most 1,000 marks in one call, so a month of quarter hours goes in three calls. When Molecule does not answer, the plug-in waits 20 seconds and tries once more. The first call Molecule refuses stops that item, and its message names the call, for example `batch 2 of 3: Invalid product`.

:::note
The Molecule curve export groups used before this plug-in (the scripts `molecule-export-curves` and `molecule-export-timeseries`) are not part of the plug-in, which neither installs nor needs them. When you move a curve export group to an integration group, disable or delete the export group: a curve in both is sent twice.
:::

---

## The plug-in's scripts

The plug-in works like the other plug-ins: the integration engine reads the group, its curves and timeseries, the system's secrets and settings, and keeps the [daily report](/docs/extensions/integration/report); the plug-in only turns each item into marks and sends them.

| Script | What it does |
|-|-|
| `odsl.molecule.runner` | The runner each group's process runs: the engine's three hooks, each one line. |
| `odsl.molecule.common` | Settings, mark levels, timezones, the as-of date, the secrets, sending in calls of 1,000 marks, and dry runs. |
| `odsl.molecule.curves` | Curves: standard marks and blended curves. |
| `odsl.molecule.timeseries` | Timeseries: quarter hours of a month, values, and the day's quarter hours. |

All four are in the folder `odsl-extensions\extensions\integration\molecule\`. The plug-in no longer installs the earlier runner `odsl.molecule.integration`. A group whose schedule was saved with it changes to `odsl.molecule.runner` when its schedule is saved again on the **Schedule and runs** tab: both send the same marks.

---

## More than one Molecule system

Each system on the Molecule plug-in has its own secrets, groups and daily report. Add one with **New system**, choosing **Molecule** under **Sends with**, or with **Copy to a new system** on a system's **System setup** tab:

| To | Codes | Secrets |
|-|-|-|
| Split one Molecule into two reports, such as Molecule power and Molecule gas | **Shared**: a curve has one Molecule product | The same secrets |
| Send to a second Molecule account or tenant | **Own codes** when the second tenant has other products, else **Shared** | New secrets for the system, such as `molecule_uk_user` |

The first system on the plug-in, with the code `molecule`, keeps the secret records listed above.

---

## Next

- [All plug-ins](/docs/extensions/integration/plugins): every system with a ready-made plug-in.
- [Integration reference](/docs/extensions/integration/reference): where everything is kept, and writing a plug-in for another system.
