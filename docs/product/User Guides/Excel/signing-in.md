---
title: Signing in and accounts
description: How the Excel add-in signs you in, using your Excel account or another account, keeping several accounts signed in, and what happens when your session expires
sidebar_position: 0.5
slug: /user/excel/signing-in
tags:
  - excel
  - account
  - sign-in
---
The add-in uses the same work account as the OpenDataDSL web portal. This page explains how it signs you in, how to use more than one account, and what happens when your sign-in needs renewing.

---

## How the add-in signs you in

The add-in chooses one of two ways to sign you in when it starts. You don't have to set anything.

| Way | When it is used | What you see |
|-|-|-|
| **With your Excel account** | Excel is signed in with the same work account you use for OpenDataDSL, and your version of Excel supports it | Nothing: the add-in signs you in with Excel's account, with no sign-in window |
| **In a sign-in window** | Excel is signed in with a personal account or another company's account, you chose to use a different account, or your version of Excel doesn't support signing in through Excel | A Microsoft sign-in window, where you pick or enter your work account |

Point at your picture in the toolbar to see which account you are signed in with and which way the add-in used (**Signed in via Excel** or **Signed in via browser**).

### Using an account other than Excel's
You may want to use OpenDataDSL with a different account from the one Excel is signed in with: for example, Excel uses your personal Microsoft account but OpenDataDSL needs your work account, or you work with a customer's organisation.

- **Sign in with a different account...** in the profile menu signs you in through a sign-in window, so you can pick any account.
- **Use my Excel account** in the profile menu goes back to signing in with Excel's account. It is shown while Excel's account isn't already in your accounts list.

Once you have more than one account, you can also add and switch accounts as described below.

:::note
A personal Microsoft account (such as an outlook.com or hotmail.com address) can't be used for OpenDataDSL. If Excel is signed in with one, the add-in asks you to sign in with your work account in a sign-in window instead.
:::

---

## Using several accounts

You can keep more than one account signed in to the add-in and switch between them without signing out. This works the same way as in the [web portal](/docs/user/portal/accounts).

![The add-in's profile menu with two accounts: the current account in bold, and a star and × next to the other account](img/accounts-menu.png)

Select your picture in the toolbar to open the profile menu. The **Accounts** section lists the accounts you have used in the add-in on this computer. The account you are using now is shown in bold, and Excel's own account is marked with the Excel icon.

| To… | Do this |
|-|-|
| **Add an account** | Select the add-account icon on the right of the **Accounts** heading, then pick or sign in to the account in the Microsoft sign-in window. Your other accounts stay signed in. |
| **Switch account** | Select the account in the list. The add-in reloads with that account and reopens the screen you were on. |
| **Make an account your primary account** | Select the **star** next to it (see below). |
| **Remove an account** | Select the **×** next to it. This only forgets the account on this computer; its settings come back if you add it again. You can't remove the account you are using now or your primary account. |

### Your primary account
The first account you sign in with becomes your **primary account**. It decides what happens when you sign out:

- **Sign out of this account** (shown while you are using another account) signs out of that account only, removes it from the list and switches back to your primary account.
- **Sign out** (shown while you are using your primary account) signs you out of the add-in completely and clears the list of accounts on this computer.

To make another account your primary account, select the star next to it. The change happens at once, with no reload and no sign-in.

When you have two or more accounts, your picture has a coloured ring: your theme's main colour while you use your primary account, and red while you use another account.

### Each account keeps its own settings
The add-in remembers the server, data environment and screen choices separately for each account, so switching account switches these too. Page and batch sizes are the same for all accounts.

:::caution Workbooks and accounts
The data in a workbook isn't tied to an account. When you refresh, the add-in uses the account you are signed in with **now**. If a workbook was built with data from another organisation, switch to that account before you refresh it.
:::

---

## When your session expires

Microsoft sign-ins don't last for ever. The add-in renews yours in the background while you work, and it handles a computer that has been asleep or lost its network connection:

- When your computer wakes up or the network comes back, the add-in renews your sign-in and reconnects live data (RTD functions) by itself. It keeps trying for up to five minutes.
- If a request is rejected because your sign-in has just expired, the add-in renews it and tries the request again.

When Microsoft needs you to sign in again (if you signed in through a sign-in window, this is usually about once a day), the add-in doesn't keep you waiting. Instead:

1. A yellow message says **Your session has expired. Sign in to continue.**, and a **Sign in** button appears in the toolbar.
2. Select **Sign in** and complete the Microsoft sign-in.
3. The add-in returns to the screen you were on and reconnects live data.

If you are signed in with your Excel account, Excel keeps your sign-in up to date, so you will rarely see this message.

:::info Improved in December 2026
Before this release, an expired sign-in could make the add-in pause for several seconds on every request and then fail, and sometimes only **Fix sign-in...** helped. The add-in now notices an expired sign-in straight away and asks you to sign in.
:::

:::tip
If the add-in keeps asking you to sign in, or signs you in as the wrong account, select **Fix sign-in...** in the profile menu. It clears the saved sign-in details and starts a fresh sign-in.
:::
