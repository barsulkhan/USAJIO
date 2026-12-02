# USAJIO — 40-File Page Inventory & Phase 0 Audit

Audit date: 2026-11-30
Repository: https://github.com/barsulkhan/USAJIO
Live site: https://barsulkhan.github.io/USAJIO/
Source: Current `main` branch HTML files inspected directly. Visible main-content word counts are approximate and used only as review signals, never as an AdSense word-count threshold.

## Scope and count reconciliation

- Total HTML files in repository: **40**.
- Public canonical content pages: **38**.
- `index.html`: duplicate homepage entry canonicalized to `/`; not a separate public content page.
- `google4a4795e5c7c03eae.html`: Google Search Console ownership verification file; not a content page.
- This explains the repository count of 40 versus the sitemap's recorded 38 canonical URLs. Search Console's previous sitemap “Couldn't fetch” status is a separate unresolved issue and still needs direct GSC verification.

## Summary

| Group | Count | Initial inventory finding |
|---|---:|---|
| Homepage | 1 | Retain; improve clarity only where supported |
| Guides / educational articles | 9 | Review depth, unique value, examples and official sourcing |
| Calculators / interactive tools | 23 | Review explanations, formulas, assumptions, limitations and edge cases |
| Trust / policy pages | 6 | Review operational accuracy and discoverability |
| Duplicate homepage HTML | 1 | Keep canonical behavior; no separate content work |
| Search Console verification | 1 | Keep intact; exclude from content/AdSense assessment |
| **Total HTML files** | **40** | **39 public HTML files (38 canonical URLs because index.html canonicalizes to /) + 1 verification file** |

## Page-by-page inventory

Status key:
- **KEEP / verify**: current structure looks serviceable from this static inspection; still include in final QA.
- **IMPROVE — High**: clear content/usefulness/source/contact issue to address early.
- **IMPROVE — Medium**: improve explanatory depth or review completeness after high-priority pages.
- **TECHNICAL**: do not treat as a public content page.

