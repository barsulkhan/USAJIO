# USAJIO — AdSense Readiness & Content Quality Work Plan

Created: 2026-11-30
Repository: https://github.com/barsulkhan/USAJIO
Live site: https://barsulkhan.github.io/USAJIO/

## Purpose

Prepare USAJIO for a future Google AdSense review by improving original user value, financial-content reliability, site trust, navigation, maintenance and technical quality. This plan is a quality programme, not a promise of AdSense approval. Do not submit an AdSense review request until the preflight checklist is complete and the owner approves.

## Working rules

1. Work in small, reviewable batches; do not rewrite all 40 pages at once.
2. Preserve working calculator behavior and existing SEO URLs unless a deliberate migration is approved.
3. Never add filler text or target arbitrary word counts. Improve usefulness, specificity, accuracy and originality.
4. Financial/YMYL claims must be supported by current authoritative sources, with jurisdiction and effective date stated where relevant.
5. Keep limitations visible. In particular, Paycheck Calculator currently covers federal withholding and employee FICA only; it does not cover state/city/local income tax, state disability or paid-leave payroll programs.
6. Do not invent authors, credentials, reviews, testimonials, user counts, editorial reviewers or contact details.
7. No production edits/deployments that change calculator logic without tests and owner approval.
8. Keep Done, In progress, Pending and Blocked separate. Record evidence and commits for every completed batch.
9. GA4 is for measurement, not a substitute for genuine audience value or an AdSense approval requirement.
10. No AdSense application/review request until the owner explicitly approves the final readiness decision.

## Baseline — evidence available on 2026-11-30

### Done / verified
- Full-site SEO crawl completed: 40/40 HTML pages fetched successfully with HTTP 200; crawl reported indexable pages, titles, one H1 each, and no missing image alt text.
- Crawl issue report returned one informational item: /index.html canonicalizes to the homepage URL /. This is expected for the duplicate homepage route.
- Core trust/policy pages exist: About, Contact, Privacy, Terms, Financial Disclaimer and Editorial Policy.
- Sitemap file contains 38 URLs and robots.txt references the sitemap. Search Console's earlier “Couldn't fetch” sitemap status is not yet reconciled.
- GA4 USAJIO property and Web data stream created. Measurement ID: G-6ZY3F20JDH; property ID: properties/566292218; stream ID: 16449000943.
- GA4 tag added to 39 site HTML pages (excluding Google Search Console verification HTML); owner subsequently supplied screenshots showing Realtime page titles and events. This confirms collection is occurring at least for the observed test traffic; continue checking for duplicate tags and stable reporting.
- Current sample of Search Console checks (2026-11-30) confirms 20 URLs indexed and 12 URLs returned “URL is unknown to Google” across the inspected sets (10 older URLs plus Paycheck and HELOC). These are inspection results, not a full-site 40-URL status census; do not present them as a complete site index count.
- Earlier GSC performance sample (2026-10-31 to 2026-11-27): 21 impressions and 0 clicks across two returned page rows. This is a limited sample, not a complete organic-performance diagnosis.

### Known risks / issues to investigate
- The AdSense rejection screenshots are for infojano.com, not USAJIO. They show the policy reason “Low value content”. Treat this as a lesson and risk signal, not as an AdSense decision against USAJIO.
- Sampled USAJIO guide pages have relatively short visible content (e.g. Credit Score Guide ~326 words, Emergency Fund Guide ~305, Debt Payoff Guide ~359). Word count alone is not a policy violation; inspect depth, originality, usefulness, examples, sourcing and completeness page by page.
- Credit Card Payoff Calculator sample was ~189 visible words. Check whether each tool explains assumptions, calculation method, interpretation, examples and limitations.
- Contact page currently says no dedicated support email or contact form is published and directs public non-sensitive issues to GitHub Issues. Decide on a sustainable, privacy-safe contact method; do not invent an email address.
- Some policy page descriptions/metadata should be checked for completeness and consistency.
- Verify privacy disclosure accurately describes GA4 and any future advertising/consent technologies. Do not claim AdSense is installed before it is.
- The sitemap is 38 URLs while the crawl reported 40 pages; reconcile intentional exclusions/duplicate routes and Search Console sitemap processing.
- Lighthouse could not be rerun in the latest OpenSEO audit because credits were insufficient (0/20 completed). Earlier PR-specific Lighthouse runs passed for particular tested commits, but do not assume every current page has current passing scores.
- Paycheck and HELOC were found live/indexable by the SEO crawler, but GSC said “URL is unknown to Google”; confirm current indexing later. Their feature limitations must remain clear.
- No verified evidence yet of genuine external audience demand, returning-user patterns, or sustainable editorial update cadence. GA4 has only just begun collecting test traffic; do not infer audience quality from owner testing.

## Work schedule

### Phase 0 — Baseline and governance (first)
- [x] Save this plan in the repository.
- [x] Create a page inventory for all 40 HTML files: page type, user intent, unique value, source requirements, calculator/guide relationships, status and next action.
- [x] Mark utility/verification pages and duplicate routes separately from public content.
- [x] Establish a change log and owner approval checkpoints.

Exit criteria: every HTML page has a documented role and a quality action (keep, improve, consolidate, or noindex/retire only after careful review).

### Phase 1 — Trust, identity and policy accuracy
- [x] Review About, Editorial Policy, Contact, Privacy, Terms and Financial Disclaimer against repository source and documented site behavior (static source review; not a legal opinion or live runtime certification).
  - [x] Contact: reviewed; current GitHub Issues route is clearly described as public and non-sensitive only; no support email/form is claimed.
  - [x] Privacy: found and corrected contradiction between live GA4 tag in site HTML and policy statement that analytics was not run. Policy now discloses GA4 measurement ID and links Google's privacy and opt-out information.
  - [x] Editorial Policy: reviewed; clarified that the feedback route is public GitHub Issues, not private support.
  - [x] About: reviewed; calculator testing, browser processing, currency-display and scope statements are consistent with the reviewed project documentation; no independent live privacy/network test was performed.
  - [x] Terms and Financial Disclaimer: reviewed; estimates, third-party limits and non-advisory scope are consistent. Terms now links the related trust policies.
