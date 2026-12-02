---
title: Ready, editions and distribution
description: Mark an edition ready to freeze its data and make its PDF, email the PDF automatically, make the next edition for a new date, and read or resend earlier editions
slug: /extensions/report-publisher/ready-and-distribution
sidebar_position: 3
tags: [extension, publications, pdf, email, automations, distribution, editions]
---

# Ready, editions and distribution

A publication has an **edition** for each date it is written for, as a stored report has a report for each ondate. Each edition is a **draft** while you write it, and **ready** when it is finished. Marking an edition ready freezes its data, makes the PDF and, if the publication has a distribution, emails it.

---

## Setting up the distribution

Click **Distribution** at the top of the editor. The distribution belongs to the publication, so it sends every edition:

| Field | What to enter |
|-|-|
| Email to | One or more email addresses, separated by commas, for example `trading@northgate.com, risk@northgate.com` |
| Subject | Leave it empty for the name and the edition's date (`Weekly power outlook - 26 Nov 2026`). `${date:dd MMM yyyy}` in the subject puts in the edition's date in that format |
| Message | Text shown in the email above the attachment |
| Send | Untick to stop sending without losing the settings |

![The distribution](/img/extensions/report-publisher/distribution.png)

Recipients must be in your organisation's email domain, unless OpenDataDSL has set up your tenant to allow others. **Last sends** shows when PDFs were emailed and for which edition, and **Stop distributing** removes the distribution.

The distribution is an [automation](/docs/topics/automations/basics) on the publication's editions (the target **Email a publication**), so it also shows in the Automations screen and the automation log.

---

## Marking an edition ready

Click **Mark ready**. Publications first checks the edition and tells you about:

- pages that are too full, where content would be cut off,
- blocks with no composition or report chosen, or an empty commentary,
- blocks with no data for the edition's date,
- blocks showing older data than the edition's date.

![Marking an edition ready](/img/extensions/report-publisher/mark-ready.png)

Click **Mark ready** (or **Mark ready anyway**) and Publications:

1. makes the PDF of the pages as you see them,
2. saves it with the edition,
3. freezes what every block shows,
4. marks the edition ready, version 1 the first time and one more each time after that,
5. and the distribution emails the PDF.

A ready edition cannot be changed. The banner at the top says which date and version it is, when it was marked ready and by whom, and when it was last sent. Its blocks keep showing the data they had when it was marked ready, even if the data is corrected later.

![A ready edition](/img/extensions/report-publisher/ready.png)

**Download PDF** downloads the PDF that was sent.

![The first page of the PDF](/img/extensions/report-publisher/pdf-page.png)

---

## The next edition: New date

When it is time for the next report, open the publication and click **New date**:

| Field | What to enter |
|-|-|
| Date | The date of the new edition. It offers the weekday after the newest edition |
| Copy | The edition to copy, the one you have open unless you choose another |

![A new date](/img/extensions/report-publisher/new-date.png)

The new edition is a draft with the same pages, layout, blocks and commentary as the one you copied. Its charts, tables and reports read their data again for the new date. Update the commentary, check the blocks, and mark it ready. The edition you copied is not changed.

:::tip
Blocks set to **A date of their own** keep that date in the new edition. Change them in the block's settings if they should move on too.
:::

---

## Earlier editions

The editions are listed at the top of the editor, newest first, each with its state and version. Pick one, or use the arrows to step to the edition before or after.

![The editions](/img/extensions/report-publisher/editions.png)

On an earlier edition you can:

| To | Do this |
|-|-|
| Read it as it was sent | Open it: a ready edition shows its frozen data |
| Download its PDF | **Download PDF** |
| Email it again, for example to someone who missed it | **Send again**. It sends the same PDF to the distribution |
| Correct it | **Back to draft**, make the change, then **Mark ready**, which sends a new version |
| Remove it | **...** > Delete this date. The other editions are kept |

**...** > Delete the publication removes every edition, their PDFs and the distribution.

:::note
Marking ready makes the PDF in your browser, so keep the screen open until the edition shows as ready. It usually takes a few seconds a page.
:::

---

## Next steps

- [Reference](/docs/extensions/report-publisher/reference): settings, storage, the automation and limits