| File | Type | Approx. main words | Sources / internal links | Inventory finding and next action | Initial priority |
|---|---|---:|---:|---|---|
| `index.html` | Homepage | 770 | 3 / 42 | Strong tool discovery and internal linking; review homepage claims, category clarity and paths to trust pages | Medium |
| `about.html` | Trust | 410 | 0 / 3 | Explains approach, calculator process, limitations and corrections; check factual claims and whether review process is actually followed | Medium |
| `contact.html` | Trust | 203 | 1 / 3 | No mailto address or on-page form detected; describes reporting problems through available channels. Decide on sustainable, real contact route | High |
| `privacy.html` | Trust | 344 | 1 / 1 | Has analytics/advertising section and review date; verify exact GA4 behavior, retention/consent statements and update if AdSense is ever installed | High |
| `terms.html` | Trust | 190 | 0 / 1 | Covers estimates, educational use and third-party sites; check completeness and consistency with current tools | Medium |
| `disclaimer.html` | Trust | 510 | 0 / 3 | Covers estimates, professional advice, external sources and advertising independence; verify all statements match current site | Medium |
| `editorial.html` | Trust | 427 | 0 / 1 | Explains research, source selection, calculator standards and corrections; verify the described review process is implemented and evidenced | High |
| `auto-financing-guide.html` | Guide | 593 | 2 / 3 | Short; includes official sources section. Expand practical offer-comparison example and contract/fee checklist with sourced details | High |
| `budgeting-guide.html` | Guide | 648 | 2 / 3 | Short; has actionable steps and sources. Add worked monthly budget example and irregular-income/expense guidance | High |
| `cash-flow-budget-guide.html` | Guide | 1,010 | 7 / 11 | Stronger depth, worked example and source/internal links; verify example arithmetic and current source links | Low |
| `credit-score-guide.html` | Guide | 307 | 4 / 2 | Short; sourced and reviewed. Add practical report-review example, dispute steps and clear score-model caveats | High |
| `debt-payoff-guide.html` | Guide | 339 | 2 / 4 | Short; covers repayment methods and required payments. Add worked snowball/avalanche comparison and interest-cost trade-offs | High |
| `emergency-fund-guide.html` | Guide | 286 | 1 / 3 | Short; actionable steps but limited sources. Add realistic target examples and evidence-based guidance for variable income | High |
| `mortgage-basics-guide.html` | Guide | 630 | 2 / 3 | Short; covers principal, down payment and other costs. Add a worked monthly-cost example and APR/closing-cost comparison | High |
| `retirement-planning-guide.html` | Guide | 642 | 2 / 3 | Short; reviewed and sourced. Add contribution/match example, risk/time-horizon caveats and current official references | High |
| `student-loan-guide.html` | Guide | 1,086 | 9 / 3 | Detailed guide with FAQ and official sources; high-priority factual check because it discusses 2026 federal repayment changes | High fact-check |
| `auto-loan-calculator.html` | Calculator | 524 | 4 / 13 | Explains estimate and financing considerations; test total cost, fees, taxes and extra-payment assumptions | Medium |
| `cash-flow-planner.html` | Interactive planner | 390 | 3 / 14 | Functional form present; review forecast assumptions, empty/error states and data handling/privacy explanation | Medium |
| `compound-interest.html` | Calculator | 176 | 3 / 14 | Very short explanation; add formula, compounding frequency, contribution timing, worked example and assumptions | High |
| `credit-card-minimum-payment.html` | Calculator | 287 | 3 / 4 | Explain issuer-specific minimum-payment rules and that estimate is not a card issuer quote; test fee/interest edge cases | Medium |
| `credit-card-payoff.html` | Calculator | 163 | 3 / 11 | Very short explanation; add payoff method, payment timing, interest assumptions and a worked comparison | High |
| `credit-utilization.html` | Calculator | 275 | 3 / 12 | Explain per-card vs aggregate utilization, reporting timing and score-model caveats | Medium |
| `debt-payoff.html` | Calculator | 471 | 3 / 14 | Explains snowball vs avalanche; verify interest accrual, minimum payments and rounding with known-answer tests | Medium |
| `debt-to-income.html` | Calculator | 197 | 3 / 12 | Very short explanation; define gross monthly income, included debts and lender-specific thresholds | High |
| `emergency-fund.html` | Calculator | 194 | 3 / 14 | Very short explanation; explain target-month choice, essential-expense inputs and variable-income scenarios | High |
| `finance-dashboard.html` | Interactive tool | 350 | 3 / 7 | Review local data persistence, export/privacy behavior, accessibility and whether all modules work on mobile | Medium |
| `heloc-calculator.html` | Calculator | 1,380 | 8 / 14 | Detailed page with risks, comparisons, FAQs and sources; fact-check tax and lender-specific language; test payment/borrowing scenarios | Medium fact-check |
| `loan-calculator.html` | Calculator | 505 | 3 / 14 | Has amortization and scenario comparison reports; verify formulas, schedules, total interest and downloadable/report behavior | Medium |
| `monthly-budget.html` | Planner | 327 | 3 / 16 | Review explanation of budget categories, rollover/zero/negative cases and saving/export behavior | Medium |
| `monthly-spending-planner.html` | Planner | 308 | 3 / 6 | Review transaction persistence, month navigation, privacy and planned-vs-actual calculations | Medium |
| `mortgage-calculator.html` | Calculator | 532 | 4 / 15 | Has explanatory sections and FAQs heading; verify taxes, insurance, PMI, HOA, payment frequency and assumptions | Medium |
| `mortgage-refinance-calculator.html` | Calculator | 672 | 6 / 13 | Includes break-even/trade-off explanation and FAQ; validate closing costs, remaining term and refinance comparison assumptions | Medium |
| `net-worth-calculator.html` | Calculator | 222 | 3 / 13 | Short explanation; clarify asset/debt categories, valuation date and that home/retirement values are estimates | High |
| `paycheck-calculator.html` | Calculator | 708 | 6 / 12 | Federal withholding + employee FICA only; maintain explicit state/local exclusions and verify current IRS/SSA references and 2026 scope | High fact-check |
| `rent-affordability.html` | Calculator | 239 | 3 / 12 | Short explanation; clarify income basis, utilities/debt/insurance assumptions and that landlord approval varies | Medium |
| `rent-vs-buy.html` | Calculator | 343 | 3 / 5 | Covers core assumptions and exclusions; expand maintenance, taxes, transaction costs and time-horizon example | Medium |
| `retirement-calculator.html` | Calculator | 296 | 0 / 8 | No external source links detected in page; add authoritative assumptions/sources and explain inflation, returns and uncertainty | High |
| `savings-goal.html` | Calculator | 540 | 3 / 16 | Has explanatory sections and FAQs heading; verify deposit timing, interest assumptions and goal-date calculations | Medium |
| `student-loan-payoff.html` | Calculator | 467 | 1 / 9 | Explain federal vs private loan limitations, payment allocation and interest assumptions; align language with current student-loan guide | Medium fact-check |
| `google4a4795e5c7c03eae.html` | Verification | 2 | 0 / 0 | Google Search Console ownership verification token; preserve exactly, exclude from content work | Technical |

**Count note:** The table lists `index.html` once as the homepage file. The 40-file count consists of 39 public HTML files plus the verification file. Because `index.html` canonicalizes to `/`, those 39 public files represent 38 canonical public URLs.

## Phase 0 completion checklist

- [x] Read the current plan, work log and project handoff before starting.
- [x] Enumerate all 40 HTML files from the current main-branch Git tree.
- [x] Inspect title, description, H1/H2 structure, approximate visible main-content length, source-link count, internal-link count and review-date indicators.
- [x] Separate 38 public pages from the Search Console verification file and duplicate homepage route.
- [x] Assign an initial keep/improve/technical action and priority to every page.
- [ ] Verify actual live behavior of every public page (not inferred from repository source).
- [ ] Inspect source claims and calculation logic in detail; static inventory is not a correctness certification.
- [ ] Record a final per-page decision after Phase 1–3 content and functional reviews.

## Important interpretation

- Word counts are triage signals only. Google does not publish a minimum word count for AdSense approval.
- A page with a low external-link count is not automatically poor; only add citations where factual claims need authoritative support.
- A review-date string is not proof a page has been reviewed recently. The date must be truthful and supported by a substantive check.
- No page is marked “AdSense approved” or “guaranteed ready” by this inventory.
- The “Low value content” notice in the supplied screenshots belongs to infojano.com, not USAJIO.

