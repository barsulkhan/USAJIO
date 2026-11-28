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
