---
title: Log and statistics
description: Search the queue log of every message the platform sent, and see statistics on messages sent, failures and the backlog of every queue
slug: /extensions/message-queues/log-and-statistics
sidebar_position: 4
tags: [extension, message queues, queue log, statistics, monitoring]
---

# Log and statistics

Whenever the platform sends a message to a queue (an automation, a process, ODSL `send`, or a test message), it writes a record in the **queue log**. The **Log** and **Statistics** tabs read it.

:::note
The queue log only has the messages the platform sent. Messages your own applications send to a queue with its connection string are not in it.
:::

---

## The log

![The queue log for the last 30 days](/img/extensions/message-queues/log.png)

| Control | What it does |
|-|-|
| Queue | One queue, or **All queues** |
| Time window | The last hour, 24 hours, 7, 30 or 90 days, or all time |
| Status | **Sent**, **Failed** or any status |
| Search box | Finds the text in the subject, content id, message id, trigger or error message |
| **First**, **Prev**, **Next**, **Last** | Move through the results, 50 at a time, newest first |
| **CSV** | Downloads the matching entries (the newest 5,000) |
| **Delete these entries** | Deletes the log entries that match the filters, for example old entries of a queue you no longer use. The messages are not affected |

| Column | What it shows |
|-|-|
| **Time** | When the message was sent |
| **Queue** | The queue it was sent to |
| **Subject** | The message subject |
| **Content** | The kind of content (`curve`, `report`, ...) and its id |
| **Size** | The size of the message |
| **Trigger** | What sent it: `automation`, `process`, `queue_manager` (a test message) and so on |
| **Status** | **sent**, or **failed** when the platform could not put the message on the queue |
| **Message** | The error for a failed message |

Select an entry to see all its fields, including the invocation id and trace. To follow the run that sent a message through every platform log, use the [Auditing extension](/docs/extensions/auditing/following-a-run).

At Northgate, the ETRM team reported four missing prices on 12 November. With **Failed** chosen, the log shows four messages that Service Bus refused because the queue was being throttled at the time.

![A failed queue log entry](/img/extensions/message-queues/log-entry.png)

---

## Statistics

![Statistics for all queues over the last 30 days](/img/extensions/message-queues/statistics.png)

Choose a queue or **All queues**, and a time window of 24 hours, 7, 30 or 90 days.

| Part | What it shows |
|-|-|
| Cards | Messages sent, how many failed, the success rate, the data sent, the average message size and when the last message was sent |
| **Messages sent** | Sent and failed messages per day (per hour for the last 24 hours), in UTC |
| **By queue**, **By trigger**, **By content type** | The messages, failures, size and latest message for each, busiest first |
| **Top failures** | The most common error messages, with the queue and when it last happened |
| **Current backlog** | The messages waiting, dead lettered and scheduled on each queue now, from Service Bus, most dead letters first. Select a queue to see its messages |

A gap in the chart on a working day, or a bar lower than usual, is often the first sign that an automation did not run.

---

## Next

[Reference](/docs/extensions/message-queues/reference): permissions, the platform calls and good to know.
