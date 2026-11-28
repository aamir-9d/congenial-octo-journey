# SEO prompt set two, phase A: audit (28 November 2026)

**Audit only. Nothing on the site has been changed.** Every edit below is a
proposal awaiting the owner. Approve items by number from section 6.

Checked against the built site (`npm run build`, `dist/`) on branch
`seo-prompt-set-two`. Plan: `docs/implementation-plans/seo-prompt-set-two-plan.md`.

## 1. Summary: the five most important findings

1. **Two existing in-post links break on the trailing-slash copies.** Posts
   link to other posts by bare slug (`(the-dialog-between-the-trial-button-and-the-trial)`).
   The build also serves every page at a trailing-slash address
   (`/blog/where-churn-shows-up-in-your-numbers/`), and from there a bare slug
   resolves to `/blog/where-churn-shows-up-in-your-numbers/the-dialog-…`, which
   does not exist. Root-relative `/blog/…` links work from both. (Item 1.)
2. **Most third-party figures in the posts have no source link.** No indexed
   post links to a source. The Google Play figures in
   `involuntary-churn-failed-payments`, `between-cancel-and-cancelled` and
   `renewals-happen-while-your-app-is-closed` (Truecaller), and the Google Ads
   rules of thumb in `the-learning-period-is-a-line-in-your-budget`, are
   attributed in the text but cannot be checked by the reader. The service
   pages, by contrast, link Apple, AppsFlyer and RevenueCat documentation.
   (Items 9 to 11.)
3. **The homepage and the audit service page target the same phrase.** Titles:
   "Mobile Attribution Audits for Subscription Apps" (homepage) and "Mobile
   Attribution Audit for Subscription Apps" (`/services/mobile-attribution-audit`).
   H1s match the same way. `/faq` ("Mobile attribution audit FAQ") and
   `/mmp-audit-findings` add to it. One page should own the phrase. (Item 8.)
4. **The striking-distance page does not use its query.** `/blog/app-quality-is-an-ad-serving-gate`
   ranks 14.7 for "in-app ad quality", but neither the title, an H2 nor the first
   paragraph says "ad quality". The post is about the store's quality score of
   the *app* (including ad load), not the quality of the ads; a searcher may
   want something else. Small heading and description edits fit the post
   honestly; no other page links to it. (Items 2 to 6.)
5. **The topic map is lopsided.** `/services/att-consent-timing` has no
   supporting post; four posts point to subscription revenue tracking and five
   campaign posts point to the payback calculator because there is no paid
   media pillar. The next posts should fill ATT, SKAN schema and event mapping
   first. (Section 4.)

## 2. On-page keyword check (homepage and five service pages)

Read from the built HTML. ✓ = keyword present; ~ = partly (a close variant);
✗ = absent. None of these pages has content images except the homepage
(four decorative photographs whose alt text describes the person, which is
correct; keyword alt text would be stuffing).

| Page | Main keyword | Title | Meta description | H1 | An H2 | First paragraph | Image alt | URL |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile attribution audit | ✓ | ✓ | ✓ | ~ "Attribution audits and fixes…" | ~ "find what your MMP setup gets wrong" | n/a (people photos) | n/a (root) |
| `/services/mobile-attribution-audit` | mobile attribution audit | ✓ | ~ "An independent audit of your AppsFlyer…" | ✓ | ✓ "When do you need an attribution audit?" | ✓ | none | ✓ |
| `/services/skan-adattributionkit-setup` | SKAN setup (SKAdNetwork) | ✓ | ✓ | ✓ | ✓ "Common SKAN setup mistakes" | ✓ | none | ✓ |
| `/services/att-consent-timing` | ATT prompt timing | ✓ | ✓ | ✓ | ✓ "How to test ATT timing before release" | ~ "Apple's tracking prompt" (no "ATT") | none | ✓ |
| `/services/event-tracking-plan` | event tracking plan | ✓ | ✓ | ✓ | ~ "Common tracking plan mistakes" | ✓ | none | ✓ |
| `/services/subscription-revenue-tracking` | subscription revenue tracking | ✓ | ~ names renewals, trials, refunds | ✓ | ✓ "How to check your subscription revenue tracking" | ✓ | none | ✓ |

