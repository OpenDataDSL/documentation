---
title: Types Manager reference
description: Where types are kept, the type document and its fields, the ODSL and JSON tabs, permissions, the extension's contents and troubleshooting
slug: /extensions/types-manager/reference
sidebar_position: 7
tags: [extension, types manager, types, reference]
---

# Types Manager reference

## Where types are kept

| What | Service | Source | Id |
|-|-|-|-|
| Your company's types | `type` | `private` | The type id, such as `NGE_PowerPlant` |
| OpenDataDSL's types | `type` | `public` | The type id, starting with `#` |
| Master data records of a type | `object` | `private` | The record id; the type is in `_type` |
| Event lists of an event type | `data` | `private` | The event list id; the type is in `eventtype` |

Types are versioned: each save makes a new version, and deleting a type removes every version.

---

## The ODSL and JSON tabs

The **ODSL** tab shows the type's ODSL definition: the one stored with the type, or, when the type has none, one written from it. Select **Copy** to copy it.

![The ODSL tab of NGE_PowerPlant, with its stored definition: a versioned type extending NGE_Asset with fuel, capacityMW, efficiency, eicCode and co2Intensity](/img/extensions/types-manager/odsl.png)

The **JSON** tab shows the document the type service stores, without its ODSL.

![The JSON tab of NGE_PowerPlant, showing _id, _type, _name, _description, the flags and _extends, followed by a member per property](/img/extensions/types-manager/json.png)

---

## The type document

| Field | What it is |
|-|-|
| `_id` | The type id |
| `_type` | Always `Type` |
| `_name`, `_description` | The name and description shown in screens |
| `_extends` | The parent type id. Missing for a type that extends `#Object` or `#Event` |
| `_event` | `true` for an event type |
| `_mergeEvent` | `true` to merge saved events into the stored ones |
| `_versioned` | `true` to version records of the type |
| `_allowLinks` | `false` when records of the type cannot have links |
| `_system` | `true` for a system type, which cannot be changed here |
| `_showId`, `_showStatus`, `_showType` | Whether stored records include their id, status and type |
| `_script` | The ODSL definition, base64 encoded |
| Any other field | A member of the type, named after the property |

Each member has a `_ptype`:

| `_ptype` | Fields |
|-|-|
| `Property` | `type`, `qualifier`, `notnull` (required), `defaultValue`, `description`, `displayName`, `sortIndex` (order), `fieldGroup`, `bucket`, `children` (nested properties) |
| `Expression` | `expression`, base64 encoded |
| `Method` | `method`, base64 encoded |
| `Constraint` | `conditions`, `mark`, `qualityCheck` |
| `SmartData` | `type` (`curve` or `timeseries`), `expression` |

The Types Manager edits `_name`, `_description`, `_extends`, `_event` (new types only), `_mergeEvent`, `_versioned`, `_allowLinks` and the `Property` members' `type`, `qualifier`, `notnull`, `defaultValue`, `description` and `sortIndex`. It keeps every other field as it was.

---

## Permissions

| To | You need |
|-|-|
| Open the Types Manager | The feature `odsl.types_manager.manage` (policy `extension.odsl.types_manager`, which gives it to everyone) |
| See types | Read on the `type` service (everyone can read types) |
| See what uses a type | Read on the `object` and `data` services |
| Create, edit or delete a type | Create, update or delete on the `type` service |

---

## Extension contents

| Part | Id |
|-|-|
| Extension | `odsl.types_manager` |
| View | **Types Manager**, in the **Build** menu |
| Feature policy | `extension.odsl.types_manager` |
| Home page tasks | `odsl.types_manager.new` (Create a master data or event type), `odsl.types_manager.hierarchy` (See the type hierarchy) |

The view can be opened with these properties, for example from a Home page task: `TYPE` (a type id to open), `ACTION` `new` (the New type dialog, a sub type of `TYPE` when given), `KIND` `object` or `event`, `TAB` `properties`, `hierarchy`, `usage`, `odsl` or `json`, and `VIEW` `list` or `tree`.

---

## Troubleshooting

| What you see | Why, and what to do |
|-|-|
| No **Edit** or **Delete** button | The type is public or a system type. Clone it to get a private copy. |
| **Parent not found** in the tree | The type extends a type that no longer exists. Edit it and choose another parent. |
| The type could not be saved: Request failed: 403 | You do not have the update action on the `type` service. Ask your administrator. |
| It cannot be deleted, though you deleted its events | The event lists may still be there, and they keep their event type. Delete the event lists too, then select **Check again**. |
| Could not check what uses it | Reading records or event lists failed, for example without read access on the `object` or `data` service. The type is not deleted while this cannot be checked. |
| The ODSL tab shows the old properties | The type has expressions, methods, constraints or smart data, so its stored ODSL definition is kept as it was. Update it with ODSL. |
