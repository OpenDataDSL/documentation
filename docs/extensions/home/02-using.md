---
title: Using the Home page
description: The Home page, the groups and Needs you now, searching for a task, asking Fusion AI, and opening a task
slug: /extensions/home/using
sidebar_position: 2
tags: [extension, home, tasks, alerts]
---

# Using the Home page

Open the Home page from **Information > Tasks**. Once the portal shows extension views as its home screen, it is also the first page you see when you sign in.

---

## The page

The page opens with the date and a greeting, the question **What do you want to do today?**, a box to describe what you want to do, **My tasks** and **All tasks**, and a row of buttons for the groups.

**My tasks** are the tasks you chose for your home page; until you choose, the tasks most people start with. **All tasks** are every task your team has. See [Your own tasks](/docs/extensions/home/my-tasks) to choose yours, add tasks to your list and make tasks of your own.

Below them are the tasks, in their groups: **Check**, **Find**, **Build**, **Deliver** and **Support**, then any groups your extensions add. Within a group the most important tasks come first.

**Help**, next to **New task**, opens this guide in a new tab. The **New task** and **Choose your tasks** windows have a **Help** link of their own, at the top right.

---

## Needs you now

A task with open alerts moves out of its group to the top of the page, under **Needs you now**.

![Tasks with open alerts under Needs you now](/img/extensions/home/needs-you-now.png)

- The **badge** in the corner shows how many alerts are open. Its colour is the priority of the most urgent one: dark red for critical, red for high, amber for medium, blue for low.
- The tile names the most urgent alert, for example **Critical: ICE settlement loader failed: vendor file missing**.
- The label at the bottom counts the alerts in the task's own words: **2 issues**, **1 late delivery**, **1 failed export**.

The most urgent task comes first: the highest alert priority, then the most open alerts.

A task that watches alerts and has none open says so, for example **All on time** or **Builds OK**, so you can see at a glance that it was checked.

**Update your extensions** counts something else: the extensions installed in your tenant that have a newer published version. It moves under **Needs you now** while there is one to install, names them (for example **Integration 5 to 6, Molecule 1 to 3**), and says **All up to date** otherwise. See [Updating your extensions](#updating-your-extensions).

The page checks the alerts again every 2 minutes while it is showing, and when you come back to it. When an alert is closed, its task goes back to its group.

:::note
The counts come from your open alerts, and the shared alerts about the common and public datasets your team follows. If your alerts cannot be read (for example, the Alerts extension is not installed), the tasks show without counts and the page says so under the group buttons.
:::

---

## Updating your extensions

The **Update your extensions** task opens **Manage > Extension updates**: every extension installed in this tenant and environment, with the version you have and the latest published version and its date. The ones with a newer version come first.

- **Update** on a row asks you to confirm, then installs the new version of that extension. **Update all** updates every one with a newer version, the ones others depend on first (for example Integration before its Molecule plug-in).
- Updating works like installing the extension again: its upgrade script runs, and your changes to its policies are kept. It applies to everyone in the tenant and environment, so it needs the right to install extensions; if you do not have it, the row says so.
- Reload the portal afterwards to use the new versions.
- **Saved here** marks an extension saved in your tenant rather than installed from the catalogue, and **Not in the catalogue** one that is no longer published: neither is updated.

Each extension's own screens also show a small card when a newer version of it is published. See [Update notices](/docs/extensions/building/publishing#update-notices).

---

## Choosing a group

The buttons under **My tasks** and **All tasks** show one group at a time. **All groups** shows them all again. **Needs you now** shows only the tasks with open alerts, with the number of them on the button.

---

## Searching for a task

Type what you want to do in the box. The search looks through every task, not only yours, so you can find a task and add it to your list with **+**. The tasks are narrowed as you type: every word you type must appear in the task's name, its description, the group, or the extra words the task is known by. For example, **curve** finds **Create or update a curve**, and **cron** finds **Review automations** even when it is not on your page.

![Searching for a curve task](/img/extensions/home/search.png)

### Asking Fusion AI

When nothing matches, press **Go** and Fusion AI picks up to three tasks that fit what you wrote.

![Fusion AI suggesting tasks](/img/extensions/home/fusion-ai.png)

**Show my tasks** clears the search. The question is saved in your Fusion AI chat history, under the Home category, and uses Fusion AI tokens like any other question.

---

## See all tasks

**See all tasks** at the bottom of My tasks says how many more tasks there are and opens **All tasks**. Before you choose your tasks, a few tasks are left off the page to keep it short; one of them with open alerts is still shown under **Needs you now**.

---

## Opening a task

Choose a task to open the screen that does the job:

- Most tasks open an extension's screen, such as **Alerts**, **Validation** or **Export**.
- Some open a screen of the portal, such as **Data**.
- An extension can also open a web page, in a new browser tab.

The bottom right of each task says where it goes, for example **Smart Data > New** or **Information > Data**. A task that opens a web page shows the site's name and an arrow pointing out of the box. Rest the pointer on a task to read it in full, for example **Opens Smart Data, ready to create a new one**.

The task opens in the portal like any menu item, with the menu showing where you are. If you cannot use the screen it opens, for example its extension is not installed in this environment or you do not have access to it, the page tells you instead.

:::tip
Press **/** anywhere on the page to jump to the search box.
:::

---

## On a phone

The page works at phone width: the tasks stack in one column, with the tasks that need you first.

![The Home page on a phone](/img/extensions/home/phone.png)
