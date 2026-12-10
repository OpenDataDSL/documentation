---
title: Getting started
description: Create your first composition from a library template, run it, change it and save it
slug: /extensions/composer/getting-started
sidebar_position: 2
tags: [extension, composer, composition, getting-started]
---

# Getting started

This walk-through creates a composition from the **Curve spread** library template: two curves side by side, with the spread between them, tenor by tenor.

---

## 1. Open Composer

Open **Composer** from the Extensions section of the menu. It opens on the **Gallery** (see [The gallery](#the-gallery)).

### The tour

The first time you open Composer, a short tour shows you round: the page is shaded except the part being explained, with a note beside it. Use **Next** and **Back**, or the arrow keys, and **Esc** or **Skip the tour** to leave. The first time you open a composition, the workspace has a tour of its own. Composer remembers that you have seen them, on any computer. Select **Tour** beside Help (in the workspace, the signpost button beside Help) to take a tour again at any time.
 The **Compositions** tab lists the compositions in your organisation, with counts at the top: how many match the filters, how many are yours, how many came from a template, and how many templates there are.

---

## 2. Choose a template

Open the **Library** tab. The templates are grouped by category (Curves, Power, Gas, Oil, Carbon, Coal, FX, Timeseries and so on), with the featured ones first. Select **Curve spread** to see:

- What it does
- Its columns
- The inputs it asks for

Select **Preview** to run it for today with its default inputs, then **Use template**.

---

## 3. Fill in the inputs

The **Use template** dialog asks for:

| Field | What to enter |
|-|-|
| **Name** | A name for your composition, for example "Brent WTI" |
| **Store in** | An analytics area to keep it in, or **A new analytics area** (give it an id, such as `OIL_ANALYTICS`, and optionally a name, such as "Oil Analytics", and a description of what it is for), or **An existing master data record** |
| The template's inputs | For Curve spread: the first curve, the second curve, and names for them. Start typing part of an id in a curve field to search. |

Select **Create composition**. Composer saves the composition and opens it.

---

## 4. The workspace

The composition opens in the workspace: a toolbar, the chart and the table.

| Toolbar | |
|-|-|
| **Ondate** and **Run** | Run the composition for a date. A curve composition starts at the previous weekday, the latest settled curves. |
| **Build** | Build and store the composition for a range of ondates (see [Builds, composed curves and automation](/docs/extensions/composer/builds-and-automation)) |
| **Automations** | Add an automation to the saved composition, for example to email it whenever it is built (see [Automations on a composition](/docs/extensions/composer/builds-and-automation#automations-on-a-composition)) |
| The three layout buttons | Show a table, a table and a chart, or a chart |
| **Columns**, **Properties** | Open the side panel |
| **Undo** and **Redo** | Step back through your changes, and forward again (Ctrl+Z, Ctrl+Y) |
| **Save** | Save your changes |
| **More** | Ask Fusion AI to change it, Export CSV, Clone, Move to, Save as template, Delete |
| **Tour** (signpost) | A short tour of the workspace |

Select a column heading in the table, or a series in the chart, to open that column in the side panel.

---

## 5. Add a column

1. Select **Columns**. The side panel slides out from the right, and the data moves left so you can still see it.
2. Select **Add expression column**.
3. Give it a **Caption**, such as "Spread %", and an **Id**, such as `PCT`.
4. Type the **Expression**, for example `SPREAD / B * 100`. Suggestions appear as you type: the ids of the other columns, and the functions you can use.
5. Under **Display**, choose how it is charted, for example a column on axis 2.

The panel shows **Run to see your changes**. Select **Run**, or close the panel, to see the new column.

---

## 6. Save it

Select **Save**. The composition is saved where you chose in step 3, and appears in the **Compositions** tab.

:::tip
Composer keeps a record of the template a composition was created from, and the values it was given, under **Properties**.
:::

---

## The gallery

The **Gallery** tab, the first tab in Composer, shows the compositions of one analytics area as cards. Each card shows the chart or the table of the composition's latest build. A composition that has not been built yet shows a preview, calculated when you open the gallery.

![The gallery of an analytics area](/img/extensions/composer/composer-gallery.png)

- Choose the **analytics area** to show. Its description is shown under the filters. Select the pencil beside the area to change its name and description.
- Choose **Everyone's** compositions, or **Mine** for only the ones you own (the owner in the composition's meta data).
- Choose the **Card width**: 25%, 33%, 50% or 100% of the page. Each card also has its own width, so you can make one chart wide and keep the others small.
- Select the table or chart button at the top right of a card to switch it between its chart and its table. A [table of values](tables-of-values) shows as a table to start with, and so does a composition set to show the table only; the others show their chart. A dated table shows the newest date at the top. Each card remembers its choice.
- Drag a card by its grip, at the top left, to move it. Drop it on the left half of another card to put it before that card, or on the right half to put it after. **Reset order** puts the cards back in name order.
- Select **Refresh** to show the latest builds.
- Select **Save as dashboard** to save the cards, in the same order and widths, as a dashboard in the portal. Choose its name, whether each widget shows what its card shows (the chart or the table), the chart only, the table only, the chart and the table, or the composition's own layout, and whether to share it. Each widget shows the latest build of its composition, with the composition's name as the widget's title. Saving again under the same name updates that dashboard. The dashboard's **Description** starts as the analytics area's description, and you can change it before saving. Tick **Pin it to the Reports menu** to add the dashboard to the pinned dashboards in the portal's Reports menu; it shows there the next time the portal loads, and **Reload the portal now** does that straight away. Untick it to take a pinned dashboard off the menu.
- Select a card to open the composition, on the ondate the card shows, as a chart, a table and chart, or a table, however it is set to show. **Back** returns to the gallery.

Composer remembers the area, everyone's or mine, the widths, the chart or table choices and the order of the cards for you, on any computer you sign in on.

---

## Other ways to start

**New composition** on the Compositions tab offers:

| Start from | |
|-|-|
| **Describe it to Fusion AI** | Say what you want in your own words, and Fusion finds the data and designs the columns. See [Designing with Fusion AI](/docs/extensions/composer/fusion-ai). |
| **Blank curve composition** | An empty curve worksheet: add the curves and expressions yourself |
| **Blank timeseries composition** | An empty timeseries worksheet |
| **Blank options composition** | An empty options worksheet, with a row for each strike of one option chain (see [Options](/docs/extensions/composer/workspace#options)) |
| **My template: ...** | One of your organisation's templates |
| **Library: ...** | One of the OpenDataDSL templates |

On the **Master Data** screen, the **Composer** tab of a record does the same, and stores the composition on that record. When you use a template there, its curve and timeseries inputs are filled in with the record's own data, and the Columns panel offers the record's data items as columns in one click.

---

## Next steps

- [Example: clean spark spread](/docs/extensions/composer/example-clean-spark-spread): a worked example, from a template and by hand
- [The workspace](/docs/extensions/composer/workspace): every column and worksheet setting
- [Templates](/docs/extensions/composer/templates): make your own templates with inputs
- [Builds, composed curves and automation](/docs/extensions/composer/builds-and-automation)