- [ ] Add a real, maintainable contact route selected by the owner (e.g. a dedicated email address or a functional form); never publish a fabricated address.
- [ ] Clarify who maintains the content and how corrections are submitted, without inventing personal qualifications or credentials.
- [x] Ensure Privacy Policy explains the configured GA4 tag and links relevant Google privacy/opt-out information; verify consent/configuration details and update again if AdSense is later installed.
- [x] Standardize site-information navigation on the previously identified pages with incomplete links: eight guide pages, Monthly Spending Planner, Rent vs Buy, Finance Dashboard, and six trust/policy pages. Existing custom footer structures and dashboard/planner controls were preserved.
- [x] Re-fetched and checked all 11 changed content/tool footer pages: each now contains all six trust links (About, Contact, Privacy, Terms, Disclaimer, Editorial Policy). The six policy pages now include a matching site-information navigation block within the main content; they use no shared footer element.
- [ ] Full automated regression/browser test and live deployment verification remain pending.
- [x] Check policy language across the six trust pages for consistency; source-level wording review completed. This is not a jurisdiction-specific legal compliance opinion.

Exit criteria: trust pages are accurate, discoverable, internally consistent and operational.

### Phase 2 — Guide content quality (first content batch)
Prioritize:
1. credit-score-guide.html
2. emergency-fund-guide.html
3. debt-payoff-guide.html
4. mortgage-basics-guide.html
5. retirement-planning-guide.html
6. student-loan-guide.html
7. auto-financing-guide.html
8. budgeting-guide.html
9. rent-vs-buy.html
10. cash-flow-budget-guide.html

For each page:
- [ ] Define the reader question and a useful outcome.
- [ ] Add specific, original explanation rather than generic filler.
- [ ] Include a worked US-focused example with assumptions and caveats.
- [ ] Cite relevant primary/official sources for rates, rules, consumer rights or tax claims; include access/effective dates where appropriate.
- [ ] Explain trade-offs, common mistakes and when the advice may not apply.
- [ ] Add relevant next-step links to the matching USAJIO calculator/guide.
- [ ] Add/update a meaningful FAQ only when it answers real user questions.
- [ ] Add a visible “Last reviewed” date only after a substantive review.
- [ ] Fact-check all numbers and links.

Exit criteria: each guide answers its target question comprehensively and accurately, without duplicating another guide.

### Phase 3 — Calculator usefulness and reliability
Audit all calculators, starting with:
- credit-card-payoff.html
- auto-loan-calculator.html
- mortgage-calculator.html
- loan-calculator.html
- paycheck-calculator.html
- heloc-calculator.html

For each calculator:
- [ ] Explain inputs and outputs in plain language.
- [ ] Show the calculation method/formula and assumptions.
- [ ] Include a checked example and explain how to interpret the result.
- [ ] Explain excluded costs, edge cases and limitations.
- [ ] Check units, defaults, validation, zero/negative/large inputs and rounding.
- [ ] Add independent known-answer tests for meaningful cases.
- [ ] Check mobile usability, keyboard operation, labels and accessible result announcements.
- [ ] Ensure page copy never overstates jurisdictional coverage or financial certainty.

Exit criteria: calculator output is reproducible, understandable, accessible and honestly scoped.

### Phase 4 — Supporting pages and content architecture
- [ ] Review remaining guides and informational pages for originality, depth, source quality and overlap.
- [ ] Review homepage claims (e.g. “trusted”, “reliable”, “accurate”) so they are substantiated or softened.
- [ ] Improve category pages/navigation so visitors can find related tools and guides.
- [ ] Add contextual internal links, not repetitive sitewide keyword links.
- [ ] Check for thin/near-duplicate pages; consolidate only when there is a clear user benefit and preserve redirects/canonicals carefully.
- [ ] Check image licensing/alt text and remove decorative/stock visuals that do not help users.

Exit criteria: the site has a coherent learning journey and each public page contributes distinct value.

### Phase 5 — Technical, analytics and search hygiene
- [ ] Verify GA4 fires once per page and page_view events are not duplicated; check a second browser/device after owner testing.
- [ ] Keep GA4 property USAJIO selected; do not use infojano's property for USAJIO.
- [ ] Verify GitHub Pages deployment after each approved production change.
- [ ] Reconcile sitemap's 38 URLs with the 40-page crawl and Search Console sitemap status.
- [ ] Recheck canonical, robots, HTTP status, internal links, mobile layout and metadata after content changes.
- [ ] Re-run Lighthouse/accessibility checks when credits or CI reports are available; record exact commit and report.
- [ ] Review Search Console index status without confusing URL Inspection with Request Indexing.
- [ ] Monitor organic impressions/clicks over a meaningful period; avoid drawing conclusions from very small samples.

Exit criteria: stable deployment, accurate analytics, reconciled sitemap and documented search status.

### Phase 6 — AdSense readiness preflight (only after phases 1–5)
- [ ] Confirm all public pages have meaningful original value and no placeholder/thin/unfinished content.
- [ ] Confirm trust pages and contact method work.
- [ ] Confirm privacy disclosures match actual GA4/advertising behavior.
- [ ] Check navigation, broken links, mobile rendering and page performance.
- [ ] Review Google Publisher Policies and AdSense Program Policies against the current site.
- [ ] Confirm the site is accessible to the reviewer and no required content is blocked.
- [ ] Prepare a page-by-page evidence checklist and unresolved-risk list.
- [ ] Present the final readiness report to the owner.

Exit criteria: no known blocking issue remains; owner explicitly decides whether to submit. Approval is never guaranteed.

## Session workflow

