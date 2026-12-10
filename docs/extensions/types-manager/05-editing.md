---
title: Editing and cloning types
description: Change a type's properties and parent, what happens to records already stored, and clone a type in the Types Manager
slug: /extensions/types-manager/editing
sidebar_position: 5
tags: [extension, types manager, types, editing]
---

# Editing and cloning types

## Editing a type

Select a private type and **Edit**. The dialog is the same as for a new type, filled in with the type. Everything can change except the id and the kind. Change what you need and select **Save**.

Public types and system types have no **Edit** button: a note under the header says why. Clone a public type to get a private type you can change.

![Editing NGE_PowerPlant: co2Intensity removed and eicCode renamed to eic, with the note under the grid saying that stored values stay and are not moved](/img/extensions/types-manager/edit.png)

---

## Removing or renaming properties

Saving a type changes the type, not the records that use it.

- **Removing** a property does not remove the values already stored on records: the type just no longer describes them.
- **Renaming** a property does not move values stored under the old name. Records keep `eicCode`; new values are expected in `eic`.

The dialog says so under the grid as soon as you remove or rename a property. To move values to a new name, update the records (for example with an ODSL script) as well as the type.

---

## Changing the parent

Choosing another type in **Extends** changes the properties every record of the type, and of its sub types, inherits. The list of inherited properties under the grid follows your choice, and a note under the grid reminds you of the effect. A type's own sub types are not offered as its parent, so the hierarchy cannot loop.

---

## Members that are kept as they are

Expressions, methods, constraints and smart data are listed under **Other members, kept as they are**. The Types Manager does not edit them, and saving keeps them exactly as they were. That matters for smart data: removing a smart data member removes its smart curves or timeseries from every record of the type, so it is never done by accident here.

The type's stored ODSL definition is rewritten on every save when the type only has properties. When it has other members, the stored definition is kept as it was, so if you change the properties of such a type, update its ODSL too.

:::caution
A type with records is shared by everyone who loads or reads those records. Check the [Used by](/docs/extensions/types-manager/deleting#what-uses-a-type) tab before removing properties, making one required or changing the parent.
:::

---

## Cloning a type

Select any type, private or public, and **Clone**. The dialog opens with a copy of the type, the id `<id>_copy` (without the `#` of a public type), and every property and other member. Change the id and anything else, then select **Create**. The clone has the same parent as the original; nothing else changes.

Clone a type to:

- Get a private copy of a public type to adapt, such as `#Company`.
- Start a new type that is close to an existing one but should not be its sub type.
- Try out a change on a copy before changing a type that is in use.

---

## Next

[Deleting a type](/docs/extensions/types-manager/deleting).
