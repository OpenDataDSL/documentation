---
title: Costs
description: Record what each licence costs and how its price has changed, see the annual cost in one currency, and choose who can see the figures
slug: /extensions/licence-manager/costs
sidebar_position: 6
tags: [extension, data licences, costs, security]
---

# Costs

Recording costs is optional. They are kept apart from the licences, so you can let everyone see the licences and only some people see what they cost.

---

## Costs on a licence

People who may see costs get a **Costs** section on each licence:

| Field | Example | Notes |
|-|-|-|
| Currency | EUR | Three letters |
| Annual fee | 18600 | The yearly fee, whatever the billing |
| Billed | Quarterly | Annually, quarterly, monthly or other |
| Next invoice | 01/01/2027 | |
| Renewal uplift % | 3 | The price increase agreed at renewal |
| PO number, Cost centre | PO-44120, MD-100 | For your finance team |
| Fee applies from | 01/02/2026 | The day the current fee started, usually the start of the current term |
| Cost notes | | |

The costs are saved with the licence when you select **Save**.

---

## Price history

Vendors usually raise their prices at renewal. Each licence keeps its earlier prices, so you can see every increase and argue the next one with the figures in front of you.

![The price history of the ICE Endex licence: EUR 17,800, then 18,600, then 19,500](/img/extensions/licence-manager/price-history.png)

| How a price gets into the history | What happens |
|-|-|
| You change the **Annual fee** or **Currency** and select **Save** | The old price is kept, ending the day before the new one applies from (today when **Fee applies from** is not changed) |
| You **Record a renewal** and enter the **New annual fee** | The old price is kept up to the end of the old term, and the new fee applies from the day after |
| You select **Add an earlier price** | Enter the period, fee, currency and a note for a price from before you started using Data Licences, then select **Save** |

The **Change** column compares each price with the one before it in the same currency, for example **+4.8%**. Select the cross next to an earlier price to remove it, then **Save**. The history is part of the costs, so only people who may see costs can see it, and it never appears in the licence's own history.

---

## The Costs tab

![Northgate's licence costs](/img/extensions/licence-manager/costs.png)

The first figure at the top is the annual cost of all current licences in your **reporting currency**; the next ones give the total in each currency the fees are in, then the next invoice and how many current licences have no fee recorded.

The table lists each licence's fee in its own currency and converted to the reporting currency, the **Last change** (the current price against the one before it, from the price history), billing, next invoice, the fee per permitted user, the renewal uplift and the PO number and cost centre, with totals by currency and the total in the reporting currency. Licences that are no longer current are listed while they have costs recorded, but left out of the totals.

---

## Totals in one currency

Choose the currency to total in with **Show totals in** at the top of the table: EUR, USD, GBP, NOK, SEK, DKK, CHF, PLN, JPY or any currency your fees are in. The choice is saved for everyone in your company and is also used for the **Annual cost** figure on the other tabs.

Fees are converted with the latest ECB euro reference rates published on the platform (the public timeseries `#ECB_FX.EURUSD:SPOT`, `#ECB_FX.EURNOK:SPOT` and so on). The line under the table names the date of the rates and each rate used, for example *1 EUR = 11.6120 NOK*. A currency with no ECB rate is left out of the converted total, which is then marked with an asterisk and named under the table.

:::note
The conversion uses today's rate for every licence. It shows what your licences cost at current exchange rates, not what was actually invoiced.
:::

---

## Who can see costs

Two security policies come with the extension:

| Policy | Gives access to | Members when installed |
|-|-|-|
| `DataLicences` | The licences | Everyone (`*`) |
| `DataLicenceCosts` | The costs | Everyone (`*`) |

To let only your finance team and the licence owners see costs, change the members of `DataLicenceCosts` to a policy user group with those people (see the [Group Manager](/docs/extensions/group-manager/overview)). Everyone else then sees the licences with no Costs tab, no cost figure at the top and no Costs section, and nothing they save touches the costs.

:::caution
Changing the members of `DataLicences` decides who can see and change the licences at all. Keep the account the reminder process runs as among its members, or the daily check cannot read the licences.
:::

---

## Next

[Reference](/docs/extensions/licence-manager/reference): where everything is kept, the rules in detail and troubleshooting.