Clear fails worth a small fix: the ATT first paragraph (item 7) and the audit
meta description (item 13). The homepage partials are left: its headline and
lead were approved, and the bigger question is item 8.

## 3. Internal links

### The striking-distance page

`/blog/app-quality-is-an-ad-serving-gate`, query "in-app ad quality",
Search Console position 14.7.

| Element | Current | Has "ad quality"? |
| --- | --- | --- |
| Title (h1) | Your app's quality score decides whether your ads run at all | No ("quality score", "ads") |
| `seoTitle` | Your app quality score decides if your ads run | No |
| H2s | Stores score your app, and the score gates inventory · Two shapes this takes · The part that is hard to hear · Which is also the opportunity · What to do about it | No |
| First paragraph | Here is a failure that reliably sends media teams down the wrong path for a week. | No |
| Meta description | Stores score apps on uninstalls, engagement, ad load and stability, and that score gates ad inventory. No bid change or support ticket overrides it. | No |
| Inbound links from other pages | none in body copy | — |

The closest existing wording is the bold label "In-app experience. Ad load,
general usability…". Proposed: name "quality" and "ad inventory" in the first
H2 (item 2) and "app quality" in the description (item 3). The first paragraph
is a deliberate hook; changing it is not proposed. The exact phrase "in-app ad
quality" is not proposed anywhere: it would claim the post covers the quality
of the ads shown, which it does not.

### Proposed links to it

Link form: root-relative `/blog/…` (see item 1), not the bare slug the two
existing post-to-post links use. Each target resolves to
`dist/blog/app-quality-is-an-ad-serving-gate.html`.