## Next action

Begin Phase 1 by reviewing the six trust/policy pages in this order: Contact, Privacy, Editorial Policy, About, Disclaimer, Terms. Do not invent contact details, author credentials or editorial processes.


## Fresh visible-content recount — 2026-12-01

This recount was run against all 40 HTML files on the current `main` branch on 1 December 2026, plus the HELOC review-branch update now proposed in PR #102. Counts exclude navigation, headers, footers, scripts and styles; they include visible calculator labels, instructions, methodology and disclaimers. Counts are approximate visible text extracted from each page's `<main>` element after removing scripts, styles, navigation, header and footer. Form labels, button text, disclaimers and tool instructions remain included. The Search Console verification file has no `<main>` and is listed separately. These are triage figures, not AdSense minimums or targets. Interactive tools should be assessed on the usefulness of the working tool plus its explanation, not by article word count alone.

| File | Approx. main words | Type | Editorial signal / next action |
|---|---:|---|---|
| `index.html` | 719 | Homepage | Retain; review claims and user paths |
| `about.html` | 415 | Trust | Verify process statements and maintainers |
| `contact.html` | 207 | Trust | Owner decision still needed for sustainable contact route |
| `privacy.html` | 435 | Trust | Verify GA4 and future advertising/consent disclosures against runtime |
| `terms.html` | 237 | Trust | Review completeness and consistency |
| `disclaimer.html` | 515 | Trust | Recheck scope and all product disclaimers |
| `editorial.html` | 446 | Trust | Ensure stated review process is actually followed |
| `auto-financing-guide.html` | 443 | Guide | Add deeper offer-comparison/contract scenarios only where they add distinct value |
| `budgeting-guide.html` | 561 | Guide | Add irregular-income and plan-vs-actual case if not duplicative |
| `cash-flow-budget-guide.html` | 1009 | Guide | Stronger depth; fact-check every example and source |
| `credit-score-guide.html` | 632 | Guide | Verify model caveats, report review and dispute steps |
| `debt-payoff-guide.html` | 727 | Guide | Check payoff comparison and hardship guidance |
| `emergency-fund-guide.html` | 722 | Guide | PR #97 merged and deployed; added variable-income, transfer-safety and insured-account guidance |
| `mortgage-basics-guide.html` | 476 | Guide | Check complete housing-cost and Loan Estimate comparison examples |
| `retirement-planning-guide.html` | 485 | Guide | Verify assumptions, risk, fees, inflation and current IRS limits |
| `student-loan-guide.html` | 1279 | Guide | Updated with current RAP/Tiered Standard, July 2026 disbursement and SAVE transition details from Federal Student Aid |
| `auto-loan-calculator.html` | 786 | Calculator | Explain amount financed, APR, term and cost assumptions |
| `cash-flow-planner.html` | 796 | Planner | Expanded with timing example, safety-buffer interpretation and forecast limitations |
| `compound-interest.html` | 463 | Calculator | Expanded with frequency/contribution timing, example and SEC sources in this branch |
| `credit-card-minimum-payment.html` | 639 | Calculator | Explain issuer-specific minimum formulas and interest/fee limits |
| `credit-card-payoff.html` | 464 | Calculator | Expanded with worked payoff, daily-interest caveat and CFPB sources in this branch |
| `credit-utilization.html` | 595 | Calculator | Explain per-card vs aggregate use, reporting timing and score-model caveats |
| `debt-payoff.html` | 796 | Calculator | Check amortization, extra-payment and multiple-debt assumptions |
| `debt-to-income.html` | 511 | Calculator | Expanded with worked DTI example and CFPB source in this branch |
| `emergency-fund.html` | 544 | Calculator | Expanded with target/timeline example, savings safety and CFPB/FDIC/NCUA sources in this branch |
| `finance-dashboard.html` | 749 | Interactive tool | Expanded metric definitions, example calculations, local storage and backup/privacy explanation |
| `heloc-calculator.html` | 1673 | Calculator + guide | Detailed; recheck assumptions, limitations and source freshness |
| `loan-calculator.html` | 793 | Calculator | Verify amortization, schedules and comparison logic |
| `monthly-budget.html` | 733 | Planner | Expanded budget example, 50/30/20 allocation caveats and month-end review |
| `monthly-spending-planner.html` | 867 | Planner | Explain transaction history, month changes, privacy and CSV behavior |
| `mortgage-calculator.html` | 825 | Calculator | Explain taxes, insurance, PMI, HOA and payment assumptions |
| `mortgage-refinance-calculator.html` | 1041 | Calculator | Validate break-even, closing costs and remaining-term comparisons |
| `net-worth-calculator.html` | 536 | Calculator | Expanded with asset/liability example, double-counting guidance and SEC/FDIC sources in this branch |
| `paycheck-calculator.html` | 1089 | Calculator | Keep Federal + employee FICA-only coverage explicit; state/local taxes excluded |
| `rent-affordability.html` | 578 | Calculator | Explain gross/net income, recurring housing costs and lender/landlord differences |
| `rent-vs-buy.html` | 744 | Calculator | Expanded seven-year worked scenario, break-even meaning and omitted costs |
| `retirement-calculator.html` | 731 | Calculator | Add verified source/methodology and explain inflation, risk and employer match |
| `savings-goal.html` | 826 | Calculator | Verify deposit timing, interest assumptions and goal-date calculation |
| `student-loan-payoff.html` | 760 | Calculator | Align federal/private limitations and interest assumptions with the guide |
| `google4a4795e5c7c03eae.html` | 3 | Verification | Preserve exact verification token; exclude from content assessment |

