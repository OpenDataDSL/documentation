---
title: The OpenDataDSL plugin for Claude
description: Add the OpenDataDSL plugin to Claude, Claude Cowork or Claude Code to connect to your tenant through Fusion AI and to write ODSL scripts, insights and extensions
slug: /product/mcp/claude-plugin
sidebar_position: 1.5
tags: [fusion-ai, mcp, claude, plugin, integration, ai-assistant]
---

# The OpenDataDSL plugin for Claude

The **OpenDataDSL plugin** is the easiest way to use OpenDataDSL from Claude. It works in the Claude apps (web, desktop and mobile), in Claude Cowork and in Claude Code, and it brings two things together:

- **The Fusion AI MCP server**, already configured, so Claude can work with your own tenant: your data, curves, scripts, processes, reports and alerts, always signed in as you.
- **Skills** that teach Claude the OpenDataDSL platform: the ODSL language, the house style for insight pages, the extension manifest and policies, with the reference documentation built in.

With the plugin added there is nothing else to install or configure: no configuration file, no local bridge and no Node.js. The plugin's source is the public GitHub repository [OpenDataDSL/odsl-claude-plugin](https://github.com/OpenDataDSL/odsl-claude-plugin).

---

## What you can do with it

| Ask Claude to... | For example |
|-|-|
| **Find and analyse your data** | "What TTF curves do we have, and how has the front month moved this week?" |
| **Write or fix ODSL** | "Write a process script that loads yesterday's settlement prices and raises an alert if any are missing." |
| **Build an insight report** | "Add an insight on the Curves screen showing which tenors changed most for the selected curve." |
| **Build an extension** | "Build a Positions extension for the trading desk with a positions list and a limits tab." |
| **Investigate a problem** | "Why did the Argus loader fail last night? Show me the log." |
| **Set up automations and processes** | "Email the operations team when ICE.NDEX.NLB is late." |

Claude asks before it saves anything to your tenant, and shows you the scripts, pages or settings it is about to save.

---

## What the plugin includes

| Part | What it does |
|-|-|
| **Fusion AI connector** | The [Fusion AI MCP server](/docs/product/mcp/overview), with every tool listed in [Available Tools](/docs/product/mcp/tools) |
| **ODSL scripting skill** | Writes, explains, fixes and reviews ODSL scripts: functions, processes, transformers, workflows, automations, and reading or saving timeseries, curves, events and master data |
| **Insights and extensions skill** | Builds insight reports and extensions in the house style: pages, partials, insight registrations, feature and data policies, and the extension itself |

Claude uses the skills on its own whenever a request is about OpenDataDSL; you do not need to name them.

---

## Adding the plugin