| # | Source page | Current sentence | Proposed sentence | Anchor |
| --- | --- | --- | --- | --- |
| 4 | `/blog/the-learning-period-is-a-line-in-your-budget` ("Spend dropped suddenly.") | A top-performing asset paused, a target moved more than a fifth, or a policy disapproval will each do this. | A top-performing asset paused, a target moved more than a fifth, or a policy disapproval will each do this; so can [a drop in the app's store quality score](/blog/app-quality-is-an-ad-serving-gate), which no change log shows. | a drop in the app's store quality score |
| 5 | `/blog/the-strategy-was-right-the-traffic-was-wrong` ("What was actually shipped") | The portfolio's first run opened with a splash interstitial ad. | The portfolio's first run opened with a splash interstitial ad, [first-run ad load that stores also score](/blog/app-quality-is-an-ad-serving-gate). | first-run ad load that stores also score |
| 6 | `/blog/creative-coverage-is-an-inventory-key` ("The short version") | Creative coverage decides which auctions you are allowed to enter. | Creative coverage decides which auctions you are allowed to enter, as long as [the app's own quality score](/blog/app-quality-is-an-ad-serving-gate) keeps the store's surfaces open. | the app's own quality score |

Each extension restates what the target post says (the score can drop after a
release or an uninstall spike and is invisible in the ad account; first-run
ad load is scored; the score gates the store's surfaces). Item 6 adds the most
new meaning to its sentence, so it is P3.

Not proposed: service pages. No service copy discusses app quality, ad load or
ad serving. The nearest is the audit page's mistake "Uninstall measurement is
off", whose only linkable field is the fix ("Complete the push setup and
monitor by source"); a link there would need a new claim. `/automation` names
"Ad monetisation checks" in a data list with no prose to extend.

## 4. Topic map

### Every indexed page

| Page | Topic | Role | Main keyword | Supports (posts: `related`) | Status |
| --- | --- | --- | --- | --- | --- |
| `/` | The consultancy | Hub | mobile attribution audit | all pillars | Live; overlaps item 8 |
| `/services` | Service index and bundles | Pillar | mobile attribution services | — | Live |
| `/services/mobile-attribution-audit` | Attribution audit | Pillar | mobile attribution audit | — | Live |
| `/services/skan-adattributionkit-setup` | SKAN / AdAttributionKit | Pillar | SKAN setup | — | Live |
| `/services/att-consent-timing` | ATT prompt order | Pillar | ATT prompt timing | — | Live; **no supporting post** |
| `/services/event-tracking-plan` | Event tracking plan | Pillar | event tracking plan | — | Live |
| `/services/subscription-revenue-tracking` | Subscription revenue in the MMP | Pillar | subscription revenue tracking | — | Live |
| `/payback-calculator` | Payback day per install | Pillar (tool) | app payback calculator | — | Live |
| `/automation` | MCP in Claude and ChatGPT | Pillar | app growth reporting in Claude | — | Live; no supporting post |
| `/mmp-audit-findings` | What audits find | Pillar | mobile attribution audit findings | — | Live; not a `related` option |
| `/case-studies` | Case summaries | Hub | mobile attribution case studies | — | Live |
| `/blog` | Post index | Hub | mobile attribution blog | — | Live |
| `/faq`, `/about`, `/products` | FAQ, company, tools | Support | — | — | Live |
| `/privacy`, `/terms`, `/mcp/privacy`, `/mcp/terms` | Legal | — | — | — | Live |
| `/blog/the-dialog-between-the-trial-button-and-the-trial` | Paywall case study | Cluster | paywall case study | mobile-attribution-audit | Live; weak fit (a paywall story, not an audit) |
| `/blog/leveraging-skan-for-ios` | How SKAdNetwork works | Cluster | how SKAdNetwork works | skan-adattributionkit-setup | Live |
| `/blog/conversion-after-the-buy-button` | Billing sheet conversion | Cluster | billing sheet conversion | event-tracking-plan | Live; weak fit |
| `/blog/renewals-happen-while-your-app-is-closed` | Server renewals, RTDN | Cluster | renewals not in MMP | subscription-revenue-tracking | Live |
| `/blog/between-cancel-and-cancelled` | Cancellation funnel | Cluster | subscription cancellation flow | subscription-revenue-tracking | Live |
| `/blog/involuntary-churn-failed-payments` | Grace period, account hold | Cluster | involuntary churn | subscription-revenue-tracking | Live |
| `/blog/where-churn-shows-up-in-your-numbers` | Churn decomposition | Cluster | subscription churn metrics | subscription-revenue-tracking | Live |
| `/blog/app-quality-is-an-ad-serving-gate` | Store quality gate | Cluster | app quality score ads | payback-calculator | Live; striking distance |
| `/blog/creative-coverage-is-an-inventory-key` | Asset coverage | Cluster | app campaign creative assets | payback-calculator | Live |
| `/blog/one-campaign-per-language` | Language campaigns | Cluster | campaign per language | payback-calculator | Live |
| `/blog/the-learning-period-is-a-line-in-your-budget` | Learning period | Cluster | app campaign learning period | payback-calculator | Live |
| `/blog/the-strategy-was-right-the-traffic-was-wrong` | Copied paywall, wrong traffic | Cluster | paywall strategy ad-monetised apps | payback-calculator | Live |

Three posts are `noindex` and left out: `app-conversion-rate-analysis-in-python`,
`master-onboarding-insights-with-pandas`, `mastering-jql-in-javascript`.

### Gaps and pile-ups

- **No supporting post:** `/services/att-consent-timing`. Also `/automation`
  and `/mmp-audit-findings` (the latter cannot be chosen in `related` today).
- **Same service, several posts:** `subscription-revenue-tracking` (4:
  renewals, between-cancel, involuntary-churn, where-churn); `payback-calculator`
  (5: app-quality, creative-coverage, one-campaign, learning-period, strategy).
  The five campaign posts land on the calculator because no paid media service
  page exists.
- **Thin support:** the audit, SKAN and event pages each have one post, and two
  of those three are weak fits.

### Suggested order for the next five posts (topics only)

1. Why an install arrives without the advertising ID after the user said yes (ATT order and wait time). Fills the empty pillar.
2. A SKAN conversion schema for a three-day trial app. Supports SKAN; the current post covers postbacks, not schemas.
3. Which events to send to Google Ads and Meta from a subscription app. Supports the event plan with a real fit.
4. Web-to-app: carrying the click through the store link. Supports the audit page and the "web-to-app gap" on `/services`.
5. Impression-level ad revenue in the MMP for ad-monetised apps. Gives the campaign and ad-quality posts a measurement anchor.

No URL changes proposed.

## 5. Content audit table

Columns: a) covers the topic fully for its reader; b) written for the reader;
c) facts checkable or sourced; d) language clean, active voice; e) not
duplicated elsewhere (overlap named). Proposals only.

