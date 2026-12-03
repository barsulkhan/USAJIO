# USAJIO Project Work Log

This file is the durable, append-only record of work performed on the USAJIO website. Read it before starting a task to avoid repeating work.

## Project
- Repository: https://github.com/barsulkhan/USAJIO
- Live site: https://barsulkhan.github.io/USAJIO/
- Main roadmap: https://github.com/barsulkhan/USAJIO/issues/85
- Time basis: dates recorded in UTC where GitHub timestamps are used.

## Working rules
1. Check this log, the roadmap issue, and current repository state before making changes.
2. Record each task with date, files/URLs affected, exact change, validation performed, and commit/PR link.
3. Never mark a task complete until the change and its validation are verified.
4. Keep credentials, private data, and secrets out of this file.
5. Prefer modifying existing work over creating duplicate pages, components, or audits.
6. Keep pending external account actions clearly marked as requiring the site owner's action.

## Verified historical work

### 2026-11-24 — Existing website quality work (history recorded from verified roadmap)
- [x] PR #84 merged: improved thin-content calculator/guide pages, metadata, Loan Calculator heading structure, disclaimer, internal links, and FAQs.
  - PR: https://github.com/barsulkhan/USAJIO/pull/84
  - Note: the roadmap records browser QA, desktop Lighthouse, and mobile Lighthouse as passed for this release.
- [x] PR #83 merged: Mortgage Refinance Calculator improvements; reported Lighthouse desktop performance 99, mobile 90, accessibility 100, SEO 100; browser QA and accessibility passed.
  - PR: https://github.com/barsulkhan/USAJIO/pull/83
- [x] PR #82 merged: monthly spending planner.
  - PR: https://github.com/barsulkhan/USAJIO/pull/82
- [x] Previous full-site crawl (audit `26c5c4bb-6dea-465c-8978-d8d86bc19904`): 38/38 pages; no errors or warnings; one informational canonical note for /index.html.
- [x] Repository sitemap.xml contains 37 URLs; robots.txt allows crawling and points to the sitemap.
- [x] Google Search Console property `https://barsulkhan.github.io/USAJIO/` is connected to the SEO project.
- [x] 27 important URLs inspected in Search Console across three batches.
- [x] Fresh crawl on 2026-11-24: 38/38 pages returned HTTP 200; pages were indexable; titles, descriptions, and H1s were present; no SEO errors or warnings. One informational /index.html canonical note.
- [x] Latest nine inspected URLs were live, HTTP 200, indexable, self-canonical, and internally linked at crawl depth 1.
- [x] Search Console last-three-months report (2026-08-21 through 2026-11-21) returned zero page rows. This means no reportable rows in that report, not proof of zero site visitors.

### Search indexing observations (2026-11-24)
- Indexed: homepage, auto-loan-calculator.html, mortgage-calculator.html, savings-goal.html, loan-calculator.html, compound-interest.html, debt-payoff.html, emergency-fund.html, monthly-budget.html, debt-to-income.html.
- Unknown to Google in the latest batch: credit-card-minimum-payment.html, rent-vs-buy.html, emergency-fund-guide.html, debt-payoff-guide.html, credit-score-guide.html, mortgage-basics-guide.html, retirement-planning-guide.html, cash-flow-budget-guide.html, cash-flow-planner.html.
- Six older URLs reconfirmed unknown: student-loan-payoff.html, mortgage-refinance-calculator.html, net-worth-calculator.html, retirement-calculator.html, budgeting-guide.html, auto-financing-guide.html.
- credit-card-payoff.html: crawled but currently not indexed; last crawl reported as 2026-11-22.
- Do not repeat URL inspections without a new reason or a suitable recheck interval.
- Sitemap submission/processing in Search Console is NOT confirmed. Crawl report showed crawled URLs were not identified as sitemap members.
- Manual Request indexing is not available through the connected integration; owner action is required in Search Console.
- GA4: do not connect the existing infojano.com property to USAJIO. A separate USAJIO property must be created/connected first.
- IndexNow was not submitted; project hosting is under /USAJIO while the key file requirement is at the host root.

## Current open work (do not mark complete without evidence)
- [ ] After custom-domain purchase and connection, update and submit the custom-domain sitemap in Search Console. Deferred until domain purchase:
  https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fbarsulkhan.github.io%2FUSAJIO%2F
- [ ] Request indexing for priority URLs in Search Console after sitemap processing is confirmed. Owner action required.
- [ ] Recheck the 15 unknown URLs and credit-card-payoff.html after a meaningful interval or new sitemap/indexing action.
- [ ] Create/connect a dedicated GA4 property for USAJIO and verify data collection. Do not use infojano.com.
- [ ] Complete functional and mobile edge-case tests for calculators.
- [ ] Improve guide depth with authoritative US primary sources, assumptions, update dates, and relevant calculator links.
- [ ] Review AdSense readiness only after policy/content/navigation checks.
- [ ] Establish monthly SEO and analytics review.

## Latest audit result — 2026-11-24
- [x] Audit `173fb499-a130-4fd5-a968-3da9df876461` completed its crawl: 38/38 pages.
- [x] All 38 pages returned HTTP 200, were indexable, had a title and one H1; all images in the crawl sample had alt text. No missing-title or broken-page issue was reported.
- [x] Audit issue report contained one informational item only: `/index.html` canonicalizes to `/` (expected; no action required).
- [ ] Lighthouse did not run successfully: 20/20 sampled checks failed with `INSUFFICIENT_CREDITS` (0 completed). No new performance/accessibility/SEO scores are available.
- [ ] Sitemap membership remains unresolved: all 38 crawled URLs were reported `inSitemap: false`. Confirm actual sitemap submission/fetching in Search Console.
- Next action: owner submits sitemap in Search Console; separately arrange Lighthouse credits or run an alternative Lighthouse check before claiming fresh scores.

## Change log template
For every future task, append:

### YYYY-MM-DD — Short task title
- Status: Done / In progress / Blocked
- Files/URLs:
- Change:
- Validation:
- Commit:
- PR:
- Follow-up:


### 2026-11-24 — Persistent work log and audit reconciliation
- Status: Done (work log created); audit follow-ups remain open.
- Files/URLs: `PROJECT_WORK_LOG.md`; live site audit across 38 URLs.
- Change: created a durable repository work log with project rules, verified historical work, indexing observations, owner-dependent tasks, and a reusable change-log template.
- Validation: fetched the committed file; audit `173fb499-a130-4fd5-a968-3da9df876461` reports 38/38 pages crawled. Issue report has one expected informational canonical note and no errors/warnings.
- Lighthouse validation: blocked; all 20 mobile and 20 desktop sampled results report `INSUFFICIENT_CREDITS`; no fresh Lighthouse scores were produced.
- Commit: recorded in the GitHub create-file response; commit SHA `08df92593a02bedb2235c28612d2c389f9016dd1`.
- PR: not applicable (direct documentation commit).
- Follow-up: sitemap processing, indexing requests, GA4 setup, calculator functional tests, and Lighthouse re-run remain open.


### 2026-11-24 — Search Console sitemap fetch failure review
- Status: In progress; Google fetch failure is confirmed from the owner's screenshot.
- Evidence: Search Console Sitemaps screen shows `/sitemap.xml`, submitted 2026-11-24, Type `Unknown`, Last read blank, Status `Couldn't fetch`, Discovered pages 0, Discovered videos 0.
- Repository files checked: `sitemap.xml` and `robots.txt`.
- Findings: repository sitemap contains 37 absolute HTTPS URLs under `https://barsulkhan.github.io/USAJIO/`, uses the standard sitemaps.org `urlset` namespace and `loc` elements, and appears structurally well-formed on inspection. `robots.txt` allows all crawlers and declares the same sitemap URL.
- Validation limitation: GitHub repository/raw file content is readable, but the live GitHub Pages sitemap URL could not be fetched through the available verification path in this session. Therefore the actual live HTTP response/content-type and Google's fetch error cause are not yet established.
- Change: no sitemap or robots file modified; changing a seemingly valid sitemap without confirming the live response could make things worse.
- Follow-up: verify that `https://barsulkhan.github.io/USAJIO/sitemap.xml` opens directly in a browser without login/download/error, then use Search Console's sitemap details/refresh or remove-and-resubmit only if it still fails. If the direct URL fails, investigate GitHub Pages deployment/path before resubmitting.


### 2026-11-24 — Student loan guide content upgrade
- Status: Implemented on branch; awaiting review and browser QA.
- File: `student-loan-guide.html`.
- Change: expanded the guide with loan inventory steps, daily-interest explanation, capitalization caveats, subsidized vs. unsubsidized distinction, July 1, 2026 federal repayment-plan eligibility context, federal/private differences, refinancing trade-offs, extra-payment considerations, borrower-hardship and scam precautions, and a practical checklist.
- Sources: Federal Student Aid repayment-plan guidance, IDR FAQs, interest-rate/daily-interest page and repayment calculator; CFPB federal/private repayment and refinance guidance. Links are included in the guide.
- Validation: reviewed existing calculator disclaimer and guide structure before editing; checked source material on official Federal Student Aid and CFPB pages. Automated browser QA has not yet run for this branch.
- Commit: `e4422238eac3cbc6218fe11410196337ad4e73d1`.
- PR: to be opened after documentation updates.
- Follow-up: verify page rendering, internal links, heading structure and responsive behavior with the repository browser QA workflow.


### 2026-11-24 — Student loan guide QA follow-up
- Initial Browser QA run completed with failure only in the site-wide guide metadata assertions: the test expected the prior November 22 review date and exact `Official sources and further reading` heading. The updated page correctly carried November 24, so the test expectation was stale.
- Updated the QA assertion to accept the new review date for `student-loan-guide.html` while retaining November 22 for the other guides, and aligned the guide's source-section heading with the site's test convention.
- Follow-up Browser QA and Lighthouse workflows triggered for the new PR head; results pending at this log update.
- Commits: `f3658d2dad0b79165a90ba7e4bf42aaf903db4ef`, `1aadbd7631b0e4286d2636504182ac836ea8709c`.


### 2026-11-24 — Post-merge verification and small-task QA sweep
- Status: Deployment and automated checks passed; minor Lighthouse follow-ups remain.
- Release: Student Loan Guide PR #86 merged as `f3439f46ed79315bb1f0c701d17ea3c154451ab1`; GitHub Pages deployment run `45388904496` completed successfully.
- Browser QA run: `45336419765` passed on PR head `a0c69c4`.
- Verified browser checks from CI log:
  - 12 calculator known-answer, zero-rate, boundary, invalid-input, deficit/negative, insufficient-payment and amortization checks.
  - Finance Workspace cash-flow/net-worth calculations, savings/debt CRUD, local persistence and 320px layout.
  - Monthly spending planner budget-vs-actual, income/expense CRUD, search, CSV export, monthly history, local persistence and 320px layout.
  - Responsive widths, labeled controls, keyboard-only calculation/focus checks.
  - 37 HTML pages plus Google verification endpoint: unique titles/descriptions/canonicals, H1, language, sitemap/robots, footer policy links, local paths/fragments.
  - Browser-local handling checks for financial data: no unexpected non-read network requests, fetch/XHR/beacon, persistent storage, or financial values leaked into URLs/request bodies.
  - axe WCAG 2.1 A/AA audit returned an empty violations list.
- Lighthouse CI run: `45336419525` passed for mobile and desktop. It tested the homepage and all calculator pages.
  - Mobile: homepage Performance 94, Accessibility 100, Best Practices 100, SEO 100; most calculator pages Performance 99–100, Accessibility 100, SEO 100. Noted lower scores: Compound Interest Performance 94, Credit Card Minimum Payment Best Practices 96.
  - Desktop: homepage Performance 99, Accessibility 100, Best Practices 100, SEO 100; most calculator pages Performance 98–100, Accessibility 100, Best Practices 100, SEO 100.
  - Finance Dashboard is not in the Lighthouse URL matrix; it scored Accessibility 96 on both profiles, and mobile Best Practices 96. Monthly Spending Planner mobile Best Practices 96. These are follow-up items, not blanket failures.
- OpenSEO Lighthouse audit `173fb499-a130-4fd5-a968-3da9df876461` remains blocked by `INSUFFICIENT_CREDITS`; do not report it as a pass or reuse it as a score source.
- Live website deployment status verified from GitHub Actions. Direct page fetch via the web reader was not available in this session, so visual/manual live-browser confirmation is still outstanding.
- Workflow warnings observed: Node.js 20 action runtime deprecation warning; npm/Node dependency deprecation warnings. No workflow failure resulted.
- Follow-up: investigate Lighthouse Best Practices/Accessibility findings for Finance Dashboard and Best Practices findings for the two flagged pages; consider updating workflow action/runtime versions after checking compatibility. Sitemap processing, custom domain, GA4 property creation and Search Console indexing remain owner-dependent.


