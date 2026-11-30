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
| Calculators / interactive tools | 22 | Review explanations, formulas, assumptions, limitations and edge cases |
| Trust / policy pages | 6 | Review operational accuracy and discoverability |
| Duplicate homepage HTML | 1 | Keep canonical behavior; no separate content work |
| Search Console verification | 1 | Keep intact; exclude from content/AdSense assessment |
| **Total HTML files** | **40** | **38 public canonical content URLs + 2 technical/duplicate files** |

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
| `auto-financing-guide.html` | Guide | 271 | 2 / 3 | Short; includes official sources section. Expand practical offer-comparison example and contract/fee checklist with sourced details | High |
| `budgeting-guide.html` | Guide | 310 | 2 / 3 | Short; has actionable steps and sources. Add worked monthly budget example and irregular-income/expense guidance | High |
| `cash-flow-budget-guide.html` | Guide | 1,010 | 7 / 11 | Stronger depth, worked example and source/internal links; verify example arithmetic and current source links | Low |
| `credit-score-guide.html` | Guide | 307 | 4 / 2 | Short; sourced and reviewed. Add practical report-review example, dispute steps and clear score-model caveats | High |
| `debt-payoff-guide.html` | Guide | 339 | 2 / 4 | Short; covers repayment methods and required payments. Add worked snowball/avalanche comparison and interest-cost trade-offs | High |
| `emergency-fund-guide.html` | Guide | 286 | 1 / 3 | Short; actionable steps but limited sources. Add realistic target examples and evidence-based guidance for variable income | High |
| `mortgage-basics-guide.html` | Guide | 289 | 2 / 3 | Short; covers principal, down payment and other costs. Add a worked monthly-cost example and APR/closing-cost comparison | High |
| `retirement-planning-guide.html` | Guide | 302 | 2 / 3 | Short; reviewed and sourced. Add contribution/match example, risk/time-horizon caveats and current official references | High |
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
| `index.html` | Duplicate homepage route | See homepage | — | Crawl audit says this resolves canonically to `/`; keep unless there is a deliberate reason to rank a separate index.html URL | Technical |

**Count note:** The table lists `index.html` only once as the homepage. The 40-file count consists of 38 public canonical pages plus the duplicate homepage file itself and the verification file. The duplicate homepage is already counted as one of the 38 public files in the source list; it is not a 39th public URL.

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
