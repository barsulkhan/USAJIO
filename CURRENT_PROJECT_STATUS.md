# USAJIO — বর্তমান কাজের অবস্থা ও পরবর্তী চ্যাট হ্যান্ডঅফ
সর্বশেষ আপডেট: 2026-12-02

## সর্বশেষ যাচাইকৃত হ্যান্ডঅফ — 2026-12-02

**Main baseline:** PR #105 ও #106 main-এর `64800992ff7f28d0ef037dbe89851abfb48c5623` থেকে তৈরি। কোনোটিই এখনও merge হয়নি; production deployment পরিবর্তন করা হয়নি।

### Open PRs and current gates

- **Finance Workspace PR #105:** https://github.com/barsulkhan/USAJIO/pull/105
  - Latest head: `0b18c7f1b8aefefa484036eefe01ce28908ae503`.
  - Browser QA #290 passed on the contrast-adjusted code head `502432b31fa1f2ebdf2d705588eb6c9f9abef268`; latest-head Browser QA #291 is still in progress after a docs-only handoff update.
  - Lighthouse Mobile/Desktop #257 (contrast-adjusted code head) and #258 (latest docs head) are still in progress.
  - GitHub reports mergeable. **Do not merge yet:** rendered visual review of the PR branch is not completed. The current GitHub integration exposes source, logs and Lighthouse results but no rendered PR preview/screenshot capture. No Pages deployment has been performed.
  - Fixes include the `renderChart()` resize callback, six-link visible site-information footer, and darker text/accent colors after Lighthouse Accessibility 94 indicated a contrast concern. Earlier Lighthouse on the pre-contrast head had Performance/Best Practices/SEO at 100 for the workspace route; Accessibility was 94.
- **Finance content / AdSense quality PR #106:** https://github.com/barsulkhan/USAJIO/pull/106
  - Latest head: `1d354a657defd97c1d5793715f7e0c2f7c2cfcb6`.
  - Browser QA #288 passed. Lighthouse Mobile/Desktop #255 are still in progress.
  - Content changes: Student Loan Guide now covers current IDR discharge tax treatment and the temporary 1-percentage-point federal autopay reduction; Retirement Calculator includes 2027 catch-up limits ($8,500 general age 50+, $11,750 eligible ages 60–63); homepage unsupported “Trusted” and “Reliable & Accurate” claims were replaced with factual wording.
  - The stale Student Loan Guide review-date test fixture was updated to December 2, 2026. Work log, page inventory, AdSense plan and current-status handoff were refreshed on the branch.
- **No merge, production deployment, AdSense submission or approval claim** for either PR.

### AdSense / content-quality progress

- Ten priority guide pages and six trust/policy pages have been source-structure reviewed. Sampled current official CFPB/FTC/Federal Student Aid/IRS destinations were opened; this is not a complete external-link crawl or live visual certification.
- Formula/copy cross-check completed for Credit Utilization, Credit Card Minimum Payment, Retirement Savings, Rent Affordability, Monthly Spending Planner, Monthly Budget Planner, Weekly Cash Flow Planner and Finance Dashboard. No formula mismatch found in that batch.
- Homepage unsupported trust/accuracy superlatives removed in PR #106.
- Owner-dependent items remain: custom-domain purchase/connection; real public contact channel; truthful maintainer/editor identity; final AdSense submission decision. Do not invent or change these.
- AdSense readiness is **not complete** and approval is not guaranteed.

### Exact next actions

1. Inspect PR #105 latest-head Browser QA #291 and Lighthouse #257/#258; fix any failures and inspect the contrast score changes.
2. Keep PR #105 unmerged until rendered visual review is genuinely available; automated QA/Lighthouse are not substitutes for that review.
3. Inspect PR #106 Lighthouse #255; Browser QA #288 already passed on the latest head. Fix any failure and rerun on newest head.
4. After required gates pass, review each PR diff separately. For any merge, verify GitHub Pages deployment and public route before claiming production status.
5. Continue remaining page-by-page content/source audits and complete AdSense preflight only after all phases and owner decisions are resolved.

## আজকের প্রধান কাজ — Paycheck Calculator MVP: MERGED
- PR #91: https://github.com/barsulkhan/USAJIO/pull/91
- Squash merge commit: `a6f4d29c06068ffc8de0746ec927320044502453`
- Tested PR head: `23ec7661442e1349a674dbdc47eed661ab5e1ec2`
- Added `paycheck-calculator.html`, homepage card, sitemap route, Lighthouse URL targets and browser tests.
- Implemented 2026 federal income-tax withholding using IRS Pub. 15-T Worksheet 1A; W-4 filing status, Step 2, Steps 3/4; salary/hourly and common pay frequencies; employee Social Security/Medicare/Additional Medicare; traditional 401(k), YTD wage fields and post-tax deductions.
- Browser QA #206 PASSED: https://github.com/barsulkhan/USAJIO/actions/runs/46177682116
  - 12 calculator known-answer/edge-case checks passed.
  - Privacy checks, responsive/keyboard checks, Finance Workspace checks passed.
  - 39 indexable HTML pages audited; axe WCAG 2.1 A/AA returned zero violations.
