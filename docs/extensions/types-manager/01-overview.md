---
title: What is the Types Manager?
description: An introduction to the Types Manager extension, one screen to create, edit and delete the types of your master data and events and see their hierarchy
slug: /extensions/types-manager/overview
sidebar_position: 1
tags: [extension, types manager, types, master data, events, data model]
---

# What is the Types Manager?

Every master data record and every event on the platform has a **type**. The type says which properties a record or event has, what each one holds (text, a number, a date, a dimension to filter by, a list, a curve), which ones are required and what their defaults are. Types can **extend** other types: a power plant type can extend an asset type, which extends `#Object`, so every power plant has the asset's properties as well as its own.

As a data model grows, it gets harder to see what a type really contains, and risky to change or remove one. **The Types Manager** answers questions like:

- Which master data and event types do we have, and which are maintained by OpenDataDSL?
- What properties does a power plant record have, including the ones it inherits, and which type declares each one?
- Which types extend our asset type, and which type does it extend?
- Does a type declare again a property its parent already has?
- How many records or event lists use this type, and can it be deleted?

Throughout these pages we follow Northgate Energy, a fictional gas and power trader. Priya Shah, a market data analyst, looks after Northgate's data model: an asset type `NGE_Asset` with sub types for power plants, wind farms and gas storage sites, a counterparty type, and event types for outages and gas nominations.

![The Types Manager with the NGE_PowerPlant type open: the list of master data types on the left, and on the right its own properties followed by the ones it inherits from NGE_Asset and #Object](/img/extensions/types-manager/overview.png)

---

## Key ideas

| Idea | What it means |
|-|-|
| **Master data type** | The type of master data records (objects), such as a power plant, a counterparty or a trading book. It extends `#Object` unless you choose another parent. |
| **Event type** | The type of events, such as an outage or a nomination. It extends `#Event` unless you choose another parent. |
| **Extends** | The parent type. A type has every property of its parent, of the parent's parent, and so on up to `#Object` or `#Event`. |
| **Sub type** | A type that extends another type. `NGE_WindFarm` is a sub type of `NGE_PowerPlant`. |
| **Inherited property** | A property a type gets from one of its parents rather than declaring it itself. |
| **Override** | A type that declares a property its parent already has. Its own declaration is the one that applies. |
| **Dimension** | A property used to filter records of the type, such as a country or a fuel. |
| **Private and public types** | Private types belong to your company and you can change them. Public types, whose ids start with `#`, are maintained by OpenDataDSL: you can extend and clone them, not change them. |

---

## What you get

Open **Build**, **Types Manager**.

| Part | What it does |
|-|-|
| **Types** list | Every type you can read, private and public, as a list or as a tree of the hierarchy. Search by id, name, description or property name, and filter by kind and source. |
| **Properties** tab | Every property of the selected type, its own and the inherited ones, grouped by the type that declares them, with overrides marked. |
| **Hierarchy** tab | The type's parents up to the root, and every type below it. |
| **Used by** tab | How many master data records or event lists use the type, the first of them, and whether it can be deleted. |
| **ODSL** and **JSON** tabs | The type's ODSL definition and the document the platform stores. |
| **New type**, **New sub type**, **Clone**, **Edit**, **Delete** | Create and change private types, and delete the ones nothing depends on. |

Every id has a copy button next to it, and every tab has a **Help for this tab** link to the matching page of this guide.

:::note
Saving and deleting types needs the matching actions on the **type** service in your security policies. Without them you can still look at every type.
:::

---

## Where next

- [How types work](/docs/extensions/types-manager/how-it-works): kinds, extending, inherited properties and the property types.
- [Creating a type](/docs/extensions/types-manager/creating): a walk-through creating `NGE_Interconnector`.
- [The hierarchy and inherited properties](/docs/extensions/types-manager/hierarchy): the tree, the Properties tab and the Hierarchy tab.
- [Editing and cloning types](/docs/extensions/types-manager/editing): what changes when you edit a type.
- [Deleting a type](/docs/extensions/types-manager/deleting): when a type can be deleted, and how.
- [Reference](/docs/extensions/types-manager/reference): where types are kept, the type document, permissions and troubleshooting.
