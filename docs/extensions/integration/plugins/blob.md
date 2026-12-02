---
title: The Azure Blob Storage plug-in
description: Writes curves, timeseries and options as CSV or JSON files to a container in Azure Blob Storage
slug: /extensions/integration/plugins/blob
sidebar_position: 3
catalog_title: Azure Blob Storage
catalog_image: /img/extensions/integration/blob-card.png
plugin_id: odsl.integration_blob
plugin_sends: [Curves, Timeseries, CSV, JSON]
tags: [extension, integration, plug-in, generic, azure, blob, files, csv]
---

# The Azure Blob Storage plug-in

The Azure Blob Storage Integration extension (`odsl.integration_blob`) writes curves, timeseries and options as CSV or JSON files to a container in your Azure Blob Storage account, for systems that pick files up from storage.

---

## What it needs

Once installed, add a system that sends with it: select **New system** and choose **Azure Blob Storage** under **Sends with**. The plug-in's codes, settings and secrets are listed on the system's **System setup** tab. Each system on the plug-in has its own secrets, groups and daily report, and its own codes when you choose them (see [The codes a system sends with](/docs/extensions/integration/how-it-works#the-codes-a-system-sends-with)).

![The System setup tab of a system on Azure Blob Storage with its identity, group settings and secrets](/img/extensions/integration/blob-plugin.png)

| Kind | Name | What it is |
|-|-|-|
| Identity | `blob_code` | The code the receiving system knows the data by. Left empty, the data id is sent, such as `NGE.GAS.TTF:MID`. |
| Group setting | **Container URL** (`url`) | `https://<account>.blob.core.windows.net/<container>`, optionally followed by a folder. |
| Group setting | **File format** (`format`) | `csv` or `json`, set on the group's **Transform** tab, `csv` for a new group. `csv`: one row per value; `json`: the item message, or all of them with their group. With a template the files are its text. See [Transforming what is sent](/docs/extensions/integration/transform). |
| Group setting | **CSV columns** (`columns`) | Optional, CSV files: the columns of the files in order, chosen on the **Transform** tab. Left out, the standard columns. See [CSV columns](/docs/extensions/integration/plugins/generic-content#csv-columns). |
| Group setting | **File name** (`fileName`) | `{group}_{yyyymmdd}.{ext}` unless you change it. A pattern of the file name: see [File names](/docs/extensions/integration/plugins/generic-content#file-names). |
| Group setting | **Messages** (`layout`) | `item` or `group`, `group` unless you change it. `item`: one message or file per data item; `group`: one for the whole run. |
| Group setting | **Mustache template** (`transformer`) | Optional, set on the group's **Transform** tab: the name of a mustache script (`#` for a public one), or the template text, to transform the data with. Its text is sent instead of the JSON or CSV. See [Transforming with a Mustache template](/docs/extensions/integration/plugins/generic-content#transforming-with-a-mustache-template). |
| Group setting | **Content type** (`contentType`) | With a template, set on the **Transform** tab: the content type of its text, such as `text/csv` or `application/xml`, `text/plain` unless you change it. A file gets the matching `{ext}`. |
| Group setting | **Send** (`send`) | Ticked unless you change it. Untick for a dry run: everything is built and counted, nothing is sent. |
| Secret, kept in `integration_blob_accountkey` | **Storage account key** (`accountKey`) | The access key of the storage account (Access keys in the Azure portal). |

Set the secret values in the **Secrets** part of the system's **System setup** tab (see [Getting started](/docs/extensions/integration/getting-started#2-set-the-secrets)). A group can use its own secret records instead, named on its **Settings** tab, for example to send to a second account.

---

## How it sends

With **Messages** set to `group` (the default), a run writes one file holding every curve and timeseries of the group. With `item`, it writes one file for each; `_{code}` is added to the file name when the pattern has no `{code}`, so the files do not overwrite each other.

The file goes to the URL in the group settings followed by the file name, for example `https://nge.blob.core.windows.net/marks/daily/GT_20261103.csv`. A file of the same name is replaced, so a rerun for a date writes the same file again.

What each message or file holds, the CSV columns and the file names are the same for every generic plug-in: see [What the generic plug-ins send](/docs/extensions/integration/plugins/generic-content).

The plug-in signs in with the storage account key. Keep it in the **Storage account key** secret; it is never shown on the screens. A run without it stops with `Set the secret integration_blob_accountkey (the storage account key) on the System setup tab of the Integrations screen`.

---

## Examples

Northgate Energy writes a CSV file a day for its data warehouse, in a folder per month:

| Setting | Value |
|-|-|
| **Container URL** | `https://ngedata.blob.core.windows.net/marks` |
| **File format** | `csv` |
| **File name** | `{yyyy}/{mm}/{group}_{yyyymmdd}.{ext}` |
| **Messages** | `group` |

The run for 3 November 2026 writes `https://ngedata.blob.core.windows.net/marks/2026/11/NGE_CURVES_20261103.csv`.

---

## One plug-in, several destinations

Each group sending to Azure Blob Storage has its own settings, so groups can already send to different containers or folders. To keep destinations apart, with their own secrets, codes, report and groups, add a system for each one on this plug-in: select **New system** and choose **Azure Blob Storage** under **Sends with**, or **Copy to a new system** on a system's **System setup** tab (see [Copying a system](/docs/extensions/integration/custom-systems#copying-a-system)). The plug-in is installed once, and every system on it gets its updates. Northgate has two, **Desk blob** and **Finance blob**, each writing to its own container with its own storage account key.

---

## Next

- [All plug-ins](/docs/extensions/integration/plugins): every system with a ready-made plug-in.
- [What the generic plug-ins send](/docs/extensions/integration/plugins/generic-content): the messages, rows and file names.
- [Integration reference](/docs/extensions/integration/reference): where everything is kept, and troubleshooting.
