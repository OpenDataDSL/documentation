---
title: Writing a publication
description: Create a publication, lay out its pages, rows and blocks, choose the data each block shows and write the commentary
slug: /extensions/report-publisher/writing
sidebar_position: 2
tags: [extension, publications, layout, commentary, composer, charts, tables]
---

# Writing a publication

This page follows Priya as she writes the Weekly power outlook.

---

## The publications

Open **Publications** from the **Reports** menu. The list shows every publication with the date of its newest edition, whether that edition is a draft or ready, its category and owner, and when it was last changed. Type in the filter box or choose **Draft** or **Ready** to narrow the list, and click a publication to open its newest edition.

![The list of publications](/img/extensions/report-publisher/list.png)

---

## Creating a publication

Click **New publication** and fill in:

| Field | What to enter |
|-|-|
| Name | The title of the report, for example `Weekly power outlook` |
| Id | Filled in from the name (`weekly-power-outlook`). Letters, digits and dashes; it cannot be changed later |
| Start from | **A market report**: a summary, two charts side by side, a table with an outlook beside it. **A blank page**: one commentary block |
| Date of the first edition | The date its charts, tables and reports show their data for |

![New publication](/img/extensions/report-publisher/new.png)

---

## The editor

The editor has three parts:

- **Add a block** on the left: the kinds of block, and the row layouts.
- **The pages** in the middle, drawn as they will be in the PDF.
- **Settings** on the right, for whatever you clicked: the background of the editor for the publication, a page, a row (the space between its blocks, or the first button on its toolbar), or a block.

To make the settings panel wider, for example to write a long commentary, drag its left edge. It can be up to half the width of the window, and keeps its width next time. Double-click the edge to put it back.

Across the top are the edition you are looking at (with arrows to the one before and after) and **New date**, the **Zoom**, and the buttons **Save** (or Ctrl+S), **Distribution**, **Preview PDF**, **Mark ready** and more (**...**: Duplicate, Download the edition as JSON, Delete this date, Delete the publication). Editions and New date are described in [Ready, editions and distribution](/docs/extensions/report-publisher/ready-and-distribution).

---

## Blocks

| Block | Shows | Settings |
|-|-|-|
| Commentary | Your text, written in markdown | The text, with a toolbar and a preview |
| Composition chart | The chart of a Composer composition, with its colours, line styles and axes | Composition, title, height (mm), data date, caption |
| Composition table | The table of a composition | Composition, title, rows to show at most, data date, caption |
| Report | A stored report as its template shows it | Report, title, height (mm), page width (px), data date, caption |
| Picture | A logo, photo or diagram from the picture library | Picture, title, width (%), alignment, height (mm), fit, caption |

To add a block, drag it from **Add a block** onto an empty cell. Dropping it on a block that is already there puts the new one in a new row underneath. You can also click **Add a block** in an empty cell, or click a kind of block to add it at the end of the selected page.

To move a block, drag it to another cell (charts are dragged by the handle at their top right). Dropping it on another block swaps the two. To remove a block, select it and press Delete, or click **Remove** in its settings.

### Choosing the data

Click a chart, table or report block and type part of the composition or report id in **Composition** or **Report**. The list offers your compositions and your stored reports.

![A chart block and its settings](/img/extensions/report-publisher/block-settings.png)

Each block shows its data for the edition's date, or the latest data before it. Under each block a line says which date it shows, for example `Data for 25 Nov 2026 (the latest on or before 26 Nov 2026)`, so readers know how fresh it is. Untick **Show the date of the data under it** to leave the line out.

To show a different date in one block, for example last month's curve beside today's, set **Data date** in its settings to **A date of its own**.

If a composition has not been built for the date, the block says so and offers **Build it for** the date, which runs the composition and stores it, as [Composer builds](/docs/extensions/composer/builds-and-automation) do.

:::tip
A composition with a build automation is built as soon as its data arrives, so the latest build is usually already there when you write the report.
:::

### Commentary

Click a commentary block to edit it in the panel on the right. The page updates as you type. Use the toolbar or markdown for headings (`##`), **bold**, lists, quotes, tables and links.

![Editing the commentary](/img/extensions/report-publisher/commentary.png)

For more room, drag the left edge of the panel to make it wider. With the panel wide, **Split** shows the markdown and how it reads side by side.

![The panel made wider, with the commentary in Split](/img/extensions/report-publisher/commentary-wide.png)

#### Text colour, size and alignment

Under the editor, **Text colour, size and alignment** changes how the block looks:

| Setting | Choices |
|-|-|
| Text colour | Normal, White, Black, Blue, Green, Amber, or your own colour |
| Heading colour | As the text, one of the same colours, or your own |
| Size | Normal, Large (for a page title), Very large (for a cover title) |
| Alignment | Left, Centre, Right |

White, very large text over a dark picture or page colour makes a cover title. A large heading at the top of a page makes a slide title, like `## GERMANY | Baseload up on the week`.

![A cover title: white, very large text over a picture](/img/extensions/report-publisher/pictures-cover.png)

### Writing the commentary with Fusion AI

If your company has Fusion AI, a commentary block in a draft has **Write with Fusion AI** at the top of its settings. Fusion AI writes the commentary from the data of the compositions you choose, for the edition's date, and shows it to you before anything changes.

1. Click the commentary block, then **Write with Fusion AI**.
2. Choose what to write about. The chart and table blocks of the publication are listed, those on the same page as the commentary ticked. You can also type the id of **Another composition** that is not in the publication.
3. Choose what to write and how long:

