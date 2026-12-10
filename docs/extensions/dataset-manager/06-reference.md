---
title: Dataset Manager reference
description: The schedule time formats, where datasets, deliveries and the dataset log are kept, their fields, the platform calls the screens make, permissions and the extension's contents
slug: /extensions/dataset-manager/reference
sidebar_position: 6
tags: [extension, dataset manager, reference, datasets, deliveries, dataset log]
---

# Dataset Manager reference

---

## Schedule time formats

The screens write the `time`, `late` and `missing` settings of a dataset or feed for you. When you set them through the API or a script, use these formats:

| Format | Example | Meaning |
|-|-|-|
| `hh:mm` | `18:30` | 18:30 UTC on the ondate |
| `hh:mm tz` | `18:30 EU1` | 18:30 UK time on the ondate (`EU1` UK and Portugal, `EU2` most of Western Europe) |
| `n+hh:mm` | `2+09:00` | 09:00 two days after the ondate (`+09:00` is one day after) |
| `n+chh:mm` | `+c09:00` | 09:00 one day of the dataset's calendar after the ondate |
| `MoDd hh:mm` | `M1D10 09:00` | Monthly: 09:00 on day 10 of the month 1 month after the month the data is for |
| `MoDdc hh:mm` | `M0D3c 12:00` | Monthly: 12:00 on the 3rd business day of the data's own month |

In the monthly form, `M` is followed by the month offset and `D` by the day: `M1` for data about the previous month, `M0` for the current month and `M-1` for the next month. A monthly dataset uses the `MONTHLY` calendar. The screens now write a monthly schedule as a recurrence (below); the monthly form keeps working.

### Recurrence

