---
title: Creating a type
description: A walk-through creating a new master data type that extends another type, with its properties, in the Types Manager
slug: /extensions/types-manager/creating
sidebar_position: 3
tags: [extension, types manager, types, getting-started]
---

# Creating a type

Northgate has started trading capacity on power and gas interconnectors. Priya adds a type for them. An interconnector is an asset, with an operator, a country and a commissioning date, so the new type `NGE_Interconnector` extends `NGE_Asset` and adds what is particular to interconnectors.

---

## 1. Start the new type

Open **Build**, **Types Manager**. There are two ways to start:

- **New type** at the top of the list starts a type that extends `#Object` (or `#Event`).
- Select a type and **New sub type** starts a type that extends it.

Priya selects `NGE_Asset` and **New sub type**. Starting from **New type** gives the same dialog with nothing filled in:

![The New type dialog, empty: Id, Name, Description, Kind (Master data or Event), Extends set to #Object, the Versioned and Allow links ticks, an empty list of its own properties and the four properties inherited from #Object](/img/extensions/types-manager/new-type.png)

---

## 2. Describe the type

| Field | Example | Notes |
|-|-|-|
| **Id** | `NGE_Interconnector` | Letters, digits and `_`, starting with a letter. Records name it in `_type` and ODSL uses it, so it cannot change once saved. |
| **Name** | `Interconnector` | Shown in screens. Leave it empty to use the id. |
| **Description** | `A power or gas interconnector between two market zones` | What the type is for. |
| **Kind** | Master data | Fixed by the type it extends. For a type that extends `#Object` or `#Event`, choose **Master data** or **Event**. |
| **Extends** | `NGE_Asset - Asset` | Private types first, then public ones, of the same kind. |
| **Versioned** | Not ticked | Tick to keep a new version of a record every time one of its values changes. |
| **Merge events** | | Event types only: merge a saved event into the stored one instead of replacing it. |
| **Allow links** | Ticked | Records of the type can link to other items. |

---

## 3. Add its own properties

Select **Add property** for each property and fill in the row:

| Column | What to enter |
|-|-|
| **Name** | Letters, digits and `_`, starting with a letter. |
| **Type** | Start typing to choose `String`, `Number`, `Boolean`, `Date`, `Dimension` and the other [property types](/docs/extensions/types-manager/how-it-works#property-types), or the id of another type. |
| **Qualifier** | `number`, `int`, `double`, `boolean` or `date` for a `Dimension` or `Scalar`, or the type of the elements of a `List`. Leave empty otherwise. |
| **Req.** | Tick when every record must have a value. |
| **Default** | An ODSL value or expression used when a record has no value, such as `0` or `"EUR"`. |
| **Description** | What the property is for. |

Use the arrows to change the order (the order screens show the properties in) and the cross to remove a row.

Priya adds `fromZone` and `toZone` as dimensions, so interconnectors can be filtered by market zone, a required `capacityMW`, a `reverseCapacityMW` that defaults to `0`, and the `eicCode`.

**Inherited properties**, under the grid, lists everything the type gets from `NGE_Asset` and `#Object`. Because `NGE_Asset` already has `capacityMW`, its row is marked **overridden by this type**: interconnectors use Priya's required declaration.

![The New type dialog filled in for NGE_Interconnector extending NGE_Asset, with five properties of its own, and the inherited list showing NGE_Asset's capacityMW marked overridden by this type](/img/extensions/types-manager/new-subtype.png)

---

## 4. Create it

Select **Create**. The Types Manager checks the dialog first and says what to fix:

| Message | What to do |
|-|-|
| The id must be letters, digits and _ | Change the id, for example remove spaces or a leading `#`. |
| A type ... already exists | Choose another id, or edit the existing type. |
| Property ... has no name, or is in the list twice | Name every row once. |
| The type ... cannot be found | A property's type is neither a property type nor the id of an existing type. |

The new type opens with its properties, the inherited ones under them:

![NGE_Interconnector after it was created: Master data and Private badges, the path #Object, NGE_Asset, NGE_Interconnector, and its 5 own properties followed by 6 from NGE_Asset (capacityMW struck through) and 4 from #Object](/img/extensions/types-manager/created.png)

The Types Manager also saves the type's ODSL definition, shown on the [ODSL tab](/docs/extensions/types-manager/reference#the-odsl-and-json-tabs):

```js
NGE_Interconnector = type extends NGE_Asset
    // A power or gas interconnector between two market zones
    fromZone as Dimension()
    toZone as Dimension()
    capacityMW as Number() not null
    reverseCapacityMW as Number() default 0
    eicCode as String()
end
save NGE_Interconnector
```

---

## Next

[The hierarchy and inherited properties](/docs/extensions/types-manager/hierarchy) shows how to read a type's properties and where it sits among the other types.
