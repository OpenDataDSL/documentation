---
title: Publications reference
description: Publication fields, block settings, where publications and their PDFs are kept, the automation that emails them, security policies and limits
slug: /extensions/report-publisher/reference
sidebar_position: 4
tags: [extension, publications, reference, automations, policies]
---

# Publications reference

---

## Block settings

| Setting | Blocks | Default | What it does |
|-|-|-|-|
| Composition | Chart, Table | | The composition, as `AREA:KEY`, for example `NGE_ANALYTICS:power_front_month` |
| Report | Report | | The id of a stored report |
| Title | All but Commentary | | A heading above the block |
| Picture | Picture | | A picture from the picture library |
| Width (% of the cell) | Picture | 100 | How wide the picture is |
| Alignment | Picture, Commentary | Centre, Left | Where the picture, or the text, sits in its cell |
| Height (mm) | Chart, Report, Picture | 80, 120, empty | How tall the chart, the part of the report shown, or the picture is (empty for a picture: its own shape) |
| Fit | Picture with a height | Show it whole | Show it whole, or Fill the space (cropped) |
| Text colour, Heading colour | Commentary | Normal | The colour of the text and of its headings |
| Size | Commentary | Normal | Normal, Large or Very large |
| Page width (px) | Report | 900 | How wide the report is drawn before it is made smaller to fit |
| Rows to show at most | Table | 20 | The first rows of the composition's table; the block says how many there are in all |
| Data date | Chart, Table, Report | The edition's | The edition's date, or a date of the block's own (kept when New date copies the edition) |
| Show the date of the data under it | Chart, Table, Report | On | A line under the block with the date of its data |
| Caption | All but Commentary | | Markdown under the block, for example the source |

Blocks show their data for the date, or the latest before it: a composition's latest build, or a report's latest stored report.

## Page settings

| Setting | Default | What it does |
|-|-|-|
| Orientation | Portrait (landscape on Widescreen) | Portrait or landscape |
| No heading or footer on this page | Off | Leaves the publication's heading and footer off this page |
| Picture behind the page | None | A picture from the picture library: Fill the page or Show it whole, and the part to keep in view (the middle, top, bottom, left or right) |
| Page colour | White | Shown where no picture covers the page |

| Paper | Size (portrait) |
|-|-|
| A4 | 210 x 297 mm |
| Letter | 215.9 x 279.4 mm |
| Widescreen 16:9 | 190.5 x 338.67 mm (a 13.33 x 7.5 inch slide when landscape) |

---

## Row layouts

| Layout | Cells |
|-|-|
| One column | 1 |
| Two halves | 2, equal |
| Wide and narrow | 2, two thirds and one third |
| Narrow and wide | 2, one third and two thirds |
| Three columns | 3, equal |

---

## Where publications are kept

Publications are kept in your private data, in five collections of the object service:

| Collection | Id | Contains |
|-|-|-|
| `publication` | The publication's id, for example `weekly-power-outlook` | The publication: name, description, category, owner, and its newest edition's date, state and version |
| `publication_edition` | The publication's id and the date, for example `weekly-power-outlook_2026-11-26` | An edition: its date (`ondate`), state (`draft` or `ready`), layout settings, pages, rows and blocks, the date it was copied from, and details of the last time it was marked ready (`ready`: version, when, by whom, pages, size, last sent) |
| `publication_pdf` | The edition's | The PDF made the last time the edition was marked ready, with its version |
| `publication_snapshot` | The edition's | What each block showed the last time the edition was marked ready |
| `publication_image` | A picture id, for example `img...` | The picture library, shared by every publication: each picture's name, type, size, a thumbnail and the picture itself. Editions refer to pictures by id; a picture is never changed once saved, so a ready edition shows the pictures it was sent with |

They can be read with the [REST API](/docs/api/rest/service/object), for example `GET object/v1/publication_edition/weekly-power-outlook_2026-11-26`. The object service keeps earlier copies, so every version of an edition and of its PDF is kept.

---

## The automation

The distribution is an automation with the target **Email a publication** (`odsl.publication_email`), one per publication:

| | |
|-|-|
| Conditions | Object service, private, action update, one for each of the publication's 30 newest editions (the edition being sent is always added) |
| Runs when | An edition's `sendRequest` property changes. Mark ready and Send again set it |
| Properties | `publication` (the id), `to`, `subject`, `message` |

It emails the PDF only when the edition is ready and the PDF is the one made for its current version. Its runs are in the automation log with the message `Sent publication ...` (with the edition's id) or the reason it was not sent.

---

## Security policies

Installing Publications adds these policies, each giving everyone read, create, update and delete:

| Policy | Collection |
|-|-|
| `Publications` | `publication` |
| `PublicationEditions` | `publication_edition` |
| `PublicationPdfs` | `publication_pdf` |
| `PublicationSnapshots` | `publication_snapshot` |
| `PublicationImages` | `publication_image` |

To let only some people write publications, replace the member `*` with a user group and give everyone else read only.

---

## Opening Publications from elsewhere

| Property | What it does |
|-|-|
| `PUBLICATION` | Opens this publication, for example `weekly-power-outlook`, at its newest edition |
| `ONDATE` | With `PUBLICATION`, opens the edition for this date, for example `2026-11-26` |
| `NEW` | `true` opens the New publication dialog |
| `TOUR` | `true` shows the tour, `false` never shows it |

---

## Limits

- The PDF shows each page as a picture (about 190 dots per inch), so its text cannot be selected or searched.
- Pictures and fonts that a report block loads from other websites may be missing from the PDF. Pictures from the picture library are always in it.
- A picture is kept at most 2400 pixels on its longer side; a full-page photo adds about 0.5 to 1 MB to the PDF.
- Emails can carry about 10 MB of attachments: a PDF of 20 to 30 pages with charts is well within it.
- The PDF is made in your browser when you mark an edition ready, so marking ready cannot be scheduled.
- Report blocks show stored reports. Insight and widget reports, which are not stored, cannot be used.
