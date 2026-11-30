# USAJIO — Master Page & Google Indexing Tracker

Last updated: 2026-11-30
Source of truth: Google Search Console screenshots supplied by the owner, plus the prior Search Console audit recorded in Issue #85. This tracker distinguishes page inventory, indexing status, and indexing-request status.

## Current status (do not add these categories together)

| Metric | Count | Status / evidence |
|---|---:|---|
| Pages in latest full-site crawl | 38 | 2026-11-24 crawl; all HTTP 200 and indexable |
| Pages checked in Search Console | 27 | Inspected in three batches on 2026-11-24 |
| Previously confirmed indexed | 10 | Historical GSC record below; includes one newly indexed on 2026-11-23 |
| Previously unknown to Google | 15 | Historical GSC record dated 2026-11-24 |
| Previously not indexed | 1 | credit-card-payoff.html; crawled 2026-11-22 |
| New pages requiring live/index status verification | 2 | HELOC and Paycheck calculators |
| Latest owner screenshot: Not indexed report | 13 affected pages | Screenshot supplied 2026-11-30; examples include loan-calculator.html, savings-goal.html and monthly-budget.html. This conflicts with the older indexed record and must be reconciled using the full URL export. |
| Sitemap | 1 | Previously submitted, but Search Console showed “Couldn't fetch”; custom-domain sitemap work deferred until custom domain is connected |

## A. Previously confirmed Indexed — historical GSC record (10)

These were recorded as indexed in the 2026-11-24/23 audit. Recheck against the latest 2026-11-30 screenshot before treating them as current truth.

1. Homepage (/)
2. auto-loan-calculator.html
3. mortgage-calculator.html
4. savings-goal.html
5. loan-calculator.html
6. compound-interest.html
7. debt-payoff.html
8. emergency-fund.html
9. monthly-budget.html
10. debt-to-income.html — submitted and indexed; last crawl 2026-11-23

Owner supplied a further screenshot on 2026-11-30 that appears to show an Indexed pages URL table, but the photographed URL text is too blurred to transcribe safely. Do not invent or infer those URL names. Replace/confirm this section when a clear screenshot or CSV export is available.

## B. Historical Unknown to Google — 15 URLs (2026-11-24)

### Batch 1 — first 10
1. credit-card-minimum-payment.html
2. rent-vs-buy.html
3. emergency-fund-guide.html
4. debt-payoff-guide.html
5. credit-score-guide.html
6. mortgage-basics-guide.html
7. retirement-planning-guide.html
8. cash-flow-budget-guide.html
9. cash-flow-planner.html
10. student-loan-payoff.html

### Batch 2 — remaining 6 historical not-indexed URLs (includes separate Credit Card Payoff URL)
11. mortgage-refinance-calculator.html
12. net-worth-calculator.html
13. retirement-calculator.html
14. budgeting-guide.html
15. auto-financing-guide.html
16. credit-card-payoff.html — crawled 2026-11-22; recorded “currently not indexed”, not part of the 15 Unknown-to-Google count

Important: this is the historical follow-up queue, not a verified current queue. The latest 2026-11-30 screenshot reports 13 affected Not indexed pages and shows three examples (loan-calculator.html, savings-goal.html, monthly-budget.html) that overlap the older Indexed list. Reconcile the latest report before submitting requests; do not blindly request indexing for pages shown as already indexed.

## C. New pages — verify live URL and GSC status

1. heloc-calculator.html — merged via PR #88; verify live deployment and inspect GSC.
2. paycheck-calculator.html — merged via PR #91 (merge commit a6f4d29c06068ffc8de0746ec927320044502453); Browser QA #206 and Lighthouse #184 passed; verify Pages deployment/live URL and inspect GSC.

## D. Google indexing request log

| URL | Inspected date | Request indexing date | Result / indexed date |
|---|---|---|---|
| debt-to-income.html | 2026-11-23 (recorded) | Submitted (date recorded as 2026-11-23) | Indexed; last crawl 2026-11-23 |
| Other URLs | Not reliably recorded | Not reliably recorded | Do not assume a request was submitted merely because URL Inspection was performed |

## E. Latest screenshot evidence — 2026-11-30

- Owner supplied a screenshot of an Indexed pages report with a URL examples table. The URL strings are too blurred to read reliably. Treat the screenshot as evidence that the owner is showing a set of indexed URLs, but do not transcribe uncertain paths.
- Owner supplied a second screenshot labelled “Not indexed pages”, showing 13 affected pages. The visible examples include:
  - loan-calculator.html
  - savings-goal.html
  - monthly-budget.html
