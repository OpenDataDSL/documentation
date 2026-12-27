---
title: Add-in settings
description: Choosing the add-in's theme and accent color, how many results and items it loads at a time, and the data environment
sidebar_position: 0.6
slug: /user/excel/settings
tags:
  - excel
  - settings
  - theme
---
To open the settings, select the settings button on the toolbar. The settings are in three groups, like the Windows settings app: **Appearance**, **General** and **Data environment**.

- **Appearance** and **General** settings are saved as soon as you change them, and apply to every account you use on this computer.
- **Data environment** settings are kept for each account (see [Each account keeps its own settings](/docs/user/excel/signing-in#each-account-keeps-its-own-settings)), and take effect only when you select **Apply** in that group.

The reset button at the top right of each group puts that group back to its defaults.

---

## Appearance

### Theme

The theme sets the colors of the add-in pane. The add-in offers the same themes as Excel, so the pane can match the rest of the window.

| Theme | What it looks like |
|-|-|
| **Auto (Excel)** | Follows the Office theme you use in Excel: Light with **White** and **Colorful**, Dark Gray with **Dark Gray**, and Black with **Black**. This is the default. |
| **Light** | Light pane |
| **Dark Gray** | Dark pane in a lighter gray, like Excel's **Dark Gray** theme |
| **Black** | Dark pane, like Excel's **Black** theme |

You change the Office theme in Excel under **File** > **Account** > **Office Theme**. With **Auto (Excel)**, the pane follows the change within a few seconds, or when you next select the pane.

The pane changes as soon as you pick a theme, and the theme is kept.

### Accent color

The accent color is used for buttons, links, selected items and the tiles on the home screen. Select the field and pick one of the colors; point to a color to see its name. The default is the same blue as the web portal, and you can pick the same accent as in the portal so both look alike.

On the home screen, the **Upload** and **Refresh** tiles keep their own colors so they are easy to tell apart. If your accent is the same as one of them, that tile switches to another color.

Like the theme, the accent color changes as soon as you pick it.

## General

### Page size

How many results a list loads at a time when you search, for example for master data or curves. From 100 to 10,000, in steps of 100. The default is 100.

### Events page size

How many events the add-in loads at a time. From 100 to 10,000, in steps of 100. The default is 1,000.

### Batch size

How many items the add-in sends to or reads from the server at a time when it downloads, uploads or refreshes data in your spreadsheet. From 5 to 25, in steps of 5. The default is 5. A larger batch can be faster for long lists, a smaller one shows progress more often.

---

## Data environment

Changing the data environment connects the add-in to other servers or data, so these settings take effect only when you select **Apply** at the top right of the group. The add-in then connects to the selected environment and clears its cache. If you leave the settings without applying, your changes are discarded.

| Setting | What it does |
|-|-|
| **Stage** | Which OpenDataDSL servers the add-in uses: **Production** for your normal work, or **Preview** if you have been asked to use the preview servers |
| **Environment** | The data environment to work with, such as a test or training environment, if your organization has more than one (see [Data environments](/docs/user/portal/settings#data-environments)). Not available with **Preview**. |

---

## Accessibility

Every theme is checked for text contrast. If you use a Windows contrast theme, the pane uses the contrast theme's colors instead. See [Accessibility in the Excel add-in](/docs/user/excel/accessibility).
