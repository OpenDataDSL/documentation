---
title: Account and settings
description: The profile menu, notifications, data environments, your account and organisation details, and the portal settings
sidebar_position: 5
slug: /user/portal/settings
tags:
  - portal
  - settings
  - account
---
Your profile menu and notifications are at the top right of every page.

---

## The profile menu

Select your picture or initials at the top right to open the profile menu.

![The profile menu](/img/portal/profile-menu.png)

| Item | What it does |
|-|-|
| Your organisation, name and email | Who you are signed in as |
| **Accounts** | The accounts you use in the portal: switch between them, add another account, choose your primary account or remove one. See [Using several accounts](/docs/user/portal/accounts). |
| **Sign out** | Signs you out of the portal. When you are using one of your other accounts, it signs out of that account only and returns to your primary account. |
| **Account** | Opens [Account Management](#account-management) |
| **Settings** | Opens the portal [Settings](#settings) |
| **Environments** | Switch to another data environment, such as a test or training environment. The arrow beside the heading opens the organisation's data environments. Only shown when your organisation has more than one. |
| **Fix sign-in...** | Clears the saved sign-in details and starts a fresh sign-in. Use it if the portal keeps asking you to sign in, or signs you in as the wrong account. |

### Data environments
A data environment is a separate copy of your organisation's data and configuration, for example for testing changes before they go live. When you switch to an environment other than your main one, its name is shown in the header so you always know where you are. To copy scripts, workflows and other items from one environment to another, use **Build** > [**Promote**](/docs/extensions/promotion/overview).

---

## Notifications

Select the bell in the header to see your notifications from the platform. **There are no new notifications** means there is nothing waiting for you.

---

## Account Management

Profile menu > **Account** opens Account Management. It has two tabs.

### Personal

| Page | What it is for |
|-|-|
| **Profile** | Your email, name, nickname, phone number and profile picture |
| **API Tokens** | Tokens for using OpenDataDSL from your own code and tools |
| **Newsletters** | The OpenDataDSL newsletters you receive |

### Organization

Some of these pages can only be changed by an administrator in your organisation.

| Section | Page | What it is for |
|-|-|-|
| General | **Details** | Your company's name, address and logo |
| | **Users** | The people in your organisation |
| | **Contacts** | The people or departments that deal with billing, technical support and security |
| Management | **Data Environment** | Your organisation's data environments: create one, make one active or delete one |
| | **Support Agreement** | Your organisation's support level |
| | **Quotas** | Your organisation's resource quotas, and a request for an increase |
| | **Preferences** | The archiving strategy: how long information such as audit records is kept |
| | **Extensions** | The extensions your organisation has, and the ones it can install: see [Extensions](/docs/user/portal/extensions#which-extensions-you-have) |
| Security | **Policy Groups** | Who can see and change what |
| | **User Groups** | Groups of users, used by the policies |
| | **IP Ranges** | The valid IP ranges for your organisation |

---

## Settings

Profile menu > **Settings** changes how the portal looks and behaves for you. The settings are in three groups: **Appearance**, **Environment** and **Formatting**. Select a group to open it.

![The Settings page](/img/portal/settings.png)

- **Changes are saved as you make them.** There is no Save button.
- **Finding a setting:** type in **Search settings** at the top. It looks in the names, descriptions and options of all settings. Choose **Modified** beside it to see only the settings you have changed.
- **Going back:** select **Settings**, or the back arrow, in the path at the top of the page.
- **Undoing your changes:** select the reset button in the heading of a section, such as **General** or **Colors**. It puts that section back to the original settings, and is only available when you have changed something there.

### Appearance

![The Appearance settings](/img/portal/settings-appearance.png)

**Colors**

| Setting | What it does |
|-|-|
| **Color Scheme** | **Auto (system)** to follow your computer's light or dark mode, or Default, Light, Colored or Dark, or one of 14 other light and dark schemes, such as Sepia, Mica, Dim and Midnight. See [Colors](/docs/user/portal/accessibility#colors). |
| **Accent Color** | The color of buttons, links and highlights |

**Sidebar**

| Setting | What it does |
|-|-|
| **Sidebar Position** | Shows the menu on the left or the right of the screen |
| **Sidebar Panel** | **Fixed** keeps the menu panel open beside the page. **Flyout** shows the rail only, and opens the panel over the page when you select a group. This is the same as **Panel** at the bottom of the rail; see [The menu](/docs/user/portal/menu#keeping-the-panel-open-or-the-rail-only). |

### Environment

![The Environment settings](/img/portal/settings-environment.png)

**General**

| Setting | What it does |
|-|-|
| **Default page size** | How many rows a list shows on each page |
| **Search page size** | How many rows a list shows on each page while you are searching |
| **Filter view behavior** | Whether list filters are **Dynamic** or **Standard** |
| **Auto scaling** | Turns automatic scaling on or off |
| **Disable Initial selection** | Which screens (for example **Primary Views**) do not select an item for you when they open |

### Formatting

How dates, times and currencies are shown. Each one is **System** to follow your computer's regional settings, or a format you choose.

| Group | Settings |
|-|-|
| Date formats | Short date format, long date format, date separator |
| Time formats | Short time format, long time format, time separator |
| Currency formats | Positive currency format, negative currency format, currency symbol |