- This conflicts with the earlier audit that listed these three as indexed. The report may represent a different reason/category or a changed state. Confirm the report title/reason and obtain a readable URL export before changing per-page statuses.
- Until reconciled, keep the 13-page latest report count visible as a current screenshot metric, but flag individual URLs as “needs reconciliation”; do not mark these three as definitely pending or definitely indexed based only on the blurry screenshot.

## F. Workflow rules — apply to all future pages

1. Whenever a new page is added to the website, immediately add its canonical URL/filename to the Pending / GSC verification section in this file.
2. Record whether it is in sitemap.xml and linked internally.
3. After deployment is verified, record the live URL and date.
4. Record URL Inspection date separately from Request Indexing date.
5. Mark a page “Indexed — Complete” only after Search Console explicitly reports it as indexed. Record last crawl/indexed date when available.
6. Move completed pages out of Pending and into the Indexed — Complete list; never delete their history.
7. Never count URL Inspection as an indexing request. Never promise that a request guarantees indexing.
8. Before requesting indexing, inspect current status and avoid resubmitting URLs already indexed.
9. Update the totals and this file after each indexing batch.

## G. Owner-dependent next steps

- Reconcile the latest 13-page Not indexed report against the earlier Indexed list using a readable screenshot/export.
- Verify the indexed URL list shown in the first 2026-11-30 screenshot.
- Verify the HELOC and Paycheck live pages and their GSC statuses.
- After custom-domain purchase/connection, update and submit the custom-domain sitemap; then submit priority URLs for indexing.
- Historical crawl: 38/38 pages returned HTTP 200 and were indexable on 2026-11-24. Sitemap was 37 URLs at that time; later page additions require the sitemap count to be refreshed.


## H. New owner-requested indexing batch — Batch 02 (2026-11-30)

Status: **Pending — URLs prepared for owner submission. No Request Indexing action has been performed by this assistant.** These ten URLs are excluded from Batch 01 to avoid repeating that set.

1. https://barsulkhan.github.io/USAJIO/mortgage-refinance-calculator.html
2. https://barsulkhan.github.io/USAJIO/net-worth-calculator.html
3. https://barsulkhan.github.io/USAJIO/retirement-calculator.html
4. https://barsulkhan.github.io/USAJIO/budgeting-guide.html
5. https://barsulkhan.github.io/USAJIO/auto-financing-guide.html
6. https://barsulkhan.github.io/USAJIO/credit-card-payoff.html
7. https://barsulkhan.github.io/USAJIO/student-loan-guide.html
8. https://barsulkhan.github.io/USAJIO/rent-affordability.html
9. https://barsulkhan.github.io/USAJIO/credit-utilization.html
10. https://barsulkhan.github.io/USAJIO/monthly-spending-planner.html

Batch 02 rationale: first six are on the historical not-indexed queue; last four are in the current repository sitemap but were not present in the historical 27-URL inspection summary. Their current GSC status is unknown and must be inspected before Request Indexing. The batch is a pending worklist, not a claim that all ten are currently confirmed not indexed.

For each URL, record URL Inspection date, Request Indexing date, and explicit GSC result separately. If inspection shows Indexed, move it to Indexed — Complete rather than requesting again.


### I-1. Owner screenshot + live GSC recheck — retirement-calculator.html (2026-11-30)

- Owner screenshot visibly shows “URL is on Google” and “Page is indexed” for https://barsulkhan.github.io/USAJIO/retirement-calculator.html.
- Rechecked through connected Search Console on 2026-11-30: **Submitted and indexed** (PASS); last crawl 2026-11-30 05:10:27 UTC; Google-selected canonical matches the declared canonical.
- Status correction: move retirement-calculator.html from the six-item pending list above to Indexed — Complete. Do not ask the owner to request indexing for this URL again.
- Batch 02 now has **5 URLs still pending**: net-worth-calculator.html, budgeting-guide.html, auto-financing-guide.html, student-loan-guide.html, monthly-spending-planner.html.
- The earlier “Crawled, currently not indexed” result for retirement-calculator.html is superseded by this later Search Console result. URL Inspection still does not establish when/if the owner manually clicked Request Indexing.


## I. Batch 02 — Google URL Inspection refresh (2026-11-30)

Inspected all 10 URLs in Batch 02 through the connected Google Search Console property. Current results:

