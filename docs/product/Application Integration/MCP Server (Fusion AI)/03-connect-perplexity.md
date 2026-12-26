---
title: Connecting Perplexity
description: Add the Fusion AI MCP server to Perplexity as a custom remote connector
slug: /product/mcp/connect-perplexity
sidebar_position: 3.1
tags: [fusion-ai, mcp, perplexity, integration]
---

# Connecting Perplexity to the Fusion AI MCP Server

Perplexity can connect to remote MCP servers as a **custom remote connector**. Custom connectors are available on Perplexity's paid plans (Pro, Max and Enterprise). Perplexity moves its menus around fairly often, so treat the menu names below as a guide.

:::note
Perplexity talks to the hosted MCP endpoint directly. There is nothing to install and no config file to edit.
:::

## Personal accounts (Pro and Max)

### 1. Open the connector settings

In Perplexity, open **Plugins** in the sidebar. If you don't see it, use **Customize > Connectors** instead.

### 2. Add the connector

Click **Add custom > Connector > Add MCP connector** (on some versions this is a **+ Custom connector** button), choose **Remote**, and fill in:

| Field | Value |
|---|---|
| Name | OpenDataDSL Fusion AI |
| MCP Server URL | `https://ai.api.opendatadsl.com/api/mcp` |
| Description | Fusion AI tools for the OpenDataDSL platform |
| Authentication | **OAuth** |
| Transport | **Streamable HTTP** |

Choose **OAuth** for authentication and leave the client ID and secret empty: Perplexity finds the sign-in settings and registers itself with the server. A Microsoft sign-in page opens; sign in with your normal Microsoft/Entra ID account. See [Signing In](/docs/product/mcp/signing-in).

Make sure the URL is exactly the address above, ending in `/api/mcp`.

### 3. Confirm and add

Tick the box confirming you understand the risks of custom connectors, then click **Add**. The connector appears on your **Plugins** page. Click its card to enable it.

### 4. Ask a question

Start a new thread, make sure **OpenDataDSL Fusion AI** is switched on in the sources or connectors menu next to the message box, and ask something that needs your data, for example *"Who am I in OpenDataDSL?"*. Perplexity calls Fusion AI as you, with the access your own OpenDataDSL account has.

## Enterprise organizations

On Perplexity Enterprise, members can only add custom connectors if an admin allows it. An admin has two options, both under **Enterprise settings > Connectors** (the **Connector permissions** section):

- **Let members add it themselves:** turn on **Allow members to add custom connectors** (it is off by default). Each member then follows the personal steps above.
- **Add it once for everyone:** use **Add organization-wide remote connectors** (or **+ Custom connector**) with the same values as the table above, then share it with the organization from the **Permissions** screen. Organization-wide connectors can take a little while to appear for members.

Either way, every member signs in with their own Microsoft account, so each person only sees the data their own OpenDataDSL account can access.

## Troubleshooting

- **No option to add a custom connector:** custom connectors need a paid plan. On Enterprise, ask your Perplexity admin to allow members to add custom connectors, or to add Fusion AI for the whole organization.
- **"Validation failed" when adding the connector:** check the URL is exactly `https://ai.api.opendatadsl.com/api/mcp`, the transport is **Streamable HTTP** and authentication is **OAuth**.
- **Connector added but Perplexity doesn't use it:** check the connector is switched on for the current thread, then ask a question that clearly needs OpenDataDSL data.
- **"Approval required" on the Microsoft sign-in page:** your organisation requires an administrator to approve the OpenDataDSL app first. Ask your IT team to approve it, then sign in again.
- **Connector was set up with the older address ending `/runtime/webhooks/mcp`:** that address and its sign-in codes are being retired. Remove the connector and add it again with the address above and **OAuth**.
