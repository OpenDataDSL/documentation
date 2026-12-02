---
title: What is Publications?
description: An introduction to the Publications extension, for market reports made of commentary, charts, tables and other reports, sent as a PDF
slug: /extensions/report-publisher/overview
sidebar_position: 1
tags: [extension, publications, reports, pdf, commentary, composer]
---

# What is Publications?

Every trading desk writes the same kind of report: a few paragraphs on what moved the market, the charts and tables that show it, and the outlook for the days ahead. The data is already in OpenDataDSL, in your [Composer](/docs/extensions/composer/overview) compositions and your stored reports, but the report itself is often put together by hand in a word processor, with pictures pasted in, and emailed one by one.

**Publications** puts the whole report in one place. You write the commentary, pick the charts and tables from your compositions and other reports, arrange them on pages, and when it is ready one click freezes the data, makes a PDF and emails it to your distribution list. Like a stored report, a publication has an edition for each date: next week's is a copy of this week's that reads next week's data, and every earlier edition is kept, ready to read or send again.

Throughout these pages we follow Northgate Energy, a fictional gas and power trader. Its analyst Priya Shah writes the **Weekly power outlook** every Thursday afternoon: a summary, two charts of German power, a table of settlement prices, her outlook and the desk's daily summary report.

![The Weekly power outlook in Publications](/img/extensions/report-publisher/editor.png)

---

## Key ideas

| Idea | What it means |
|-|-|
| Publication | One report you write and send, for example the Weekly power outlook. It has a name, an id, pages, and a state |
| Page | An A4 or Letter page, portrait or landscape, with a heading and a footer. What you see is what goes into the PDF |
| Row | A band across a page with one, two or three columns (cells) |
| Block | What goes in a cell: **commentary** (markdown), a **composition chart**, a **composition table**, or a **report** |
| Edition | The publication for one date, for example the 26 Nov 2026 edition of the Weekly power outlook. Its charts, tables and reports show their data for that date, or the latest before it |
| New date | Makes the next edition: a copy of an edition (pages, blocks and commentary) for a new date |
| Draft | The edition is being written: its blocks show live data |
| Ready | The edition is finished: its data is frozen, its PDF is made and, if the publication has a distribution, emailed |
| Distribution | Who the PDF is emailed to when an edition is marked ready |

---

## How it works

```mermaid
flowchart LR
  write[Write the edition:<br/>commentary, charts,<br/>tables, reports] --> ready[Mark ready]
  ready --> freeze[Data frozen]
  ready --> pdf[PDF made]
  pdf --> email[Emailed to the<br/>distribution]
  ready -. New date .-> next[Next edition:<br/>a copy for the<br/>new date]
  next --> write
```

1. **Write the first edition.** Create the publication for a date, starting from the market report layout or a blank page. Drag blocks onto the page, choose the composition or report each one shows, and write your commentary.
2. **Mark ready.** Publications checks the pages, freezes what each block shows, makes the PDF and saves it with the edition. If you have set up a distribution, an automation emails the PDF.
3. **Next time, New date.** The new edition is a copy of the last one that shows the data for the new date. Update the commentary and mark it ready.
4. **Go back to any edition.** Read an earlier edition as it was sent, download its PDF, send it again, or take it back to draft to correct it and send a new version.

---

## What you get

- **Pages you can see.** Pages are drawn at their real size, as they will look in the PDF, with your heading, logo, footer and page numbers.
- **Your own layout.** Rows of one to three columns, in equal or wide and narrow parts. Drag blocks between cells to move them, and move rows up and down or onto other pages.
- **Help splitting pages.** A page that is too full shows a red bar, and one click moves the rows that do not fit onto a new page.
- **Data from Composer.** Charts and tables come straight from your compositions, with their columns, colours and units. If a composition has not been built for the date, you can build it from the block.
- **Other reports too.** Any stored report can go on a page as its template shows it.
- **Commentary in markdown.** Headings, bold, lists, tables, quotes and links, with a toolbar and a live preview.
- **Dated editions.** Each date is kept, frozen as it was sent, and can be read, downloaded or sent again at any time.
- **Frozen when ready.** A ready edition always shows the data it had when it was sent, even if the data changes later.
- **Emailed automatically.** The distribution is an automation, so it shows in your automations and their log like any other.

---

## Where to find it

Publications is in the **Reports** section of the portal menu, next to [Report Management](/docs/extensions/report-management/overview). The Home page also has the tasks **Write a market report** and **Your publications**.

:::tip
Publications uses your Composer compositions. If you have not made any yet, see [Getting started with Composer](/docs/extensions/composer/getting-started).
:::

---

## Next steps

- [Writing a publication](/docs/extensions/report-publisher/writing): pages, rows, blocks and the data date
- [Ready, editions and distribution](/docs/extensions/report-publisher/ready-and-distribution): making the PDF, emailing it, new dates and earlier editions
- [Reference](/docs/extensions/report-publisher/reference): every setting, where publications are kept, and limits
