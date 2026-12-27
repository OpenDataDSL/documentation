---
title: Accessibility in the Excel add-in
description: Using the add-in with the keyboard, moving between the sheet and the pane, and working with contrast themes and screen readers
sidebar_position: 0.7
slug: /user/excel/accessibility
tags:
  - excel
  - accessibility
  - keyboard
  - wcag
---
# Accessibility in the Excel add-in

This page shows how to use the add-in without a mouse. It applies to version 1.15 and above. For the standard behind it, see [Accessibility](/docs/user/accessibility).

---

## Moving between the sheet and the pane

The keys for this belong to Excel:

| Excel | Key |
|-|-|
| Desktop | **F6** moves between the parts of the window, such as the sheet, the ribbon and an open pane. **Shift+F6** goes the other way. |
| Web | **Ctrl+F6** moves between the parts of the window |

### Shortcuts from the sheet

| Key | What it does |
|-|-|
| **Alt+Shift+R** | Refreshes the data in your workbook |
| **Alt+Shift+U** | Uploads your data |

---

## Keys in the pane

| Key | What it does |
|-|-|
| **Tab**, **Shift+Tab** | Next or previous control |
| **Enter** or **Space** | Uses the button or link you are on |
| **Up**, **Down** | Previous or next item in a list or menu |
| **Page Up**, **Page Down**, **Home**, **End** | Move faster through a list |
| **Right**, **Left** | Goes to the buttons of a list item, such as **Download**, and back |
| **Enter** on a list item | The same as clicking it |
| **Escape** | Closes a menu or list |

The outline shows where you are:

<img src="/img/excel/accessibility-keyboard.png" alt="A list of timeseries in the add-in with the outline on the second item and its buttons" width="360" />

### Filters
Go to **Add filter** and press **Enter** to choose a filter. Each filter you add has its own button to add values. When you remove a filter, you stay in the filters, so you can carry on.

### Accounts
Your account button at the top opens the account menu. **Up** and **Down** go through your accounts. **Right** goes to **Make primary** and **Remove** for the account you are on.

---

## Reading and contrast

- The pane has light and dark themes and can follow the Office theme you use in Excel; every theme is checked for text contrast. See [Add-in settings](/docs/user/excel/settings#theme).
- With a Windows contrast theme, the pane uses the theme's colors.
- The pane also works when it is narrow, or with wider text spacing: buttons and links move to the next line.

---

## Screen readers

Fields, buttons and lists have names, each view starts with its title, and the add-in announces the number of results, progress, and the questions and answers of Fusion AI.

Full testing with screen readers in Excel is still to come. If something is not read out, or not clearly, tell us which view and which screen reader you use.