- Lighthouse #184 PASSED Desktop + Mobile: https://github.com/barsulkhan/USAJIO/actions/runs/46177682152
- `PROJECT_WORK_LOG.md` and Issue #85 updated with merge and QA evidence.
- IMPORTANT SCOPE LIMIT: this is Federal + employee FICA only. State/city/local income tax, state disability and paid-leave payroll programs are excluded. Do not call it a 50-state calculator or silently represent unsupported state taxes as zero.
- LIVE STATUS: main branch contains the page and sitemap route, but GitHub Pages deployment for this merge and the live URL were not independently verified in this session. Verify before claiming live.

## HELOC Calculator — MERGED
- PR #88: https://github.com/barsulkhan/USAJIO/pull/88
- Merge commit: `190e25bb852753193b5f71310e725ce5744663a1`
- Post-merge work-log contrast correction commit: `ab0d92693319c523ef4e04b690b82d3cd38e0c75`; later contrast fix commit `f53649104fb0b553f749b220b4d76449ecbe7f47`.
- Includes Payment Calculator and Borrowing Limit Estimate modes, draw-period scenarios, repayment amortization, payment shock, rate stress, fees and repayment schedule, educational guide, SEO metadata, homepage listing and sitemap route.
- Browser QA #197 PASSED: https://github.com/barsulkhan/USAJIO/actions/runs/46175458289
- Lighthouse #175 PASSED Desktop + Mobile: https://github.com/barsulkhan/USAJIO/actions/runs/46175458161
- Known limitations are documented in the page and work log: no future draws, live index forecast, contract-specific minimum-payment floor or balloon simulation; simplified draw scenario and fully amortizing repayment estimate.
- Live deployment was not independently confirmed in the earlier work session; verify only if needed.

## Paycheck research package — MERGED
- PR #90: https://github.com/barsulkhan/USAJIO/pull/90
- Merge commit: `ececd6a2ebdcd8b4c3b3ebed4efab193825a1969`
- Research docs on main: `PAYCHECK_RESEARCH.md`, `PAYCHECK_STATE_SOURCE_MATRIX_2026.md`, `PAYCHECK_KNOWN_ANSWER_FIXTURES.md`.
- 50 states + DC source matrix exists, but it is a research tracker, not proof that every jurisdiction is implementation-ready.
- Delaware current-year employee withholding tables and Kansas 2026 applicability remain unconfirmed. Do not enable until official agency confirmation and source-derived tests are complete.

## Other completed merged work
- PR #84: calculator/guide content, metadata and heading improvements.
- PR #86: Student Loan Guide content upgrade; deployment was recorded as successful in work log.
- PR #87: Finance Dashboard contrast/logo sizing and GitHub Actions runtime updates; merge commit `3238143347ad3c98c338702f0c02d8b4b0f13a58`; GitHub Pages deployment run `45391501208` completed successfully.
- PR #82: monthly spending planner.
- See `PROJECT_WORK_LOG.md` for detailed audit history and QA.

## Remaining work — prioritized

### A. Verify deployment (first next step)
- [ ] Check GitHub Pages deployment/workflow for Paycheck Calculator merge commit `a6f4d29c06068ffc8de0746ec927320044502453`.
- [ ] Open and verify `https://barsulkhan.github.io/USAJIO/paycheck-calculator.html` returns the expected page after deployment.
- [ ] If deployment failed, inspect Pages workflow and fix/re-run; do not claim the page is live until verified.
- [ ] Optionally verify HELOC live route similarly: `https://barsulkhan.github.io/USAJIO/heloc-calculator.html`.

### B. Paycheck calculator — state/local coverage
- [ ] Obtain authoritative current-year confirmation/publications for Delaware and Kansas.
- [ ] Continue source verification for remaining states and local jurisdictions, disability/paid-leave payroll programs.
- [ ] Extract each jurisdiction's official algorithm, effective dates, filing status/pay frequency and locality rules.
- [ ] Add independent known-answer and bracket-boundary regression tests.
- [ ] Add state/local calculations only when the relevant sources and tests are ready. Until then, keep exclusions visible.

### C. SEO / indexing / analytics — owner-dependent items
- [ ] Purchase and connect custom domain (owner action).
- [ ] After custom-domain connection, update sitemap URLs and submit sitemap in Google Search Console.
- [ ] After sitemap processing, request indexing for priority pages (manual owner action).
- [ ] Recheck previously unknown/not-indexed URLs only after a meaningful interval or new sitemap/indexing action; URL details are in Issue #85.
- [ ] Create a dedicated GA4 property for USAJIO, connect it and verify data collection. NEVER connect the existing infojano.com GA4 property.
- [ ] AdSense readiness review and eventual setup remain pending; actual USAJIO Page RPM is unknown until real AdSense revenue/pageview data exists.
- [ ] Establish a monthly SEO/analytics review.

### D. Existing QA/content follow-ups
- [ ] Review any remaining historic Lighthouse findings only when detailed reports are available; do not assume a prior score issue is fixed without evidence.
- [ ] Continue calculator functional/mobile edge-case tests and authoritative-source maintenance.
- [ ] Keep YMYL finance assumptions, update dates, disclaimers and primary sources accurate.