* Counts in the fresh table are measured on `main`, except the HELOC count, which is measured on the PR #102 review branch.

### Recount summary and prioritization

- 40 HTML files total: 39 public HTML files plus one Search Console verification file. Of the public files, `index.html` canonicalizes to the root, leaving 38 canonical public URLs.
- Public page groups remain: 1 homepage, 9 guides, 23 calculators/planners/tools and 6 trust/policy pages.
- After the current branch's expansions, the remaining pages under approximately 300 extracted main words include `contact.html` (207) and `terms.html` (237). These are trust pages, so do not inflate them with article copy; review whether their disclosures, navigation and contact route are complete. Other remaining tool pages should be prioritized by missing functionality explanation and usefulness, not just count.
- The 22-page expansion across PRs #99–#101 is merged to `main`. PR #102 adds a checked worked HELOC example, fee-timing assumptions and a corrected link to the September 2026 CFPB booklet. All 23 calculator/planner/tool pages now have page-specific methodology or worked-example content; the HELOC page is approximately 1,673 visible main words after its accuracy/source review. The Student Loan Guide is approximately 1,279 words after its current 2026 policy refresh. All figures in the table reflect the current `main` content except the HELOC count, which is measured on the PR #102 review branch.
- Next content batch after PR #102: conduct a page-by-page accuracy/source/internal-link review of all nine guides and six trust/policy pages. Do not pad pages simply because they are shorter; add material only where a reader-facing gap is found.
- For each tool page, add only the most useful missing elements: plain-language input definitions, calculation method, worked example checked against the actual JavaScript, interpretation, edge cases/limitations, authoritative sources where claims need support, and contextual internal links.
- Trust pages are not to be inflated to arbitrary article lengths. Their job is accurate disclosure, contactability, transparency and navigation.
- Guides should be evaluated for topic completeness and distinctiveness, not forced to a fixed word count. Where a guide already answers its reader's question comprehensively, preserve it rather than padding.

### AdSense / Google quality research applied

- Google's AdSense Help says sites need unique, relevant content and a good user experience; it identifies insufficient content and content-quality issues separately. It does not publish a universal minimum word count for approval: https://support.google.com/adsense/answer/7299563
- Google's approval troubleshooting guidance describes insufficient content as too little text or incomplete pages and content-quality issues as not enough original, rich content that gives users a reason to visit: https://support.google.com/adsense/answer/81904
- Google Search Central explicitly says there is no preferred word count. Its self-assessment emphasizes original analysis, completeness, substantial value, trust, accuracy and people-first purpose: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- Finance pages are YMYL topics, so source quality, accuracy, scope, clear limitations and trustworthy presentation matter particularly. Do not fabricate author credentials or claim professional review.
- No word-count threshold, number of articles or content change guarantees AdSense approval. The site should not be submitted until the complete readiness preflight is done and the owner approves.


### Second calculator/tool expansion — 2026-12-01 (PR #99, merged)

