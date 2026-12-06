---
title: Blended ROAS hides the campaign that is losing money
seoTitle: Blended ROAS hides the losing campaign
kicker: An account average above 100% can be one campaign paying for another, and the average cost of a budget step says nothing about what the last dollar bought.
date: 2026-12-06
description: "Why blended ROAS and average CPA mislead app marketers, and how a campaign-by-install-week table and marginal CPA show where the money is lost."
tag: Campaigns
cta: >-
  If your budget decisions are made from an account-level ROAS or an average CPA, the losing campaign and the expensive last step are probably both in there. Send us a spend and revenue export by campaign and install date, and we will build the cohort table and the marginal cost of each budget step from it.
related: payback-calculator
---

Blended ROAS is total revenue divided by total spend across campaigns, and it can sit above 100% while one campaign loses money every week. E2E Apps reads app campaigns two levels down instead: one row per campaign per install week, and the marginal cost of each budget step rather than the average.

Both habits come from the same place. Dashboards default to totals and averages, because they are easy to show. Budget decisions are about the next campaign and the next dollar, and totals hide both.

## How can blended ROAS look healthy when a campaign is losing?

Because a strong campaign pays for a weak one, and the average reports the sum. An illustrative example, not from any client:

| Campaign | Spend | Revenue by day 60 | ROAS |
| --- | --- | --- | --- |
| A | $6,000 | $9,000 | 150% |
| B | $4,000 | $1,200 | 30% |
| **Blended** | **$10,000** | **$10,200** | **102%** |

The account pays back. Campaign B does not come close, and it is 40% of the spend.

## What should the table look like instead?

One row per campaign per install week, with the money in the same row:

- spend
- installs
- trials, if the app has them
- first payments
- net revenue to date, after store commission
- the age of the cohort, so nobody compares a two-week-old week with a ten-week-old one

Read each campaign down its own rows. The question is not whether this week's account ROAS went up, but whether each campaign's cohorts reach payback by the age you set before launch.

On Android, cohorts by install date come cleanly from the store and your subscription backend. On iOS, part of the paid traffic arrives through SKAdNetwork or AdAttributionKit with conversion values instead of user-level revenue, so those rows are an estimate. Mark them as lower confidence, and compare their shape with the Android curve for the same campaign before you act on them.

## Should you switch the losing campaign off?

Not straight away. Test it first, because a campaign that looks bad on its own attributed revenue can be feeding the one that looks good.

Prospecting campaigns often introduce people who install later through a search ad or a retargeting campaign, and the credit goes to the last touch. Switch the prospecting campaign off and the "winner" can lose installs with it.

The cheap test is to halve the weak campaign's budget for a few weeks and watch the strong one. If Campaign A's installs and revenue hold, B was not feeding it, and B can go. If A drops, part of A's result was B's work, and the real question is what the two are worth together.

## What does the next budget step actually buy?

Divide the extra spend by the extra conversions. That is the marginal CPA, and it is the number the decision needs, not the new average.

An illustrative example of one campaign stepped up from $10,000 a day:

| Daily budget | Conversions | Average CPA | Extra spend | Extra conversions | Marginal CPA |
| --- | --- | --- | --- | --- | --- |
| $10,000 | 200 | $50.00 | | | |
| $15,000 | 260 | $57.69 | $5,000 | 60 | $83.33 |
| $20,000 | 300 | $66.67 | $5,000 | 40 | $125.00 |

The average went from $50 to $67, which might still be under your ceiling. The last $5,000 bought conversions at $125, two and a half times the starting cost. If your ceiling is $80, the second step is losing money on every conversion it adds, and the average hid it.

Compare each step's marginal CPA with the most you can afford to pay. If you have not calculated that ceiling recently, [break-even CPI moves every time the paywall changes](/blog/break-even-cpi-moves-with-your-paywall) shows how.

## Which number decides what?

Early numbers move fast and are useful for fast decisions: which creative to keep, which audience to drop. Budget between campaigns waits for cohorts to reach the payback age you wrote down before launch.

A campaign whose users pay quickly can look best on day one and still never pay back, while another starts slower and overtakes it by day 90. Day-one return tells you how fast people pay, not how much.

To see how a cohort's revenue curve turns into a payback day, try your own figures in the [payback calculator](/payback-calculator).