## Important research/business rules
- Estimated Page RPM is not actual USAJIO revenue. Keep Page RPM distinct from advertiser Google Ads CPC.
- No actual USAJIO GA4 audience mix or AdSense earnings are available in the recorded context.
- Avoid duplicate calculators/pages; audit current homepage and sitemap before proposing new content.
- Do not deploy/publish new unapproved work. Existing conditional authorization allowed merge/deployment after all required tests passed; the Paycheck PR was merged after QA passed, but its Pages deployment is still unverified.
- Maintain all completed and pending tasks in `PROJECT_WORK_LOG.md` and Issue #85.
- Respond to the owner in Bengali; clearly separate Done, Pending and Blocked.


## Latest verification attempt — 2026-11-29
- Rechecked the Paycheck Calculator merge commit `a6f4d29c06068ffc8de0746ec927320044502453` and confirmed its committed diff includes the calculator page, homepage listing and sitemap entry. Existing Browser QA #206 and Lighthouse #184 remain recorded as passed.
- GitHub Pages deployment status is still **unverified**. The available GitHub connection did not expose the Pages build/deployment endpoint or the repository Actions workflow-run listing needed to verify the deployed commit.
- Direct web fetches of the Paycheck Calculator and HELOC live URLs were inaccessible in this session. This does not prove deployment failure; live status remains unknown.
- No code, Pages configuration, or production deployment was changed. No unverified retry was triggered.
- The attempt and limitation are recorded in `PROJECT_WORK_LOG.md` (commit `8d6ff6c39f2341fdf54a81500762acf23814d4d7`) and Roadmap Issue #85 (comment ID 7244187313).
- Next step requiring a working GitHub Actions/Pages view: inspect `Actions → pages build and deployment`, verify the successful deployment commit, then load both live routes.