| Page | a | b | c | d | e | f) Main problem | g) Proposed fix |
| --- | --- | --- | --- | --- | --- | --- | --- |
| /services/mobile-attribution-audit | Yes | Yes | Yes (method page) | Yes | Overlaps the homepage on its main phrase | Competes with `/` | Item 8 |
| /services/skan-adattributionkit-setup | Yes | Yes | Yes, Apple links | Yes | Postback copies also in `leveraging-skan-for-ios` | Lead uses "E2E Apps sets up" while others use "I" | Owner's open I/we decision |
| /services/att-consent-timing | Yes | Yes | Yes, AppsFlyer and RevenueCat links | Yes | SDK-before-consent also a mistake on the audit page (by design: this page owns it) | First paragraph never says "ATT"; no supporting post | Items 7 and post topic 1 |
| /services/event-tracking-plan | Mostly: no example of a partner mapping table | Yes | Own method; no external claims | Yes | None | Partner mapping is listed, not shown | Item 15 |
| /services/subscription-revenue-tracking | Yes | Yes | Yes, RevenueCat link | Yes | `renewals-happen…` covers the same gap (intended pair) | None significant | — |
| app-quality-is-an-ad-serving-gate | Yes for the mechanism | Yes | Own case caveated; the store mechanism has no source and does not name the platform | Yes | None | Query mismatch; unsourced mechanism; no inbound links | Items 2 to 6, 12 |
| between-cancel-and-cancelled | Yes | Yes | Google Play figure ("up to a 2% decrease") not linked | Yes | Grace period and RTDN also in `involuntary-churn…` and `renewals…` | Unlinked figure | Item 9 |
| conversion-after-the-buy-button | Yes | Yes | Play roadmap claims not linked | Yes | None | Unlinked claims; bare-slug link breaks on slash URL | Items 1, 9 |
| creative-coverage-is-an-inventory-key | Yes | Yes | Auction mechanics stated as "roughly", not linked | Yes | Auction relevance also explained in `one-campaign-per-language` | Minor repetition | None needed |
| involuntary-churn-failed-payments | Yes | Yes | Google's figures (8%, 35%, roughly 2×, +57%, up to 10%, ~80% by day 7) and the window limits are attributed but not linked | Yes | Overlaps `between-cancel…` | Highest-risk unlinked figures on the site | Item 9 (P1) |
| leveraging-skan-for-ios | Partly: no AdAttributionKit, no schemas | Mostly; older LinkedIn piece | No Apple links | Some passive constructions | Postback copies also on the SKAN page | Dated; fraud section off-topic | Item 14 |
| one-campaign-per-language | Yes | Yes | Mechanism, no figures | Yes | Auction relevance with creative-coverage | None significant | — |
| renewals-happen-while-your-app-is-closed | Yes | Yes | Truecaller figures say "published by Google" but no link | More passive than the rest | Intended pair with the subscription page | Unlinked case figures | Item 10 |
| the-dialog-between-the-trial-button-and-the-trial | Yes | Yes | Own data, charts, limits stated | Yes | Summarised on `/case-studies` (intended) | `related` points to the audit page; weak fit | Item 16 |
| the-learning-period-is-a-line-in-your-budget | Yes | Yes | "About 20 per cent", "roughly 100 conversions", "~14 days" read as Google guidance; not linked | Yes | Thin creative also in creative-coverage | Unlinked rules of thumb | Item 11 |
| the-strategy-was-right-the-traffic-was-wrong | Yes | Yes | Own case; competitor revenue "several hundred thousand dollars a month" has no basis given | Yes | Summarised on `/case-studies` (intended) | One unsupported estimate | Item 17 |
| where-churn-shows-up-in-your-numbers | Yes | Yes | Framework; no external claims | Yes | Overlaps between-cancel and involuntary-churn at the edges | Bare-slug link breaks on slash URL | Item 1 |

## 6. Every proposed change

Priority: P1 fix soon; P2 worth doing; P3 optional.