### Indexed — remove from Pending (4)
1. mortgage-refinance-calculator.html — Submitted and indexed; last crawl 2026-11-30 05:06 UTC.
2. credit-card-payoff.html — Submitted and indexed; last crawl 2026-11-30 05:10 UTC.
3. rent-affordability.html — Submitted and indexed; last crawl 2026-11-30 05:10 UTC.
4. credit-utilization.html — Submitted and indexed; last crawl 2026-11-23 14:18 UTC.

### Still Pending / not indexed (6)
1. net-worth-calculator.html — URL is unknown to Google.
2. retirement-calculator.html — Crawled, currently not indexed; last crawl 2026-11-30 05:10 UTC.
3. budgeting-guide.html — URL is unknown to Google.
4. auto-financing-guide.html — Crawled, currently not indexed; last crawl 2026-11-30 05:10 UTC.
5. student-loan-guide.html — URL is unknown to Google.
6. monthly-spending-planner.html — URL is unknown to Google.

Note: Inspection is not the same as submitting a Request Indexing action. No indexing request was submitted by this assistant. Keep the four indexed URLs out of the pending queue. Only request indexing for the six remaining URLs after reviewing their inspection results.


## J. Current confirmed Indexed list — Search Console recheck (2026-11-30)

All 15 URLs below were individually inspected in the connected Google Search Console property on 2026-11-30 and returned **Submitted and indexed**. These URLs must not be offered again as pending indexing requests.