### 2026-11-24 — Lighthouse detail review and accessibility follow-ups
- Status: Targeted fixes implemented on branch; regression validation pending.
- Reviewed the archived Lighthouse mobile/desktop JSON reports from CI run `45336419525`, not just the score summary.
- Confirmed Finance Dashboard accessibility issue was insufficient text contrast (examples included #0b927a on #f5f7fb at 3.62:1, #8a96a8 on white at 2.99:1, and #8390a2 on white at 3.24:1). Updated muted/secondary text colors in `finance-dashboard.css` to darker values; added intrinsic logo dimensions in `finance-dashboard.html`.
- Added aspect-ratio reservation for shared site logo in `styles.css` to reduce layout shift and size instability.
- Updated GitHub Actions checkout/setup-node actions to v5 and Node.js runtime to 22 to address the observed Node 20 action runtime deprecation warning.
- Lighthouse mobile best-practice 96 findings on Credit Card Minimum Payment and Monthly Spending Planner are associated with low font-size audit results; do not claim fixed until rerun confirms. The mobile homepage and Compound Interest performance scores are driven mainly by slower mobile first contentful paint/main-thread work; no risky broad performance refactor made without further profiling.
- OpenSEO Lighthouse remains unavailable due insufficient credits; GitHub Actions Lighthouse artifacts were used for this detailed review.


### 2026-11-24 — PR #87 merged, deployment verified, and RPM research handoff saved
- Status: Done for this quality follow-up and handoff documentation.
- PR #87: https://github.com/barsulkhan/USAJIO/pull/87 — merged successfully via squash.
- Merge commit: 3238143347ad3c98c338702f0c02d8b4b0f13a58.
- PR head checks: Browser QA, Lighthouse mobile, and Lighthouse desktop all completed successfully.
- GitHub Pages deployment run 45391501208 completed successfully for the merge commit.
- Changes in PR: Finance Dashboard muted/secondary text contrast adjustments; logo dimensions/aspect-ratio reservation; GitHub Actions checkout/setup-node v5 and Node.js 22.
- [x] Create durable next-chat handoff: NEXT_CHAT_HANDOFF.md. It records completed work, remaining owner-dependent tasks, repository links, known SEO/indexing/analytics status, and the user's next priority.
- [ ] New priority for next chat: research highest-potential AdSense RPM finance sub-niches, specific calculator/guide topics, country mix (especially US vs India), advertiser intent, search demand/competition, and a prioritized content roadmap. Clearly distinguish RPM estimates from actual site RPM; do not equate Google Ads CPC with AdSense RPM. No actual USAJIO AdSense RPM or GA4 audience/revenue data is available in this context.
- Handoff file commit: 2ae36088d06b1ad33d0034a3f747816a666e46d3.
- Follow-up: start with RPM research in the new chat; do not begin publishing new pages until the research and priorities are presented.


### 2026-11-28 — AdSense RPM opportunity research
- Status: Research and initial content roadmap completed; implementation and publishing remain pending owner approval.
- Files/URLs reviewed: `NEXT_CHAT_HANDOFF.md`, `PROJECT_WORK_LOG.md`, Issue #85, current `sitemap.xml`, `index.html`, and existing `debt-payoff.html`, `retirement-calculator.html`, `mortgage-refinance-calculator.html`, `student-loan-guide.html`, and `credit-utilization.html`.
- Inventory finding: 37 sitemap URLs. Existing coverage includes mortgage and mortgage refinance, auto loan, debt payoff, credit-card payoff/minimum payment/utilization, student-loan payoff/guide, retirement calculator/guide, budgeting, savings, cash flow, rent-vs-buy, net worth and debt-to-income. No standalone HELOC, paycheck/take-home-pay, Roth IRA, auto-refinance, debt-consolidation or personal-loan calculator was found in the sitemap.
- [x] Research Page RPM definition and separate it from advertiser CPC. Google defines Page RPM as estimated earnings / pageviews × 1,000.
- [x] Compare US and India geography using a third-party AdSense benchmark model. PubSleuth's Finance & Insurance model estimates $13.68 per 1,000 pageviews for US readers and $4.10 for a typical site across geographies; its country index models India-tier readers at about 11% of US. These are third-party estimates, not USAJIO earnings or Google guarantees.
- [x] Research US search demand, SEO difficulty, advertiser CPC proxy, keyword intent and seasonality for 401(k), HELOC, paycheck, Roth IRA, auto refinance, debt consolidation, personal loan and existing credit-card payoff queries. Keyword figures are third-party estimates / rounded Keyword Planner data.
- [x] Identify best initial opportunities:
  1. HELOC payment calculator + HELOC vs home-equity-loan guide (41k US searches, KD 65, CPC estimate $5.98).
  2. Paycheck / take-home-pay estimator (550k US searches, KD 70, CPC estimate $8.58; 98% US share).
  3. 401(k) contribution and employer-match experience: enhance existing retirement calculator rather than create a duplicate (401(k) calculator 150k US searches, KD 26, CPC estimate $1.53; match-specific terms also surfaced).
  4. Roth IRA contribution / eligibility calculator and guide (120k US searches, KD 40, CPC estimate $1.93; 100% US share).
  5. Auto-loan refinance calculator (22k related US searches, KD 55, CPC estimate $2.54); separate refinance intent from existing auto-loan calculator.
  6. Debt-consolidation comparison calculator (3.6k US searches, KD 64, CPC estimate $17.85); keep distinct from existing payoff calculators by comparing current debts against a new consolidation offer including fees.
  7. Personal-loan payment calculator and APR/fee guide (67k US searches, KD 68, CPC estimate $4.37; global demand is India-heavy, so target US-specific terms and SERP).
- [x] Flagged no-go / defer items: do not create another generic credit-card payoff or generic mortgage/retirement/debt-payoff page; strengthen existing pages instead. Mortgage points/closing-cost and student-loan refinance topics need further keyword/SERP validation before priority placement.
- RPM planning ranges (USD per 1,000 pageviews; not actual USAJIO RPM): US finance pages broadly $4–18; higher-intent lending / home-equity topics roughly $7–22; retirement / tax / payroll topics roughly $4–15. Indicative India planning range is about 11% of comparable US estimates (roughly $0.45–$2.40 depending on topic). Actual rates depend on audience, ad demand, viewability, device, ad layout and seasonality.
- Data limitation: Ahrefs keyword API research could not run because the connected plan returned `Insufficient plan`; public KWS Trends keyword reports and published third-party benchmark models were used instead. No USAJIO AdSense account RPM, GA4 audience mix or revenue data was available. Do not state these estimates as actual site results.
- Quality guardrail: Finance is YMYL. Any new US-focused content must use current primary sources, transparent assumptions, update dates, author/editorial accountability, and no guaranteed financial outcomes.
- Validation: read the current sitemap and homepage calculator/guide inventory through the GitHub connector; fetched selected existing HTML pages to check overlap. No site HTML, CSS, JavaScript, sitemap, robots, or deployment files were changed.
- Sources:
  - Google Page RPM: https://support.google.com/adsense/answer/112030
  - Google AdSense revenue share: https://support.google.com/adsense/answer/180195
  - PubSleuth AdSense RPM model: https://pubsleuth.com/adsense-rpm-by-niche
  - WordStream 2026 Google Ads benchmarks: https://www.wordstream.com/blog/2026-google-ads-benchmarks
  - Google Search helpful-content / YMYL guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
  - KWS Trends US keyword reports: https://www.kwstrends.com/keywords/us/401k-calculator ; https://www.kwstrends.com/keywords/us/heloc-calculator ; https://www.kwstrends.com/keywords/us/paycheck-calculator ; https://www.kwstrends.com/keywords/us/roth-ira-calculator ; https://www.kwstrends.com/keywords/us/debt-consolidation ; https://www.kwstrends.com/keywords/us/personal-loan-calculator ; https://www.kwstrends.com/keywords/us/auto-loan-calculator
- Commit: `b46626e74dc708062dae4e0ce716f456e16de6e4` (verified direct documentation commit).
- PR: direct documentation update; no website code change.
- Follow-up: user approval required before implementing any page or calculator. Owner still needs a separate USAJIO GA4 property and AdSense account/data for real RPM measurement.


### 2026-11-28 — HELOC calculator research and product specification
- Status: Research/specification complete; implementation pending the next approval gate.
- User authorization: user approved starting the first recommended topic, HELOC Payment Calculator. Scope for this phase is keyword/competitor research, feature specification, formula requirements, content outline and QA plan. No production page or live website change was authorized in this phase.
- Files reviewed: `sitemap.xml`, `mortgage-calculator.html`, `mortgage-refinance-calculator.html`, current `PROJECT_WORK_LOG.md`, and Issue #85.
- Inventory: sitemap has 37 URLs. Existing mortgage purchase/refinance/rent-vs-buy pages do not provide a HELOC-specific revolving-credit draw/repayment model. No HELOC page or guide currently listed.
- [x] Keyword evidence reviewed: KWS Trends US HELOC calculator report updated 2026-11-02. Approx. 41,000 US monthly searches, KD 65, CPC estimate $5.98; Google Ads Keyword Planner 40,500 searches, top-of-page bid $2.67–$9.28 and competition index 71/100. US share 93%; India approx. 110 searches/month for this head term. Related estimates include HELOC loan calculator 27k, HELOC payment calculator 25k and HELOC repayment calculator 12k. Related figures may overlap and must not be summed as unique users.
- [x] Search intent review: head term informational; related labeled terms 61% informational, 27% commercial, 6% transactional (labels may overlap). Demand estimate down 22% year over year in the report; do not frame it as rising.
- [x] Competitor review: NerdWallet (borrowing capacity / equity eligibility), Bankrate (payoff target, fees and future draws), Regions Bank (draw/repayment payment methods and amortization schedule), Calculator.net (closing and annual fees), LendingTree (equity/CLTV and lender marketplace). Major publishers/lenders are established competitors; this is not a low-difficulty SERP.
- [x] Proposed differentiation: single tool with payment mode and borrowing-limit mode; show draw vs repayment payment, payment shock, total interest/entered fees, adjustable CLTV assumption and rate stress scenarios; explain assumptions and lender-specific variation.
- [x] Formula and risk requirements documented: interest-only draw payment = balance × APR / 12; repayment payment uses standard amortization; estimated available line = max(0, home value × assumed CLTV − existing mortgage − other liens). CLTV is an editable scenario, not a guaranteed lender threshold. Include rate-change and balloon-payment caveats.
- [x] Tax guardrail: IRS Publication 936 says home-equity interest generally qualifies only when proceeds are used to buy, build or substantially improve the home securing the debt, subject to limits and other rules; never promise deductibility.
- [x] Created detailed specification and evidence report: [HELOC_RESEARCH.md](https://github.com/barsulkhan/USAJIO/blob/main/HELOC_RESEARCH.md).
- Validation: checked sitemap and existing mortgage HTML through GitHub; reviewed current competitor calculator pages and official CFPB, CFPB Regulation Z and IRS sources. No website HTML/CSS/JS, sitemap, robots, or deployment files changed.
- RPM: the previously stated $7–$22 US / $0.80–$2.40 India Page RPM remains a broad planning range only, not a HELOC-specific verified benchmark and not actual USAJIO RPM. CPC is not RPM.
- Commit: `c861167d5129b5ad6a667926db61bb8bf6e8cfbb` (HELOC_RESEARCH.md).
- PR: documentation-only direct commit; no production code change.
- Follow-up: proceed to implementation only after user confirms the detailed feature/formula specification; then create page, tests and QA in a reviewable branch/PR.


### 2026-11-28 — HELOC calculator implementation (review branch)
- Status: Implemented on feature branch; automated CI and owner review pending. Not deployed.
- Authorization: user approved the full scope — calculator, guide, SEO, responsive design and testing — on 2026-11-28.
- Branch: `feature/heloc-calculator-2026-11-28`.
- [x] Created `heloc-calculator.html` with responsive payment and borrowing-limit modes.
- [x] Implemented draw-period interest-only and fixed monthly principal scenarios, fully amortizing repayment, zero-rate formula, payment-shock comparison, +1/+2/+3 percentage-point rate stress test, entered fee totals, and first 24 monthly repayment rows.
- [x] Implemented borrowing-limit estimate using home value × user-entered CLTV minus first mortgage and other liens; available line is floored at zero. Clearly states this is not lender approval and does not assume a universal CLTV threshold.
- [x] Aligned payment-shock calculation so recurring monthly fees are included consistently in both draw and repayment payments; upfront and annual fees remain excluded from the monthly shock comparison.
- [x] Added an original US-focused HELOC guide: draw/repayment mechanics, variable-rate risk, payment shock, fees, HELOC vs home-equity loan vs cash-out refinance, foreclosure risk, tax caveat, FAQs, methodology and CFPB/IRS primary sources.
- [x] Added SEO title, description, canonical, Open Graph/Twitter metadata, H1, relevant internal links and reviewed date.
- [x] Added a homepage calculator card (catalog count 20) and sitemap entry (38 URLs).
- [x] Added inbound links from the mortgage and mortgage-refinance calculators.
- [x] Added the HELOC URL to both mobile and desktop Lighthouse CI profiles so performance audits include the new page.
- [x] Extended `tests/browser-qa.cjs` with HELOC page navigation, known-answer checks ($354.17 initial draw payment; $433.91 repayment payment; $208.33 zero-rate repayment), negative-rate rejection, CLTV available-line and zero-floor checks, principal-plus-interest draw balance, recurring-fee payment-shock consistency, and mode switching.
- Validation: independent amortization formula checked for default and 0% cases. First PR Browser QA run #179 executed the calculator known-answer checks and reached the mobile keyboard test; it failed because the keyboard assertion called `.innerText()` on both HELOC result panels (strict-mode ambiguity), not because a calculation assertion failed. Fixed the assertion to inspect the first result panel in commit `955e040f9d6f4d311d0f35a3f6bc42f59b6669fb`. A clean rerun on the latest branch is still required; axe/Lighthouse remain unverified.
- Files: `heloc-calculator.html`, `index.html`, `mortgage-calculator.html`, `mortgage-refinance-calculator.html`, `sitemap.xml`, `tests/browser-qa.cjs`, `lighthouserc.mobile.json`, `lighthouserc.desktop.json`, `HELOC_RESEARCH.md`, `PROJECT_WORK_LOG.md`.
- Commits: page `ec9f5706e82fcc5beb0a369f4f2f007b8577cd0e`; homepage `5a8edd0ce7111ab0a077b4f8ec530f848884eb31`; browser tests `15be4879fc594afae9f9aa418b603f7859ca56ac`; sitemap `9f56486bfd36beceb4d1f091af582a2c5f067c62`; research status update recorded in GitHub response.
- PR: [Draft PR #88](https://github.com/barsulkhan/USAJIO/pull/88); remains open and unmerged.
- Pending: rerun CI/browser QA and fix any failures; run Lighthouse mobile/desktop on the latest code; inspect 320px layout and keyboard/axe findings; final diff review; keep PR #88 draft until checks are clean and owner review/merge approval is received. No deployment.
- Owner-dependent outside this feature: custom-domain purchase/connection and Search Console sitemap/indexing actions; dedicated USAJIO GA4 and AdSense setup (never reuse infojano.com GA4); manual Search Console indexing requests.


#### Final pre-review CI queue — 2026-11-28
- Status: Latest source bundle committed; verification is queued, not yet passed.
- Latest branch head: `36797708feb94db27a7cfce4aa242e3fed0f486b`.
- Browser QA run #190: https://github.com/barsulkhan/USAJIO/actions/runs/46174761599 — queued.
- Lighthouse run #168 (mobile + desktop matrix): https://github.com/barsulkhan/USAJIO/actions/runs/46174761572 — queued.
- The latest workflow event uses the current calculator logic, fee-consistency correction, responsive test fix, and mobile/desktop Lighthouse URL configurations.
- Pending until these runs complete: review logs, fix any failures, verify accessibility and Lighthouse reports, then update this log and Issue #85 with exact outcomes. PR #88 remains draft/open/unmerged; no deployment.


#### Accessibility QA finding and fix — 2026-11-28
- Browser QA run #190 completed with failure at axe WCAG 2.1 A/AA checks on `heloc-calculator.html`.
- Finding: 8 low-contrast text nodes (helper labels, result-card captions and calculator disclaimer) measured 4.47–4.48:1, just below the 4.5:1 minimum. Calculation assertions and earlier keyboard/responsive checks were reached; do not call the run passed.
- [x] Darkened those supporting text colors to `#4f6073` in commit `f53649104fb0b553f749b220b4d76449ecbe7f47`.
- [ ] Rerun Browser QA / axe on the latest commit and verify zero WCAG 2.1 A/AA violations.
- [ ] Review mobile and desktop Lighthouse results; latest performance audit was still in progress at the time of this log update.


#### Final Browser QA result — 2026-11-28
- [x] Browser QA run #193 passed on the PR #88 merge ref `ade5412d3c48ffa54c2ecbf14035fd1a64ae8df7`, which includes HELOC contrast-fix commit `f53649104fb0b553f749b220b4d76449ecbe7f47`.
- [x] Browser log confirms: 12 calculator known-answer/edge-case checks; financial-data privacy checks; Finance Workspace CRUD/local persistence; 10 responsive widths and keyboard checks; monthly planner checks; 38 indexable HTML pages, metadata/sitemap/robots/internal-link checks; axe audit `[]` (zero WCAG 2.1 A/AA violations).
- [ ] Lighthouse mobile/desktop run #171 still in progress at this update; no Lighthouse result recorded yet.
- [ ] Final PR diff review remains pending.
- No merge or deployment.


#### Latest-head CI rerun — 2026-11-28
- After the work-log-only update advanced PR #88 head to `1ecc12a1a5d9753ae8e53ae0f3a9482137b5c764`, GitHub Actions automatically started fresh PR checks against that exact latest head.
- [ ] Browser QA run #195: https://github.com/barsulkhan/USAJIO/actions/runs/46175284227 (in progress at update).
- [ ] Lighthouse run #173 mobile + desktop: https://github.com/barsulkhan/USAJIO/actions/runs/46175284301 (both jobs in progress at update).
- Earlier Browser QA #193 passed on code-equivalent merge ref `ade5412`; latest-head rerun is kept pending so the PR's newest commit has its own evidence.
- No merge or deployment.


#### Latest-head Browser QA confirmation — 2026-11-28
- [x] Browser QA run #195 completed successfully on latest PR #88 head `62720f926cde87ff1180a636ec52bff7a250fbf1`. [Run](https://github.com/barsulkhan/USAJIO/actions/runs/46175284227).
- [x] Browser QA run #195 passed; earlier #193 also passed on the code-equivalent prior merge ref.
- [ ] Lighthouse run #173 mobile and desktop remains in progress; await scores/artifacts before marking performance audit complete.
- [ ] Final PR diff review remains the last manual review gate.
- No merge or deployment.


### HELOC calculator release — 2026-11-28
- [x] PR #88 merged to `main` using squash merge after all latest-head QA gates passed: https://github.com/barsulkhan/USAJIO/pull/88.
- [x] Merge commit: `190e25bb852753193b5f71310e725ce5744663a1`.
- [x] Browser QA #197 passed: https://github.com/barsulkhan/USAJIO/actions/runs/46175458289.
- [x] Lighthouse #175 Desktop and Mobile passed: https://github.com/barsulkhan/USAJIO/actions/runs/46175458161. HELOC scores: Desktop 100/100/100/100 and Mobile 100/100/100/100 (Performance/Accessibility/Best Practices/SEO).
- [x] Verified `heloc-calculator.html` and the 38-URL sitemap are present on `main`.
- [ ] Verify the published GitHub Pages deployment and live URL response. The GitHub Pages URL could not yet be independently fetched in this session; do not label it live until deployment is confirmed.
- Live page target: https://barsulkhan.github.io/USAJIO/heloc-calculator.html.

### 2026-11-28 — Paycheck Calculator research and specification (next opportunity)
- Status: Research/specification complete; implementation not started or authorized.
- Scope: independent research branch while HELOC PR #88 CI runs; no HELOC files, test runs or deployment were changed.
- Branch: `research/paycheck-calculator-2026-11-28`.
- [x] Reviewed default-branch homepage, sitemap, calculator inventory and handoff. No dedicated paycheck/payroll/salary calculator exists in the 37-URL sitemap. Weekly Cash Flow planner is related but serves cash-flow timing, not gross-to-net withholding.
- [x] Researched keyword demand. KWS Trends (2026-10-28): paycheck calculator approx. 550,000 US searches/month, SEO difficulty 70/100, CPC estimate $8.58; Texas paycheck calculator 45,000 / KD26 / CPC $8.75; salary paycheck calculator 37,000 / KD65 / CPC $3.02. These are third-party estimates, not unique audience or revenue. India head-term demand is reported around 260 searches/month.
- [x] Reviewed competitor feature sets: ADP salary/hourly tools and PaycheckCity salary/hourly/bonus/net-to-gross, state/local withholding, W-4 and deductions.
- [x] Researched official 2026 payroll sources: IRS Publication 15-T and 505; SSA 2026 Social Security wage base $184,500, employee Social Security 6.2%, Medicare 1.45%, and Additional Medicare context.
- [x] Specified salary/hourly modes, pay frequencies, W-4 inputs, classified pre-tax/post-tax deductions, YTD wage-base handling, outputs, formula architecture, SEO outline, source matrix requirements and detailed QA/privacy acceptance criteria.
- [x] Explicitly documented launch gate: do not claim all-50-state coverage or publish state withholding estimates until each jurisdiction's official 2026 data is source-verified and automated regression tested. Federal withholding must follow Pub. 15-T rather than simple marginal-bracket approximations.
- [x] Created [PAYCHECK_RESEARCH.md](https://github.com/barsulkhan/USAJIO/blob/research/paycheck-calculator-2026-11-28/PAYCHECK_RESEARCH.md).
- [x] Opened [Draft PR #89](https://github.com/barsulkhan/USAJIO/pull/89) for review of the research/specification; no calculator implementation included.
- RPM note: broad tax/payroll planning range remains US $4–$12 and India $0.45–$1.30 per 1,000 pageviews only; not paycheck-specific verified RPM and not actual USAJIO earnings. $8.58 CPC is advertiser-side, not publisher RPM.
- [ ] Owner review/approval of product scope and state coverage approach.
- [ ] Build official state withholding source matrix for 50 states + DC and locality coverage.
- [ ] Only after approval/data readiness: implement calculator on a separate feature branch, write tests, run QA and open a draft PR. No live deployment without owner approval.
- Relationship to current work: HELOC PR #88 remains separate, draft/open/unmerged; its Browser QA and Lighthouse runs are still independently pending.


### 2026-11-28 — Paycheck state withholding source matrix (research continuation)
- Status: Initial official-source register created; not sufficient for state-tax implementation.
- Added [PAYCHECK_STATE_SOURCE_MATRIX_2026.md](https://github.com/barsulkhan/USAJIO/blob/research/paycheck-calculator-2026-11-28/PAYCHECK_STATE_SOURCE_MATRIX_2026.md) on branch `research/paycheck-calculator-2026-11-28`.
- Created a complete 50-state + DC inventory and explicit evidence statuses. Four jurisdictions have captured 2026 official source material: California EDD, Illinois Department of Revenue, New York State (including NYC and Yonkers publication references), and Ohio Department of Taxation.
- Captured source facts: California Method A wage-bracket / Method B exact-calculation distinction; Illinois IL-700-T effective Jan. 1, 2026 and 4.95% withholding rate/formula; NYS/NYC/Yonkers 2026 withholding publications effective Jan. 1, 2026; Ohio new tables effective Aug. 1, 2026.
- Remaining 47 jurisdictions are explicitly marked pending official source discovery. “No income tax” is not inferred for any state, and no state formula is considered implementation-ready until extracted and regression-tested.
- Local taxes and employee payroll programs (paid leave, disability, unemployment, long-term care, transit, municipal/occupational taxes) are separately flagged for validation; no all-state or locality coverage claim is authorized.
- Official federal reference reaffirmed: IRS Pub. 15-T (2026) must be followed for federal withholding; SSA wage base/FICA references remain separate from state withholding.
- CI recheck at this update: Browser QA run 46175085539 and Lighthouse run 46175085453 still report in_progress; no final QA conclusion available.
- Commit: `c5988904258b36aee72028bd77e75374325adde8`.
- Next: continue primary-source discovery for the remaining states in batches; extract and test state methods only after each source is captured. Owner approval remains required before calculator implementation. No production code, sitemap, merge or deployment changes were made.


#### Expanded primary-source discovery — 2026-11-28
- [x] Expanded the state source matrix using linked state revenue/tax agency publications and official state-government sources.
- [x] Added or corrected 2026 source records for Alabama, Arkansas (2026 employer instructions/tables), Arizona, Colorado, Connecticut, DC, Florida, Georgia, Hawaii, Idaho, Indiana, Iowa, Kentucky, Louisiana, Maine, Maryland, Massachusetts, Michigan, Minnesota paid-leave, Mississippi, Missouri, Montana, Nebraska, New Jersey payroll programs, New Mexico, North Carolina, North Dakota, Oklahoma, Oregon, Pennsylvania local tax lookup, Rhode Island tax thresholds, South Carolina, South Dakota, Tennessee, Texas, Utah, Vermont, Virginia, Washington paid-leave/WA Cares, West Virginia and Wisconsin.
- [x] Added official no-wage-income-tax evidence leads for Florida, Nevada, New Hampshire and Tennessee; Alaska and Wyoming still need direct final authority confirmation.
- [x] Explicitly flagged stale/partial or inaccessible sources rather than claiming verified 2026 calculation support: Delaware employer guide still references older table year; Kansas KW-100 page says effective July 1, 2024; Arizona/Maine/Massachusetts official URLs return 403 in the reader; Hawaii statute source 403; New Mexico official PDF content type unreadable; Virginia source timed out; Alaska/Wyoming authority evidence incomplete.
- [ ] Extract 2026 algorithms/tables and independent known-answer tests for each enabled state; source links alone do not satisfy accuracy acceptance.
- [ ] Confirm all employee payroll deductions and locality coverage separately (e.g. municipal occupational/EIT, paid leave, disability, transit, UI, WA Cares).
- [ ] Continue final direct-source discovery for Alaska, Delaware current-year tables, Kansas current-year rate version and Wyoming.
- Matrix commit: `bf84dbdf9b2aded22233bd462ab8f9dbabd21409`.
- No paycheck calculator implementation, sitemap, homepage or production changes.


#### HELOC PR #88 final diff review — 2026-11-28
- [x] Reviewed the complete PR diff; all 10 changed files are within the approved HELOC scope: calculator page, homepage card, sitemap, inbound mortgage/refinance links, browser QA assertions, mobile/desktop Lighthouse URL configs, HELOC research report and project work log.
- [x] No unrelated application files or production deployment changes found.
- [ ] Await Lighthouse mobile/desktop run #173 and latest-head Browser QA run #197 before final readiness decision.
- [ ] Owner review/merge approval still required; PR #88 remains draft/open/unmerged.


#### Additional 2026 state-source verification — 2026-11-28
- [x] Rechecked official Delaware Division of Revenue pages. The 2026 lookback page verifies employer remittance filing-frequency thresholds only; the employee wage-bracket withholding tables still identify an effective date of January 1, 2025. No 2026 employee table accepted.
- [x] Rechecked Kansas DOR KW-100. The live official guide contains a method and allowance values, but no clearly verified 2026 effective-date revision was found; keep it out of the verified-source set.
- [x] Rechecked Alaska and Wyoming official-source leads. No direct current employer withholding guide / tax-authority confirmation adequate to establish wage withholding treatment was captured; neither jurisdiction may be assumed to have zero state withholding.
- [x] Updated [PAYCHECK_STATE_SOURCE_MATRIX_2026.md](https://github.com/barsulkhan/USAJIO/blob/research/paycheck-calculator-2026-11-28/PAYCHECK_STATE_SOURCE_MATRIX_2026.md) with the evidence distinction and source links.
- [ ] Obtain direct agency confirmation/current-year employer publications for Alaska, Delaware, Kansas and Wyoming.
- [ ] Extract and independently test state withholding methods, filing-status/pay-frequency rules, local taxes and employee payroll deductions before enabling any state.
- Evidence: Delaware 2026 lookback thresholds https://revenue.delaware.gov/business-tax-forms/lookback-period/ ; Delaware withholding tables https://revenue.delaware.gov/employers-guide-withholding-tables/ ; Kansas KW-100 https://www.ksrevenue.gov/kw100.html ; Wyoming DOR https://revenue.wyo.gov/.
- No paycheck calculator code, homepage, sitemap, live site, merge or deployment changes.


#### Alaska and Wyoming official no-wage-income-tax evidence — 2026-11-28
- [x] Alaska: verified the Alaska Office of the State Assessor Tax Facts page (revised Nov. 4, 2026), which explicitly states there is no personal state income tax. This only clears state wage-income-tax withholding; UI and other payroll programs remain separate.
- [x] Wyoming: verified the Wyoming State Auditor's 2025 ACFR Note 1, which explicitly states Wyoming does not impose income, earnings or other taxes based on wages or other income. This only clears state wage-income-tax withholding; employee payroll programs remain separate.
- [x] Updated the matrix with official evidence and retained separate payroll-program gates.
- [ ] Delaware 2026 employee withholding table and Kansas current-year effective schedule remain unverified.
- Sources: https://www.commerce.alaska.gov/web/dcra/officeofthestateassessor/alaskataxfacts ; https://sao.wyo.gov/wp-content/uploads/2026/01/2025-ACFR-12.22.25.pdf.
- No paycheck calculator code or public website content changes.

### 2026-11-28 — Paycheck state-source recheck (Delaware/Kansas)
- Status: Research update committed; 2026 source-version confirmation remains blocked.
- Files: `PAYCHECK_STATE_SOURCE_MATRIX_2026.md` on research branch.
- Change: documented Kansas KW-100 current official method and its July 1, 2024 effective-date label; documented Delaware's official payroll-period table index without asserting 2026 revision.
- Validation: current official agency pages reviewed; no formula regression tests or 2026 schedule certification completed.
- Research commit: `0d374336eb88f42dd26bcc50df5b0eeaef84098e`.
- PR: #89 (draft, research only).
- Follow-up: obtain current-year agency confirmation and known-answer test fixtures; do not implement/merge/publish paycheck calculator without owner approval and validated sources. HELOC live GitHub Pages URL remains unverified from this session's web reader.


### 2026-11-29 — Delaware withholding table PDF audit
- [x] Inspected the actual weekly and semi-monthly PDFs linked from Delaware DOR's current employer withholding-table index; both state “EFFECTIVE JANUARY 1, 2000”. The live index therefore links legacy tables, not a verified 2026 schedule.
- [x] Distinguished the 2026 lookback/remittance thresholds from employee wage-withholding calculation; the former do not establish current employee tax tables.
- [x] Updated `PAYCHECK_STATE_SOURCE_MATRIX_2026.md` on the research branch to explicitly block Delaware implementation pending written DOR confirmation or a current table.
- [ ] Obtain Delaware DOR confirmation/current publication and Kansas DOR confirmation that the July 1, 2024 KW-100 remains valid for 2026 (or a newer 2026 schedule).
- [ ] Build and independently verify known-answer fixtures only after the current jurisdictional method and tables are established.
- Evidence: https://revenuefiles.delaware.gov/docs/weekly.pdf ; https://revenuefiles.delaware.gov/docs/semi-mth.pdf ; https://revenue.delaware.gov/employers-guide-withholding-tables/ ; https://ksrevenue.gov/kw100.html.
- Research commit: `25c8d094efb40134dbe94ad7740c0fd5d34460a7`. No calculator code, sitemap, homepage, production, merge or deployment changes.


### 2026-11-29 — Kansas withholding guide effective-date clarification
- [x] Rechecked the official KW-100 HTML and PDF. The landing page labels overall withholding rates effective July 1, 2024, while the PDF's percentage-method tables separately retain a January 1, 2021 effective-date note.
- [x] Located Kansas FY2026 Circular 26-P-014; it is explicitly for federal withholding tables, not Kansas state withholding, so it does not close the state-source gap.
- [ ] Obtain Kansas DOR confirmation that the current KW-100 state withholding schedules remain valid for wages paid in 2026, or obtain a 2026 replacement.
- Evidence: https://ksrevenue.gov/kw100.html ; https://www.ksrevenue.gov/pdf/kw100.pdf ; https://admin.ks.gov/offices/accounts-reports/informational-messages-and-circulars/payroll-circulars/p-fy-2026a.
- Matrix commit: `b7a3cbf1320badf0406b09f0ddd92a9deba19046`. No calculator code or production changes.


### 2026-11-29 — Delaware DOR source reconciliation (second pass)
- [x] Compared the standalone withholding-table index with the detailed employer regulations page. The standalone index links PDFs titled `2000-WIT.PDF` with 2000 effective-date content.
- [x] The regulations page §24 separately labels its table series “Effective January 1, 2025 (No changes from January 1, 2014)” and links PDFs titled “WITHHOLDING TY 2014.xls” (including weekly16.pdf and semi-mth16.pdf).
- [x] Section 17 provides an annualized calculation method and a 2025 tax computation table, but surrounding standard-deduction/exemption-credit text contains older parameter values. The source set is mixed-vintage and internally inconsistent; this is not a clean 2026 implementation spec.
- [ ] Request written DOR confirmation of the operative 2026 withholding method/tables and all parameters (standard deduction, credits/allowances, rounding, nonresident calculation).
- [ ] Keep Delaware out of supported state calculations until the conflict is resolved and known-answer tests pass.
- Evidence: https://revenue.delaware.gov/employers-guide-withholding-tables/ ; https://revenue.delaware.gov/employers-guide-withholding-regulations-employers-duties/ ; https://revenuefiles.delaware.gov/docs/weekly.pdf ; https://revenuefiles.delaware.gov/docs/weekly16.pdf ; https://revenuefiles.delaware.gov/docs/semi-mth16.pdf.
- Matrix commit: `cbb719862724601f776c49768793c593fd7c7cd6`. No calculator code or production changes.


### 2026-11-29 — Official withholding arithmetic fixtures (research only)
- [x] Extracted the Kansas DOR KW-100 semi-monthly example: $2,000 gross, married, three allowances, one dependent; allowance $860; net wage $1,140; 5.2% over $343 = $41.44, optionally rounded to $41 under the guide's whole-dollar rule.
- [x] Independently recomputed the Delaware DOR Section 17 weekly example: $25,000 annualized gross less $3,250 standard deduction = $21,750 taxable; tax $832; less one $110 exemption credit = $722 annual; divide by 52 = $13.88 weekly.
- [x] Added `PAYCHECK_KNOWN_ANSWER_FIXTURES.md` with inputs, intermediate values, expected outputs, source vintages and implementation guardrails.
- [ ] Kansas fixture is sourced from a schedule labelled effective July 1, 2024; obtain confirmation of 2026 applicability before converting it to a 2026 regression test.
- [ ] Delaware fixture reproduces a 2025-labelled tax table but mixed-vintage deductions/credits and conflicting linked table PDFs; obtain DOR confirmation of 2026 method/parameters before regression-test certification.
- [ ] Expand source-derived fixtures only for jurisdictions with authoritative, current-year schedules and clear computation methods.
- Fixture file commit: `a046550a595bd6eeac0b97c2085ae10715317767`. No production calculator code or live-site changes.


### 2026-11-29 — Arithmetic fixture verification and merge preparation
- [x] Independently recalculated both documented known-answer fixtures using decimal arithmetic (no binary floating-point): Kansas allowance $860.00, net wage $1,140.00, withholding $41.44; Delaware annual tax after credit $722.00 and weekly withholding $13.88.
- [x] Reviewed PR scope: documentation only (PAYCHECK_RESEARCH.md, PAYCHECK_STATE_SOURCE_MATRIX_2026.md, PAYCHECK_KNOWN_ANSWER_FIXTURES.md, PROJECT_WORK_LOG.md); no calculator source, homepage, sitemap, or production files.
- [x] Rebased the research artifact set onto latest main via a clean branch to avoid the stale work-log conflict from the original research branch.
- [ ] This arithmetic check validates transcription/math only. No browser, UI, tax engine, current-year jurisdictional validity, or production behavior tests exist because no calculator implementation is included.
- [ ] Keep Kansas/Delaware out of 2026 supported jurisdiction scope until agency confirms operative 2026 parameters; full source matrix remains research-only.


### 2026-11-29 — Paycheck Calculator research package merged
- [x] Merged [PR #90](https://github.com/barsulkhan/USAJIO/pull/90) to `main` using squash merge.
- [x] Merge commit: `ececd6a2ebdcd8b4c3b3ebed4efab193825a1969`.
- [x] Confirmed `PAYCHECK_RESEARCH.md`, `PAYCHECK_STATE_SOURCE_MATRIX_2026.md`, and `PAYCHECK_KNOWN_ANSWER_FIXTURES.md` are present on `main`.
- [x] Arithmetic fixture QA independently reproduced with decimal arithmetic: Kansas $41.44 before optional whole-dollar rounding; Delaware $13.88 weekly.
- [x] Closed superseded draft PR #89 without merging; its research was included in PR #90.
- [ ] No calculator implementation, browser/UI tests, tax-engine tests, sitemap or homepage changes were part of this merge.
- [ ] Delaware and Kansas current-year withholding schedules remain unconfirmed; obtain agency confirmation and build source-derived regression tests before implementation.
- [ ] Live deployment was not intended by this documentation-only merge.


### 2026-11-29 — Paycheck Calculator federal/FICA MVP implementation (feature branch)
- [x] Added `paycheck-calculator.html` as a deliberately limited 2026 federal + employee FICA estimate; state/local taxes are clearly excluded, never silently treated as zero.
- [x] Implemented IRS Pub. 15-T (2026) Worksheet 1A annual percentage method schedules for Single/MFS, MFJ and Head of Household, with Step 2 checkbox schedules and W-4 Steps 3, 4(a), 4(b), 4(c).
- [x] Added salary/hourly gross pay, weekly/biweekly/semimonthly/monthly frequencies, traditional 401(k) federal-vs-FICA treatment, YTD Social Security wage-base and Additional Medicare threshold inputs, and post-tax deductions.
- [x] Added clear state/local exclusion and limitations for nonresident alien, supplemental wage and special payroll cases.
- [x] Added homepage calculator card, sitemap entry, desktop/mobile Lighthouse targets and browser QA assertions.
- [ ] Run browser QA, axe accessibility audit, and Lighthouse desktop/mobile against the feature branch; resolve every failure before requesting review.
- [ ] Validate the IRS worksheet/tables and FICA edge cases independently; do not claim state/local coverage.
- [ ] No merge/deployment until tests pass and owner explicitly approves release.
- Official sources: https://www.irs.gov/publications/p15t ; https://www.ssa.gov/news/en/cola/factsheets/2026.html.

- [x] Added the 2026 Form W-4 federal-withholding exemption checkbox (for eligible users only); regular-wage federal withholding is set to zero when selected. This does not remove FICA withholding.
- [x] Added a regression assertion for the exemption checkbox.


### 2026-11-29 — Paycheck Calculator federal/FICA MVP merged
- Status: Merged after all required PR-head CI checks passed; live deployment verification pending.
- PR: https://github.com/barsulkhan/USAJIO/pull/91 (squash merged).
- Feature branch: `feature/paycheck-calculator-federal-2026`; tested head `23ec7661442e1349a674dbdc47eed661ab5e1ec2`.
- Merge commit: `a6f4d29c06068ffc8de0746ec927320044502453`.
- Files: `paycheck-calculator.html`, `index.html`, `sitemap.xml`, `lighthouserc.desktop.json`, `lighthouserc.mobile.json`, `tests/browser-qa.cjs`, `PROJECT_WORK_LOG.md`.
- [x] Browser QA #206 passed: https://github.com/barsulkhan/USAJIO/actions/runs/46177682116. Includes 12 calculator known-answer/edge-case checks, privacy checks, Finance Workspace checks, responsive/keyboard checks, 39-page SEO/link audit and zero axe WCAG 2.1 A/AA violations.
- [x] Lighthouse #184 passed on both Desktop and Mobile: https://github.com/barsulkhan/USAJIO/actions/runs/46177682152.
- [x] PR marked ready and squash-merged only after both workflows succeeded.
- [x] MVP scope is Federal + employee FICA only. State/city/local income tax, state disability and paid-leave payroll programs are explicitly excluded; not an all-state calculator.
- [ ] Verify GitHub Pages deployment workflow for merge commit and fetch the live calculator URL before claiming it is live.
- [ ] Continue official state/local source verification. Delaware 2026 employee withholding tables and Kansas 2026 applicability remain unconfirmed; do not enable unsupported jurisdictions or imply zero withholding.
- [ ] Extract and implement state/local methods only after current-year agency evidence and source-derived regression fixtures are available.


### 2026-11-29 — Current project status handoff saved
- Status: Done.
- [x] Created [CURRENT_PROJECT_STATUS.md](https://github.com/barsulkhan/USAJIO/blob/main/CURRENT_PROJECT_STATUS.md) as the current consolidated handoff for completed work, exact PR/merge/QA references, limitations and prioritized pending tasks.
- [x] Recorded Paycheck Calculator PR #91 merge, Browser QA #206 and Lighthouse #184 pass evidence; explicitly marked GitHub Pages live verification as pending.
- [x] Recorded HELOC PR #88 and research PR #90 milestones, state/local tax blockers, domain/Search Console/GA4/AdSense owner actions and ongoing QA/content follow-ups.
- [x] Updated the roadmap Issue #85 with a link to the current status file.
- Commit creating the status file: `300204d50cb32537d60f6cb6169f777098b7a5a1`.
- Follow-up: start next session by reading CURRENT_PROJECT_STATUS.md, then PROJECT_WORK_LOG.md and Issue #85; first verify Paycheck Calculator GitHub Pages deployment/live URL.


### 2026-11-29 — Paycheck and HELOC Pages deployment verification attempt
- Status: Blocked — deployment/live response could not be verified with the connected GitHub and web access available in this session.
- [x] Reconfirmed the Paycheck Calculator merge commit and reviewed its commit diff; the merge includes `paycheck-calculator.html`, homepage listing, sitemap route, and browser QA coverage.
- [x] Rechecked the recorded Browser QA #206 and Lighthouse #184 evidence in the handoff; both are documented as passed for the PR head.
- [ ] GitHub Pages deployment run for merge `a6f4d29c06068ffc8de0746ec927320044502453` remains unconfirmed. The connected GitHub actions exposed PR-triggered workflow runs only; the Pages deployment/build endpoints were not accessible through the available GitHub connector.
- [ ] Direct web fetches of `https://barsulkhan.github.io/USAJIO/paycheck-calculator.html` and `https://barsulkhan.github.io/USAJIO/heloc-calculator.html` returned inaccessible errors. This is not evidence that either deployment failed; live status remains unknown.
- [x] Added a transparent verification note to Roadmap Issue #85 (comment ID 7244187313).
- No source code, branch, Pages settings, or production deployment was changed. No speculative redeploy was triggered.
- Next step: repository owner or an authorized browser session should open GitHub `Actions` → `pages build and deployment`, verify the successful run/deployed commit, then open both live URLs. If the latest deployment is failed, inspect its run logs before retrying.


### 2026-11-30 — AdSense readiness work plan created
- [x] Created `ADSENSE_READINESS_WORK_PLAN.md` as the durable, phased work programme for USAJIO's future AdSense readiness.
- [x] Separated facts verified in the repository/audit/GA4 setup from risks that still need page-by-page review.
- [x] Recorded that the “Low value content” AdSense decision in the owner's screenshots applies to infojano.com, not USAJIO; it is a lesson/risk signal, not an AdSense decision against USAJIO.
- [x] Recorded current evidence: 40/40 pages crawled HTTP 200/indexable in the 2026-11-30 audit; 38 URLs in sitemap; sitemap Search Console fetch discrepancy unresolved; GA4 USAJIO property/stream created and owner screenshots show Realtime events/page titles.
- [x] Added six phases: baseline inventory; trust/policy accuracy; guide content quality; calculator usefulness/reliability; supporting content architecture; technical/analytics/search hygiene; final AdSense preflight.
- [x] Prioritized the first guide batch and added owner decisions needed (real contact channel, truthful author/editor identity, approvals for material changes).
- [ ] Next task: build a full inventory of all 40 HTML files and assign keep/improve/consolidate/technical action; then begin trust-page review and first guide batch.
- [ ] Do not submit an AdSense review request until the final preflight is complete and the owner explicitly approves.
- Plan commit: `5ab54c69939dbd042dbeca093bc971a486eb302b`.


### 2026-11-30 — Phase 0 page inventory completed
- [x] Enumerated all 40 HTML files from the current `main` Git tree and inspected page title, meta description, H1/H2 structure, approximate main-content word count, external-source links, internal HTML links and visible review-date indicators.
- [x] Created [USAJIO_PAGE_INVENTORY.md](https://github.com/barsulkhan/USAJIO/blob/main/USAJIO_PAGE_INVENTORY.md) with a per-file role, finding, initial priority and next action.
- [x] Reconciled counts: 40 HTML files = 39 public HTML files + 1 Search Console verification file; `index.html` canonicalizes to `/`, so the public files represent 38 canonical public URLs.
- [x] Initial page groups: 1 homepage, 9 guides, 23 calculators/planners/tools, 6 trust/policy pages, 1 verification file (homepage file counted once; totals 40).
- [x] Marked Phase 0 page inventory, technical/verification classification and change-log governance complete in `ADSENSE_READINESS_WORK_PLAN.md`.
- [ ] Static inventory is not a live-functionality, calculation-correctness or policy-compliance certification; these remain for subsequent phases.
- [ ] Next: Phase 1 trust-page review, beginning with Contact and Privacy, then Editorial Policy, About, Disclaimer and Terms.
- Inventory commit: `2f19e8cd239a4e4f58edad5bf4ceb3c2379867db`; count correction: `45dacab5d70906ac02b42cb494823a7ee4f6120a`; plan completion mark: `1b8dc7dc25b5b9b640d5d84c1e7d09eb64b2d1eb`.


### 2026-11-30 — Phase 1 trust-page review batch 1: Contact + Privacy
- [x] Read the current source of `contact.html` and `privacy.html` on main.
- [x] Contact review: the page accurately says no dedicated support email/contact form is currently published and directs only public, non-sensitive reports to the GitHub issue tracker. It warns users not to post credentials or personal financial data. No contact detail was invented or changed.
- [x] Privacy review: found a material contradiction. The page HTML included the GA4 Google tag (`G-6ZY3F20JDH`), while the policy said first-party analytics was not intentionally run.
- [x] Corrected `privacy.html` to disclose GA4 measurement, identify the measurement ID, link Google's Privacy Policy, partner-site data information and GA opt-out add-on, and distinguish the current no-advertising state from any future AdSense setup. Updated review date to 30 November 2026.
- [x] Updated Phase 1 checklist: Contact and Privacy review complete; GA4 disclosure item checked. Other four trust pages remain to be reviewed.
- [ ] Owner decision remains open: choose a sustainable dedicated email or functional contact form if one is wanted; the existing public GitHub issue route is documented but is not private support.
- [ ] Verify GA4 consent/configuration behavior and any applicable consent requirements in a later technical/privacy pass; the code inspection confirms tag presence, not a full consent-law assessment.
- Privacy policy commit: `5a40d11b928537859cf0cdb92d737f310e84b3c2`; work-plan update: `12f0a9817c5e054bed653feff1bf4447655d392d`.


### 2026-11-30 — Phase 1 trust-page review batch 2: Editorial, About, Disclaimer and Terms
- Status: Source-level review completed; site-wide navigation and live behavior remain pending.
- [x] Read current `editorial.html`, `about.html`, `disclaimer.html` and `terms.html` from the main branch.
- [x] Checked their claims against the existing project documentation and the previously reviewed Contact/Privacy pages. Confirmed that About's automated-test and currency-display statements are supported by project test documentation; browser-side calculator-input statements were treated as implementation descriptions, not as proof of zero network activity.
- [x] Standardized all four review dates to 30 November 2026.
- [x] Clarified Editorial Policy feedback route: public GitHub Issues for non-sensitive reports, not private support.
- [x] Added cross-links from Terms to Privacy, Financial Disclaimer, Editorial Policy and Contact.
- [x] Reviewed estimate limitations, non-advisory scope, third-party links and advertising-independence wording for source-level consistency.
- [ ] Full-site navigation/footer link audit remains pending.
- [ ] Live deployment, runtime network/privacy behavior, GA4 consent/configuration and jurisdiction-specific legal compliance remain unverified; this source review is not a legal opinion.
- [ ] Owner decisions remain pending for a dedicated support channel and truthful maintainer/editor identity. No email, name or credential was invented.
- Commits: Editorial `ecef7b1f21a94821935243f28ff2f81dd51b8126`; About `ce1d7a9a87ee0265988fc7363b06b0cdb7f10c4b`; Disclaimer `f0f963eb287e79f7a5c164a46f3d885245bdb3a5`; Terms `b3f33208f35a383bed41b0677d5dc9062c6f3854`; plan `44da556d8daf066f4f2361904b79c31fa80f060c`.


### 2026-11-30 — Phase 1 navigation audit: initial findings
- [x] Inspected footer markup across all 39 public HTML files from the main branch (the separate Search Console verification HTML was excluded).
- [x] Found inconsistent trust navigation: homepage and several calculator pages expose all six trust links; multiple guide pages have a brand-only footer; Finance Dashboard uses a custom footer without the trust-policy links.
- [ ] Footer standardization and a repeat audit remain pending. Changes must preserve page-specific layouts and Finance Dashboard controls.
- No footer source was changed in this audit batch; live deployment was not verified.
- Work plan commit: `ad07dadb3617c9b1fcc2c90a505281d33d910368`.


### 2026-11-30 — Phase 1 trust navigation standardization
- Status: Source edits and targeted source verification completed; browser/live verification pending.
- [x] Added all six trust links to eight older guide footers: Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning and Student Loan.
- [x] Updated Monthly Spending Planner, Rent vs Buy and Finance Dashboard navigation, preserving the reset buttons and existing custom footer structure.
- [x] Added a matching six-link site-information navigation block to About, Contact, Privacy, Editorial Policy, Financial Disclaimer and Terms (these pages do not have shared footer elements).
- [x] Re-fetched the 17 changed pages and confirmed the six links in the 11 page footers and the navigation block on all six policy pages.
- [ ] Browser/visual regression, keyboard/accessibility check and live GitHub Pages deployment verification remain pending.
- No calculator formulas or page URLs were changed.
- Work plan commit: `f13454d6576009341ccf3d6d47fb42911fadedc1`.


### 2026-11-30 — Trust navigation regression test PR opened
- [x] Extended `tests/browser-qa.cjs` so every sitemap-eligible public HTML page must contain links to About, Contact, Privacy, Terms, Disclaimer and Editorial Policy.
- [x] Opened test-only PR #92: https://github.com/barsulkhan/USAJIO/pull/92 (commit `e7c823a2674373134735f7d4d30357f6d320f298`).
- [x] GitHub Actions Browser QA run #207 started: https://github.com/barsulkhan/USAJIO/actions/runs/46482990991.
- [ ] At last check, run #207 was still `in_progress`; Playwright installation was running and test step had not started. No pass/fail result is claimed yet.
- PR #92 remains open and unmerged pending CI result. The test changes only the QA script; it does not alter production pages.


### 2026-11-30 — Durable Resume System established
- Status: Done (documentation created and committed); future handoff operation is now the required workflow.
- Files: RESUME_SYSTEM.md, CURRENT_PROJECT_STATUS.md, PROJECT_WORK_LOG.md, ADSENSE_READINESS_WORK_PLAN.md.
- Change: created a one-line new-chat restart instruction, mandatory source-reading order, pre-work GitHub/PR/Actions verification checklist, status definitions, evidence/commit logging rules, safety guardrails and session handoff format. Linked the protocol from current status and AdSense plan.
- Validation: files were fetched from the repository before editing; updates are committed to main. A post-commit fetch is the final content verification.
- Commit: see commit SHAs returned for the documentation updates; each update is recorded in GitHub history.
- PR: not applicable; documentation-only updates on main.
- Follow-up: apply this protocol after every meaningful work batch. It cannot preserve a ChatGPT session itself or bypass product usage limits; it preserves project state in GitHub so a new chat can resume from evidence.


### 2026-11-30 — Browser QA false-positive diagnosed and test refined
- Status: In Progress (diagnostic fix committed; latest CI run still executing).
- Evidence: Browser QA run #209 failed at the Net Worth privacy check because the test counted the site's disclosed GA4 page-view telemetry as calculator data transfer. The captured request URL was a Google Analytics 4 `/g/collect` request; the failure did not show entered financial values in the request.
- Change: updated the test instrumentation to exclude GA4/gtag telemetry from the application data-transfer counter, while retaining outgoing-request inspection for private financial values. No production calculator code or policy text was changed.
- Commit: `fe480e31817db9dd4f894b3a6291dd4d16522bcc` on `qa/trust-navigation-regression-2026-11-30`.
- CI: run #210 https://github.com/barsulkhan/USAJIO/actions/runs/46484909274 was queued/in progress at last check; Playwright installation was running and test step had not started. No pass/fail result claimed.
- PR #92 remains open and unmerged. Next: inspect run #210; if it fails, use the exact log to correct the test. Merge only after successful required checks.


### 2026-11-30 — Browser QA run #210 follow-up
- [x] Run #210 completed and exposed a JavaScript regex syntax error in the GA4 telemetry exclusion (`Invalid regular expression flags`); Playwright installation succeeded, but browser tests did not execute.
- [x] Corrected the regex escaping in `tests/browser-qa.cjs` (test-only) on PR #92 branch. Commit: `b5d64ed697249988613645a7d9d755777e157bda`.
- [ ] New CI run and browser regression outcome pending. PR #92 remains open and unmerged; do not merge until required checks pass.


### 2026-11-30 — Browser QA run #211 follow-up
- [x] Run #211 reached browser tests. Paycheck and 12-calculator known-answer suites passed; Net Worth privacy assertion then flagged the disclosed GA4 `POST /g/collect` as a non-read application request.
- [x] Updated the request listener to exempt only the exact Google Analytics collection endpoint from the non-read-request assertion. The separate payload scan for the seeded private financial values remains active for all requests, including GA4.
- [ ] Fresh CI rerun pending. PR #92 remains open/unmerged; no full browser QA pass claimed.
- Fix commit: `79e2f09d75cc79cb1a4c9aaa5b1055fed1045446`.


### 2026-12-01 — Trust navigation regression resolved; Privacy Policy deduplicated
- Status: Browser QA passed; PR merged; performance audit and live deployment verification remain pending.
- PR #92: https://github.com/barsulkhan/USAJIO/pull/92 — squash merge commit `1583917179fdf1dbb8b5f580c7ff7246ea813c76`.
- Browser QA run #213 passed: https://github.com/barsulkhan/USAJIO/actions/runs/46486219117. The full six-link trust navigation assertion passed across sitemap-eligible HTML pages, along with the existing browser/calculator/privacy checks.
- Run #212 had exposed actual omissions in `credit-card-minimum-payment.html` and `terms.html`; both were corrected on the PR branch before run #213.
- Follow-up review of `privacy.html` found repeated future-AdSense disclosure text. Removed the duplicate paragraph and updated the review date. Commit: `74a15e37f3821bac12e372985ce83629ad881fca`.
- Lighthouse run #185 (mobile + desktop) was still in progress at last check: https://github.com/barsulkhan/USAJIO/actions/runs/46486219277. Do not report performance scores until its logs/results complete.
- Live GitHub Pages deployment, GA4 firing/consent configuration and jurisdiction-specific legal compliance remain unverified. No claim of AdSense approval/readiness is made.


### 2026-12-01 — GitHub Pages deployment run #206
- [x] Deployment workflow: https://github.com/barsulkhan/USAJIO/actions/runs/46486948247 — completed successfully.
- [x] Job log confirms Pages build version `998bc7073ed4225eb48d6e20c79565d543a10a28`, matching the current main commit containing the PR #92 merge, privacy-policy cleanup and project records; deployment action reported success.
- [ ] A separate HTTP/browser inspection of the live URL was not available through the current page-fetch channel, so no independent visual/live-content QA is claimed.
- Lighthouse run #185: desktop completed successfully; mobile was still running at last check. Await mobile completion before recording full performance outcome.


### 2026-12-01 — Lighthouse run #185 complete
- [x] Both jobs passed: mobile and desktop. Run: https://github.com/barsulkhan/USAJIO/actions/runs/46486219277.
- [x] Desktop target pages report Performance 100, Best Practices 100 and SEO 100; mobile reports Performance 99–100, Best Practices 100 and SEO 100.
- [x] Finance Dashboard is the exception on accessibility score: 96 on both mobile and desktop; other sampled pages report 100. This is a follow-up to investigate, not proof of a critical WCAG violation.
- [ ] Review Lighthouse report artifact details for the Finance Dashboard accessibility finding; manual keyboard/screen-reader testing remains separate.
- Lighthouse results are lab measurements from CI and should not be represented as field Core Web Vitals.


### 2026-12-01 — Finance Dashboard Lighthouse and Money Guide source audit
- Rechecked Lighthouse #185 mobile/desktop job logs. Finance Dashboard is the only sampled page at Accessibility 96; all other sampled pages are 100. Dashboard category scores otherwise remain strong (desktop Performance/Best Practices/SEO 99–100/100/100; mobile 100/100/100 in the report summary).
- The available workflow logs contain only category summaries, not the failing accessibility audit names or affected elements. Artifact IDs: desktop 15410411756, mobile 15407859840. Artifact ZIP contents could not be read through the connected GitHub interface. No speculative accessibility code change made.
- Source-reviewed all nine guides: auto-financing-guide.html, budgeting-guide.html, credit-score-guide.html, debt-payoff-guide.html, emergency-fund-guide.html, mortgage-basics-guide.html, retirement-planning-guide.html, student-loan-guide.html, cash-flow-budget-guide.html.
- All nine have topic headings and official-source sections. Eight review dates are 22 November 2026; Student Loan Guide is 24 November 2026.
- Verified Cash-Flow Budget example: $1,800 biweekly × 26 ÷ 12 = $3,900 average monthly income; example outflows add to $3,740; remainder = $160.
- Checked the Student Loan Guide's central 2026 change claims against current Federal Student Aid pages. The official pages confirm SAVE ended by court order in March 2026 and eligibility for repayment plans is tied to loan types and disbursement dates around 1 July 2026; RAP is an available option. The guide correctly tells readers to check their own StudentAid.gov loan record and current plan guidance. Avoid simplifying mixed-loan or Parent PLUS eligibility.
- No site content changed in this batch. Remaining editorial work: improve practical depth and examples in seven shorter guides; finish line-by-line claim/source/link checks for all guides; obtain exact Lighthouse audit details before any dashboard fix.
- Sources checked: Federal Student Aid SAVE FAQs https://studentaid.gov/articles/save/ ; IDR FAQs https://studentaid.gov/articles/faqs-idr-plan/ ; CFPB auto-loan offer comparison https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/ ; IRS 401(k) contribution limits https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits .


### 2026-12-01 — Added worked examples to seven Money Guides
- Updated seven pages with concrete, labelled hypothetical examples and additional official-source links; changed their review date to 1 December 2026.
- Auto Financing: $25,000 at assumed 7% APR yields approximately $495/month for 60 months vs $426/month for 72 months; total payments about $29,702 vs $30,688. The longer term lowers the payment but costs about $986 more in this simplified example.
- Budgeting: $4,200 take-home sample plan assigns $3,740 and leaves $460 unassigned; $600 annual cost maps to a $50 monthly reserve.
- Credit Score: utilization examples are 20% and 41.7%; text avoids presenting 30% as a universal threshold. Added CFPB dispute investigation timeline (generally 30 days, some cases 45).
- Debt Payoff: differentiated avalanche ($4,000 at 24% APR first) from snowball ($2,000 at 12% APR first), while maintaining all minimums; included hardship and nonprofit counselor context.
- Emergency Fund: $1,800 monthly essential expenses → $5,400 illustrative three-month reserve; $25/week → $1,300/year contributions.
- Mortgage Basics: $300,000 at assumed 6.5% for 30 years → approximately $1,896/month principal and interest only; excludes tax, insurance, PMI, HOA and maintenance. Added CFPB Loan Estimate comparison and total-payment resources.
- Retirement Planning: $200 monthly for 30 years at hypothetical 5% nominal annual return compounded monthly → approximately $166,452 before fees, taxes and inflation; $72,000 contributed. Added 2026 IRS 401(k) employee deferral limit of $24,500 with note that catch-up and plan rules differ.
- Rechecked all seven pages: review date, example presence, source section, six trust-navigation links and relevant external source URLs are present. No claim of full browser QA, accessibility certification, legal review or AdSense approval.
- External sources: CFPB auto loan comparison https://www.consumerfinance.gov/ask-cfpb/how-do-i-compare-auto-loan-offers-what-should-i-look-at-besides-the-monthly-payment-en-753/ ; CFPB budget tracking https://www.consumerfinance.gov/owning-a-home/prepare/get-your-money-situation-in-order/ ; CFPB credit score https://www.consumerfinance.gov/ask-cfpb/what-is-a-credit-score-en-315/ and dispute timeline https://www.consumerfinance.gov/ask-cfpb/how-long-does-it-take-to-repair-an-error-on-a-credit-report-en-1339/ ; CFPB hardship https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-i-cant-pay-my-credit-card-bills-en-1697/ ; CFPB emergency fund https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/ ; CFPB mortgage comparison https://www.consumerfinance.gov/owning-a-home/compare/compare-loan-estimates/ ; SEC Investor.gov https://www.investor.gov/introduction-investing ; IRS 2026 limits https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits .


### 2026-12-01 — Identified and fixed Finance Dashboard Lighthouse contrast failures
- Downloaded both Lighthouse #185 report artifacts and inspected the dashboard JSON. The exact cause of Accessibility 96 was one failed `color-contrast` audit with 13 affected elements, repeated on desktop and mobile: chart legend labels, monthly income/expense/savings labels, budget total, net-worth badge, four asset/liability labels, footer text and reset button.
- Changed those muted text colors in `finance-dashboard.css` to `#59677a`; calculated contrast is 5.25:1–5.76:1 across the affected backgrounds, exceeding the 4.5:1 WCAG AA requirement for normal text.
- Added `aria-labelledby="dialog-title"` to the native entry dialog.
- PR #93 adds the Finance Dashboard to axe WCAG 2.1 A/AA browser QA and asserts accessible names for seven input labels, reset button and dialog: https://github.com/barsulkhan/USAJIO/pull/93.
- Validation is still running: Browser QA run #215 https://github.com/barsulkhan/USAJIO/actions/runs/46488989713 and Pages deployment run #228 https://github.com/barsulkhan/USAJIO/actions/runs/46488971900. PR #93 is open/unmerged; do not claim full QA pass yet.


### 2026-12-01 — Finance Dashboard contrast root cause and guide expansion PR #94
- Opened Lighthouse mobile artifact 15407859840 and inspected the exact `finance-dashboard.html` report. Accessibility 96 came from the `color-contrast` audit: 13 nodes failed WCAG AA's 4.5:1 normal-text threshold. Reported ratios included 3.83:1 chart legend, 4.24:1 field labels, 3.55:1 budget total, 2.97:1 net-worth tag, 2.38:1 footer text and 2.87:1 reset action. This confirms the previous CSS color correction was targeted at the actual finding.
- PR #93: https://github.com/barsulkhan/USAJIO/pull/93 adds Finance Dashboard to axe/WCAG 2.1 A/AA browser QA and asserts names for its inputs, reset button and entry dialog. Its first CI run failed on a test harness bug (`label is not defined` inside Playwright `evaluate`); fixed by passing the expected label as an evaluate argument. Follow-up run #216: https://github.com/barsulkhan/USAJIO/actions/runs/46489468423 was pending at this log update.
- Added illustrative worked examples and practical checklists to seven guides on branch `content/money-guide-worked-examples-2026-12-01`; PR #94: https://github.com/barsulkhan/USAJIO/pull/94. Topics: auto-loan term/interest tradeoff, monthly budget allocation, credit utilization arithmetic, debt avalanche/snowball, emergency-fund target, mortgage principal-and-interest vs full housing cost, and retirement compounding assumptions.
- Rechecked example calculations: $25,000 at 7% APR gives approx $495.03 for 60 months / $4,701.80 interest, or $426.23 for 72 months / $5,688.21 interest; $300,000 at 6.5% over 30 years gives approx $1,896.20 principal-and-interest; $200/month for 30 years at a hypothetical 5% nominal annual return compounded monthly gives approx $166,452 before fees/taxes/inflation.
- PR #94 browser QA pending. No calculator logic or site URLs changed; no AdSense approval or legal compliance certification implied.


### 2026-12-01 — Correct stale review-date expectation in browser QA
- PR #93 run #46489468423 failed after the Playwright callback fix, but the failure was a second independent test-maintenance issue: `tests/browser-qa.cjs` still expected the seven guide review dates to be 22 Nov 2026. The seven guides had been reviewed and updated to 1 Dec 2026.
- PR #94 run #46489683557 hit the same stale assertion. Updated `expectedGuideReviewDate` in both PR branches: seven reviewed guides expect 1 Dec 2026, Student Loan remains 24 Nov 2026, and Cash-Flow Budget remains 22 Nov 2026.
- New runs: PR #93 browser QA #46490065001; PR #94 browser QA #46490075337; PR #94 Lighthouse desktop/mobile #46490075182. These were in progress at log time; no pass/merge claim.



### 2026-12-01 — CI passed; PR #93 and PR #94 merged
- [x] Checked the three requested GitHub Actions runs:
  - PR #93 Browser QA #46490065001 — completed, conclusion `success`, head `c8f4114cc7ceaf15626c36d8af41d1bbda0b2cfd`.
  - PR #94 Browser QA #46490075337 — completed, conclusion `success`, head `65091b29b0776d45b5b64168c296fbcdacb3f2fa`.
  - PR #94 Lighthouse #46490075182 — completed, conclusion `success`; both mobile and desktop jobs passed on the same PR #94 head.
- [x] Verified the PR head check-runs before merging. PR #93 had the successful `browser-qa` check; PR #94 had successful `browser-qa`, `lighthouse (mobile)` and `lighthouse (desktop)` checks.
- [x] Squash-merged PR #93 with expected head SHA. Merge commit: `898f62ed6f6b3a830dd6cf99a919ab001131116b`.
- [x] Rechecked PR #94 head and its three successful checks after PR #93 changed main, then squash-merged with expected head SHA. Merge commit: `63c051d4e2a74be47d9d45ad0c7ac4fcb4776ee8`.
- [x] Confirmed current `main` points to `63c051d4e2a74be47d9d45ad0c7ac4fcb4776ee8`.
- [ ] Latest Pages deployment for that exact main commit is queued: run #46564188884. An earlier deployment for PR #93 merge commit #46564173330 was cancelled after PR #94 merged; wait for the latest run and verify its deployed build SHA.
- [ ] Live browser/HTTP verification of the GitHub Pages content remains separate from workflow success and is not yet claimed.
- Note: the supplied `USAJIO_new_chat_handoff.txt` was not present at the repository root (404). Used the repository's `RESUME_SYSTEM.md`, current status, work log, AdSense plan and Issue #85 as the durable handoff sources; no prior completed work was repeated.



### 2026-12-01 — GitHub Pages deployment completed
- [x] Rechecked latest Pages workflow run #46564257880: status `completed`, conclusion `success`.
- [x] Verified run head SHA is current main commit `4530e58996eb93cd6fce883c55f8d2e27b7ac7fd`.
- [x] Inspected deployment job steps: setup, checkout, Pages configuration, artifact upload, artifact registration wait and Deploy to GitHub Pages all completed successfully.
- [x] Re-fetched repository source for homepage, Finance Dashboard and all seven updated Money Guide pages; each exists on main and returned its current blob SHA.
- [ ] Tried opening the public GitHub Pages homepage and changed routes, but the available web reader reported the URLs inaccessible. Do not interpret this as a site failure; separate live HTTP/browser verification remains unknown.
- Deployment workflow evidence: https://github.com/barsulkhan/USAJIO/actions/runs/46564257880



### 2026-12-01 — Money Guide content audit and PR #95
- [x] Continued source/content review after PR #94. Checked five recently expanded guides and identified repeated examples that restated the same calculation without adding a new reader outcome.
- [x] Opened PR #95 to consolidate repeated examples in Auto Financing, Credit Score, Emergency Fund, Mortgage Basics and Retirement Planning; retained unique numerical context, caveats and checklists. Removed a duplicate CFPB emergency-fund URL presented as two separate sources.
- [x] Recomputed key illustrative figures independently: $25,000 at 7% APR gives $495.03/60 months and $426.23/72 months; $300,000 at 6.5%/30 years gives $1,896.20 monthly P&I; $200 monthly for 360 months at 5% nominal compounded monthly gives about $166,451.73.
- [x] Cross-checked relevant CFPB auto-loan comparison and credit-report dispute guidance, and current Federal Student Aid guidance for 2026 repayment-plan dates/SAVE status.
- [ ] PR #95 Browser QA run #221 is in progress; Lighthouse run #188 is queued. Await results before merge.
- [ ] Public Pages workflow #46564802818 succeeded for main SHA `7f6c7c47136e934f722e24c6a71f94d9b644097b`; live URL visual/HTTP inspection still not available.


### PR #95 scope update — 2026-12-01
- [x] Extended the same deduplication pass to Debt Payoff Guide: retained the original avalanche/snowball worked comparison and removed a second example that repeated the same concept with different balances.
- [x] PR #95 now covers six guides total (Auto Financing, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning), across six changed HTML files. Latest PR head: `58e82c1d92d6ae0524550d34b45ba38acd3d9e9a`.
- [ ] Latest-head Browser QA #46565046868 and Lighthouse #46565046815 are in progress; only these latest-head results should be used for merge approval.


### 2026-12-01 — PR #95 merged; deployment queued
- [x] Resumed after connection interruption and verified PR #95 contents and checks.
- [x] Browser QA run #46565046868 passed.
- [x] Performance/Lighthouse run #46565046815 passed on mobile and desktop.
- [x] PR #95 merged (squash) as `214fbcdebae6e5400166d4bfbf3a1a6ca9b7f334`.
- [x] Changes are editorial deduplication/clarification across auto-financing, credit-score, emergency-fund, mortgage and retirement guides; no calculator logic changed.
- [ ] Pages run #46568776639 is queued for the merge commit. Verify it completes successfully and then inspect live URLs.


### 2026-12-01 — Fresh content recount and first five calculator-page expansions (QA pending)

- Recounted all 40 HTML files on current main using approximate visible text within `<main>`, excluding scripts, styles, header, navigation and footer. Reconciled 39 public HTML files plus one Search Console verification file; `index.html` canonicalizes to the root, leaving 38 canonical public URLs.
- Added the fresh page-by-page count, editorial signals and remaining improvement order to `USAJIO_PAGE_INVENTORY.md` on the content branch. Counts are triage indicators, not a target or Google/AdSense threshold. The count method includes tool form labels, controls, disclaimers and other text in `<main>`.
- Research basis: official AdSense Help says unique/relevant content and good user experience matter; Google Search Central explicitly says there is no preferred word count and recommends original, complete, trustworthy, accurate people-first content. References: https://support.google.com/adsense/answer/7299563 ; https://support.google.com/adsense/answer/81904 ; https://developers.google.com/search/docs/fundamentals/creating-helpful-content .
- Expanded five calculator pages on branch `content/page-depth-audit-and-calculator-expansion-2026-12-01`:
  - `credit-card-payoff.html`: added a checked $4,500 / 24.99% APR / $200 monthly-payment example (about 31 months, $1,634.71 modeled interest), daily-balance caveat, exclusions and CFPB sources.
  - `compound-interest.html`: added a checked $1,000 initial + $100 month-end for 10 years at hypothetical 5% monthly compounding example (about $17,175.24 future value, $13,000 contributions, $4,175.24 modeled growth), input interpretation, inflation/risk caveats and SEC Investor.gov sources.
  - `debt-to-income.html`: added a $2,300 monthly debt / $6,000 gross income example (38.3%), included/excluded expense explanation, lender-specific caveat and CFPB source.
  - `emergency-fund.html`: added a $1,800 × 6-month target ($10,800), $1,000 current reserve, $9,800 gap and 66-month/$150 monthly illustration; variable-income, transfer-safety, access and insured-deposit guidance with CFPB/FDIC/NCUA sources.
  - `net-worth-calculator.html`: added a $313,000 assets − $215,000 liabilities = $98,000 example, valuation-date and double-counting checklist, illiquidity caveat and SEC/FDIC sources.
- Re-read the corresponding `script.js` handlers to ensure the examples describe the implemented assumptions (monthly APR/12 model, month-end contributions and compounding conversion, DTI formula, emergency fund no-interest timeline and net-worth sum).
- Recomputed the five examples independently. Fresh branch counts after additions: Credit Card Payoff 464, Compound Interest 463, DTI 511, Emergency Fund 544 and Net Worth 536 approximate visible main words.
- [ ] Browser QA and Lighthouse mobile/desktop pending; PR not yet opened at this log point. Do not merge or deploy before checks pass.
- [ ] Next calculator content batch: Credit Utilization, Credit Card Minimum Payment, Retirement Calculator, Rent Affordability and Monthly Spending Planner; then Rent vs Buy, Finance Dashboard, Monthly Budget and Cash-Flow Planner.
- No AdSense review request, no claim of approval, no calculator logic changes and no production deployment made in this batch.


### 2026-12-01 — Second calculator/tool expansion added to PR #99 (QA pending)

- Expanded `credit-utilization.html`: $2,000 combined balance / $12,000 total limits = 16.7%; at a 10% comparison target, modeled paydown is $800. Added per-card/aggregate explanation, timing and scoring-model caveats, and CFPB links.
- Expanded `credit-card-minimum-payment.html`: $5,000 balance, 24% APR, 3% of interest-inclusive balance, $25 floor. First payment is $153; under monthly APR/12 and cent-rounding assumptions, payoff is 224 months, modeled interest $8,414.02, total paid $13,414.02. Added CFPB report/statement sources and issuer-variation limitations.
- Expanded `retirement-calculator.html`: default $25,000 balance + $500 month-end monthly contribution for 25 years at hypothetical 6% gives ~$445,441 nominal, $175,000 total contributions and ~$270,441 modeled growth; 3% inflation produces ~$212,745 today's-dollar estimate. Clarified the simplified employer-match percentage and added IRS 2026/2027 contribution-limit sources.
- Expanded `rent-affordability.html`: with sample values, cash available for rent/utilities is $2,400, cash-flow rent limit after $200 utilities is $2,200, 30% gross-income guideline is $1,800, and suggested rent is the lower $1,800; about $400 remains after listed costs and rent.
- Expanded `monthly-spending-planner.html`: added workflow, example separating $900 net cash flow from $300 budget remaining, localStorage data/privacy explanation, CSV/JSON backup behavior and month-end reconciliation checklist.
- Checked the five pages against the current JavaScript implementations and relevant official sources (CFPB, SEC/Investor.gov, IRS, FDIC/NCUA as applicable). No application logic changed.
- Updated `USAJIO_PAGE_INVENTORY.md`, `ADSENSE_READINESS_WORK_PLAN.md` and this work log on the same review branch. Latest page counts: Credit Utilization 595; Credit Card Minimum Payment 639; Retirement Calculator 731; Rent Affordability 578; Monthly Spending Planner 867 approximate visible main words.
- [ ] Latest-head Browser QA and Lighthouse mobile/desktop remain pending; do not merge until all pass.


### 2026-12-01 — PR #99 merged; PR #100 housing/budgeting content batch

- [x] Merged PR #99 as `8462a4ec8f1ef41e5e23f702fbe69a2b7bd75e24`. Latest-head Browser QA #46571089175 passed and Lighthouse mobile/desktop #46571089128 passed.
- [x] GitHub Pages deployment #46571729573 succeeded for the PR #99 merge SHA.
- [x] Expanded four additional tools on branch `content/rent-buy-budget-dashboard-cashflow-2026-12-01`:
  - `rent-vs-buy.html`: default seven-year scenario (approx. $203,969 renting, $173,783 buyer net cost, $119,817 sale proceeds; modeled break-even year 5), full cost interpretation and omitted-cost caveats; CFPB homebuying sources.
  - `finance-dashboard.html`: metric definitions and checked examples ($1,300 monthly cash flow; $14,600 net worth), category reconciliation, localStorage and non-encrypted data model, backup/restore limitations.
  - `monthly-budget.html`: checked $3,500 take-home / $2,350 expenses / $500 savings-debt / $650 remaining example; 50/30/20 target allocation explanation and CFPB spending guidance.
  - `cash-flow-planner.html`: checked timing example showing $130 interim balance below a $250 buffer before a paycheck, explanation of weekly shortfalls and forecast limitations; CFPB cash-flow source.
- [x] Approximate visible main counts on branch: Rent vs Buy 744; Finance Dashboard 749; Monthly Budget 733; Cash-Flow Planner 796.
- [x] Updated page inventory and AdSense readiness work plan with merged PR #99 and current PR #100 work.
- [x] PR #100 Browser QA #46571931453 and Lighthouse #46571931455 passed; merged as `5d0d6380e42ef80a82fbe8454720af91a2db0b67`.
- [ ] Next audit queue: Loan Calculator, Debt Payoff, Student Loan Payoff, Auto Loan, Mortgage, Savings Goal, Mortgage Refinance, Paycheck and HELOC. Review content quality and calculation/source accuracy; do not pad pages to a word target.
- No live visual QA claim and no AdSense approval claim.


### 2026-12-01 — PR #100 merged; PR #101 eight-page calculator batch

- [x] Merged PR #100 as `5d0d6380e42ef80a82fbe8454720af91a2db0b67`.
- [x] Latest-head Browser QA #46571931453 passed; Lighthouse mobile/desktop #46571931455 passed.
- [x] GitHub Pages deployment #46572611844 succeeded for PR #100.
- [x] Updated `rent-vs-buy.html`, `finance-dashboard.html`, `monthly-budget.html` and `cash-flow-planner.html` with formula-matched examples, privacy/forecast explanations and CFPB sources.
- [x] Opened PR #101 with eight further calculator/tool page expansions:
  - Loan Calculator: $10,000 at 7% for five years; $25 extra per month reduces modeled term from 60 to 53 months and interest from $1,880.67 to $1,626.43.
  - Debt Payoff: $2,500 at 12% plus $5,000 at 24%, $275 total monthly budget; snowball 38 months / $2,886.21 interest vs avalanche 37 months / $2,548.22.
  - Student Loan Payoff: $25,000 at 5.5% with $300 payment; 106 months / $6,567.46 modeled interest, with daily-interest and federal/private limitations.
  - Auto Loan: $28,000 at 6.9% for 60 months; $553.11 payment, $5,186.81 interest and $33,186.81 total payments.
  - Mortgage: $350,000 price, 20% down, 6.5% over 30 years; $1,769.79 principal/interest plus $350 tax and $150 insurance = $2,269.79 modeled monthly total.
  - Savings Goal: $5,000 target less $500 saved over 18 months = $250 monthly.
  - Mortgage Refinance: $280,000 at 7.25% vs 6.25%, 25 years and $6,000 costs; $176.79 monthly reduction, 34-month payment break-even and $47,033.43 simplified net interest savings.
  - Paycheck: $52,000 salary paid biweekly = $2,000 gross; employee Social Security $124 and Medicare $29 before federal income-tax withholding and any other deductions.
- [x] Recounted these eight pages: approximately 760–1,089 visible main-content words after expansion.
- [x] Latest-head Browser QA #46573641499 and Lighthouse Mobile/Desktop #46573641479 passed for PR #101.
- No calculator logic changed. No live visual QA or AdSense approval claim.


### 2026-12-01 — Federal Student Aid repayment rule refresh

- [x] Rechecked Student Loan Guide against current Federal Student Aid SAVE borrower FAQs and IDR FAQs (published/updated October 2026).
- [x] Expanded section 3 with current plan eligibility distinctions for pre-/post-July 1, 2026 disbursements, Tiered Standard, RAP, Parent PLUS exclusions, IBR/ICR/PAYE eligibility, ICR/PAYE sunset by July 1, 2028 and SAVE transition notice deadlines.
- [x] Added current FSA primary-source links and updated review date to December 1, 2026.
- [x] Recounted Student Loan Guide at ~1,279 visible main words.
- [x] PR #101 guide and calculator updates passed latest-head Browser QA and Lighthouse; merged and deployed.


### 2026-12-01 — Retirement Planning Guide 2027 IRS limit update

- [x] Added the IRS-announced 2027 employee 401(k) elective-deferral limit of $25,500, up from $24,500 in 2026, with catch-up and plan-specific caveats.
- [x] Added direct IRS announcement link and updated page inventory count to ~485 visible main words.
- [x] Retirement Planning Guide 2027 limit update passed latest-head Browser QA and Lighthouse in PR #101; merged and deployed.


### 2026-12-01 — PR #101 merged; HELOC and full inventory review

- [x] Confirmed PR #101 merge commit `93fff80a19b10605e335735aa2a237b389e520b6`.
- [x] Latest-head Browser QA #46573641499 passed.
- [x] Latest-head Lighthouse Mobile/Desktop #46573641479 passed.
- [x] GitHub Pages deployment #46575086227 completed successfully.
- [x] Audited `heloc-calculator.html` formula and fee assumptions; page already had substantial risk, comparison, FAQ and source content, so added one default scenario instead of filler.
- [x] Added default example: $50,000 balance, 8.5% rate, 10-year interest-only draw and 20-year repayment; $354.17 draw payment, $433.91 repayment payment, $79.74 shock, $499.19 at hypothetical 10.5% repayment rate.
- [x] Verified modeled interest/fees: $42,500 draw interest + $54,138.79 repayment interest + $3,750 fees = $100,388.79. Clarified fee-timing assumptions and corrected official CFPB September 2026 HELOC booklet URL.
- [x] Recounted all 40 HTML files: 39 public pages and one verification file. Approximate visible main words are in `USAJIO_PAGE_INVENTORY.md`; counts exclude navigation/header/footer/scripts/styles.
- [ ] Latest-head Browser QA and Lighthouse Mobile/Desktop for PR #102 pending on commit `1a24077c77b9bd9b6829b0978bdff8dfdc801c8e`.
- [ ] Next: review nine money guides and six trust/policy pages for source freshness, completeness, links and disclosures. No arbitrary word-count padding.


### 2026-12-01 — PR #104 guide refresh ported to current main

- [x] Rebased the four guide improvements and Student Loan Guide wording correction onto current main after PR #102 merged.
- [x] Auto negative equity: $18,000 payoff less $15,000 trade value = $3,000 negative equity; CFPB source verified.
- [x] Budget variable-income scenario: $2,700–$3,600 recent monthly take-home values; stronger-month allocation totals $900.
- [x] Mortgage example: $1,896.20 P&I + $300 property tax + $150 insurance + $120 PMI + $75 HOA = $2,541.20 illustrative monthly outflow; CFPB five-year comparison method verified.
- [x] Retirement example: $60,000 salary × 3% = $1,800 employee contribution and $1,800 hypothetical employer match; 2027 limits verified against IRS IR-2026-136 and IRB 2026-48.
- [x] Student Loan Guide SAVE statement aligned with current Federal Student Aid FAQ.
- [ ] Latest-head Browser QA and Lighthouse Mobile/Desktop pending.
- No calculator logic changed; no live visual QA or AdSense approval claim.

- [x] HELOC Calculator: clarified payment-output fee inclusion: entered monthly fee is included in the displayed phase payment; upfront and annual fees are included in the separate total-cost estimate, not spread into monthly installments. Recounted page at ~1,703 visible main words.


### 2026-12-01 — Session close / verified handoff
- [x] Confirmed PR #104 merge commit: `f1862e6a7087733e78503183d0810e60069696c8`.
- [x] Confirmed latest-head Browser QA, Lighthouse Mobile and Lighthouse Desktop passed for PR #104.
- [x] Confirmed GitHub Pages deployment run #46662405528 completed with conclusion `success` for main SHA `f1862e6a7087733e78503183d0810e60069696c8`.
- [x] Updated the page inventory with current completed/pending status and exact next task.
- [ ] Finance Workspace remains pending: PR #80 is stale/unmergeable; syntax fix commit `5f1375dbec640536b998c7e2fa579d089289be24` has no verified CI. Port selectively to a fresh branch from current main, fix stale test fixtures, and require Browser QA + Lighthouse Mobile + Lighthouse Desktop before merge.
- [ ] Owner actions remain: decide a real public contact route and maintainer/editor identity; purchase/connect custom domain before sitemap migration; create/use a separate USAJIO GA4 property; review and approve AdSense submission only after full preflight.
- Next task: inspect PR #80 changed files against current main, then create a clean Finance Workspace PR.


### 2026-12-01 — Finance Workspace selectively ported from PR #80 onto current main
- Status: In progress; fresh branch prepared, validation and PR review pending.
- Current main base: `64800992ff7f28d0ef037dbe89851abfb48c5623`.
- New branch: `feature/finance-workspace-current-main-2026-12-01`.
- Compared PR #80's 10 changed paths against current main. `credit-utilization.html` and its `script.js` logic are already present on current main and were deliberately not copied. Existing homepage content, main QA fixture and current site assets were retained where already current.
- Ported the Finance Workspace page, JavaScript, CSS and product roadmap; added the homepage workspace promotion, sitemap route, and Lighthouse Mobile/Desktop URL entries.
- JavaScript source inspection confirms `renderInsight()` now terminates the final conditional string assignment before updating `#insight-copy`; the old PR #80 syntax fix is carried forward, but not yet CI-certified.
- Browser QA is based on current main's `tests/browser-qa.cjs`, preserving its up-to-date guide review-date fixtures rather than replacing it with the stale PR #80 test file. Added end-to-end checks for vault creation, income/budget/goal/debt flows, AES-GCM ciphertext-only persistence, lock/unlock restoration and 375px layout.
- Validation so far: compared PR #80 against current main; inspected ported source and current test/Lighthouse configuration; verified prior PR #104 Pages deployment run #46662405528 completed successfully. No new Browser QA or Lighthouse run has yet been performed.
- PR #105 opened: https://github.com/barsulkhan/USAJIO/pull/105.
- Latest PR head at this handoff: `cf318682faf315a8c68d408cb12f61c47eda3ffc`; GitHub currently reports it mergeable.
- Merge/deployment: not performed.
- Follow-up: wait for Browser QA #267 and Lighthouse Mobile/Desktop #234, then inspect latest-head results and complete visual Browser QA; merge only after all required gates pass.


#### Finance Workspace QA iteration — first run #262
- Browser QA #262 failed at the new Finance Workspace test because `[name="description"]` matched the meta-description and transaction input. Existing calculator known-answer, privacy, prior workspace dashboard, responsive and keyboard checks had passed before the new test reached this locator.
- Scoped the transaction description selector to `#entry-form [name="description"]`; added a source comment marking the `renderInsight()` statement boundary that carries forward the PR #80 syntax fix.
- The failure is recorded, not counted as a pass. A new head commit triggers a fresh Browser QA and Lighthouse Mobile/Desktop run before any merge decision.


#### Finance Workspace QA iteration — run #265
- The second Browser QA run passed all existing suites and progressed through the workspace transaction entry, then failed because the test asserted the income metric immediately after the Save click. The UI's submit handler awaits encryption and IndexedDB persistence asynchronously.
- Updated the fixture to wait up to 10 seconds for income/debt metric updates and to generate the transaction date from the browser's local calendar date, avoiding UTC/local-month boundary mismatch.
- Await a fresh Browser QA and both Lighthouse variants for the new head before considering merge.


#### Latest run handoff — 2026-12-01
- PR #105 head: `cf318682faf315a8c68d408cb12f61c47eda3ffc`; open, mergeable at last check.
- Browser QA run #267 is in progress.
- Lighthouse performance audit run #234 is in progress with separate Desktop and Mobile jobs.
- Earlier Browser QA runs #262 and #265 failed at the new test fixture (first selector ambiguity; then assertion timing after async encrypted save). Both causes were corrected and explicitly recorded; neither run is represented as passing.
- Latest fixture uses `#entry-form [name="description"]`, browser-local date construction, and bounded waits for income/debt metric updates after asynchronous persistence.
- Do not merge until all three checks pass on this latest head, then perform visual Browser QA and verify Pages deployment after merge.


### 2026-12-02 — Finance Workspace Browser QA failure triage
- Latest completed Browser QA run #268 (`46714954808`) failed in the new Finance Workspace transaction flow: the monthly income metric did not reach the expected $4,200 within the assertion window (test line 883). All earlier calculator, privacy, responsive, and monthly planner checks in that run passed.
- Inspected the workflow log and exact test source. This is a functional QA failure, not a selector failure; the transaction assertion lacked diagnostic context. Updated the test to wait with the correct Playwright options signature and capture the metric, modal state, toast, form validity, transaction table, app visibility, and recent browser errors if the assertion fails.
- Diagnostic commit: `2f96f722689159703a878c9f7011ef14e1fb667f`.
- Fresh validation for that commit: Browser QA run #269 (`46715770082`), Lighthouse Mobile/Desktop run #236 (`46715769912`); at handoff both were still in progress. Do not reuse earlier-head results as validation for a newer commit.
- PR #105 remains open and mergeable; no merge or deployment has been performed. Next: inspect run #269 failure diagnostics or success, then address the underlying behavior before proceeding to merge gates.


### 2026-12-02 — Finance Workspace runtime defect fixed; fresh CI queued
- Browser QA run #270 (46715875331) completed and exposed the actual runtime exception: ReferenceError: drawChart is not defined in openApp(). The workspace chart renderer is named renderChart(); the resize listener referenced a nonexistent function. The transaction had been saved (toast confirmed), but openApp() threw before the initial render completed, leaving the income metric at $0.00.
- [x] Corrected the resize listener from drawChart to renderChart in finance-workspace.js.
- Fix commit: 8164291499eee89d2da477abbe7640b450cdb349.
- Fresh latest-head workflows automatically queued: Browser QA run #271 (46716948995) and Lighthouse Mobile/Desktop run #238 (46716948938) on head 8164291499eee89d2da477abbe7640b450cdb349.
- Earlier Lighthouse Mobile and Desktop jobs for the prior head completed successfully, but are not substituted for the latest-head required gates.
- [ ] Await and inspect all three latest-head checks; fix any further failures; complete visual browser review; merge only after all gates pass; verify Pages deployment and live route separately.
- PR #105 remains open; no merge or deployment has been performed.


### 2026-12-02 — Finance Workspace trust-navigation QA correction
- Browser QA run #274 on head `3a50328e1890fef94ad3b7c678e2309397b18c82` passed the new encrypted-vault transaction flow, storage, lock/unlock and 375px responsive checks, then failed the site-wide trust-navigation audit because Finance Workspace lacked the six policy links.
- [x] Added About, Contact, Privacy, Terms, Disclaimer and Editorial Policy links in a visible site-information footer outside the vault/app shell so the links remain available before and after vault unlock.
- [x] Added responsive footer styling in `finance-workspace.css`.
- Commits: HTML `5fb4a3e52b670ac73a22f161d01d49d2bd325a1f`; CSS `d76d85050a8b7f64dd6e1079f5395af7ba3fcd39`.
- [ ] New latest-head Browser QA and Lighthouse Mobile/Desktop are required; no prior-head result is reused. No merge or deployment.


### 2026-12-02 — Finance Workspace Lighthouse accessibility follow-up
- [x] Reviewed Lighthouse output for PR #105 head `1897635cdf577be085f53a47a0b4e7ba3ac28190`: Mobile and Desktop Performance/Best Practices/SEO were strong; Finance Workspace Accessibility scored 94 on both form factors. The Lighthouse log did not expose individual failing audit IDs, so no single cause is claimed.
- [x] Independently inspected text-color declarations in `finance-workspace.css` and calculated WCAG contrast ratios. Several muted/secondary text colors were below 4.5:1 on light surfaces (including `#9ba5b5`, `#9aa4b4`, `#8792a4`, `#77839a`, and low-contrast green/red/purple text accents).
- [x] Darkened light-surface text tokens and accent text colors while preserving the light/dark card distinction; CSS commits `b4c3c6a30f5d5e49ac16ebab46c55844ecab3262` and `502432b31fa1f2ebdf2d705588eb6c9f9abef268`.
- [ ] Fresh latest-head Browser QA and Lighthouse Mobile/Desktop must complete before deciding whether the contrast change improved the score. No result is assumed from the earlier head.


### 2026-12-02 — Student Loan Guide current-rule source refresh
- [x] Rechecked Federal Student Aid's current SAVE transition and IDR FAQs against the Student Loan Guide.
- [x] Added the newly material 2026 IDR discharge-tax caveat: Federal Student Aid says balances discharged on or after January 1, 2026 may be taxable as federal income and likely taxable at state level; PSLF has different federal tax treatment. Copy directs readers to verify current federal/state rules and their own circumstances.
- [x] Added the temporary federal autopay interest-rate reduction: eligible borrowers enrolled by December 31, 2026 (or already enrolled) may receive a 1-percentage-point reduction through June 30, 2028; guide explicitly says confirm eligibility and terms with servicer.
- [x] Refreshed visible review date to December 2, 2026. Current source-level word-count estimate: 1456 words (not a target).
- [x] Source evidence: Federal Student Aid SAVE FAQ (published October 2026) and IDR FAQ (published August 2026), checked December 2, 2026; IRS 2027 retirement limit remains $25,500 per IR-2026-136 and Notice 2026-66.
- [ ] Browser QA, latest-head Lighthouse Mobile/Desktop, visual review, merge and Pages deployment remain pending for this separate content PR.
- No calculator logic changed. No AdSense application or approval claim.


- [x] Added current 2027 retirement-plan catch-up limits to Retirement Savings Calculator: $8,500 generally for eligible participants age 50+ in most 401(k), 403(b) and governmental 457 plans; $11,750 for eligible ages 60–63. Clarified these are additional to the regular $25,500 elective-deferral limit and remain subject to plan terms/eligibility. Updated review date to December 2, 2026. IRS IR-2026-136 checked.


### 2026-12-02 — Calculator/tool copy-to-code audit batch
- [x] Credit Utilization: verified individual and aggregate formulas, target paydown calculation, 3-card scope, input bounds and reporting/model caveats against `script.js`; copy matches implementation. No edit needed.
- [x] Credit Card Minimum Payment: verified monthly interest = balance × APR ÷ 12, percentage/floor minimum rule, cap at amount due, cent rounding, 1,200-month guard and worked example against `credit-card-minimum-payment.js`; copy and exclusions match. No edit needed.
- [x] Retirement Savings Calculator: verified monthly equivalent return, month-end contribution timing, employer-match uplift and inflation-adjusted scenario formula against `script.js`; updated 2027 catch-up amounts in this PR.
- [x] Rent Affordability: verified cash-flow capacity, utilities deduction, gross-income guideline and lower-of-two rent result against `script.js`; example and caveats match. No edit needed.
- [x] Monthly Spending Planner: inspected transaction validation, calendar-month assignment, budget/actual/net calculations, localStorage persistence and CSV/JSON backup flows against `monthly-spending-planner.js`; visible copy accurately describes browser-local unencrypted storage and import replacement. No edit needed.
- [x] Monthly Budget Planner: checked total expenses, remaining cash, remaining share, 50/30/20 target sum and category assignment against `script.js`; example arithmetic and caveats match.
- [x] Weekly Cash Flow Planner: checked daily event aggregation, weekly summaries, recurring schedule rules, shortfall-week and below-buffer-day counters against `cash-flow-planner.js`; explanatory copy accurately describes same-day aggregation and unmodeled bank/payment timing.
- [x] Finance Dashboard: checked cash flow, net worth, goal/debt totals, currency formatting and separate category budget behavior against `finance-dashboard.js`; visible storage/backup and manual-entry caveats match. No edit needed.
- This is a repository source/code audit, not live browser visual certification. No changes were made to calculator formulas in this batch.


- [x] Homepage claim audit: replaced the unsupported superlatives “Trusted Personal Finance Hub” and “Reliable & Accurate” with factual descriptions (“Practical Personal Finance Tools & Guides”, “Clear Assumptions & Limits”, “Plain-Language Education”). No claim of independent accreditation, guaranteed accuracy or external trust endorsement remains in the hero benefit copy.
- [x] Updated Browser QA fixture for the Student Loan Guide's new December 2, 2026 substantive review date (test commit `65d0190afbc7dd127305cce0b6f6cff2e50c72c6`).


### 2026-12-02 — Phase 3 calculator audit batch 2
- [x] Credit Card Payoff: inspected implementation in `script.js` (APR/12 monthly interest, fixed payment applied after interest, final payment capped to amount due, 1,200-month guard and payment-too-low condition). Independently recomputed the $4,500 / 24.99% APR / $200 example: 31 months, $1,634.71 interest, $6,134.71 total; matches page copy after rounding. Confirmed the page explicitly warns issuer daily-balance methods may differ; current CFPB interest calculation and daily periodic rate sources open.
- [x] Compound Interest: checked code formula `monthlyRate=(1+annualRate/frequency)^(frequency/12)-1`, month-end contributions and 1–80 year range. Independently recomputed the $1,000 + $100/month at 5% monthly compounding for 10 years example: $17,175.24; matches page copy. SEC Investor.gov calculator and investing-risk references open.
- [x] Debt-to-Income: checked implementation sums housing, auto, student, card minimum and other debt, divides by positive gross monthly income, rounds ratio to one decimal and uses 36%/43% only as explicitly non-universal educational bands. Worked example $2,300 / $6,000 = 38.3%; matches copy. Current CFPB DTI definition page opens.
- [x] Emergency Fund: checked goal = essential costs × 1–24 months; gap never below zero; timeline = ceiling(gap / monthly contribution), no interest or withdrawals. Worked example $1,800 × 6 = $10,800; less $1,000 = $9,800; at $150/month = 66 months; matches copy. CFPB, FDIC and NCUA official source pages open; FDIC/NCUA coverage caveats are consistent with the pages.
- [x] Refreshed the four pages' Last reviewed date to December 2, 2026 after substantive source/formula checks.
- This is source and calculation inspection; no live browser/visual review or independent lender/issuer statement validation is claimed.


### 2026-12-02 — Phase 3 calculator audit batch 3
- [x] Auto Loan Calculator: inspected `auto-loan-calculator.html` and the `auto-calc` implementation in `script.js`. Verified fixed-rate monthly amortization, extra-payment payoff loop, amount-financed input, 600-month guard, and that currency selection changes display formatting only. Independently recomputed the $28,000 / 6.9% / 60-month example: $553.11 scheduled payment, $5,186.81 interest, $33,186.81 total, 60 payments; matches page copy.
- [x] Mortgage Calculator: inspected `mortgage-calculator.html` and `mortgage-calc`. Verified down-payment principal, monthly amortization, annual tax/insurance divided by 12, monthly HOA addition, and finite/input guards. Recomputed $350,000 home / 20% down / 6.5% / 30 years: $280,000 principal, $1,769.79 P&I, $350 tax, $150 insurance, $2,269.79 monthly total and $357,124.57 total interest; matches page copy. Confirmed PMI/MIP, utilities, maintenance, repairs, closing costs and variable escrow costs are disclosed as exclusions.
- [x] Loan Calculator: inspected `loan-calculator.html` and `calculateLoanSchedule` in `script.js`. Verified cent-rounded monthly interest, cent-ceiled scheduled payment, final-payment cap, extra principal handling, 600-month cap, amortization rows and CSV/print report assumptions. Recomputed the $10,000 / 7% / 5-year example: $198.02 scheduled payment, $1,880.67 interest, $11,880.67 total; with $25 extra monthly, 53 payments and $1,626.43 interest (about $254.24 lower); matches copy.
- [x] Paycheck Calculator: inspected the inline `calculatePaycheck2026` implementation and UI coverage. Compared all 2026 annual percentage-method schedule rows for MFJ, Single/MFS and Head of Household, including Step 2 checkbox schedules, against IRS Publication 15-T (2026), plus Worksheet 1A handling of Steps 2, 3, 4(a), 4(b) and 4(c). Verified the $184,500 Social Security wage base and 6.2% employee rate, 1.45% Medicare rate and $200,000 employer Additional Medicare withholding threshold against SSA/IRS official sources. Recomputed the published $52,000 biweekly example: $2,000 gross, $124 Social Security and $29 Medicare; a $200 traditional 401(k) reduces federal income-tax wages but remains subject to FICA, consistent with the copy and code.
- [x] Refreshed the four calculator review dates to December 2, 2026; aligned the Paycheck Calculator tax-rule review note to the same date after source verification.
- Official sources checked: IRS Publication 15-T (2026), SSA 2026 COLA Fact Sheet and 2026 contribution-and-benefit-base page, CFPB auto-loan comparison guidance, CFPB mortgage payment/Loan Estimate guidance.
- This is source/code and independent arithmetic review. No live browser visual review, employer payroll certification, lender quote validation or tax advice is claimed. No formula changes were necessary.


### 2026-12-02 — Phase 3 calculator audit batch 4
- [x] Debt Payoff: inspected the single-debt and multi-debt simulation in `script.js`, including monthly interest rounding, minimum payments, budget rollover, snowball/avalanche priority, and the 1,200-month guard. Found a real default-state mismatch: the page's worked example described the $2,500 debt at 12% and $5,000 debt at 24%, but the input defaults had those APRs reversed. Corrected the defaults and labels to Personal loan ($2,500 at 12%) and Credit card A ($5,000 at 24%). Independently recomputed the now-aligned defaults: Snowball 38 months / $2,886.21 interest; Avalanche 37 months / $2,548.22 interest; $337.99 modeled interest difference. These match the worked example.
- [x] HELOC Calculator: checked draw-phase interest/principal logic, repayment amortization, monthly and annual fee timing, stress-rate scenario and CLTV availability calculation. Recomputed the default case: $354.17 draw payment; $433.91 repayment payment; $79.74 increase; +2pp stress payment $499.19; $42,500 draw interest + $54,138.79 repayment interest + $3,750 modeled fees = $100,388.79. Matches page copy. Current CFPB HELOC guidance (reviewed Aug 28, 2026) and September 2026 booklet link checked.
- [x] Mortgage Refinance Calculator: checked payment and cent-rounded amortization schedules, simple closing-cost/payment break-even and full-term interest comparison. Recomputed $280,000 / 7.25% vs 6.25% / 25-year example: $2,023.86 current payment, $1,847.07 new payment, $176.79 monthly reduction, 34-month/2.8-year break-even, and $47,033.43 modeled net interest savings after $6,000 costs; matches copy.
- [x] Student Loan Payoff: checked monthly APR/12 fixed-payment simulation, payment-too-low guard, 1,200-month cap and explicit federal/private-plan limitations. Recomputed $25,000 at 5.5% with $300 monthly: 106 months, $6,567.46 interest, $31,567.46 total; matches copy. Page correctly warns federal Direct Loan daily accrual and servicer allocation can differ and does not claim IDR/RAP/PSLF eligibility calculations.
- [x] Refreshed all four page review dates to December 2, 2026. Corrected the Debt Payoff default values so the live default scenario matches its documented example.
- Official sources checked: CFPB HELOC explainer (Aug 28, 2026), CFPB Loan Estimate explainer, CFPB student-loan consolidation/refinance guidance and FTC debt-relief scam guidance.
- This is source/code and independent arithmetic review, not live visual QA or a lender/servicer quote. No calculation formulas were changed.


### 2026-12-02 — Phase 3 calculator audit batch 5
- [x] Rent vs. Buy: inspected `rent-vs-buy.js` and the page assumptions. Verified monthly mortgage amortization, monthly home appreciation, annual rent increases, buyer cash/ownership-cost accumulation, estimated sale proceeds after selling costs and remaining mortgage, renter insurance, and first modeled break-even year. Recomputed the default seven-year example: rent + renter insurance $203,969; buyer net cost $173,783; estimated sale proceeds $119,817; modeled break-even year 5. Matches page copy. Confirmed omitted investment returns, inflation, taxes, utilities, moving, local transfer taxes, capital-gains tax and repair overruns are disclosed.
- [x] Savings Goal: checked the required monthly contribution formula `max(0, target-current)/months`, input bounds and zero-gap behavior. Recomputed $5,000 target − $500 saved over 18 months = $250/month; matches page copy. Confirmed the no-interest assumption is explicit.
- [x] Net Worth: checked aggregation of five asset inputs minus five liability inputs, non-negative input validation and finite-result guard. Recomputed assets $313,000 less liabilities $215,000 = $98,000; matches page copy. Confirmed double-counting guidance and the distinction between net worth and available cash are explicit.
- [x] Refreshed the three pages' visible review dates to December 2, 2026.
- This is a source/code and arithmetic review, not live visual certification or an independent appraisal/account reconciliation.


### 2026-12-03 — Cashflow Collision Radar kickoff, audit and engine slice
- Status: In progress; first deterministic engine slice committed to Draft PR #108.
- Baseline: `main` HEAD `4199f9210a7b7b8ad6ec8eba1f1db87a5ba512ab`; PR #105 (Workspace) and #106 (content refresh) are merged. Pages deployment run #268 succeeded for this main HEAD.
- Files: `docs/cashflow-collision-radar/EXISTING_TOOLS_AUDIT_2026-12-03.md`, `COMPETITIVE_RESEARCH_2026-12-03.md`, `PRODUCT_DESIGN_MVP.md`, `cashflow-collision-engine.js`, `tests/cashflow-collision-engine.test.cjs`, `tests/browser-qa.cjs`.
- Research: public official feature/help pages for Quicken Simplifi, Monarch Money and YNAB reviewed; source URLs and limitations recorded. No logged-in hands-on competitor test claimed.
- Audit: existing weekly planner, encrypted Workspace vault, current data model, roadmap, and integration/privacy constraints reviewed. Existing tools and all roadmap tracks are retained.
- Implementation: pure 30-day-capable daily balance engine with integer-cent arithmetic, daily/weekly/biweekly/monthly recurrence, month-end/leap-year handling, reserve-pressure windows, collision dates, recovery timing and adjustable-expense scenario simulation.
- Test: local Node.js v22 unit run passed after correcting a recovery-expression syntax error and adjusting the leap-year fixture to include the March 31 boundary. Exact run output: `PASS: Cashflow Collision Radar engine known answers, recurrence, reserve windows, recovery and validation.`
- CI: Browser QA and Performance Audit were triggered for PR #108; initial Browser QA on SHA `06ed36bc4dc0bf40918d6a72b4b1ac439709dff7` failed on the syntax error, which was corrected. New runs on later PR heads are pending/in progress; do not count them as passed until inspected.
- PR: https://github.com/barsulkhan/USAJIO/pull/108 (Draft; not merged).
- Related dependency fix: PR #107's Guidance topic filter used `display:flex` on cards, overriding the browser's default `[hidden]` behavior. Added explicit hidden-state CSS on its branch at commit `7389aa344bb8a77f66ef3f59164fd3894fdfebc7`; fresh Browser QA/Performance runs are pending.
- Follow-up: inspect exact-head CI for PR #108 and PR #107; then implement backward-compatible optional Radar fields in the existing encrypted vault, add Workspace Radar UI and event CRUD, and complete full regression/accessibility/privacy QA.
- Limitations: no Radar UI or vault schema changes yet; no live visual QA, physical Android/TalkBack QA, merge, or deployment verification.

### 2026-12-03 — Radar Workspace UI and encrypted-vault integration
- Added a Cashflow Collision Radar view inside the existing Finance Workspace; no separate page or unencrypted database.
- Added manual scheduled-event create/edit/delete for income and expenses, one-time/daily/weekly/biweekly/monthly recurrence, and fixed/adjustable classification.
- Added explicit opening balance, forecast start date and reserve buffer configuration, 30-day daily projection, pressure windows, event-day explanation, recovery date and adjustable-expense what-if.
- Added backward-compatible state normalization for older encrypted vaults and backup restores. New Radar data is saved through the existing AES-GCM encrypted record and is not stored in localStorage.
- Added Browser QA covering the Radar UI, daily forecast, exact breach/recovery dates, edit flow, scenario delta, ciphertext-only persistence, lock/unlock and mobile width.
- Current PR head at time of log: `aab8f0ff673850b4042492f24a5a373f0f96453e`. Browser QA and Lighthouse Mobile/Desktop checks for this exact head are queued; inspect before claiming completion.
- Existing transactions, budgets, savings goals, debts, calculators, Weekly Cash Flow Planner and roadmap remain in place. Public Guidance remains supplemental.


### 2026-12-03 — remaining-work audit and release-gate corrections
- Read the original start-here handoff, project status/work log, page inventory, Workspace roadmap, master plan, Android/TalkBack checklist, research/QA log, AdSense work plan, indexing tracker and open roadmap issue #85.
- Added `docs/REMAINING_WORK_FIELD_READINESS_2026-12-03.md` to consolidate current release gates, outstanding Workspace roadmap items, manual accessibility/privacy work, owner-dependent analytics/indexing decisions and AdSense preflight.
- Fixed Radar Browser QA's edit assertion race by waiting for the encrypted save/render to complete before checking the changed item. New head: `720ed215822c5c9dde33223eb48122e34e6c3d04`; exact-head Browser QA run #47030167750 pending at time of log.
- Fixed three borderline Public Guidance contrast results (4.49:1) by darkening muted text tokens to `#58677b`. New head: `e86fefb31bbeb0c02a64148843b89612c9f3aa83`; exact-head Browser QA/Lighthouse runs #47030201457/#47030201447 pending at time of log.
- Earlier Radar fixes: malformed CSV export newline corrected; legacy encrypted backup restore normalizes pre-Radar data and re-saves through the existing AES-GCM vault. JavaScript syntax compilation passed in the working session.
- Updated Radar session handoff and copied the start-here handoff onto this feature branch so a future session has one current entry point.
- Both PRs #107 and #108 remain Draft/unmerged. No exact-head green CI, production readiness, merge or deployment is claimed until fresh results and manual gates are verified.
- Preserved existing calculators, Weekly Cash Flow Planner, Finance Workspace and the full roadmap. Public Guidance remains optional and supplemental.


### 2026-12-03 — Owner-shared GA4 Realtime screenshot (observational evidence)
- Owner shared a photo of the Google Analytics property labelled “USAJIO” showing Realtime overview: 1,658 active users in the last 30 minutes, 73 active users in the last 5 minutes, 1,820 page_view event count, and 89 views for “Monthly Spending Planner | USAJIO” in the visible cards.
- This is evidence that the displayed GA4 property is receiving realtime activity. It is not yet proof of 1,658 unique human visitors, organic/search traffic, conversions, or that the in-progress Radar/Guidance PRs caused the activity. Possible internal/test traffic, bot traffic, duplicated tags or measurement configuration still need to be ruled out.
- Follow-up verification: inspect Realtime traffic source, page titles/paths, event names and geography; confirm the measurement ID belongs to the dedicated USAJIO property and page_view fires once per page; compare with DebugView and the 24–48 hour acquisition reports. Keep the original screenshot as owner-held evidence; do not treat a photograph as an export of raw GA4 data.


### 2026-12-03 — GA4 test-traffic exclusion
- Owner reports that the GA4 Realtime spike appears while website implementation/automated checks are running and stops when work pauses. This strongly suggests at least part of the displayed activity is generated by QA/performance testing; do not report it as genuine audience growth.
- Source inspection confirmed production HTML loads GA4 measurement ID `G-6ZY3F20JDH`. Browser QA explicitly tolerated GA4 collection requests in its privacy request check, and Lighthouse ran against the GA-enabled site without a telemetry block. Thus CI test sessions could be counted by the USAJIO property.
- Added Playwright route interception to abort requests to `google-analytics.com` and `googletagmanager.com` in the main and privacy test pages. Added Lighthouse CI `blockedUrlPatterns` for those domains in both mobile and desktop configs. This prevents automated QA/performance runs from sending test pageviews to GA4 while leaving production visitor tracking unchanged.
- JavaScript syntax compilation for the updated Browser QA script passed. Exact-head CI must still confirm the updated interception and Lighthouse config. Also verify with GA4 DebugView/Realtime after CI runs; a short delay in the Realtime report is normal.
- Owner screenshot's displayed counts (1,658 active users/30 min, 73 active users/5 min, 1,820 page_view events and 89 Monthly Spending Planner views) are preserved as a visual observation only, not validated visitor totals.