The plugin is published from the public GitHub repository [OpenDataDSL/odsl-claude-plugin](https://github.com/OpenDataDSL/odsl-claude-plugin), which is also a plugin marketplace: add the repository once, then install the plugin from it. The plugin has also been submitted to Anthropic's plugin directory; once it is listed there you will also find **OpenDataDSL** on the **Discover** tab without adding the repository.

### Claude and Claude Cowork

1. Open Claude (web or desktop) and select **Customize** in the left sidebar. In Cowork, open the **Cowork** tab first.
2. Open the **Plugins** tab, select **Add**, then **Add marketplace**.
3. Choose **Add from a repository** and enter `OpenDataDSL/odsl-claude-plugin`.
4. Open **Discover**, select **OpenDataDSL**, and select **Add**.

Plugins you add are saved to your Claude account, so the plugin is also available in Claude Cowork and in Claude Code when you sign in there with the same account. Plugins are available on Claude Pro, Max, Ultra, Team and Enterprise plans.

### Claude Code

In a Claude Code session:

```
/plugin marketplace add OpenDataDSL/odsl-claude-plugin
/plugin install opendatadsl@opendatadsl
```

Or from your shell:

```
claude plugin marketplace add OpenDataDSL/odsl-claude-plugin
claude plugin install opendatadsl@opendatadsl
```

### Getting new versions

New versions are released to the same repository. In Claude Code, run `claude plugin update opendatadsl@opendatadsl` in your shell to get the latest version, or turn on auto-update for the `opendatadsl` marketplace so new versions arrive by themselves. The repository's [change history](https://github.com/OpenDataDSL/odsl-claude-plugin/commits) shows what changed.

### For your whole organisation

On Claude Team and Enterprise plans an organisation owner can roll the plugin out to everyone: add it to their own account as above, then open it under **Customize > Plugins** and select **Publish to org**, choosing whether it is available to install, installed by default or required. Owners can also upload the plugin as a ZIP file from Organization settings; download it from the repository, and zip the `plugins/opendatadsl` folder.

On Enterprise plans an administrator may limit which marketplaces members can add. If **Add from a repository** is refused, ask your Claude administrator to allow `OpenDataDSL/odsl-claude-plugin`.

:::note
Claude's menus change from time to time. If a step above does not match what you see, see Anthropic's guide to [using plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude).
:::

---

## Signing in

The plugin's Fusion AI connector signs you in with your normal Microsoft/Entra account the first time you connect it:

- **In Claude:** open **Customize > Connectors**, find the plugin's Fusion AI connector and click **Connect**.
- **In Claude Code:** run `/mcp`, select **odsl-fusion-ai** and choose **Authenticate**.

A Microsoft sign-in page opens. Your organisation's single sign-on, multi-factor authentication and conditional access all apply. After that Claude keeps you signed in and renews the sign-in in the background, so you don't sign in again in each chat.

From then on every request runs as **you**, with the same tenant, permissions and policies as in the portal. You never type a password, key or token into the chat. See [Signing In](/docs/product/mcp/signing-in) for how it works.

---

## The plugin or the server on its own?

| | The plugin | The [server on its own](/docs/product/mcp/connect-claude) |
|-|-|-|
| **Set-up** | Add the GitHub repository in Claude, then add the plugin | Edit Claude Desktop's configuration file, or add a custom connector |
| **Where it works** | Claude apps, Claude Cowork, Claude Code | Wherever you configure it |
| **Knowledge of OpenDataDSL** | Built in: the ODSL language, page house style, extension manifest | Only what Claude can look up with the tools |
| **Updates** | New versions are released to the plugin's repository | You keep the configuration yourself |

Use the server on its own for other MCP clients, or when your organisation does not allow plugins. If you have already configured the server by hand, remove that entry once the plugin is added, so Claude does not see the tools twice.

---

## Example: from question to script

> **You:** Which of our gas curves didn't build this morning?
>
> **Claude:** Two curves have no build for today: `NGE.GAS.TTF:SMOOTH` and `NGE.GAS.NBP:SMOOTH`. Both depend on the ICE Endex settlement prices, which arrived 40 minutes late, after the build ran.
>
> **You:** Write a script I can run to rebuild them, and tell me if it fails.
>
> **Claude:** Here is the script. It rebuilds both curves for today and raises an alert if either build fails. I validated it and it has no errors. Shall I save it as `ops\rebuild-smooth-gas-curves`?

See [Build with Claude](/docs/extensions/building/claude) for a full walk-through of building insights and extensions.

---

## Good practice

- **Name the data when you know it.** Curve ids, dataset ids and object types get you the right answer first time.
- **Review before saving.** Claude asks before it saves a script, report, policy or extension; read what it shows you as you would a colleague's change.
- **Try changes in a development environment first** when your tenant has one.
- **Keep scripts in source control.** With Claude Cowork or Claude Code, Claude can write the files it creates into your own folders or repository as well as saving them to the platform.

---

## Troubleshooting

| Problem | What to do |
|-|-|
| Claude does not seem to know OpenDataDSL | Check the plugin is added and switched on under **Customize > Plugins**, and mention OpenDataDSL or ODSL in your request. |
| Claude cannot reach your data | Check the plugin's Fusion AI connector is connected and switched on for the conversation. In Claude Code, run `/mcp` and choose **Authenticate** if it shows as needing authentication. |
| Claude asks you to reconnect | Your sign-in could not be renewed (for example after a password change). Connect the connector again. |
| Claude asks you for a code and a link | You have an older version of the plugin. Update it, or remove and add it again. |
| The Fusion AI tools appear twice | Remove the server you configured by hand, and keep the plugin. |

---

## Next steps

- [Build with Claude](/docs/extensions/building/claude): build insights and extensions from Claude
- [Available Tools](/docs/product/mcp/tools): everything Claude can do in your tenant
- [Sample Questions](/docs/product/mcp/sample-questions): ideas to get started
- [Connecting Claude](/docs/product/mcp/connect-claude): set up the server on its own