A monthly, quarterly, half-yearly or yearly schedule is kept as `recurrence` on the dataset (or its feed, the dataset's own winning), in place of `calendar`, `time`, `late` and `missing`:

```json
{
  "recurrence": {
    "period": "quarterly",
    "timezone": "EU1",
    "holidays": "BUSINESS",
    "start":   {"rule": "businessday", "nth": 5, "month": 1, "in": "after", "time": "09:00"},
    "late":    {"rule": "after", "days": 10, "business": true, "time": "17:00"},
    "missing": {"rule": "weekday", "nth": -1, "weekday": "FRI", "month": 2, "in": "after", "time": "17:00"}
  }
}
```

| Field | Values |
|-|-|
| `period` | `monthly`, `quarterly`, `halfyearly` or `yearly` (calendar periods; the delivery is dated the period's first day) |
| `timezone` | `UTC` (default), `EU1`, `EU2` or a time zone id |
| `holidays` | The calendar business days are counted on, `BUSINESS` by default |
| `start`, `late` | Required. `missing` is optional |
| `rule` | `day` (`day` 1 to 31, 32 for the last day), `weekday` (`nth` 1 to 5 or -1 for the last, `weekday` `MON` to `SUN`), `businessday` (`nth` 1 to 23 or -1) or `after` (`days`, `business`: after the time before; not for `start`) |
| `month`, `in` | The month of a day, weekday or businessday rule: `in` `after` (1 = the first month after the period), `within` (1 to the period's length) or `before` (1 = the month before the period) |
| `time` | `HH:mm` in the time zone; default `00:00`, or the time before's for `after` |

A dataset or feed with a recurrence that cannot be used is not saved: the error lists the problems. Saving a dataset's recurrence works out the late and missing times of its open deliveries again. Each delivery keeps its times as `start`, `timings.lateAt` and `timings.missingAt`, with the rules in words in `timings.expected`, `timings.late` and `timings.missing`. The platform also has the `QUARTERLY` and `HALFYEARLY` calendars.

---

## Where things are kept

| What | Service | Kept in |
|-|-|-|
| The datasets you monitor | `dataset/v1/info` | Your private data, one record per dataset. A common or public dataset's record has `source` `common` or `public` and holds only your own settings |
| The catalog of datasets | `dataset/v1/allds` | Private, common and public |
| Feeds | `dataset/v1/feed` | The source of the feed (with its `recurrence`, if any) |
| What smart loaders did | `dataset-feed-log/v1` | The platform's accounts store, one record a day for each loader, for your tenant only: the days of common and public feeds' loaders are kept by OpenDataDSL |
| Deliveries | `dataset/v1/delivery`, `dataset_delivery/v1/SOURCE` | The source of the dataset; your check results on common and public deliveries are kept in a private record with the same id |
| The dataset log | `datasetlog/v1/private` | Your private data, including copies of the records of the common and public datasets you monitor |

---

## A dataset

| Field | Type | What it is |
|-|-|-|
| `_id` | String | `provider.feed.product` |
| `name`, `description`, `category` | String | Descriptive |
| `source` | String | `private`, `common` or `public` |
| `calendar` | String | The calendar of its deliveries, such as `BUSINESS` or `MONTHLY` |
| `timezone` | String | The time zone of its data |
| `time`, `late`, `missing` | String | When it is expected, late and missing (see the formats above). None of them set: the feed's are used |
| `expected` | Object | Expected tenors by type, such as `"*": 24, "Month": 12` |
| `priority` | String | `low`, `medium`, `high` or `critical` |
| `alerts` | Boolean | `false` stops alerts |
| `discontinued` | Boolean | `true` when no more deliveries are expected |
| `inactive` | Boolean | `true` when it is not monitored yet (it replaces `untracked`, which is still read as inactive) |
| `autoCreated` | Date | When the platform created it because its data first arrived (it is created inactive) |
| `checks`, `criticalChecks` | Array | Each check: `name`, `type` (`function` or `group`), and `script` and `expression`, or `group` |

The JSON of datasets and deliveries is also described in [Datasets and data quality](/docs/api/json/datasets-and-quality).

---

## A delivery

| Field | What it is |
|-|-|
| `_id` | `dsid:ondate`, such as `NGE.BROKER.NBP:2026-12-09` |
| `status`, `statusinfo` | See [Delivery statuses](/docs/extensions/dataset-manager/how-it-works#delivery-statuses) |
| `score`, `scoreinfo` | 4 no issues, 3 late under 1 hour, 2 under 4 hours, 1 later or missing, 0 holiday |
| `expected`, `actual` | Tenors expected and loaded by type |
| `issues` | What is missing, such as `Missing 2 Seasons` |
| `timings` | `expected`, `late`, `missing` (the settings used), `lateAt`, `missingAt` (when they fall), `loaded`, `late_delta` (minutes after the late time it loaded) |
| `deliveries` | Each save of data: `timestamp`, `origin`, `reason`, `tenors`, `trace`, `execution` |
| `qualityStatus`, `qualityChecks`, `criticalStatus`, `criticalChecks` | Your check results |
| `timeline` | The platform's messages |
| `alerts` | Open alerts |

---

## A dataset log record

| Field | What it is |
|-|-|
| `timestamp` | When it happened |
| `dsid`, `feedid`, `ondate` | The delivery |
| `event` | `delivery`, `complete`, `late`, `missing`, `holiday`, `marked_complete`, `marked_waiting`, `quality`, `critical` or `correction` |
| `level` | `info`, `warning` or `severe` |
| `status`, `previous` | The delivery status after and before |
| `message` | What happened, in words |
| `tenors` | New tenors in a delivery |
| `user` | Who marked a delivery by hand |
| `origin`, `invocationId`, `trace`, `execution` | What did it: the process, and the ids that link it to the run in the [Auditing](/docs/extensions/auditing/overview) extension |
| `details` | More about the event, such as each check's result |
| `source`, `shared` | Where the dataset lives; `shared` is `true` on a copy from a common or public dataset |

---

## What the screens call

| Action | Call |
|-|-|
| List and read datasets | `GET dataset/v1/info`, `GET dataset/v1/info/DSID` |
| Save a dataset, start monitoring a common or public one | `POST dataset/v1/info` (a `null` value removes a setting) |
| Delete a dataset, stop monitoring | `DELETE dataset/v1/info/DSID` |
| Set the state of many datasets | `POST dataset/v1/info?_function=bulkState` with `ids` (up to 5,000 dataset ids) and `state` (`active`, `inactive` or `discontinued`); returns `matched` and `modified` |
| Work out the expected tenors | `GET dataset/v1/DSID?_function=expected` |
| The deliveries now, or of a date | `GET dataset/v1/delivery/current`, `GET dataset/v1/delivery/2026-12-09` |
| One delivery | `GET dataset/v1/delivery/DSID:ONDATE` |
| Outstanding deliveries and history | `GET dataset_delivery/v1/SOURCE` with a filter |
| Mark complete or waiting, run checks | `GET dataset/v1/DSID:ONDATE?_function=markComplete`, `markWaiting`, `check` or `criticalCheck` |
| The dataset log | `GET datasetlog/v1/private` with a filter on `dsid` and `ondate` |
| Feeds, and the loaders of smart feeds (`smartFeed`, `loaders`) | `GET dataset/v1/feed`, `POST dataset/v1/feed` (the whole feed) |
| What the smart loaders did | `GET dataset-feed-log/v1` with a filter on `ondate`, or on `dsid` (the feed) and `id` (the loader) |
| Run a smart loader now | `GET dataset/v1/FEED/LOADER/ONDATE?_function=runLoader` |
| Processes (suggestions) | `GET process/v1` |
| What the Operations Monitor learned about a dataset | `GET opsmonitor/v1?_function=node&id=dataset:DSID` |
| Confirm or hide a learned link | `POST opsmonitor/v1?_function=edge` with `from`, `to` and `pinned` or `hidden` |
| Can the user change common and public datasets? | `GET dataset/v1/info?_function=access` returns `admin` (`true` for OpenDataDSL users) |

---

## Permissions

Everything is read and saved through the platform's services with your own access, under the `dataset` policy. You can change the schedule and expected tenors of your own datasets only; those of common and public datasets, their feeds and their deliveries can only be changed by OpenDataDSL users (the server checks it, whatever the screen shows).

---

## The extension

| Item | Id |
|-|-|
| Extension | `odsl.dataset_manager` |
| View | **Monitor > Datasets** |
| Feature policy | `extension.odsl.dataset_manager` (everyone by default) |
| Home page tile | `odsl.dataset_manager.deliveries`: Check today's dataset deliveries |

---

## Troubleshooting

| What you see | Why, and what to do |
|-|-|
| A dataset I load has no deliveries | It is inactive: it was created when its data first arrived, or someone paused it. Set it up and make it **Active** |
| A monthly dataset is never late | Check its calendar is `MONTHLY` and its late time is a monthly one (it reads "10th of the month after" in the **Schedule** column) |
| A monthly delivery shows on the wrong month | The data was saved with a date in another month. Date the data in the month it is for |
| The preview and the alert differ by a day | The preview skips weekends only; the platform also skips the calendar's holidays |
| "The dataset log is not available on this platform yet" | Your platform does not have the dataset log service yet; everything else works |
| A delivery stays partial | Fewer tenors arrived than expected. If that is the new normal, update **Expected tenors**, or use **Mark complete** for the day |