1. [Homepage](https://barsulkhan.github.io/USAJIO/)
2. [auto-loan-calculator.html](https://barsulkhan.github.io/USAJIO/auto-loan-calculator.html)
3. [mortgage-calculator.html](https://barsulkhan.github.io/USAJIO/mortgage-calculator.html)
4. [savings-goal.html](https://barsulkhan.github.io/USAJIO/savings-goal.html)
5. [loan-calculator.html](https://barsulkhan.github.io/USAJIO/loan-calculator.html)
6. [compound-interest.html](https://barsulkhan.github.io/USAJIO/compound-interest.html)
7. [debt-payoff.html](https://barsulkhan.github.io/USAJIO/debt-payoff.html)
8. [emergency-fund.html](https://barsulkhan.github.io/USAJIO/emergency-fund.html)
9. [monthly-budget.html](https://barsulkhan.github.io/USAJIO/monthly-budget.html)
10. [debt-to-income.html](https://barsulkhan.github.io/USAJIO/debt-to-income.html)
11. [mortgage-refinance-calculator.html](https://barsulkhan.github.io/USAJIO/mortgage-refinance-calculator.html)
12. [credit-card-payoff.html](https://barsulkhan.github.io/USAJIO/credit-card-payoff.html)
13. [rent-affordability.html](https://barsulkhan.github.io/USAJIO/rent-affordability.html)
14. [credit-utilization.html](https://barsulkhan.github.io/USAJIO/credit-utilization.html)
15. [retirement-calculator.html](https://barsulkhan.github.io/USAJIO/retirement-calculator.html)

Recheck details: all returned PASS / Submitted and indexed; the declared canonical and Google-selected canonical matched for each inspected URL. Last crawl timestamps are available in the 2026-11-30 Search Console inspection results. This current list supersedes older provisional/historical status notes for these 15 URLs.


## K. Current remaining URLs — Search Console recheck (2026-11-30)

The following 10 URLs were inspected on 2026-11-30 and Search Console currently reports **URL is unknown to Google** for each. These are the current unindexed/unknown queue to review for indexing submission:

1. https://barsulkhan.github.io/USAJIO/credit-card-minimum-payment.html
2. https://barsulkhan.github.io/USAJIO/rent-vs-buy.html
3. https://barsulkhan.github.io/USAJIO/emergency-fund-guide.html
4. https://barsulkhan.github.io/USAJIO/debt-payoff-guide.html
5. https://barsulkhan.github.io/USAJIO/credit-score-guide.html
6. https://barsulkhan.github.io/USAJIO/mortgage-basics-guide.html
7. https://barsulkhan.github.io/USAJIO/retirement-planning-guide.html
8. https://barsulkhan.github.io/USAJIO/cash-flow-budget-guide.html
9. https://barsulkhan.github.io/USAJIO/cash-flow-planner.html
10. https://barsulkhan.github.io/USAJIO/student-loan-payoff.html

All 10 returned URL is unknown to Google. No Request Indexing action was performed by this assistant. Confirm the live page and sitemap/internal-link presence before submitting requests.

## L. Batch 02 follow-up — five additional URLs now confirmed indexed (2026-11-30)

These five URLs were re-inspected on 2026-11-30 and all returned **Submitted and indexed**. They are removed from the pending queue:
1. net-worth-calculator.html — last crawl 2026-11-30 05:15:54 UTC.
2. budgeting-guide.html — last crawl 2026-11-30 05:12:28 UTC.
3. auto-financing-guide.html — last crawl 2026-11-30 05:10:27 UTC.
4. student-loan-guide.html — last crawl 2026-11-30 05:11:26 UTC.
5. monthly-spending-planner.html — last crawl 2026-11-30 05:13:55 UTC.

Current reconciled confirmed Indexed total: 20 URLs (15 in section J plus these five). Current verified Unknown-to-Google queue: 10 URLs (section K). These are separate counts. The older Batch 02 pending list in sections H/I is historical and superseded by the current rechecks recorded here.


## M. Full-site SEO audit refresh — 2026-11-30

- Audit ID: `9b71fe59-bc9c-4bda-a7ca-20fe5180a492`; completed 2026-11-30 17:18:04 UTC.
- Crawl result: **40/40 pages crawled**. Every returned page had HTTP 200, fetchClass `ok`, was indexable, had a title, exactly one H1, and no missing image alt text.
- Prioritized issue report: **1 informational issue only** — `/index.html` is canonicalized to the homepage URL `/`. This is intentional for a duplicate homepage entry; no fix needed unless index.html is meant to rank separately.
- No critical or warning SEO issues were returned by this crawl.
- Sitemap repository file currently contains **38 canonical URLs**, including both `heloc-calculator.html` and `paycheck-calculator.html`; `robots.txt` allows crawling and declares `https://barsulkhan.github.io/USAJIO/sitemap.xml`.
- Audit page metadata marked all 40 crawled URLs as `inSitemap=false`, despite the sitemap file listing 38 URLs. Treat this as an audit/crawl sitemap-discovery discrepancy, not proof the sitemap is empty. The earlier Search Console “Couldn't fetch” report remains unresolved; verify sitemap processing directly in Search Console.
- New GSC URL Inspection on 2026-11-30: both `paycheck-calculator.html` and `heloc-calculator.html` currently return **URL is unknown to Google**. The site audit fetched both live pages successfully (HTTP 200, indexable). They are in the repository sitemap. This points to a discovery/submission gap rather than a confirmed page outage.
- Lighthouse was requested for 20 sample pages, but **0/20 completed**; all returned `INSUFFICIENT_CREDITS`. No fresh Lighthouse scores or Core Web Vitals conclusions can be claimed from this audit.
- Google Search Console page performance (2026-10-31 to 2026-11-27): homepage 2 impressions, 0 clicks; credit-utilization page 19 impressions, 0 clicks; total 21 impressions, 0 clicks across 2 returned page rows.
- GA4 connection currently resolves to property display name `infojano`, not a dedicated USAJIO property; no organic data rows were returned. Do not use this property as USAJIO analytics evidence. Create/connect a separate USAJIO GA4 property.
- Recommended order: (1) confirm Search Console sitemap status and resubmit the existing sitemap if needed; (2) submit indexing requests for the two live but unknown new pages and priority unknown URLs; (3) create/connect dedicated USAJIO GA4; (4) rerun Lighthouse only after credits are available or use GitHub Actions Lighthouse workflow; (5) later consider a custom domain.
- No website source code or production files were changed during this audit. This section records verification only.


## N. Google Analytics 4 setup — 2026-11-30

- Created GA4 property **USAJIO** under the existing Google Analytics account **YOUTUBE CHANNEL**. GA4 property ID: `properties/566292218`.
- Created Web Data Stream **USAJIO Website** for `https://barsulkhan.github.io/USAJIO/`. Stream ID: `16449000943`.
- Measurement ID transcribed from owner's screenshot: `G-6ZY3F20JDH`.
- Added the standard Google tag (gtag.js) with this Measurement ID to the `<head>` of all 39 site HTML pages, excluding the Google Search Console verification HTML file. The tag was not added to non-HTML assets.
- Updated the OpenSEO project GA4 integration from the previous `infojano` property to the new `USAJIO` property (property ID `properties/566292218`).
- Enhanced Measurement was left enabled in the stream (as shown in the owner's screenshot).
- Verification still pending: allow GitHub Pages deployment, then visit the live website and check GA4 Realtime/DebugView. The stream previously showed “No data received” before the tag was installed; do not claim data collection is active until a test visit appears.
- No custom domain is required; the GitHub Pages URL is the configured website stream URL.