At the start of each work session:
1. Read this plan and the latest PROJECT_WORK_LOG.md.
2. Pick the next unchecked task in the highest-priority phase.
3. State the exact scope and expected output.
4. Inspect the affected page(s) and sources before editing.
5. Make a small change batch, test it, and report files/commits/evidence.
6. Update this plan and PROJECT_WORK_LOG.md before ending.

At the end of each session report:
- Done (with links/commit evidence)
- Still pending
- Blocked / owner input needed
- Exact next task

## Owner decisions needed
- Preferred public contact channel for USAJIO (real email or a functional form).
- Whether to use a public author/editor identity; no credentials should be claimed unless true.
- Approval before any substantial calculator logic changes, page consolidation/removal, custom domain purchase, or AdSense submission.

## Current next task

Phase 2 and Phase 3 source audits are underway. Continue the remaining calculator/tool page-by-page review, then complete the site-wide source/link and live visual QA passes. Finance Workspace PR #105 and content/source refresh PR #106 must each pass latest-head Browser QA plus Lighthouse Mobile/Desktop before merge. Keep owner-dependent contact identity, custom-domain and AdSense submission decisions blocked for owner approval; do not submit AdSense yet.


### 2026-11-30 — Phase 1 trust-page review batch 2: Editorial, About, Disclaimer and Terms
- [x] Read all four current HTML sources and checked claims against the existing project documentation and previously reviewed Contact/Privacy pages.
- [x] Standardized the review date to 30 November 2026 on all four pages.
- [x] Editorial Policy now accurately describes the public GitHub Issues route as non-private feedback and warns against posting sensitive information.
- [x] Terms page now links to Privacy, Financial Disclaimer, Editorial Policy and Contact pages.
- [x] Reviewed calculator estimate limitations, testing claims, currency display-only behavior, browser-side input handling, editorial independence and third-party disclaimers for source-level consistency.
- [ ] Site-wide navigation/footer link audit and live-page verification remain pending; source review does not establish live deployment, GA4 consent behavior or legal compliance.
- [ ] Owner decisions remain pending for a dedicated support channel and truthful maintainer/editor identity; no details were invented.
- Commits: Editorial `ecef7b1f21a94821935243f28ff2f81dd51b8126`; About `ce1d7a9a87ee0265988fc7363b06b0cdb7f10c4b`; Disclaimer `f0f963eb287e79f7a5c164a46f3d885245bdb3a5`; Terms `b3f33208f35a383bed41b0677d5dc9062c6f3854`.


### 2026-11-30 — Phase 1 navigation audit: initial findings
- [x] Fetched all 39 public HTML source files (excluding the Search Console verification file) and checked footer markup for links to About, Contact, Privacy, Terms, Disclaimer and Editorial Policy.
- [x] Confirmed navigation is inconsistent: several calculator pages and the homepage have a six-link trust footer; multiple guide pages use a minimal brand-only footer; Finance Dashboard has a separate custom footer with no trust links.
- [ ] Standardize footer links without disturbing page-specific layout, dashboard controls or calculator behavior; then repeat the full 39-page audit.
- This is a repository-source audit only; live deployment has not been verified.


### 2026-11-30 — Phase 1 trust navigation standardization
- [x] Added the six trust links (About, Contact, Privacy, Terms, Disclaimer, Editorial Policy) to eight older guide footers: Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning and Student Loan.
- [x] Standardized navigation on Monthly Spending Planner, Rent vs Buy and Finance Dashboard while preserving planner reset and dashboard reset controls.
- [x] Added the same site-information navigation block to About, Contact, Privacy, Editorial Policy, Financial Disclaimer and Terms pages, which do not use a shared footer element.
- [x] Re-fetched all 17 changed pages; verified all six links on the 11 pages with footers and verified the navigation block in the six policy pages.
- [ ] Browser/visual regression and live GitHub Pages deployment verification remain pending. Do not claim the changes are live until checked.
- Key commits include guide footers `8d901b2b5d7bbb4eee3cdbbff219b8c8b809ba5a`, `e03b7bc179841b0c0168a32fa556918accdc440c`, `80f5a764d6b5cd325a91320f1b06596e7566f99a`, `28d0f5e476ae9e3e48dcc6e4d93d704978e2944b`, `a429d57bef2ecb5d7d0ae6c7538911013978d4e5`; special layouts `eda5aa97cb417e6bd3e2989c00161a2444ac35a0`, `9f1ff5f9fa2ea439715d5c0db29a6996306959cb`, `072ef89d957774ca7cf2e08c8a9132acdae4b06d`; policy navigation `5bbd2a31bbe944065f5cb53a182e2b0b6914f0bd`, `8d97907e0f72f47c3b2d1a834f7ef28a9704f7b1`, `9083f7a315c02773e6a9da04b22ac0587c9352d9`, `1b42b2ef75694bd82e8a5efae57e29143fd5c788`, `92eda7fb54fbfb1ded052218b93c64c1e5fb5ed4`, `33335c610eb7b0fc6f0e5df923a3b0d040e197b8`.


## Cross-session continuity / Resume System (2026-11-30)
- [x] Added repository-level RESUME_SYSTEM.md so a new ChatGPT chat can restart from GitHub evidence without relying on prior chat history.
- [x] Required handoff sources: Current Project Status, Project Work Log, this plan, Roadmap Issue #85, and current PR/Actions state.
- [x] Added evidence-based status definitions and safeguards against unsupported claims about deployment, indexing, AdSense approval, legal compliance or calculator correctness.
- [ ] Operational follow-through: after each meaningful work batch, update the work log and current status; update this plan for AdSense-related changes.
- Note: this is a continuity/documentation mechanism, not a way to bypass ChatGPT usage limits or preserve a running session.


