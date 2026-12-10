---
title: Relationships
description: Checking what the Operations Monitor has learned about how your loaders, datasets, curves, validation and integrations lead to each other, hiding and pinning links, and learning again
slug: /extensions/operations-monitor/relationships
sidebar_position: 5
tags: [extension, operations monitor, relationships, learning, links]
---

# Relationships

The **Relationships** tab shows everything the platform has learned about what leads to what, so you can check it, correct it, and learn again.

![The Relationships tab: chains and links](/img/extensions/operations-monitor/relationships.png)

---

## When it was learned

The line at the top says when the platform last learned, from how many days of history, and how many runs, deliveries, curve builds and validation records it looked at.

| Control | What it does |
|-|-|
| **Learn again now** | Learns again straight away, from the number of days chosen next to it. It takes at most about a minute and a half: any history it could not read in that time is listed, and what was learned before is kept for it |
| **from the last 7 / 21 / 45 days** | How much history to learn from. More days find links that only happen now and then (a month-end process); fewer days forget old links sooner |
| **Filter links** | Shows the links whose names or ids contain what you type |
| **Show hidden links** | Also lists the links you have hidden, so you can show them again |

The platform learns again by itself every 15 minutes while the Operations Monitor is in use, from the last 21 days.

---

## Chains

Each chain starts at a loader or process that nothing leads to, and counts what it leads to, step by step. At Northgate:

| Chain | Leads to |
|-|-|
| **Northgate gas broker prices** | 4 datasets, 16 curves and series, 16 validations, 2 integrations |
| **ICE.ENDEX (eod)** | 1 dataset, 1 curve or series, 1 validation |

If a chain is shorter than you expect, the missing links have not been seen yet (for example a process that has not run since it was set up), or a link has been hidden.

---

## Links

| Column | What it shows |
|-|-|
| **From**, **To** | The two ends, with their ids |
| **Link** | What one does to the other: *runs*, *loads*, *builds*, *is the base of*, *is validated by*, *is sent by*, *starts* |
| **Learned from** | *The definitions* (schedules, smart loader feeds, smart curve bases, validation configurations, integration groups), *run traces* (the trace id a run carries through what it causes), *timing* (it kept happening shortly after), *the history* (records of runs) and *pinned by a user* |
| **Days seen** | On how many days it was seen in the history learned from |
| **Typical lag** | The usual delay: from the start of a process or smart loader, from the end of anything else |
| **Last seen** | When it last happened |

### Hiding a link

Select **Hide** on a link that is wrong. It is no longer used on the timeline, for expected times or for chains, and it stays hidden when the platform learns again. Select **Show hidden links**, then **Show**, to use it again.

:::caution
You can also confirm or hide the links of a dataset from the dataset itself, in the [Dataset Manager](/docs/extensions/dataset-manager/datasets#loaded-by-and-used-by).

Only hide a link you know is wrong. A hidden link takes everything after it out of that chain, so a late dataset no longer shows the curves it holds up.
:::

### Pinning a link

Select **Pin** on a link that is right. It is never dropped, even when it is not seen for a while, for example a link between a month-end process and the report it feeds.

:::tip
Links learned from timing are the ones most worth checking: they say that one thing kept happening shortly after another, not that one caused the other. Pin the ones that are right and hide the ones that are not.
:::

---

## Next

[Reference](/docs/extensions/operations-monitor/reference)
