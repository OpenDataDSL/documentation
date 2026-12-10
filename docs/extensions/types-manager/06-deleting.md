---
title: Deleting a type
description: When a type can be deleted, how to see what uses it, and how to delete it in the Types Manager
slug: /extensions/types-manager/deleting
sidebar_position: 6
tags: [extension, types manager, types, delete]
---

# Deleting a type

## When a type can be deleted

A type can only be deleted when nothing depends on it:

| Rule | Why |
|-|-|
| **No sub types** | A sub type inherits the type's properties. Delete its sub types first, or edit them to extend another type. |
| **No records or event lists use it** | Records and event lists would be left with a type that no longer exists. Delete them, or change their type, first. |
| **It is private and not a system type** | Public types are maintained by OpenDataDSL. |

`NGE_Asset` has four sub types, so it cannot be deleted:

![Cannot delete NGE_Asset: it has 4 sub types, with links to NGE_GasStorage, NGE_Interconnector, NGE_Pipeline and NGE_PowerPlant](/img/extensions/types-manager/delete-blocked.png)

---

## What uses a type

The **Used by** tab counts what depends on the selected type and says whether it can be deleted.

![The Used by tab of NGE_PowerPlant: 8 master data records, listed with their names, 1 direct sub type and 1 in all, and a message that it cannot be deleted because it has a sub type and 8 records use it](/img/extensions/types-manager/used-by.png)

| Part | What it shows |
|-|-|
| **Master data records** or **event lists** | For a master data type, the records in your private data whose type it is. For an event type, the event lists whose event type it is. The first 20 are listed by id, with a copy button. |
| **Direct sub types**, **sub types in all** | The types that extend it, directly or further down. |
| The message at the bottom | Whether it can be deleted and, if not, each reason, with links to the sub types. |

Records of a sub type are counted on the sub type, not on its parent. They block the parent anyway, because the sub type has to be deleted first. Select **Check again** after making changes.

---

## Deleting

Select the type and **Delete**. The Types Manager checks the rules again. If something still depends on the type, a message says what (with links to the sub types and the first records or event lists) and nothing is deleted.

Priya's draft `NGE_Pipeline` type was replaced by `NGE_Interconnector`: no record uses it and no type extends it.

![The Used by tab of NGE_Pipeline: 0 master data records, 0 sub types, and a message that it can be deleted](/img/extensions/types-manager/used-by-free.png)

She selects **Delete** and confirms:

![Delete NGE_Pipeline? Nothing uses it and it has no sub types; deleting it removes every version of the type and cannot be undone](/img/extensions/types-manager/delete-confirm.png)

Deleting removes every version of the type. It cannot be undone, but you can create the type again, for example from its ODSL definition (copy it from the ODSL tab first).

:::note
From the December 2026 platform release, the platform checks the same rules when a type is deleted in any other way, for example with ODSL or the REST API.
:::

---

## Next

[Reference](/docs/extensions/types-manager/reference).