### 2026-11-30 — Browser QA regression check follow-up
- [x] Diagnosed the Net Worth privacy test failure as a GA4 telemetry false positive (run #209 logs showed a GA4 `/g/collect` page-view request).
- [x] Refined test-only instrumentation to distinguish disclosed analytics telemetry from application data transfer while retaining outgoing request checks for entered financial values. Commit: `fe480e31817db9dd4f894b3a6291dd4d16522bcc`.
- [ ] Run #210 is pending/in progress; browser regression result remains unverified. PR #92 remains unmerged until required checks pass.


### 2026-11-30 — Browser QA test harness correction
- [x] Inspected run #210 logs: Playwright installed, but Node halted before browser tests because the GA4 URL-filter regex had invalid escaping.
- [x] Corrected the regex syntax in the test-only `tests/browser-qa.cjs` change. Commit: `b5d64ed697249988613645a7d9d755777e157bda`.
- [ ] Await a fresh CI run; no browser QA pass is claimed. PR #92 remains unmerged until required checks pass.


### 2026-11-30 — GA4 POST telemetry false positive
- [x] Run #211 reached browser tests; paycheck and 12-calculator known-answer suites passed before Net Worth privacy test stopped on GA4's disclosed `POST /g/collect` telemetry.
- [x] Narrowed the test exception to the exact Google Analytics collection endpoint for the non-read-method assertion; financial-value URL/body scanning remains enabled.
- [ ] Await fresh CI run. No browser QA pass or AdSense readiness certification is claimed; PR #92 remains unmerged.


### 2026-12-01 — Phase 1 trust navigation QA and privacy-policy cleanup
- [x] Browser QA run #213 passed on PR #92 head `2dc566cee40218053d69bbe3dacc32e3bff59f5c`; the site-wide six-link trust-navigation audit and existing calculator/privacy browser checks completed successfully.
- [x] Fixed the two real navigation gaps exposed by run #212: added the six-link footer to `credit-card-minimum-payment.html` and the six-link policy navigation block to `terms.html`.
- [x] Squash-merged PR #92: https://github.com/barsulkhan/USAJIO/pull/92. Merge commit: `1583917179fdf1dbb8b5f580c7ff7246ea813c76`.
- [x] Follow-up source review found a repeated future-advertising disclosure paragraph in `privacy.html`; removed the duplicate and updated the review date to 1 December 2026. Commit: `74a15e37f3821bac12e372985ce83629ad881fca`.
- [ ] Lighthouse run #185 mobile/desktop audit was still in progress at last check; inspect final results before recording performance outcome.
- [ ] GitHub Pages deployment/live-page verification, GA4 runtime/consent behavior, and legal compliance review remain pending. Source edits and browser QA do not establish these.
- [ ] Owner decisions remain pending for a dedicated support channel and truthful maintainer/editor identity; no email or identity was invented.


### 2026-12-01 — GitHub Pages deployment confirmation
- [x] GitHub Pages deployment workflow run #206 completed successfully: https://github.com/barsulkhan/USAJIO/actions/runs/46486948247.
- [x] Deployment log confirms Pages build version `998bc7073ed4225eb48d6e20c79565d543a10a28` and reports deployment success; the artifact included the trust-navigation corrections and Privacy Policy duplicate-removal update.
- [ ] Independent HTTP/browser fetch of the live page could not be completed with the available page-fetch channel; treat GitHub's deployment workflow as successful deployment evidence, not as a separate visual/live-content inspection.
- [ ] Lighthouse run #185 mobile audit remains in progress at last check; desktop completed successfully. Record mobile result once finished.


### 2026-12-01 — Lighthouse audit #185 completed
- [x] Mobile and desktop Lighthouse jobs both passed: https://github.com/barsulkhan/USAJIO/actions/runs/46486219277.
- [x] Across the homepage and calculator targets in the workflow: desktop reports Performance 100, Best Practices 100 and SEO 100 on the sampled pages; mobile reports Performance 99–100, Best Practices 100 and SEO 100.
- [ ] Finance Dashboard reports Accessibility 96 on both desktop and mobile; other sampled pages report Accessibility 100. Inspect the Lighthouse accessibility audit detail/artifact before deciding whether a focused fix is warranted.
- [ ] Lighthouse lab results do not replace field Core Web Vitals or manual assistive-technology testing.


### 2026-12-01 — Finance Dashboard and Money Guide audit started
- [x] Rechecked Lighthouse #185 job logs and confirmed Finance Dashboard is the only sampled page with Accessibility 96 on both desktop and mobile; its Performance/Best Practices/SEO scores were 100 desktop and 99/100/100 mobile respectively.
- [ ] The available job logs print category scores but not failed audit IDs/details. The Lighthouse JSON artifacts exist (desktop artifact 15410411756; mobile artifact 15407859840), but this connection cannot read the ZIP payload. Do not guess a contrast/label issue or change markup without the detailed report.
- [x] Source-reviewed all nine guide pages on main: Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning, Student Loans and Cash-Flow Budgeting. Confirmed each contains a topic-specific outline and official-source section; eight show 22 Nov 2026 review date and Student Loans shows 24 Nov 2026.
- [x] Verified Cash-Flow Budget example arithmetic: biweekly $1,800 × 26 ÷ 12 = $3,900 average monthly take-home; listed sample outflows total $3,740 and remainder is $160.
- [x] Cross-checked the Student Loan Guide's key 2026 statements against current Federal Student Aid guidance: SAVE ended by court order in March 2026; July 1, 2026 loan-disbursement date affects plan eligibility; RAP is a current option. Keep eligibility individualized by loan type/disbursement date and direct readers to their StudentAid.gov dashboard/servicer.
- [ ] Guide content depth remains the largest editorial gap: Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics and Retirement Planning need more practical worked examples/checklists. Student Loan Guide needs careful ongoing policy-date monitoring; Cash-Flow Budget Guide is deeper but still needs full section/source review.
- [ ] No page copy was changed in this audit batch. Next: targeted improvements only where source-backed and useful, then content and browser QA. This is not AdSense approval or legal certification.


### 2026-12-01 — Seven Money Guides expanded with worked examples
- [x] Added source-linked, explicitly illustrative examples to Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics and Retirement Planning guides.
- [x] Auto Financing: compared $25,000 financed at assumed 7% APR over 60 vs 72 months (about $495 vs $426/month; total payments about $29,702 vs $30,688, a roughly $986 difference). CFPB sources support comparing APR, term, amount financed and total payments, and reviewing optional add-ons/disclosures.
- [x] Budgeting: added a $4,200 take-home sample allocation totaling $3,740, leaving $460 unassigned; included an annual $600 bill → $50 monthly set-aside example.
- [x] Credit Score: added utilization arithmetic ($1,200/$6,000 = 20%; $2,500/$6,000 ≈ 41.7%) with explicit warning that no ratio guarantees a score; added CFPB 30-day/possible 45-day dispute investigation timing.
- [x] Debt Payoff: added a differentiated avalanche/snowball example ($2,000 at 12%, $4,000 at 24%, $6,000 at 18%) and hardship/credit-counseling guidance linked to CFPB.
- [x] Emergency Fund: added $1,800 essential monthly costs → $5,400 three-month milestone and $25/week → $1,300/year contribution arithmetic; emphasized targets are not universal.
- [x] Mortgage Basics: added hypothetical $300,000, 6.5%, 30-year principal-and-interest estimate (~$1,896/month), explicitly excluding taxes, insurance, PMI, HOA and maintenance; linked CFPB Loan Estimate comparison guidance.
- [x] Retirement Planning: added $200/month for 30 years at hypothetical 5% nominal annual return compounded monthly (~$166,452 before fees/taxes/inflation; $72,000 contributions) with no-guarantee caveat; noted 2026 401(k) employee deferral limit $24,500 and separate catch-up/plan rules per IRS.
- [x] Updated review dates to 1 Dec 2026 on these seven pages and rechecked each for example text, source section, six trust links and expected external links.
- [ ] These are source/code checks, not a full browser visual/assistive-tech QA or legal review. Re-run browser QA and validate all examples/links after content batch.


### 2026-12-01 — Finance Dashboard accessibility finding fixed; regression QA pending
- [x] Downloaded and inspected the Lighthouse #185 desktop and mobile JSON artifacts (15410411756 and 15407859840). The 96 accessibility score was caused by the single `color-contrast` audit failing on the same 13 low-contrast elements in both form factors; no other accessibility audit scored below pass in the detailed dashboard report.
- [x] Updated dashboard CSS muted text colors for chart legend, quick-input labels, budget total, net-worth badge and footer/reset control from low-contrast grays to `#59677a`. Calculated contrast ratios are 5.25:1–5.76:1 against the affected backgrounds, above WCAG AA 4.5:1 for normal text.
- [x] Added `aria-labelledby="dialog-title"` to the Finance Dashboard entry dialog.
- [x] Opened PR #93 to add the dashboard to the browser QA axe/WCAG 2.1 A/AA audit and assert accessible names for its seven numeric inputs and reset control plus the dialog's accessible name: https://github.com/barsulkhan/USAJIO/pull/93.
- [ ] Browser QA run #215 for PR #93 and Pages deploy run #228 for the dialog-name change are in progress; do not mark the regression fix fully verified until jobs finish. PR #93 remains unmerged.


### 2026-12-01 — Money Guide worked-example expansion and Dashboard regression test
- [x] Inspected the Lighthouse mobile JSON artifact for `finance-dashboard.html`; the exact Accessibility deduction was the `color-contrast` audit with 13 affected nodes. Ratios ranged from 2.38:1 to 4.24:1 against the required 4.5:1. Affected items included chart legend text, monthly/asset field labels, budget total, net-worth tag, footer text and Reset button.
- [x] Confirmed the main-branch CSS update uses darker foreground colors for the flagged text, and PR #93 adds dashboard axe/WCAG 2.1 A/AA and accessible-name regression coverage.
- [ ] PR #93's first browser run failed because a Playwright `evaluate` callback referenced a Node-side loop variable. Corrected by passing the expected label as the evaluate argument. Follow-up run #216 is pending; do not merge until it passes.
- [x] Added a numerical worked example and a practical checklist to seven guides in PR #94: Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics and Retirement Planning. Each example states assumptions and limitations; official-source sections and links are retained.
- [ ] PR #94 browser QA is pending. These are educational illustrations, not personalized financial recommendations; the retirement return is hypothetical and not guaranteed.


### 2026-12-01 — Guide review-date CI assertion aligned
- [x] Browser QA exposed a stale hard-coded expectation in `tests/browser-qa.cjs`: it expected 22 Nov 2026 for all guides except Student Loans, while the seven guides substantively reviewed/expanded on 1 Dec 2026 now carry that date.
- [x] Updated the test's expected dates: seven reviewed guides expect 1 Dec 2026; Student Loans remains 24 Nov 2026; Cash-Flow Budget remains 22 Nov 2026.
- [ ] Re-run browser QA and Lighthouse checks on PR #93 and PR #94 before merging. Current runs #46490065001, #46490075337 and #46490075182 were still running at the time of this update.



### 2026-12-01 — Money Guide and Finance Dashboard QA/merge milestone
- [x] PR #93 merged after its latest Browser QA run passed: https://github.com/barsulkhan/USAJIO/pull/93 ; run https://github.com/barsulkhan/USAJIO/actions/runs/46490065001 (success). The PR adds Finance Dashboard axe/WCAG 2.1 A/AA coverage and accessible-name assertions, alongside the dashboard contrast/dialog accessibility corrections.
- [x] PR #94 merged after Browser QA and both Lighthouse profiles passed: https://github.com/barsulkhan/USAJIO/pull/94 ; Browser QA https://github.com/barsulkhan/USAJIO/actions/runs/46490075337 (success), Lighthouse https://github.com/barsulkhan/USAJIO/actions/runs/46490075182 (mobile + desktop success). It adds worked examples and practical checklists to seven Money Guides.
- [x] Both PRs were squash-merged to main. PR #93 merge commit: `898f62ed6f6b3a830dd6cf99a919ab001131116b`; PR #94 merge commit/current main: `63c051d4e2a74be47d9d45ad0c7ac4fcb4776ee8`.
- [ ] GitHub Pages deployment for the latest main commit is queued as run #46564188884. Verify its final success and deployed SHA before claiming the latest changes are live.
- [ ] Continue the line-by-line claim/source/link audit of all nine guides; browser QA and Lighthouse passing do not certify financial/legal advice or AdSense approval.



### 2026-12-01 — GitHub Pages deployment confirmed for latest project records
- [x] Latest Pages workflow run #46564257880 completed successfully: https://github.com/barsulkhan/USAJIO/actions/runs/46564257880.
- [x] The workflow checked out and deployed main commit `4530e58996eb93cd6fce883c55f8d2e27b7ac7fd`, which includes the PR #93/#94 merges and the three project-record updates.
- [x] Pages deployment job completed all steps successfully, including artifact registration and `Deploy to GitHub Pages`.
- [ ] Independent live HTTP/browser inspection remains unavailable in this session (the live URLs could not be fetched by the available web reader). Workflow deployment is confirmed; visual/live-content inspection is not claimed.



### 2026-12-01 — Guide content audit batch: reduce repeated examples
- [x] Reviewed the updated examples/checklists in five Money Guides and found several repeated worked examples restating the same calculation.
- [x] PR #95 consolidates repeated examples in Auto Financing, Credit Score, Emergency Fund, Mortgage Basics and Retirement Planning; retains the distinct calculation, assumptions and practical checklist; removes one duplicate CFPB emergency-fund source link. PR: https://github.com/barsulkhan/USAJIO/pull/95.
- [x] Recalculated examples: auto loan $25,000 at 7% APR over 60/72 months; mortgage $300,000 at 6.5% for 30 years; retirement $200 monthly for 30 years at 5% nominal return compounded monthly. Displayed values match rounded calculations.
- [ ] Browser QA #221 and Lighthouse #188 are running/queued. Do not merge until checks pass.
- [ ] Continue the remaining guide-by-guide factual/source/link review; no AdSense readiness or legal-compliance claim.


### PR #95 scope update — 2026-12-01
- [x] Extended the same deduplication pass to Debt Payoff Guide: retained the original avalanche/snowball worked comparison and removed a second example that repeated the same concept with different balances.
- [x] PR #95 now covers six guides total (Auto Financing, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning), across six changed HTML files. Latest PR head: `58e82c1d92d6ae0524550d34b45ba38acd3d9e9a`.
- [ ] Latest-head Browser QA #46565046868 and Lighthouse #46565046815 are in progress; only these latest-head results should be used for merge approval.


### 2026-12-01 — Money Guide editorial cleanup merged
- [x] PR #95 merged after all required checks passed: browser QA, Lighthouse mobile and Lighthouse desktop.
- [x] Removed duplicated worked-example sections from five Money Guides and consolidated the auto-financing comparison into one consistent calculation; clarified utilization/retirement example assumptions and removed duplicate emergency-fund source listing.
- [x] PR #95 merge commit: `214fbcdebae6e5400166d4bfbf3a1a6ca9b7f334`.
- [ ] GitHub Pages deployment for this latest merge is queued as run #46568776639; verify its completion before treating this content revision as live.


### 2026-12-01 — Fresh 40-file content recount and first calculator-depth batch

**Principle:** improve each public page's usefulness, not its word count. Google does not specify a preferred/minimum word count for Search; AdSense guidance asks for unique, relevant content and a good user experience. The page inventory now records a fresh approximate main-content recount and a prioritized per-page queue. Counts are only triage signals; interactive tools must be judged by the quality of the actual tool plus clear explanation.

- [x] Recount all 40 repository HTML files from the current source, excluding header/navigation/footer/scripts/styles from approximate visible `<main>` text.
- [x] Reconcile the 40 files as 39 public HTML files plus one Search Console verification file; the homepage duplicate canonical leaves 38 canonical public URLs.
- [x] Identify the current lowest-count public pages and distinguish calculator/tool pages from trust/policy pages.
- [x] Research current Google AdSense Help and Search Central guidance: unique/relevant content, original analysis, completeness, trust and accuracy; no universal minimum word count.
- [x] Open a content-quality branch and expand five calculator pages with checked worked examples, method explanations, scope/edge-case caveats and official sources:
  - Credit Card Payoff: simplified $4,500 / 24.99% APR / $200 monthly-payment example; explain issuer daily-balance differences and excluded promo/fee/new-purchase cases.
  - Compound Interest: $1,000 initial + $100 month-end for 10 years at hypothetical 5% nominal monthly compounding; about $17,175.24 future value, $13,000 contributions and $4,175.24 modeled growth.
  - Debt-to-Income: $2,300 entered monthly debt / $6,000 gross income = 38.3%; explain lender definitions and that 36%/43% are not universal approval rules.
  - Emergency Fund: $1,800 essential costs × 6 months = $10,800 target; $1,000 current savings leaves $9,800; $150/month implies 66 months under a no-interest/no-withdrawal assumption.
  - Net Worth: sample assets $313,000 minus liabilities $215,000 = $98,000; explain valuation date, double counting and illiquid assets.
- [x] Independently recompute the example arithmetic and inspect the live JavaScript calculation logic before writing the copy.
- [ ] Browser QA and desktop/mobile Lighthouse for the five-page content branch.
- [ ] Review PR diff and merge only after all required checks pass.
- [ ] After merge, verify GitHub Pages workflow success; public visual verification remains separate.
- [ ] Continue page-by-page improvements in this order: Credit Utilization, Credit Card Minimum Payment, Retirement Calculator, Rent Affordability, Monthly Spending Planner; then Rent vs Buy, Finance Dashboard, Monthly Budget and Cash-Flow Planner; then final guide and trust-page source/accuracy review.
- [ ] For every changed page, verify no duplicate/filler copy, formulas match the actual tool, all new external links resolve to authoritative sources, internal links are contextual, and the page date changes only after substantive review.

**Research sources:** AdSense page-readiness guidance https://support.google.com/adsense/answer/7299563 ; AdSense content approval troubleshooting https://support.google.com/adsense/answer/81904 ; Google Search Central people-first content guidance https://developers.google.com/search/docs/fundamentals/creating-helpful-content ; CFPB DTI https://www.consumerfinance.gov/ask-cfpb/what-is-a-debt-to-income-ratio-en-1791/ ; CFPB emergency savings https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/ ; CFPB card interest https://www.consumerfinance.gov/ask-cfpb/how-does-my-credit-card-company-calculate-the-amount-of-interest-i-owe-en-51/ ; SEC Investor.gov compound interest https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator ; FDIC deposit coverage https://www.fdic.gov/resources/deposit-insurance/faq .

No AdSense application/review request has been submitted. This work does not guarantee approval.


#### Second content batch added to PR #99 — five more calculator/tool pages

- [x] Credit Utilization: per-card/aggregate example and reporting/model caveats; CFPB sources.
- [x] Credit Card Minimum Payment: checked $5,000 / 24% APR / 3% plus $25 floor example (224 months; ~$8,414.02 modeled interest); explains issuer formula differences using the CFPB 2025 Credit Card Market Report.
- [x] Retirement Calculator: checked $25,000 current balance + $500 month-end contribution for 25 years at hypothetical 6% (about $445,441 nominal; about $212,745 in today's dollars at 3% inflation). Clarifies that the match input is only a simplified percentage uplift and does not reproduce plan rules. Adds IRS 2026 ($24,500) and 2027 ($25,500) elective-deferral limit references.
- [x] Rent Affordability: worked comparison of cash-flow capacity and 25/30/35% gross-income scenarios; clarifies move-in and lease costs and that no percentage is universal.
- [x] Monthly Spending Planner: usage workflow, distinction between net cash flow and budget remaining, local-storage/privacy/backup explanation and month-end checklist. Copy checked against actual localStorage, CSV export and JSON import/export implementation.
- [x] Refreshed page word counts in the page inventory. The updated pages are now approximately 578–867 visible main words on the same extraction method.
- [ ] Browser QA and mobile/desktop Lighthouse must complete on the latest PR #99 head before merge.
- [ ] After PR #99 checks pass and it is merged, continue Rent vs Buy, Finance Dashboard, Monthly Budget and Cash-Flow Planner, then audit remaining guide and calculator pages for specific gaps.


### PR #99 — ten calculator content pages merged (2026-12-01)

- [x] Merged PR #99: https://github.com/barsulkhan/USAJIO/pull/99, merge commit `8462a4ec8f1ef41e5e23f702fbe69a2b7bd75e24`.
- [x] Latest-head Browser QA #46571089175 passed.
- [x] Latest-head Lighthouse mobile/desktop #46571089128 passed.
- [x] GitHub Pages deployment #46571729573 succeeded for merge commit `8462a4ec8f1ef41e5e23f702fbe69a2b7bd75e24`.
- [ ] Manual live visual inspection remains separate and has not been claimed complete.

### PR #100 — housing and budgeting tools content expansion

- [x] Opened PR #100: https://github.com/barsulkhan/USAJIO/pull/100 for Rent vs Buy, Finance Dashboard, Monthly Budget and Cash-Flow Planner.
- [x] Checked examples against current JavaScript formulas and local-storage/export behavior; no calculation code changed.
- [ ] Browser QA and Lighthouse mobile/desktop must pass on the latest PR head.
- [ ] After merge, continue the remaining calculator/tool code-and-source audits: Loan Calculator, Debt Payoff, Student Loan Payoff, Auto Loan, Mortgage, Savings Goal, Mortgage Refinance, Paycheck and HELOC.


### PR #100 merged — housing and budgeting tools (2026-12-01)

- [x] Merged PR #100 as `5d0d6380e42ef80a82fbe8454720af91a2db0b67`.
- [x] Latest-head Browser QA #46571931453 passed.
- [x] Lighthouse mobile/desktop #46571931455 passed.
- [x] GitHub Pages deployment #46572611844 succeeded for the PR #100 merge SHA.

### PR #101 — eight further calculators

- [x] Opened PR #101: https://github.com/barsulkhan/USAJIO/pull/101.
- [x] Added worked examples and caveats to Loan Calculator, Debt Payoff, Student Loan Payoff, Auto Loan Calculator, Mortgage Calculator, Savings Goal, Mortgage Refinance and Paycheck Calculator.
- [x] Independently checked examples against JavaScript and current official sources.
- [x] Latest-head Browser QA #46573641499 and Lighthouse mobile/desktop #46573641479 passed for PR #101.
- [x] HELOC page audited and given a worked example plus clarified fee assumptions in PR #102; latest-head tests are pending.
- [ ] Continue guide and trust/policy review for source accuracy, disclosure completeness, navigation and contact route; do not add arbitrary filler.


#### Federal Student Aid 2026 repayment-rule refresh

- [x] Updated the Student Loan Guide with current official distinctions for pre-/post-July 1, 2026 disbursements, Tiered Standard, RAP, eligible legacy IDR plans, Parent PLUS exclusions, the ICR/PAYE sunset by July 1, 2028 and SAVE transition notices.
- [x] Added current Federal Student Aid SAVE borrower transition FAQs and IDR FAQs; refreshed review date to December 1, 2026.
- [x] Recounted the guide at approximately 1,279 visible main words.
- [ ] Recheck this fast-changing federal program information at each content review; borrowers must verify eligibility and deadlines in their own StudentAid.gov Dashboard and with their servicer.


#### IRS 2027 retirement-limit refresh

- [x] Updated the Retirement Planning Guide with the IRS-announced $25,500 employee 401(k) elective-deferral limit for 2027, up from $24,500 for 2026; retained catch-up and plan-specific caveats.
- [x] Added the November 12, 2026 IRS announcement link and refreshed the inventory count.


### 2026-12-01 — PR #101 merged and PR #102 HELOC review

- [x] PR #101 merged as `93fff80a19b10605e335735aa2a237b389e520b6`; Browser QA, Lighthouse Mobile/Desktop and GitHub Pages deployment passed.
- [x] Completed a 40-file HTML recount; the current public-page inventory separates the 39 public HTML files from the one Search Console verification file.
- [x] PR #102 adds a formula-checked HELOC default example, transparent annual/monthly fee timing assumptions, current CFPB booklet URL and updated review date.
- [ ] Run latest-head Browser QA and Lighthouse Mobile/Desktop for PR #102 before merge.
- [ ] Continue the remaining guide and trust-page review: factual claims, official-source links, internal navigation, disclosure completeness and contact route. Do not inflate short trust pages or force word-count targets.


### 2026-12-01 — PR #104 targeted money-guide improvements

- [x] Added a variable-income budgeting example; removed a repetitive second surplus scenario.
- [x] Added auto-loan negative-equity trade-in example and CFPB primary-source link.
- [x] Added an all-in mortgage-cost example and the CFPB five-year Loan Estimate comparison method.
- [x] Added employer-match example and IRS 2027 retirement limits/catch-up details.
- [x] Aligned Student Loan Guide SAVE status wording with current Federal Student Aid FAQ.
- [ ] Latest-head Browser QA and Lighthouse Mobile/Desktop must pass before merge.

- [x] HELOC Calculator: clarified that monthly fee is included in displayed phase payments, while upfront and annual fees appear only in the separate total-cost estimate; refreshed the visible-content count to ~1,703.


### 2026-12-02 — Phase 2 source freshness: Student Loan Guide follow-up
- [x] Rechecked the Federal Student Aid SAVE and IDR FAQs against the current guide.
- [x] Updated student-loan guide with the current tax treatment caveat for IDR discharges on/after January 1, 2026, distinguishing PSLF federal tax treatment and warning that state rules vary.
- [x] Added the temporary 1-percentage-point federal autopay interest-rate reduction available to eligible borrowers enrolled by December 31, 2026 (or already enrolled), through June 30, 2028; directs readers to confirm account eligibility with servicer.
- [x] Review date refreshed to December 2, 2026; word count tracked as a diagnostic only.
- [ ] This content-only branch still requires Browser QA, Lighthouse Mobile/Desktop, visual review, merge and deployment verification.


- [x] Retirement Calculator current-rule update: added the 2027 general catch-up limit ($8,500) and special age-60–63 catch-up limit ($11,750), in addition to the $25,500 regular elective-deferral limit; clarified eligibility/plan caveats and updated the review date. Checked against IRS IR-2026-136 and Notice 2026-66.


### 2026-12-02 — Phase 3 calculator/tool audit batch
- [x] Audited Credit Utilization, Credit Card Minimum Payment, Retirement Savings, Rent Affordability, Monthly Spending Planner, Monthly Budget Planner, Weekly Cash Flow Planner and Finance Dashboard copy against their current JavaScript implementations.
- [x] Worked examples, calculation descriptions, storage/backup behavior and stated limitations matched the inspected code. No formula change was needed.
- [x] Retirement Savings Calculator's 2027 catch-up contribution guidance was refreshed in PR #106.
- [ ] Remaining calculator audits, live visual QA and current-head CI/deployment evidence remain open.


- [x] Reviewed homepage hero trust/quality wording and replaced unsupported “Trusted” / “Reliable & Accurate” superlatives with factual descriptions of the tools, visible assumptions and plain-language educational content.


- [x] Phase 3 source/code audit batch: Credit Card Payoff, Compound Interest, Debt-to-Income and Emergency Fund calculators checked against `script.js`; formulas, worked examples, limits, caveats and official source links matched.
- [x] Independently recomputed worked examples: Credit Card Payoff (31 months; $1,634.71 interest; $6,134.71 total), Compound Interest ($17,175.24 future value), DTI (38.3%) and Emergency Fund (66 months).
- [x] Refreshed the four reviewed dates to December 2, 2026 after substantive review.
- [ ] Live browser visual review and latest-head CI/deployment remain separate gates.


### 2026-12-02 — Phase 3 calculator audit batch 3
- [x] Auto Loan, Mortgage, Loan and Paycheck Calculator page copy/examples checked against current source code and official source material.
- [x] Recomputed the four visible worked examples independently; all published rounded values matched the implemented calculation paths.
- [x] Paycheck Calculator's 2026 federal withholding schedules cross-checked against IRS Publication 15-T (2026); Social Security wage base/rate cross-checked against SSA. State/local withholding remains explicitly excluded and must not be presented as zero.
- [x] Refreshed the four page review dates and Paycheck tax-year source-review note to December 2, 2026.
- [ ] Live visual QA, latest-head CI and deployment remain separate release gates. No AdSense application or approval claim.


### 2026-12-02 — Phase 3 calculator audit batch 4
- [x] Debt Payoff, HELOC, Mortgage Refinance and Student Loan Payoff page copy and examples checked against implementation and authoritative source material.
- [x] Recomputed the four worked examples. Corrected a real Debt Payoff default-input mismatch (the two APRs were reversed relative to the documented example) and rechecked Snowball/Avalanche outputs after correction.
- [x] Verified HELOC fee timing and stress scenario, refinance break-even/full-term interest comparison, and Student Loan Payoff's simplified monthly-interest model and federal-plan exclusions.
- [x] Refreshed the four visible review dates to December 2, 2026.
- [ ] Latest-head Browser QA and Lighthouse Mobile/Desktop must pass after these changes; live visual QA and deployment remain separate gates.


### 2026-12-02 — Phase 3 calculator audit batch 5
- [x] Rent vs. Buy, Savings Goal and Net Worth pages checked against their current JavaScript implementations and visible assumptions.
- [x] Recomputed all three worked examples; outputs match page copy and limitations are stated.
- [x] Refreshed all three visible review dates to December 2, 2026.
- [ ] Latest-head Browser QA/Lighthouse and live visual QA remain release gates.
