---
title: The hierarchy and inherited properties
description: See every property of a type, its own and the ones it inherits, the tree of types, and a type's parents and sub types, in the Types Manager
slug: /extensions/types-manager/hierarchy
sidebar_position: 4
tags: [extension, types manager, types, hierarchy, inheritance]
---

# The hierarchy and inherited properties

## The list and the tree

The **Types** card lists every type you can read.

| Control | What it does |
|-|-|
| **Find a type** | Shows the types whose id, name, description or property names contain the text. |
| **All**, **Master data**, **Events** | The kind of type shown. |
| **All**, **Private**, **Public** | Your own types, OpenDataDSL's, or both. |
| **List**, **Tree** | A list of types, or the hierarchy as a tree. |

In the list, **Props** shows the number of properties a type declares itself and the number it has with the ones it inherits: `NGE_WindFarm` has `3 / 17`. The kind, source and view you choose are remembered for next time.

**Tree** shows every type under `#Object` and `#Event`, with how many properties each declares and how many direct sub types it has. The arrows open and close a branch; the branch of the selected type is open.

![The tree of types: #Object with the public types and Northgate's NGE_Asset, whose sub types are NGE_GasStorage, NGE_Pipeline and NGE_PowerPlant, with NGE_WindFarm under NGE_PowerPlant; then #Event with #Trade, NGE_Nomination and NGE_Outage](/img/extensions/types-manager/tree.png)

When you search, or show only private or only public types, the tree keeps the parents of the types that match, so you can see where they sit. The types that match are highlighted. Here Priya looks for the types with a `capacity` property:

![The tree after searching for capacity: NGE_Asset and NGE_PowerPlant highlighted, under #Object](/img/extensions/types-manager/tree-search.png)

A type whose parent cannot be found, for example because the parent was deleted, is shown under **Parent not found**.

---

## The Properties tab

Select a type to open it. The **Properties** tab lists every property it has. The cards at the top count its own properties, the inherited ones, its dimensions, and how many levels it is below `#Object` or `#Event`.

![The Properties tab of NGE_WindFarm: 3 of its own, 14 inherited, 5 dimensions and 3 levels; its own turbines, hubHeight and offshore, then the properties inherited from NGE_PowerPlant, NGE_Asset (with capacityMW struck through) and #Object](/img/extensions/types-manager/properties.png)

The properties are grouped:

- **Declared by this type**: the properties it declares itself.
- **Inherited from ...**: one group per parent, nearest first, up to the root. Select a parent's id to open it.

| Column | What it shows |
|-|-|
| **Property** | The name, and under it: **filter** for a dimension, **overrides ...** when the type declares again a property of a parent, **overridden by ...** when a nearer type declares it again. Nested properties of an object property are indented, as `parent.child`. |
| **Type** | The property type and its qualifier, such as `Dimension (boolean)`, and under it what a value holds when the type does not say it directly, such as **holds text**. A property whose type is another type links to it. |
| **Req.** | A tick when the property is required. |
| **Default** | The default value, or the definition of an expression, method, constraint or smart data member. |
| **Description** | What the property is for. |
| **Declared by** | The type that declares it. |

A struck-through row is a declaration that does not apply, because a nearer type overrides it. In the example, `NGE_Asset`'s `capacityMW` is struck through because `NGE_PowerPlant` declares it again.

Clear **Show inherited properties** to see only the type's own properties, or **Group by the type that declares them** to see one list sorted by name.

---

## The Hierarchy tab

The **Hierarchy** tab shows where the type sits.

![The Hierarchy tab of NGE_PowerPlant: #Object extended by NGE_Asset extended by NGE_PowerPlant, with how many properties each adds, and its sub type NGE_WindFarm](/img/extensions/types-manager/hierarchy.png)

| Part | What it shows |
|-|-|
| **Parents** | The path from the root down to the type, with how many properties each level declares. Select a parent to open it. |
| **Sub types** | Every type below it, as a tree, with how many it has directly and in all, and how many properties each adds. Select one to open it. |

When a type has no sub types, **New sub type** starts one. When a parent cannot be found, or the hierarchy loops back on itself, a message says so: edit the type to choose another parent.

---

## Next

[Editing and cloning types](/docs/extensions/types-manager/editing).
