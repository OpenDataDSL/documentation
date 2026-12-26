---
title: Accessibility in the web portal
description: Using the portal with the keyboard, choosing readable colors, zooming, and working with contrast themes and screen readers
sidebar_position: 5.5
slug: /user/portal/accessibility
tags:
  - portal
  - accessibility
  - keyboard
  - wcag
---
# Accessibility in the web portal

This page shows how to use the portal with the keyboard, and how to make it easier to read. It applies to version 1.15 and above. For the standard behind it, see [Accessibility](/docs/user/accessibility).

:::note
These keys work in the portal itself and its built-in screens, such as Executions, Processes, Curves, Datasets, Reports, Dashboards, Account and Settings. Some extension screens do not support all of them yet.
:::

---

## The basics

| Key | What it does |
|-|-|
| **Tab** | Goes to the next control |
| **Shift+Tab** | Goes back to the previous one |
| **Enter** or **Space** | Uses the button or link you are on |
| **Arrow keys** | Move inside a list, menu, set of tabs or calendar |
| **Escape** | Closes a menu, a list or most dialogs |

The control you are on has a clear **outline**. In a list, the outline shows where you are, and the filled color shows the item that is open.

![The Executions list used with the keyboard: the first item is open, and the outline is on the second](/img/portal/accessibility-keyboard.png)

### The menu
When you open the portal or another screen, you start at the title of the screen, so you are already past the menu. Press **Shift+Tab** to go back to the menu.

The first control on every page is **Skip to main content**. It appears when you reach it: press **Enter** to jump past the menu again.

---

## Lists

A list is a single stop for the **Tab** key. Use these keys inside it:

| Key | What it does |
|-|-|
| **Up**, **Down** | Previous or next item |
| **Page Up**, **Page Down** | Ten items at a time |
| **Home**, **End** | First or last item |
| **Enter** | Opens the item |
| **Right**, **Left** | Goes to the buttons of the item, such as **Copy**, and back |

---

## Drop-down lists, dates and numbers

| Control | Keys |
|-|-|
| **Drop-down list** | **Enter** or **Down** opens it. Type the first letters to jump to an item. **Enter** selects, **Escape** closes. |
| **Date** | Type the date, or press **Down** to open the calendar and **Down** again to go into it. The arrow keys change the day, **Page Up** and **Page Down** the month. **Enter** selects. |
| **On-date with several days** | In the calendar, **Space** adds or removes a day |
| **Number** | **Up** and **Down** change the value |
| **Tabs** | **Left** and **Right** switch between the tabs |

---

## Charts, panes and dashboards

| Where | Keys |
|-|-|
| **Chart** | Press **Tab** to go to the chart, then use the arrow keys to move from value to value. The table with the chart has the same values. |
| **Bar between two panes** | The arrow keys change the size |
| **Dashboard designer** | The arrow keys move the selected tile, **Shift** with an arrow key changes its size, **Delete** removes it |
| **Script and code editors** | **Tab** adds a tab to the text. Press **Ctrl+M** to make **Tab** leave the editor, and **Ctrl+M** again to switch back. |

---

## Colors

Open your profile menu > **Settings** > **Environment** > **Theme**.

| Setting | What to choose |
|-|-|
| **Color Scheme** | Light schemes: **Default**, **Light**, **Colored**, **Mica**, **Sepia**, **Latte**, **Sage** and **Lavender**. Dark schemes: **Dark**, **Dim**, **Midnight**, **Black**, **Mocha**, **Velvet**, **Eclipse**, **Forest**, **Coffee** and **Smoke**. Text is readable in all of them. |
| **Accent Color** | The color of buttons, links and the outline |

:::tip
**Sepia** is a warm, paper-like background that many people find restful. **Black** has the darkest background.
:::

### Windows contrast themes
If you use a contrast theme in Windows (**Settings** > **Accessibility** > **Contrast themes**), the portal uses its colors by itself. Selected items, borders and the outline stay visible.

![The Executions screen with a Windows contrast theme](/img/portal/accessibility-contrast.png)

---

## Larger text

Use your browser's zoom: **Ctrl** and **+** makes everything larger, **Ctrl** and **-** smaller, **Ctrl** and **0** goes back to normal. On a Mac, use **Command** instead of **Ctrl**. At 200% the screens rearrange themselves, so nothing is cut off.

If your computer is set to show fewer animations, the portal follows that too.

---

## Screen readers

Fields, buttons, lists and dialogs have names, every page has a title and headings, and messages are announced: errors, the number of results, and the steps of a wizard. When you open another screen, reading starts at its title.

Full testing with screen readers is still to come. If something is not read out, or not clearly, tell us which screen and which screen reader you use.
