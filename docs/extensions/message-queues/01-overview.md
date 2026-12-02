---
title: What is Message Queues?
description: An introduction to the Message Queues extension, one place to manage your message queues and the messages on them
slug: /extensions/message-queues/overview
sidebar_position: 1
tags: [extension, message queues, queues, messaging, service bus, integration]
---

# What is Message Queues?

Message queues carry data between OpenDataDSL and your own systems. An automation sends the day's settlement prices to the queue your ETRM reads, a process puts end of day positions on the queue of your risk system, and a broker portal drops trade files on a queue that the platform loads. When everything works, nobody looks at the queues. When something goes wrong, you need answers quickly:

- Is the ETRM reading its queue, or are yesterday's prices still waiting on it?
- Which messages could not be delivered, and why?
- Can we send the failed messages again once the problem is fixed?
- Did the platform actually send the TTF settlement price last night?
- How many messages do we send each day, and how many fail?

**Message Queues** answers these in one screen. Throughout these pages we follow Northgate Energy, a fictional gas and power trader. Its ETRM reads settlement prices from the queue `nge-etrm-prices`, its risk system reads end of day positions from `nge-risk-positions`, and trade files from the broker portal arrive on `nge-trade-inbound`.

![Message Queues with the queue nge-etrm-prices selected](/img/extensions/message-queues/overview.png)

---

## Key ideas

| Idea | What it means |
|-|-|
| Queue | A named Azure Service Bus queue that belongs to your company, such as `nge-etrm-prices`. Messages wait on it until a receiver takes them |
| Message | One piece of data on a queue: a body (often JSON or CSV), a subject, a content type and properties |
| Active message | A message waiting to be received |
| Scheduled message | A message that only becomes available at a set time |
| Dead letter queue | Every queue has one. A message ends up there when it could not be delivered: a receiver failed to process it too many times, or the receiver dead lettered it because it could not use it |
| Handler | Optional. With a handler, the platform receives the messages itself as they arrive: **trigger** runs the automations on the queue, **loader** loads the data |
| Connection string | The secret your applications use to send to and receive from one queue |
| Queue log | One record for every message the platform sent to a queue, with its status |

---

## What you get

| Screen | What it is for |
|-|-|
| **Queues** tab | Your queues with the messages waiting, dead lettered and scheduled on each; add, edit and delete queues; the settings, connection string and code for the queue you select |
| **Messages** tab | The messages on a queue or its dead letter queue, read without changing them; open, delete, clear, move dead letters back to the queue, send a test message |
| **Log** tab | Every message the platform sent, searchable by queue, time, status and text |
| **Statistics** tab | Messages sent per day, failures, sizes, the busiest queues, triggers and content types, the top failures and the current backlog |
| Home page tasks | **Manage your message queues** and **Check dead letter messages** |

The extension adds **Message Queues** to the **Deliver** menu.

---

## Where next

- [Queues](/docs/extensions/message-queues/queues): create a queue, choose a handler and connect your applications
- [Messages](/docs/extensions/message-queues/messages): look at what is waiting, deal with dead letters and send test messages
- [Log and statistics](/docs/extensions/message-queues/log-and-statistics): what the platform sent and how it went
- [Reference](/docs/extensions/message-queues/reference): permissions, the platform calls and good to know