| Write | What you get |
|-|-|
| A market summary in bullet points | Three to five short bullets on the main moves |
| A paragraph of commentary | One or two short paragraphs |
| An outlook: what to watch next | What the data suggests could happen next and what to watch |
| A table of key levels | A small table of the latest, weekly change, high and low, with a sentence under it |
| An explanation of what the data shows | What the chart or table shows, for readers who are not specialists |

![Write with Fusion AI](/img/extensions/report-publisher/ai-write.png)

4. Add anything else in **Anything else**, for example `Focus on the front month`. Tick **Give Fusion AI the text already in the block to improve** to have it rework what you have written.
5. Click **Write**. When Fusion AI has written it, choose **Replace the text of the block**, **Add it under the text of the block**, or **Ask Fusion AI for a change** (type the change, for example `Shorter, and lead with the peak premium`, and click **Go**).

![What Fusion AI wrote, before it goes in the block](/img/extensions/report-publisher/ai-preview.png)

Fusion AI is given figures worked out from the compositions' data: the latest value of each line, its changes over the last day, week, month and the whole range, its highs, lows and average, and its trend. It is told to use only those figures, so check the text before you mark the edition ready, as you would check anything you send to clients. The commentary is yours to edit like any other.

:::note
Write with Fusion AI shows only when your company has a Fusion AI key, the same as the Fusion AI chat. It is not shown on a ready edition.
:::

### Reports

A report block shows a stored report as its template draws it, made smaller to fit the block. **Page width** is how wide the report is drawn before it is made smaller (900 pixels suits most reports); **Height** is how much of it shows. Click **Fit the height to the report** to make the block as tall as the report.

### Pictures

A picture block shows a logo, a photo or a diagram. Click the block, then **Choose a picture** to open the picture library.

![The picture library](/img/extensions/report-publisher/picture-library.png)

The picture library holds the pictures of every publication, so your logo or cover photo is added once and chosen again wherever you need it. Click a picture to use it. To add pictures, click **Add pictures** or drop picture files onto the library: PNG, JPG and SVG. Photos are kept as JPEG and drawings as PNG (so a logo keeps its transparent background), at most 2400 pixels on the longer side. Adding one picture uses it straight away.

| Setting | What it does |
|-|-|
| Width (% of the cell) | How wide the picture is, for example 30 for a logo |
| Alignment | Left, centre or right in its cell |
| Height (mm) | Empty: as tall as the picture at its width, in its own shape. With a height, **Fit** shows the picture whole in that space, or fills the space and crops it |
| Title, Caption | A heading above and markdown under the picture |

To delete a picture from the library, hover over it and click the bin. Any block or page that uses it, including in ready editions, then shows that the picture is missing, so only delete pictures you no longer use.

---

## Rows

Hover over a row to see its toolbar, above its top left corner:

| Button | What it does |
|-|-|
| Layout | Opens the row's settings: its layout and height |
| Up, Down | Moves the row. From the top or bottom of a page it moves onto the page before or after |
| Scissors | Starts a new page from this row: this row and those under it move to a new page |
| Bin | Deletes the row and its blocks |

![A row's toolbar and settings](/img/extensions/report-publisher/row.png)

A row's **Layout** is one column, two halves, wide and narrow, narrow and wide, or three columns. Choosing fewer columns than the row has blocks moves the extra blocks into a new row underneath. Leave **Height** empty for the row to be as tall as its blocks; a fixed height cuts off what does not fit.

To add a row, click a layout under **Add a row**, or **Row** above a page.

---

## Pages

Above each page are buttons to turn it between portrait and landscape, move it up or down, add a row, and delete it. **Add a portrait page** and **Add a landscape page** are under the last page.

A page whose content is taller than the page shows a red bar along its bottom. Click **Move the rows that do not fit to a new page** and the rows that run off the page move onto a new page after it. If the first row on a page is itself too tall, make its blocks smaller: a lower chart, or fewer table rows.

![A page that is too full](/img/extensions/report-publisher/overflow.png)

### Cover and back pages

Click a page (outside its rows) to see its settings:

| Setting | What it does |
|-|-|
| No heading or footer on this page | The publication's heading and footer are left off, for a cover or a back page |
| Picture behind the page | A picture from the picture library behind the page's blocks: **Fill the page** (cropping what does not fit) or **Show it whole**, and which part to **Keep in view** |
| Page colour | Navy, Blue, Black, Pale blue or your own colour, where no picture covers the page |

![A cover page: no heading or footer, a picture behind it](/img/extensions/report-publisher/page-picture.png)

To make a cover, tick **No heading or footer on this page**, choose a picture behind it, add your logo as a picture block, and write the title in a commentary block with white, very large text. To move the title down the page, put an empty row above it and give that row a height. A back page can be a page colour with your logo in the middle.

---

## The publication's settings

Click the grey background of the editor to see the publication's own settings:

| Setting | What it does |
|-|-|
| Name, Description, Category | Shown in the list; the description is also in the email that sends it |
| This edition | The edition's date, and the date it was copied from |
| Paper | A4, Letter or Widescreen 16:9 (a slide, 13.33 by 7.5 inches). Choosing Widescreen turns every page to landscape |
| Margin (mm) | The space around every page |
| A heading on every page | The title (the name unless you give one), subtitle, logo and data date along the top |
| Logo | A picture (PNG, JPEG or SVG) kept with the publication, shown in the heading |
| A footer on every page | The footer text, for example a disclaimer, and the page numbers |

---

## Saving

Click **Save** or press Ctrl+S. **Unsaved** beside the name means there are changes to save, and leaving the edition asks first. **Preview PDF** makes the PDF as it is now and downloads it, without marking the edition ready or sending it.

---

## Next steps

When the edition is finished, [mark it ready](/docs/extensions/report-publisher/ready-and-distribution).