| # | Page | Current text | Proposed text | Reason | Priority |
| --- | --- | --- | --- | --- | --- |
| 1 | `where-churn-shows-up-in-your-numbers.md` and `conversion-after-the-buy-button.md` | `](the-dialog-between-the-trial-button-and-the-trial)` | `](/blog/the-dialog-between-the-trial-button-and-the-trial)` | Bare slug 404s from the trailing-slash copy of each page | P1 |
| 2 | `app-quality-is-an-ad-serving-gate.md`, first H2 | Stores score your app, and the score gates inventory | Stores score your app's quality, and the score gates ad inventory | Names the topic in an H2; no fact changes | P2 |
| 3 | same, `description` | Stores score apps on uninstalls, engagement, ad load and stability, and that score gates ad inventory. No bid change or support ticket overrides it. | Stores score app quality on uninstalls, engagement, ad load and stability, and that score gates ad inventory. No bid change or support ticket overrides it. | Puts "quality" and "ad load" together in the snippet; 155 characters (limit 160) | P2 |
| 4 | `the-learning-period-is-a-line-in-your-budget.md` | See section 3, row 4 | See section 3, row 4 | Inbound link to the striking-distance page | P1 |
| 5 | `the-strategy-was-right-the-traffic-was-wrong.md` | See section 3, row 5 | See section 3, row 5 | Inbound link | P2 |
| 6 | `creative-coverage-is-an-inventory-key.md` | See section 3, row 6 | See section 3, row 6 | Inbound link; adds the most to its sentence | P3 |
| 7 | `services.ts`, ATT `lead` | If your MMP sends its first message before the user answers Apple's tracking prompt, … | If your MMP sends its first message before the user answers Apple's App Tracking Transparency (ATT) prompt, … | Only service page whose first paragraph misses its keyword | P2 |
| 8 | `src/pages/index.astro`, `title` | Mobile Attribution Audits for Subscription Apps — E2E Apps | Mobile Attribution & Growth for Subscription Apps — E2E Apps (60 characters, at the limit) | Leaves "attribution audit" to the service page. Owner decision: the current title was approved today | P2 |
| 9 | `involuntary-churn-failed-payments.md`, `between-cancel-and-cancelled.md`, `conversion-after-the-buy-button.md` | Google Play figures and features stated without links | A link on each figure to the Google page it comes from | Readers and assistants can check them. Source URLs to be found; none are supplied here | P1 |
| 10 | `renewals-happen-while-your-app-is-closed.md` | Those are Truecaller's numbers on Truecaller's product, published by Google, … | Same sentence with "published by Google" linked to the published case | As item 9 | P1 |
| 11 | `the-learning-period-is-a-line-in-your-budget.md` | "no more than about 20 per cent", "roughly 100 conversions" | Same wording, each linked to the Google Ads guidance it reflects, or marked as experience if there is none | As item 9 | P2 |
| 12 | `app-quality-is-an-ad-serving-gate.md` | App store platforms maintain a quality assessment of every app, … | Name the platform and link its public documentation, if one exists; otherwise say it is observed, not documented | The post's central claim is unsourced | P2 |
| 13 | `services.ts`, audit `description` | An independent audit of your AppsFlyer, Adjust or Singular setup: … | An independent mobile attribution audit of your AppsFlyer, Adjust or Singular setup: … (152 characters) | Keyword in the snippet | P3 |
| 14 | `leveraging-skan-for-ios.md` | H2 "How MMPs can reduce your ad spend by preventing ad fraud" and its section | Remove the section, or move it to its own post; add one line pointing to the SKAN service page for AdAttributionKit | Off-topic for "how SKAdNetwork works"; post predates AdAttributionKit | P3 |
| 15 | `services.ts`, event plan | Ad partner mapping described in a list | A small example mapping table (made-up app, labelled as such) | The page promises mapping and shows none | P3 |
| 16 | `the-dialog-between-the-trial-button-and-the-trial.md`, `related` | mobile-attribution-audit | Owner to choose: keep, or point to `subscription-revenue-tracking` | The case is a paywall fix, not an audit | P3 |
| 17 | `the-strategy-was-right-the-traffic-was-wrong.md` | The apps running it were doing several hundred thousand dollars a month. | Keep only if the owner can state where the estimate came from (for example, a named estimate tool); otherwise drop the sentence | Unsupported figure | P2 |