- Added a source-backed worked example and explanation to Credit Utilization (16.7% total example; $800 paydown to a 10% scenario), including per-card vs aggregate and reporting-time caveats.
- Added a minimum-payment scenario to Credit Card Minimum Payment ($5,000 at 24% APR with 3%/25-dollar-floor assumptions: 224 months, $8,414.02 modeled interest), with issuer variation explained from CFPB's 2025 market report.
- Added Retirement Calculator example ($25,000 current + $500/month for 25 years at hypothetical 6%: ~$445,441 nominal; ~$212,745 in today's dollars at 3% inflation), clarified the simplified match input and added current 2026/2027 IRS contribution-limit references.
- Added Rent Affordability example comparing the selected 30% gross-income guideline with cash-flow capacity; explained extra move-in/lease costs and why percentages are not universal standards.
- Added Monthly Spending Planner workflow, a worked explanation of budget remaining vs net cash flow, local-storage/privacy/back-up behavior and month-end checklist. Checked the copy against the actual localStorage, CSV and JSON import/export code.
- Updated the counts above for all five pages. These figures are measured on this branch, not main, until merge.
- Remaining work order: Rent vs Buy, Finance Dashboard, Monthly Budget, Cash-Flow Planner; then remaining page-specific source, trust and accuracy review.


### PR #100 content expansion — 2026-12-01 (merged)

- Added a checked seven-year Rent vs Buy example from the tool's default assumptions: approximately $203,969 renter cost versus $173,783 buyer net cost, $119,817 estimated sale proceeds, and modeled break-even in year five. Caveats include opportunity cost, taxes, inflation, omitted expenses and the simplified PMI estimate.
- Added Finance Dashboard metric definitions and examples ($1,300 monthly cash flow; $14,600 net worth), clarified category/expense reconciliation and documented localStorage, non-encryption, backup and restore limitations.
- Added Monthly Budget example ($3,500 take-home, $2,350 expenses, $500 savings/debt, $650 remainder) and editable 50/30/20 grouping explanation.
- Added Cash-Flow Planner timing example showing a $130 interim balance below a $250 buffer before a paycheck arrives, plus recurring-date rules and forecast limitations.
- Current review-branch counts: Rent vs Buy 744; Finance Dashboard 749; Monthly Budget 733; Cash-Flow Planner 796 approximate visible main words.
- PR #100 merged as `5d0d6380e42ef80a82fbe8454720af91a2db0b67`; Browser QA, Lighthouse Mobile/Desktop and GitHub Pages deployment passed.


### PR #101 — eight further calculator/tool pages (2026-12-01, merged)

- Loan Calculator 793 words; Debt Payoff 796; Student Loan Payoff 760; Auto Loan Calculator 786; Mortgage Calculator 825; Savings Goal 826; Mortgage Refinance 1,041; Paycheck Calculator 1,089 (approximate visible main-content counts).
- Added formula-matched worked examples and tool-specific limitations. Sources include CFPB, Federal Student Aid, IRS and SSA.
- PR #101 merged as `93fff80a19b10605e335735aa2a237b389e520b6`; latest-head Browser QA and Lighthouse Mobile/Desktop passed, and GitHub Pages deployment succeeded.
- After PR #101, 22 of the 23 calculator/planner/tool pages had substantive expansion. PR #102 now adds a worked HELOC scenario and fee-timing/source updates; all 23 tools are covered.


### Federal Student Aid rule refresh — Student Loan Guide

- Updated `student-loan-guide.html` to clarify the current 2026 distinction between pre-July 1 and on/after-July 1 disbursements: Standard/Graduated/Extended vs Tiered Standard fixed plans; IBR/ICR/PAYE eligibility by loan type; RAP availability and Parent PLUS exclusions; ICR/PAYE sunset by July 1, 2028; and SAVE transition notices/deadlines.
- Added the October 2026 Federal Student Aid SAVE borrower FAQs and current IDR FAQs as primary sources.
- Updated the review date to December 1, 2026. Approximate visible main content is now 1,279 words.
- This is a high-change policy area; recheck official FSA guidance before any future annual review or before giving borrower-specific eligibility information.


### Retirement Planning Guide — 2027 IRS limit refresh

- Updated the US 401(k) limit note: $24,500 for 2026 and $25,500 for 2027, with catch-up/plan-specific caveats and a direct IRS announcement link.
- Current visible main-content count: approximately 485 words.


### PR #102 — HELOC worked example and complete inventory refresh (2026-12-01)

- Added a default-input worked example to `heloc-calculator.html`: $50,000 at 8.5%, 10-year interest-only draw, 20-year repayment; $354.17 draw payment, $433.91 repayment payment, $79.74 payment shock, and $499.19 repayment payment under a hypothetical +2 percentage-point stress rate.
- Reconciled default modeled interest and fees: $42,500 draw interest + $54,138.79 repayment interest + $3,750 entered fees = $100,388.79 across the 30-year modeled period.
- Clarified that annual fees are charged for each started year and monthly fees for every modeled month; fees do not stop early if the balance is repaid before the modeled term.
- Corrected the September 2026 CFPB HELOC booklet link to the official PDF path. Updated editorial review date to December 1, 2026.
- Recounted all 40 HTML files: 39 public files plus one Search Console verification file. The fresh table reflects all current page counts; all 23 calculator/planner/tool pages have now received page-specific content work.
- Google does not set a preferred word count. The inventory is a diagnostic only: assess original value, completeness, accuracy, sources, user experience and actual functionality—not arbitrary word targets.


### PR #104 — targeted money-guide improvements (2026-12-01)

- Auto Financing Guide: added negative-equity trade-in example and CFPB primary-source link.
- Budgeting Guide: replaced repetitive surplus example with variable-income planning and stronger-month allocation.
- Mortgage Basics Guide: added all-in monthly housing-cost example and CFPB five-year Loan Estimate comparison.
- Retirement Planning Guide: added employer-match example and 2027 IRA/401(k) catch-up limits from IRS.
- Student Loan Guide: aligned SAVE status wording with the current Federal Student Aid FAQ; no longer states a specific month not present in the linked FSA source.
- Approximate visible main-content counts: Auto Financing 593; Budgeting 648; Mortgage Basics 630; Retirement Planning 642. Student Loan Guide received only a small wording correction.


## Session handoff status — 2026-12-01 (latest verified)

This section supersedes earlier “Next action” text above wherever it conflicts. Status reflects verified GitHub merge/check/deployment evidence, not assumptions.

### Completed and verified
- [x] Phase 0: inventory of all 40 HTML files (38 canonical public URLs, 9 guides, 23 calculators/tools, 6 trust/policy pages; plus duplicate homepage file and Search Console verification file) and initial priorities.
- [x] Phase 1 source review of all six trust/policy pages: Contact, Privacy, Editorial Policy, About, Disclaimer and Terms. Navigation standardization was implemented and Browser QA passed in PR #92; source review is not a legal-compliance certification.
- [x] PR #96 Credit Score Guide improvements merged (prior work log contains commit and QA evidence).
- [x] PR #97 Emergency Fund Guide and PR #98 Debt Payoff Guide merged (see their PR/workflow evidence and earlier log entries).
- [x] PRs #99, #100 and #101: calculator/tool content expansions merged; latest-head Browser QA and Lighthouse Mobile/Desktop passed as recorded above.
- [x] PR #102 HELOC example, fee/source wording and inventory refresh merged as commit `7b3721b5a499003108657f5419607dd842c1f537`; Pages deployment run #46577013058 succeeded.
- [x] PR #104 Auto Financing, Budgeting, Mortgage Basics, Retirement Planning and Student Loan guide updates merged as commit `f1862e6a7087733e78503183d0810e60069696c8`. Latest-head Browser QA, Lighthouse Mobile and Lighthouse Desktop all passed.
- [x] PR #104 GitHub Pages deployment run #46662405528 completed successfully (main SHA `f1862e6a7087733e78503183d0810e60069696c8`).

### Still pending / not certified
- [ ] Finance Workspace from old PR #80: a JavaScript syntax error in `finance-workspace.js` was fixed on the old branch (commit `5f1375dbec640536b998c7e2fa579d089289be24`), but that fix has no verified CI run. PR #80 is based on an old main and is not mergeable. Do not merge it.
- [ ] Safely port only the required Finance Workspace files/features onto a fresh branch from current main; inspect PR #80 changed files and compare each against main first. Update stale browser-test fixtures (including the old guide review-date expectation) before running CI.
- [ ] Run latest-head Browser QA, Lighthouse Mobile and Lighthouse Desktop for the fresh Finance Workspace PR. Merge only if all required checks pass and GitHub reports it mergeable.
- [ ] Full live visual/manual QA across all pages is not certified by repository inventory or CI alone.
- [ ] Owner decision: choose a real, sustainable public contact channel (email or working form); do not invent one.
- [ ] Owner decision: decide whether to publish a maintainer/editor identity; do not invent qualifications or credentials.
- [ ] Custom domain purchase/connection is pending owner action. Keep temporary GitHub Pages sitemap troubleshooting paused until then; after domain connection, update/submit the custom-domain sitemap and verify Search Console processing.
- [ ] Search Console priority URL indexing requests and index-status follow-up remain pending owner/tool access and should not be claimed complete.
- [ ] GA4: use a separate USAJIO property; never connect the existing infojano.com property. Verify runtime/consent behavior.
- [ ] AdSense readiness preflight and submission are not complete. No approval or guaranteed readiness is claimed. Complete phases 1–5 and owner review first.

### Next exact task
Resume with Finance Workspace: inspect current main and PR #80 changed-file list; port only the workspace-specific assets and necessary tests to a new branch from current main; correct stale test fixtures; open a fresh PR; wait for and inspect all three latest-head checks. Do not merge on partial success.


## Finance Workspace addition — current-main port in progress (2026-12-01)

- Baseline before this addition: 40 HTML files (39 public HTML files plus the Search Console verification file), 38 canonical public URLs, and 23 calculator/planner/tool pages.
- Finance Workspace adds one public HTML route: **41 HTML files** (40 public HTML files plus one verification file), **40 sitemap URL entries (the root homepage plus 39 public routes)**, and **24 calculator/planner/tool pages**. `index.html` remains a duplicate homepage route canonicalized to the root.
- New page: `finance-workspace.html` (approximately 541 visible source words before browser-rendered recount; this is not an AdSense word-count target). Supporting files: `finance-workspace.css`, `finance-workspace.js`, and `docs/finance-workspace-roadmap.md`.
- Port source: PR #80's workspace-only assets were selectively copied from `feature/personal-finance-workspace` onto a fresh branch based on current `main` commit `64800992ff7f28d0ef037dbe89851abfb48c5623`. The old PR's Credit Utilization page and calculator logic were not copied because they are already present on current `main`.
- JavaScript source inspection confirms `renderInsight()` terminates its final conditional string assignment before updating `$("insight-copy")`. This carries forward the old syntax fix but is not CI certification.
- Browser QA retains current-main guide review-date expectations (December 1, 2026 where applicable; November 22, 2026 for Cash Flow Budget Guide), instead of the stale PR #80 test file. A dedicated Finance Workspace test now covers vault creation, income/budget/goal/debt entries, AES-GCM ciphertext-only IndexedDB storage, lock/unlock restoration and 375px overflow.
- Lighthouse Mobile and Desktop URL matrices include `finance-workspace.html`.
- Status: **In progress — source port prepared; Browser QA, Lighthouse Mobile/Desktop, visual browser review, merge and deployment remain unverified.**


### Finance Workspace QA iteration — 2026-12-01
- First Browser QA run #262 reached the new workspace test after all existing calculator, privacy, responsive and keyboard suites passed.
- It failed because the test locator `[name="description"]` matched both the document meta-description and the transaction input. Scoped the locator to `#entry-form`; this is a test-fixture correction, not a runtime app defect.
- Added an explicit source comment at `renderInsight()` documenting the semicolon boundary that prevents the old PR #80 syntax regression.
- Rerun Browser QA and latest-head Lighthouse Mobile/Desktop are required; no pass or merge is claimed.


### Finance Workspace QA iteration — second run #265
- Browser QA #265 passed all existing suites and entered the workspace transaction flow, then failed at the immediate income-metric assertion after clicking Save.
- The form handler performs asynchronous AES-GCM encryption and IndexedDB persistence; Playwright's click completion does not await that async event handler. Replaced immediate assertions with explicit bounded waits for the rendered income/debt metrics and made the test date use the browser's local calendar date.
- This is a QA synchronization correction; the runtime flow is not yet marked passed until the rerun succeeds.


### Finance Workspace latest validation handoff — 2026-12-01
- PR: [#105](https://github.com/barsulkhan/USAJIO/pull/105), latest known head `cf318682faf315a8c68d408cb12f61c47eda3ffc`, currently open and reported mergeable.
- Browser QA run #267: **in progress**.
- Lighthouse Desktop and Mobile run #234: **both in progress**.
- Previous QA runs #262 and #265 failed for documented fixture/timing issues; neither is counted as a pass. Latest run #267 includes the scoped description selector, local-date fixture and bounded waits for encrypted IndexedDB-backed UI updates.
- Merge and deployment remain blocked until all three checks pass on the latest PR head and visual Browser QA is completed.


### Finance Workspace validation update — 2026-12-02
- The Finance Workspace route and supporting assets remain part of PR #105; implementation is not yet accepted as complete because Browser QA is failing in the new transaction-save metric assertion.
- Browser QA run #268 passed all preceding calculator/privacy/responsive/monthly-planner checks but failed waiting for the Finance Workspace income metric to reflect the $4,200 transaction. A diagnostic assertion was added to capture form validity, modal/toast state, transaction table, app visibility, and browser errors.
- Current diagnostic commit: `2f96f722689159703a878c9f7011ef14e1fb667f`. Fresh Browser QA #269 (`46715770082`) and Lighthouse run #236 (`46715769912`) are the only valid gates for this head; both were in progress at this update.
- Status: pending functional fix, fresh Browser QA, Lighthouse Mobile and Desktop, visual review, mergeability confirmation, merge, and deployment verification. No deployment claim.


### Finance Workspace validation update — 2026-12-02 (runtime defect fixed)
- Browser QA run #270 completed with failure and identified the runtime cause: openApp() registered a resize listener for undefined drawChart, while the implemented chart function is renderChart(). This exception interrupted the first app render after the vault was created/saved and explains the unchanged income metric.
- Fixed the handler in finance-workspace.js: drawChart → renderChart (commit 8164291499eee89d2da477abbe7640b450cdb349).
- Latest-head Browser QA #271 (46716948995) and Lighthouse Mobile/Desktop #238 (46716948938) were automatically queued for the fix commit.
- Status remains pending those checks, visual review, merge and deployment verification. Prior-head Lighthouse success does not satisfy the latest-head gate.


### Finance Workspace trust-navigation QA correction — 2026-12-02
- Latest Browser QA #274 passed the Finance Workspace encrypted vault, income/budget/goal/debt flow, ciphertext-only storage, lock/unlock and responsive checks; it then failed the repository's trust-navigation audit because the new page did not link all six trust/policy pages.
- Added a visible six-link site-information footer outside the vault/app shell and responsive styling. Commits: `5fb4a3e52b670ac73a22f161d01d49d2bd325a1f` and `d76d85050a8b7f64dd6e1079f5395af7ba3fcd39`.
- Latest-head CI must rerun on the new PR head before merge.


### Finance Workspace contrast audit — 2026-12-02
- Lighthouse on the earlier PR #105 head reported Finance Workspace Accessibility 94 (Mobile and Desktop); no individual failing audit ID was included in the job log.
- Source contrast inspection found several muted/small text colors below WCAG 4.5:1 on light surfaces. Darkened muted and accent text colors in `finance-workspace.css`; preserved text on dark cards.
- CSS commits: `b4c3c6a30f5d5e49ac16ebab46c55844ecab3262`, `502432b31fa1f2ebdf2d705588eb6c9f9abef268`.
- Await fresh latest-head Browser QA and Lighthouse to assess the change; no new score/pass is claimed.


### Student Loan Guide — current federal rule refresh (2026-12-02)
- Added Federal Student Aid's current IDR discharge tax caveat: balances discharged on/after January 1, 2026 may be treated as federal taxable income and likely state taxable income; PSLF has different federal treatment. State rules vary.
- Added the temporary federal autopay 1-percentage-point interest-rate reduction through June 30, 2028 for eligible borrowers enrolled by December 31, 2026 or already enrolled.
- Added explicit account-specific eligibility/servicer confirmation caveats and updated review date to December 2, 2026.
- Source references: https://studentaid.gov/articles/faqs-idr-plan/ and https://studentaid.gov/articles/save/ (checked December 2, 2026).
- Source-level word count estimate after update: 1456; not an AdSense word-count target. Browser QA, Lighthouse, visual review, merge and deployment are pending.


### Retirement Savings Calculator — 2027 contribution-limit refresh (2026-12-02)
- Added the 2027 age-50+ catch-up limit of $8,500 for most 401(k), 403(b) and governmental 457 plans and the higher $11,750 limit for eligible participants ages 60–63. Clarifies these amounts are additional to the regular $25,500 elective-deferral limit, subject to plan terms and eligibility.
- Updated review date to December 2, 2026; official source: IRS IR-2026-136 and Notice 2026-66.
- Browser QA and Lighthouse Mobile/Desktop pending on PR #106's latest head; no deployment claimed.


### Calculator/tool implementation cross-check — 2026-12-02
- Audited the visible explanations and worked examples against the current source logic for Credit Utilization, Credit Card Minimum Payment, Retirement Savings, Rent Affordability, Monthly Spending Planner, Monthly Budget Planner, Weekly Cash Flow Planner and Finance Dashboard.
- Verified formulas, rounding/guardrails, recurrence and timing assumptions, browser-local storage/backup behavior and stated exclusions. No formula/content discrepancy requiring edits was found in these pages during this pass, except the Retirement Calculator's current 2027 catch-up limit wording, updated in PR #106.
- This is source inspection only; latest-head Browser QA/Lighthouse and live visual review are separate acceptance gates.


### Homepage claims review — 2026-12-02
- Removed unsupported “Trusted Personal Finance Hub” and “Reliable & Accurate” claims from the homepage hero.
- Replaced with “Practical Personal Finance Tools & Guides”, “Clear Assumptions & Limits” and “Plain-Language Education”, which describe the actual site offering without implying independent certification or guaranteed accuracy.
- Browser QA test fixture was also aligned to the Student Loan Guide's December 2, 2026 review date.


### Calculator source audit batch 2 — 2026-12-02
- Credit Card Payoff: formula/guardrails and worked example checked against `script.js`; example recomputes to 31 months, $1,634.71 interest, $6,134.71 total. CFPB card-interest source links verified.
- Compound Interest: equivalent monthly-rate formula and month-end deposits checked; example recomputes to $17,175.24. SEC Investor.gov references verified.
- Debt-to-Income: inputs/aggregation, gross-income denominator, ratio rounding and educational-only thresholds checked; $2,300 / $6,000 = 38.3%. CFPB DTI source verified.
- Emergency Fund: goal, gap and no-interest contribution timeline checked; example recomputes to 66 months. CFPB, FDIC and NCUA references verified.
- All four pages now show Last reviewed: December 2, 2026. Source inspection only; live browser/visual QA remains pending.


## Phase 3 calculator audit update — 2026-12-02
The following four calculator pages have now received a source/code audit against the current implementation and an independent worked-example recomputation on the PR #106 branch:
- Auto Loan Calculator — fixed-rate monthly amortization, extra-payment payoff loop, amount financed, display-only currency selection; example: $553.11 payment / $5,186.81 interest / $33,186.81 total.
- Mortgage Calculator — down-payment principal, P&I amortization, annual tax and insurance monthly allocation, HOA addition and explicit PMI/MIP/ownership-cost exclusions; example monthly total $2,269.79.
- Loan Calculator — cent-rounded amortization schedule, extra principal, final payment and CSV/print assumptions; example $1,880.67 interest, or $1,626.43 with $25 extra monthly.
- Paycheck Calculator — 2026 IRS Publication 15-T annual percentage method schedules and W-4 adjustments, SSA wage base and employee FICA rates; example gross $2,000 biweekly, Social Security $124 and Medicare $29.
Visible review dates refreshed to December 2, 2026 after review. These are source/code checks, not live visual QA or external lender/payroll certification.


## Phase 3 calculator audit update — 2026-12-02 (batch 4)
- Debt Payoff — checked single-debt and multi-debt payoff logic, minimum-payment handling, budget rollover and strategy ordering. Corrected reversed APR defaults so the live sample matches the worked example: $2,500 Personal loan at 12%, $5,000 Credit card A at 24%; Snowball 38 months/$2,886.21 interest; Avalanche 37 months/$2,548.22.
- HELOC — verified draw/repayment payment logic, fee timing, stress scenario and CLTV estimate; default worked total $100,388.79 interest plus fees.
- Mortgage Refinance — verified payment schedules, break-even and net-interest-savings calculations; default $6,000-cost example break-even 34 months and modeled net savings $47,033.43.
- Student Loan Payoff — verified fixed-payment monthly-interest model and federal-loan daily-accrual caveat; default example 106 months and $6,567.46 interest.
- Refreshed visible review dates to December 2, 2026. The Debt Payoff default inputs were corrected to match the published example. Source/code audit is not live visual QA or lender/servicer certification.


## Phase 3 calculator audit update — 2026-12-02 (batch 5)
- Rent vs. Buy — verified monthly mortgage amortization, rent/home growth, ownership costs, sale proceeds, break-even year and exclusions. Default seven-year scenario matches: $203,969 rent cost, $173,783 buyer net cost, $119,817 estimated sale proceeds, break-even year 5.
- Savings Goal — verified no-interest monthly contribution formula and zero-gap handling; $5,000 target, $500 saved, 18 months = $250/month.
- Net Worth — verified assets-minus-liabilities aggregation and anti-double-counting caveats; $313,000 assets − $215,000 liabilities = $98,000.
- Refreshed the three visible review dates to December 2, 2026. Source/code and arithmetic checks do not replace live visual QA.