## AdSense readiness programme — started 2026-11-30
- Durable plan: [ADSENSE_READINESS_WORK_PLAN.md](https://github.com/barsulkhan/USAJIO/blob/main/ADSENSE_READINESS_WORK_PLAN.md).
- The owner's AdSense screenshots show a **Low value content** issue for **infojano.com**. This is not a rejection of USAJIO; use it as a prevention lesson only.
- USAJIO baseline: 2026-11-30 audit crawled 40/40 pages with HTTP 200 and indexable status; 38 URLs are listed in sitemap; Search Console sitemap “Couldn't fetch” discrepancy remains unresolved.
- USAJIO GA4: property `properties/566292218`, stream `16449000943`, Measurement ID `G-6ZY3F20JDH`. Owner-provided Realtime screenshot shows 2 active users, page titles/views and events. Continue to check for duplicate events and longer-term data.
- Main risks: guide and calculator page-by-page usefulness/originality/source depth not yet audited across all pages; contact channel needs an owner decision; privacy disclosures need a GA4/future ads accuracy check; sitemap/GSC discrepancy unresolved; current Lighthouse refresh blocked by insufficient credits.
- Next: create 40-page inventory; review trust pages; improve first 10 guides with original, sourced, useful content; audit calculators for methods/examples/limitations/tests; technical and AdSense preflight only afterward.
- No AdSense application or review request submitted. Do not submit until final checklist is complete and owner approves.


## AdSense readiness — Phase 0 inventory complete (2026-11-30)
- [x] Full inventory of all 40 repository HTML files completed: [USAJIO_PAGE_INVENTORY.md](https://github.com/barsulkhan/USAJIO/blob/main/USAJIO_PAGE_INVENTORY.md).
- [x] Classified the 40 files: 1 homepage, 9 guides, 23 calculators/planners/tools, 6 trust/policy pages, 1 Search Console verification file. The 39 public HTML files represent 38 canonical URLs because `index.html` canonicalizes to `/`.
- [x] Per-page inventory includes approximate visible main-content length, headings, source/internal link counts, review-date indicator and recommended priority. Word count is a triage signal, not an AdSense rule.
- [ ] Live behavior, calculator correctness and policy compliance are not certified by this static inventory.
- [ ] Next: Phase 1 trust-page review, starting Contact and Privacy, then Editorial Policy, About, Disclaimer and Terms.
- Roadmap: [ADSENSE_READINESS_WORK_PLAN.md](https://github.com/barsulkhan/USAJIO/blob/main/ADSENSE_READINESS_WORK_PLAN.md).


## AdSense readiness — Phase 1 progress (2026-11-30)
- [x] Contact page reviewed: public GitHub issue tracker is clearly described for non-sensitive reports; no dedicated email/form is claimed.
- [x] Privacy Policy corrected: it now discloses the GA4 tag actually present in site HTML (measurement ID `G-6ZY3F20JDH`) and links Google privacy/opt-out information. Previous text incorrectly said analytics was not run.
- [ ] Remaining trust pages: Editorial Policy, About, Financial Disclaimer, Terms.
- [ ] Owner decision: dedicated public contact email or functional form, if desired.
- [ ] Later technical/privacy check: verify GA4 firing/consent behavior; current source inspection confirms tag presence, not full legal compliance.
- Evidence: [Privacy Policy](https://github.com/barsulkhan/USAJIO/blob/main/privacy.html), [Work Plan](https://github.com/barsulkhan/USAJIO/blob/main/ADSENSE_READINESS_WORK_PLAN.md).


## AdSense readiness — Phase 1 trust-page source review batch 2 (2026-11-30)
- [x] Reviewed Editorial Policy, About, Financial Disclaimer and Terms from the main-branch source.
- [x] Standardized their review dates to 30 November 2026; clarified Editorial Policy's public GitHub Issues feedback route; added trust-policy cross-links in Terms.
- [x] Recorded the review in `ADSENSE_READINESS_WORK_PLAN.md` and `PROJECT_WORK_LOG.md`.
- [ ] Full-site footer/navigation audit, live deployment verification, GA4 consent/runtime checks and legal compliance review remain pending.
- [ ] Owner decisions remain pending for a dedicated support channel and maintainer/editor identity.
- Evidence: Editorial `ecef7b1f21a94821935243f28ff2f81dd51b8126`; About `ce1d7a9a87ee0265988fc7363b06b0cdb7f10c4b`; Disclaimer `f0f963eb287e79f7a5c164a46f3d885245bdb3a5`; Terms `b3f33208f35a383bed41b0677d5dc9062c6f3854`; plan `44da556d8daf066f4f2361904b79c31fa80f060c`.


## AdSense readiness — site-wide trust footer audit (2026-11-30)
- [x] Audited footer source across all 39 public HTML files.
- [x] Found inconsistent coverage: several pages already have all six trust links; multiple guides have only a brand link; Finance Dashboard has a custom footer without trust-policy links.
- [ ] Footer standardization and repeat audit remain pending; preserve dashboard controls and page-specific layout.
- No footer code changed in this audit batch; live deployment remains unverified.


## AdSense readiness — trust navigation source edits completed (2026-11-30)
- [x] Standardized six trust links on eight older guide pages, Monthly Spending Planner, Rent vs Buy and Finance Dashboard.
- [x] Added matching navigation blocks to About, Contact, Privacy, Editorial Policy, Financial Disclaimer and Terms.
- [x] Re-fetched all 17 changed files and verified the expected links/blocks.
- [ ] Browser/visual/accessibility regression and live deployment verification remain pending. No calculator logic or URLs were changed.
- Work plan: `f13454d6576009341ccf3d6d47fb42911fadedc1`; work log: `adb19648d6bacbb976adb1e41ac4534975f22f62`.


## Trust navigation regression QA — 2026-11-30
- [x] Added a persistent browser-QA assertion requiring all six trust links on every sitemap-eligible public HTML page.
- [x] Opened test-only PR #92: https://github.com/barsulkhan/USAJIO/pull/92.
- [x] Browser QA run #207 started: https://github.com/barsulkhan/USAJIO/actions/runs/46482990991.
- [ ] At last check, workflow was still installing Playwright; test step had not started. CI outcome pending. PR remains unmerged.


## Resume System — established 2026-11-30
- [x] Created RESUME_SYSTEM.md with a copy/paste restart instruction for a new ChatGPT chat.
- [x] Defined mandatory reading order: Resume System → Current Status → Work Log → AdSense Plan → Issue #85 → open PRs/Actions.
- [x] Defined pre-work verification, Done/In Progress/Pending/Blocked meanings, evidence logging, safety guardrails and session-end handoff requirements.
- [x] Updated the three existing project records to point to and enforce the protocol.
- Important limitation: this does not extend or bypass ChatGPT usage limits and cannot guarantee prior chat memory. It makes project progress recoverable from GitHub's durable records.
- Next: resume the open Browser QA regression PR #92 by checking Actions run #207; merge only if the required checks pass.


## Main work resumed — Browser QA diagnostic (2026-11-30)
- [x] Re-checked PR #92 and Actions history; confirmed run #207 failed in the Net Worth privacy regression check, not in Playwright installation.
- [x] Inspected run #209 logs and identified the false positive: the privacy instrumentation counted a GA4 `/g/collect` telemetry request as application data transfer. The captured request was Google Analytics page-view telemetry; no entered financial value was shown in that URL.
- [x] Refined test-only instrumentation in commit `fe480e31817db9dd4f894b3a6291dd4d16522bcc` to distinguish disclosed GA4 telemetry from application data transfer, retaining financial-value request checks.
- [ ] Latest Browser QA run #210 is still pending/in progress; no pass/fail result yet: https://github.com/barsulkhan/USAJIO/actions/runs/46484909274.
- [ ] PR #92 remains open and unmerged. Do not merge until required checks pass.
- Next action: inspect run #210 result/logs; fix any remaining test failures and update the work log/status again.


## Browser QA follow-up — 2026-11-30
- [x] Run #210 completed; the test step stopped at JavaScript parse time due to an incorrectly escaped regex in the GA4 telemetry filter. Playwright installation succeeded; browser assertions were not reached.
- [x] Fixed regex escaping in `tests/browser-qa.cjs` on PR #92 branch. Commit: `b5d64ed697249988613645a7d9d755777e157bda`.
- [ ] Await the new Actions run before assessing browser QA. PR #92 is still open/unmerged.


## Browser QA follow-up — run #211
- [x] Browser tests executed; Paycheck fixtures and 12-calculator known-answer checks passed.
- [x] Net Worth privacy test identified GA4 `POST /g/collect` being misclassified as an application data transfer. The listener now exempts that exact collection endpoint from method-only detection while continuing to scan every outgoing URL/body for private-value markers.
- [ ] Await new CI result for commit `79e2f09d75cc79cb1a4c9aaa5b1055fed1045446`. PR #92 remains open/unmerged; overall browser QA not yet passed.


## Latest work — Trust navigation PR #92 merged (2026-12-01)
- [x] Fixed the two navigation omissions found by browser audit: `credit-card-minimum-payment.html` and `terms.html`.
- [x] Browser QA run #213 PASSED: https://github.com/barsulkhan/USAJIO/actions/runs/46486219117. Site-wide six-link trust-navigation assertion and existing calculator/privacy checks passed.
- [x] PR #92 squash-merged: https://github.com/barsulkhan/USAJIO/pull/92. Merge commit: `1583917179fdf1dbb8b5f580c7ff7246ea813c76`.
- [x] Follow-up review removed duplicated future-AdSense disclosure from `privacy.html`; review date set to 1 December 2026. Commit: `74a15e37f3821bac12e372985ce83629ad881fca`.
- [ ] Lighthouse run #185 mobile and desktop still in progress at last check: https://github.com/barsulkhan/USAJIO/actions/runs/46486219277. Check final outcome before claiming performance status.
- [ ] Live GitHub Pages deployment remains unverified. GA4 runtime/consent behavior and legal compliance have not been certified.
- [ ] Owner decisions still needed for a dedicated support email/form and public maintainer/editor identity; do not invent either.


## GitHub Pages deployment — confirmed (2026-12-01)
- [x] Pages workflow run #206 completed successfully: https://github.com/barsulkhan/USAJIO/actions/runs/46486948247.
- [x] Deployment log reports successful deployment of Pages build version `998bc7073ed4225eb48d6e20c79565d543a10a28`, which is the current main commit containing PR #92 merge, Privacy Policy duplicate removal and project-record updates.
- [ ] Independent HTTP/browser inspection of the live URL was not available in this session; deployment workflow success is confirmed, but separate visual/live-content verification is not claimed.
- [ ] Lighthouse #185 desktop passed; mobile still in progress at last check.


## Lighthouse audit #185 — passed (2026-12-01)
- [x] Mobile and desktop jobs both passed: https://github.com/barsulkhan/USAJIO/actions/runs/46486219277.
- [x] Sampled desktop pages: Performance 100, Best Practices 100, SEO 100. Mobile: Performance 99–100, Best Practices 100, SEO 100.
- [ ] Finance Dashboard Accessibility score is 96 on both mobile and desktop; other sampled pages scored 100. Investigate detailed Lighthouse report artifacts before changing code.
- Note: these are CI lab results, not field Core Web Vitals or a substitute for manual screen-reader testing.


## 2026-12-01 — Next content/accessibility audit batch
- [x] Rechecked Lighthouse #185 job logs: Finance Dashboard Accessibility 96 on both mobile and desktop; all other sampled pages 100. Detailed failing audit IDs were not present in logs, and the connected GitHub interface could not read the Lighthouse ZIP artifact contents. No speculative code change.
- [x] Source-reviewed all nine guides. Eight review dates are 22 Nov 2026; Student Loan Guide is 24 Nov 2026. All contain topic-specific sections and official-source links.
- [x] Checked Cash-Flow Budget arithmetic: $1,800 biweekly annualized monthly average = $3,900; illustrative outflows = $3,740; remainder = $160.
- [x] Verified Student Loan Guide's core 2026 federal repayment-change statements against current Federal Student Aid guidance. SAVE ended in March 2026 under a court order; repayment eligibility depends on loan type/disbursement date, including the 1 July 2026 transition; RAP is available for eligible Direct Loans.
- [ ] Improve practical examples/checklists in the seven shorter guides: Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning.
- [ ] Complete line-by-line source/claim/link audit of all nine guides.
- [ ] Get detailed Lighthouse report audit IDs for Finance Dashboard before editing its accessibility markup/styles.
- [ ] No guide copy or dashboard code changed in this batch. No AdSense readiness/approval or legal compliance claim.


## 2026-12-01 — Seven Money Guides expanded
- [x] Added worked examples and relevant official-source links to Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics and Retirement Planning; review dates set to 1 Dec 2026.
- [x] Rechecked examples and source links in all seven pages. Auto-finance term comparison, monthly budget arithmetic, credit utilization and dispute timing, avalanche/snowball priorities, emergency reserve arithmetic, mortgage P&I estimate, and retirement compounding example are included with appropriate hypothetical/no-guarantee caveats.
- [x] Six trust-navigation links remain present on all seven pages.
- [ ] Run browser QA on updated content and complete line-by-line source/link review of all nine guides.
- [ ] Finance Dashboard Lighthouse Accessibility 96 still needs exact failed audit detail before any code change.
- [ ] This content improvement does not certify legal compliance or AdSense approval.


## Finance Dashboard accessibility contrast fix — 2026-12-01
- [x] Inspected desktop/mobile Lighthouse #185 JSON artifacts: one failed `color-contrast` audit with 13 affected text/control elements explains the Accessibility 96 score.
- [x] Updated affected muted text colors to `#59677a`; calculated ratios range 5.25:1–5.76:1 against the affected backgrounds.
- [x] Added an accessible name reference to the entry dialog (`aria-labelledby="dialog-title"`).
- [x] PR #93 adds Finance Dashboard axe/WCAG 2.1 A/AA coverage and checks input/button/dialog accessible names: https://github.com/barsulkhan/USAJIO/pull/93.
- [ ] Browser QA #215 and Pages deployment #228 still in progress at last check. PR #93 remains unmerged.


## 2026-12-01 — Dashboard contrast root cause and seven-guide expansion
- [x] Lighthouse mobile report JSON inspected. Finance Dashboard's Accessibility 96 was caused by 13 `color-contrast` failures; observed ratios ranged from 2.38:1 to 4.24:1 (below 4.5:1 for normal text). Main-branch CSS correction targets these elements.
- [x] PR #93 adds Finance Dashboard axe/WCAG and accessible-name regression checks. First CI attempt failed due to test code referencing a loop variable from inside browser context; corrected. Follow-up run #216 pending: https://github.com/barsulkhan/USAJIO/actions/runs/46489468423.
- [x] PR #94 opened to add worked examples and checklists to seven Money Guides: Auto Financing, Budgeting, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning. Examples are illustrative and assumptions are stated.
- [ ] Await PR #94 browser QA and review the rendered page content before merging.
- [ ] Await PR #93 browser QA before merging the accessibility regression coverage.
- No AdSense approval/readiness or legal compliance claim.


## 2026-12-01 — CI review-date assertion maintenance
- [x] Corrected stale browser QA expected review dates for the seven guides reviewed/expanded on 1 Dec 2026. Student Loan remains 24 Nov 2026; Cash-Flow Budget remains 22 Nov 2026.
- [ ] New PR #93 browser QA run #46490065001, PR #94 browser QA run #46490075337, and PR #94 Lighthouse run #46490075182 were still in progress. Do not merge until checks complete successfully.



## সর্বশেষ অবস্থা — 2026-12-01: PR #93/#94 MERGED; Pages deployment pending
### Done
- [x] তিনটি requested CI run-ই success:
  - PR #93 Browser QA #46490065001 — success.
  - PR #94 Browser QA #46490075337 — success.
  - PR #94 Lighthouse #46490075182 — mobile ও desktop উভয় job success.
- [x] PR #93 squash-merge: https://github.com/barsulkhan/USAJIO/pull/93 ; merge commit `898f62ed6f6b3a830dd6cf99a919ab001131116b`.
- [x] PR #94 squash-merge: https://github.com/barsulkhan/USAJIO/pull/94 ; merge commit/current main `63c051d4e2a74be47d9d45ad0c7ac4fcb4776ee8`.
- [x] Issue #85-এ CI/merge/deployment pending অবস্থা যোগ করা হয়েছে (সর্বশেষ comment link work log-এ থাকবে)।
### In Progress / Pending
- [ ] Latest main commit-এর GitHub Pages deployment run #46564188884 queued; completed success এবং deployed SHA মিলিয়ে দেখুন।
- [ ] Deployment successful হলে live site URL এবং Finance Dashboard/Money Guide changed pages HTTP/browser-এ verify করুন। Workflow success-কে visual QA হিসেবে উপস্থাপন করবেন না।
- [ ] নয়টি Money Guide-এর line-by-line factual/source/link review বাকি; সাতটি গাইডে নতুন examples/checklists থাকলেও QA pass AdSense approval বা legal review নয়।
### Next exact action
1. Actions run https://github.com/barsulkhan/USAJIO/actions/runs/46564188884-এর final result ও job log পরীক্ষা করুন।
2. Success হলে deployed build version/main SHA `63c051d4e2a74be47d9d45ad0c7ac4fcb4776ee8`-এর সঙ্গে মিলিয়ে live routes খুলে দেখুন।
3. Deployment verification-এর ফল এই status, work log, AdSense plan এবং Issue #85-এ নথিবদ্ধ করুন।
### Still open / not certified
- USAJIO AdSense readiness/approval, jurisdiction-specific legal compliance, GA4 runtime/consent behavior এবং সম্পূর্ণ live visual/accessibility certification—কোনোটিই এই merge/CI ফল থেকে অনুমান করা যাবে না।
- `USAJIO_new_chat_handoff.txt` repository root-এ পাওয়া যায়নি; `RESUME_SYSTEM.md`-এ থাকা handoff protocol অনুসরণ করা হয়েছে।



## GitHub Pages — deployment SUCCESS (2026-12-01)
- [x] Latest Pages run #46564257880 completed with conclusion `success`: https://github.com/barsulkhan/USAJIO/actions/runs/46564257880.
- [x] Deployed source SHA matches current main: `4530e58996eb93cd6fce883c55f8d2e27b7ac7fd`. This includes PR #93/#94 merges and all three project-document updates.
- [x] Deployment job's artifact registration and `Deploy to GitHub Pages` steps both completed successfully.
- [x] Confirmed homepage, Finance Dashboard and seven changed Money Guide files are present in main repository source.
- [ ] Independent public live-page HTTP/browser inspection is still unverified: the web reader could not access the GitHub Pages URLs. Workflow deployment success is confirmed, but do not claim visual/live content QA.
- Next: when a browser/live HTTP fetch is available, check homepage, Finance Dashboard and the seven updated guides; then continue the nine-guide line-by-line source/claim/link audit.



## সর্বশেষ কাজ — Money Guide content cleanup PR #95 (2026-12-01)
- [x] পাঁচটি Guide-এ একই হিসাব পুনরাবৃত্তি করা worked-example section একত্র করা হয়েছে: Auto Financing, Credit Score, Emergency Fund, Mortgage Basics, Retirement Planning.
- [x] Auto-loan, mortgage P&I এবং retirement compounding-এর হিসাব পুনরায় গণনা করে প্রকাশিত rounded values মিলিয়ে দেখা হয়েছে।
- [x] Emergency Fund Guide-এর একই CFPB URL-কে দুইটি আলাদা source হিসেবে দেখানোর duplicate link সরানো হয়েছে।
- [x] PR #95 খোলা: https://github.com/barsulkhan/USAJIO/pull/95.
- [ ] Browser QA #221 in progress; Lighthouse #188 queued. সফল না হওয়া পর্যন্ত merge নয়।
- [x] সর্বশেষ পূর্ববর্তী main SHA `7f6c7c47136e934f722e24c6a71f94d9b644097b`-এর Pages deployment #46564802818 success.
- [ ] PR #95 merge হলে নতুন Pages deployment এবং live content verification আবার করতে হবে।


### PR #95 scope update — 2026-12-01
- [x] Extended the same deduplication pass to Debt Payoff Guide: retained the original avalanche/snowball worked comparison and removed a second example that repeated the same concept with different balances.
- [x] PR #95 now covers six guides total (Auto Financing, Credit Score, Debt Payoff, Emergency Fund, Mortgage Basics, Retirement Planning), across six changed HTML files. Latest PR head: `58e82c1d92d6ae0524550d34b45ba38acd3d9e9a`.
- [ ] Latest-head Browser QA #46565046868 and Lighthouse #46565046815 are in progress; only these latest-head results should be used for merge approval.


## Money Guide editorial cleanup — merged (2026-12-01)
- [x] PR #95 merged: https://github.com/barsulkhan/USAJIO/pull/95
- [x] Browser QA passed: https://github.com/barsulkhan/USAJIO/actions/runs/46565046868
- [x] Lighthouse mobile + desktop passed: https://github.com/barsulkhan/USAJIO/actions/runs/46565046815
- [x] Merge commit: `214fbcdebae6e5400166d4bfbf3a1a6ca9b7f334`.
- [ ] Latest Pages run #46568776639 is queued for this exact main commit. Previous main deployment #46565116019 succeeded for SHA `c950b74e49f73f7e0f1378a5c8c22f41847ebbd4`, before PR #95. Verify the newer run before claiming this revision is deployed.


## 2026-12-02 — latest calculator audit handoff
- PR #105 Finance Workspace: latest-head Browser QA, Lighthouse Mobile and Lighthouse Desktop passed on `0b18c7f1b8aefefa484036eefe01ce28908ae503`. Still do not merge until a genuine rendered visual review is completed; current GitHub connector cannot provide a PR preview screenshot.
- PR #106 content/quality: Browser QA passed on the prior latest head `a2f40b6a505b7a4bb185fdc8782607ce75b5122c`; Lighthouse Mobile/Desktop were in progress at last check. A new Phase 3 audit batch now refreshes Auto Loan, Mortgage, Loan and Paycheck Calculator review dates and project documentation; new latest-head CI must pass after these commits.
- Audited and independently recomputed all four worked examples; formulas and visible limitations matched the implementation. Paycheck 2026 schedules matched IRS Publication 15-T and FICA parameters matched SSA.
- Next: verify latest PR #106 CI, continue remaining unaudited calculator pages, and keep both PRs unmerged until their required release gates pass. No live deployment or AdSense submission is claimed.


## 2026-12-02 — additional calculator audit and correction
- Completed another Phase 3 batch on PR #106: Debt Payoff, HELOC, Mortgage Refinance and Student Loan Payoff.
- Found and corrected a Debt Payoff default APR mismatch: the $2,500 debt is now 12% and the $5,000 debt 24%, aligning the default form with the worked example. Snowball/Avalanche example now reproduces 38 months/$2,886.21 and 37 months/$2,548.22 respectively.
- HELOC, refinance and student-loan examples independently recomputed and matched page copy. Four review dates refreshed to December 2, 2026.
- These edits trigger new latest-head QA/Lighthouse runs; do not use prior-head passes as release evidence. Keep PRs unmerged until gates pass.


## 2026-12-02 — remaining calculator content audit
- Completed Phase 3 audit batch 5 on PR #106: Rent vs. Buy, Savings Goal and Net Worth. Independently recomputed the published examples; all matched implementation and copy.
- Refreshed the three visible review dates to December 2, 2026. All calculator pages in the current inventory have now received a source/code audit pass across the documented batches; this is not live visual certification.
- The Debt Payoff sample-input mismatch correction and batches 3–5 require latest-head Browser QA and Lighthouse Mobile/Desktop before merge.


## 2026-12-03 — Verified repository state and Cashflow Collision Radar kickoff

- Current verified `main` HEAD: `4199f9210a7b7b8ad6ec8eba1f1db87a5ba512ab`.
- PR #105 Personal Finance Workspace: merged; Workspace implementation is on main.
- PR #106 finance content refresh: merged.
- PR #107 Public Guidance foundation: open Draft, not merged. Latest observed PR head before its current CSS fix: `f196c7f942b20a1863add618e96bbd4d30973751`. Browser QA failed because the author CSS `.guidance-card{display:flex}` overrode the browser's default hidden-attribute display behavior. Added explicit `[hidden]` CSS on the PR branch at `7389aa344bb8a77f66ef3f59164fd3894fdfebc7`; fresh exact-head checks are pending.
- PR #80 is an older open Workspace branch; PR #105 is the merged source of truth. Do not merge PR #80 over the current Workspace.
- New Radar branch: `feat/cashflow-collision-radar-2026-12-03`.
- New Draft PR #108: https://github.com/barsulkhan/USAJIO/pull/108.
- Added source-level audit, competitor research (Quicken Simplifi, Monarch Money, YNAB), MVP design and a deterministic daily engine with unit tests.
- Local Node.js v22 unit tests passed after correcting the first CI-discovered syntax issue and the leap-year test horizon.
- PR #108 Browser QA and Performance Audit must still pass on the exact final head. No Workspace UI/schema integration, merge or deployment is claimed.
- Preserve every existing calculator, Weekly Cash Flow Planner, Private Finance Workspace and roadmap commitment. Public Guidance remains an optional supporting evidence layer.

- **Workspace integration added (2026-12-03):** Finance Workspace now has a Cashflow Radar view, scheduled-event add/edit/delete, explicit opening-balance/start-date/reserve assumptions, a 30-day daily table, reserve-pressure windows, exact recovery dates and adjustable-expense what-if comparison.
- Radar schedules and configuration are optional fields in the existing decrypted state and are encrypted on save in the existing AES-GCM IndexedDB vault. Legacy state is normalized with empty schedule/default Radar config; restore path normalizes older encrypted backups and re-saves using the same vault key. Historical transactions are not imported as future schedules.
- Added Browser QA coverage for 30-day output, collision/recovery dates, editable schedules, scenario delta, ciphertext-only storage, lock/unlock persistence and 375px layout. Latest exact-head Browser QA and Lighthouse checks are pending; do not claim the UI slice passed until checks complete.


## 2026-12-03 — remaining work inventory and latest QA corrections

- Read the original start-here handoff (from PR #107 branch), current project status, work log, page inventory, Workspace roadmap, master project plan, Android/TalkBack manual checklist, research/QA log, AdSense readiness work plan, Search Console/indexing tracker, Radar design/audit/competitor research and open roadmap issue #85.
- Added `docs/REMAINING_WORK_FIELD_READINESS_2026-12-03.md` with the ordered release gates for PR #108 Radar and PR #107 Public Guidance, broader Workspace roadmap, accessibility, privacy, GA4, Search Console, owner-dependent tasks and AdSense readiness.
- Radar QA on head `d07dc77...` had passed all prior calculator, weekly planner, existing Workspace, privacy, responsive and keyboard checks, then failed at the immediate edit assertion. The assertion raced the asynchronous encrypted save; changed to wait for the edited item to appear on head `720ed215...`. Exact-head rerun #47030167750 must be inspected before claiming pass.
- PR #107 axe on head `a6022bc...` found three muted text nodes at 4.49:1. Darkened muted text tokens to `#58677b` on head `e86fefb...`; exact-head Browser QA #47030201457 and Lighthouse #47030201447 must confirm the result.
- Fixed malformed CSV export newline and pre-Radar encrypted backup normalization in earlier commits. Workspace/engine JavaScript source compilation passed in the working session.
- Both PRs remain Draft/unmerged. Exact-head Lighthouse Mobile/Desktop and Browser QA were in progress at last check. No production readiness, merge or deployment is claimed.
- Retain all existing calculators, Weekly Cash Flow Planner, Finance Workspace and all roadmap commitments. Public Guidance remains a supplemental layer only.
- Physical Android/TalkBack QA, manual live-route review, final diff/security review, GA4 runtime/consent verification, Search Console sitemap/indexing reconciliation, owner support/contact decisions and final AdSense preflight remain open. Domain purchase and paid services require explicit owner approval.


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
