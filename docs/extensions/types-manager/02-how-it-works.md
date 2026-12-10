---
title: How types work
description: Master data and event types, extending a type, inherited properties and overrides, and the property types you can use
slug: /extensions/types-manager/how-it-works
sidebar_position: 2
tags: [extension, types manager, types, inheritance, properties, dimensions]
---

# How types work

## Types and records

A type describes the records or events that use it. Each master data record names its type in `_type`: the record `NGE.PLANT.STAYTHORPE` has the type `NGE_PowerPlant`. Each event list names its event type: the outages of Staythorpe are kept in the event list `NGE.PLANT.STAYTHORPE:OUTAGES`, whose event type is `NGE_Outage`.

The type does not hold any data itself. It tells the platform and its screens which properties to expect, what each one holds, which ones are required and what their defaults are. Dimensions are offered as filters when you look for records of the type.

---

## Master data and event types

| Kind | Used by | Root |
|-|-|-|
| **Master data** | Master data records (objects): power plants, counterparties, trading books | `#Object` |
| **Event** | Events in event lists: outages, nominations, trades | `#Event` |

The kind is chosen when a type is created and cannot change afterwards. A type can only extend a type of the same kind.

![The NGE_Outage event type: its own properties asset, unavailableMW, reason and planned, and the properties eventtime, eventstart, eventend and timezone it inherits from #Event](/img/extensions/types-manager/event-type.png)

**Merge events** (event types only) changes what happens when an event is saved again: the platform merges the new event into the stored one instead of replacing it. `NGE_Outage` uses it, so an update that only sends a new `unavailableMW` keeps the `reason` already stored.

---

## Extending a type

Every type has one parent. A type with no parent chosen extends `#Object` (master data) or `#Event` (events). Northgate's assets form a hierarchy:

| Type | Extends | Adds |
|-|-|-|
| `NGE_Asset` | `#Object` | `operator`, `owner`, `country`, `status`, `commissioned`, `capacityMW` |
| `NGE_PowerPlant` | `NGE_Asset` | `fuel`, `capacityMW` (again), `efficiency`, `eicCode`, `co2Intensity` |
| `NGE_WindFarm` | `NGE_PowerPlant` | `turbines`, `hubHeight`, `offshore` |
| `NGE_GasStorage` | `NGE_Asset` | `workingGasGWh`, `injectionGWhd`, `withdrawalGWhd` |

A wind farm record therefore has 17 properties: its 3, 5 from `NGE_PowerPlant`, 5 from `NGE_Asset` and 4 from `#Object`.

Use a parent type for what several kinds of record have in common, so it is declared once. Do not extend a type only to reuse one or two of its properties: every change to the parent changes all of its sub types.

---

## Inherited properties and overrides

A type has every property of every type above it. When a type declares a property that one of its parents already has, its own declaration is the one that applies: it **overrides** the parent's. `NGE_Asset` declares `capacityMW` as installed capacity; `NGE_PowerPlant` declares it again as a required net capacity, so for power plants and wind farms `capacityMW` is required.

The Types Manager shows overrides on both sides: the overriding property is marked **overrides NGE_Asset**, and the parent's declaration is struck through and marked **overridden by NGE_PowerPlant**. See [The Properties tab](/docs/extensions/types-manager/hierarchy#the-properties-tab).

---

## Property types

| Type | What a value is |
|-|-|
| `String` | Text |
| `Number` | A number, whole or decimal |
| `Boolean` | True or false |
| `Date` | A date or a date and time |
| `Dimension` | A value records are filtered by, such as a country or a fuel. Text unless the qualifier says otherwise (below) |
| `Name`, `Description` | The text used as the record's name or description in screens |
| `Scalar` | A single value. Text unless the qualifier says otherwise |
| `List` | A list of values. The qualifier can say what the elements are, such as `Date` |
| `Object` | A structure of its own |
| `Duration` | A length of time, such as 4 days |
| `Geometry` | A shape or a point on a map |
| `TimeSeries`, `Curve` | A timeseries or a curve held on the record |
| Another type's id | A structure described by that type, such as `#Location` |

### Dimensions and qualifiers

A `Dimension`, `Scalar`, `Name` or `Description` holds text unless its **qualifier** is `number`, `int`, `double`, `boolean` or `date`. The platform checks values against it: a `Dimension` with the qualifier `number` only accepts numbers. `NGE_WindFarm`'s `offshore` is a `Dimension` with the qualifier `boolean`, so it is a true or false filter. The Properties tab shows what each one holds under its type, for example **holds text**.

### Required properties and defaults

**Required** (not null) means the platform does not accept a record without a value. A **default** is an ODSL value or expression used when a record has no value, such as `0` or `"EUR"`. `NGE_PowerPlant`'s `efficiency` defaults to `0.5`.

### Other members

Besides properties, a type written in ODSL can have **expressions** (values worked out from other properties), **methods**, **constraints** (quality checks and unique indexes) and **smart data** (smart curves and timeseries added to every record of the type). The Types Manager shows them on the Properties tab and keeps them as they are when you save; change them with ODSL.

---

## Private and public types

| Source | Ids | What you can do |
|-|-|-|
| **Private** | `NGE_PowerPlant` | Everything: edit, extend, clone and delete |
| **Public** | `#Object`, `#Company`, `#Location` | Look at them, extend them and clone them. Only OpenDataDSL changes them |

`NGE_Counterparty` extends the public `#Company`, so it has `country`, `sector`, `lei` and `website` without declaring them.

---

## Next

[Creating a type](/docs/extensions/types-manager/creating) walks through adding a new asset type.
