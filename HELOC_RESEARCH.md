# USAJIO — HELOC Calculator Research & Product Specification

**Research date:** 2026-11-28  
**Status:** Calculator and guide implemented on a review branch; automated QA and owner review pending  
**Target market:** United States  
**Proposed route:** `heloc-calculator.html`  
**Owner approval:** User explicitly approved the complete HELOC calculator + guide + SEO + responsive + testing scope on 2026-11-28. Changes are isolated on `feature/heloc-calculator-2026-11-28`; no production deployment has been performed.

## Executive recommendation

Build one US-focused HELOC tool that combines two useful jobs on one page:

1. Estimate the monthly payment through the draw and repayment phases.
2. Estimate a possible line limit from home value, current mortgage balance, other liens, and an adjustable maximum combined loan-to-value (CLTV) assumption.

Differentiate with a clear payment-shock comparison, rate stress test, transparent fee inputs, and a readable year-by-year / monthly amortization schedule. Do not present a borrowing-limit estimate as lender approval.

## Existing USAJIO overlap audit

The current repository sitemap contains 37 URLs. It includes:
- `mortgage-calculator.html` — conventional mortgage principal/interest and housing costs.
- `mortgage-refinance-calculator.html` — compare a current mortgage with a new refinance offer and closing-cost break-even.
- `rent-vs-buy.html` — rent versus buying.
- `mortgage-basics-guide.html` — mortgage education.

It does not currently list a HELOC calculator or HELOC-specific guide. HELOC is a revolving, usually variable-rate second-lien credit line with draw and repayment phases; it is not the same calculation intent as a purchase mortgage or replacing a first mortgage. Therefore a dedicated HELOC page is justified, with clear internal links to the mortgage and refinance pages and no duplicated generic mortgage calculator.

## Keyword and demand evidence

Primary third-party keyword report: KWS Trends US report for “heloc calculator”, updated 2026-11-02:
- Estimated average monthly US searches: **41,000**.
- Estimated 12-month SEO difficulty: **65/100** (competitive).
- Estimated CPC: **$5.98** (advertiser search-click estimate, NOT AdSense RPM).
- Google Ads Keyword Planner figures shown on the report: 40,500 monthly searches; top-of-page bid $2.67–$9.28; competition index 71/100.
- Related terms in the report: “heloc loan calculator” 27,000; “heloc payment calculator” 25,000; “heloc repayment calculator” 12,000. Related-term figures may overlap and must not be added together as unique searchers.
- Report estimates US is 93% of worldwide “heloc calculator” searches (US 41,000; India 110). This is a strong US-intent signal, not a prediction of USAJIO's audience.
- The report estimates demand down 22% year over year in its selected comparison and reports a historical peak in October 2025. Do not assume demand is continuously rising; recheck trend before launch.

The KWS report labels the head term informational; among 33 related keywords with intent labels, 61% are informational, 27% commercial and 6% transactional (labels can overlap). The product should therefore answer a practical calculation question first, then help readers compare options without pushing a loan application.

**CPC caution:** $5.98 is Google Ads advertiser CPC estimate, not the amount USAJIO would earn. It cannot be multiplied by pageviews to derive publisher RPM.

## Commercial intent and likely advertiser ecosystem

Relevant commercial ecosystem includes banks, credit unions, home-equity lenders, mortgage marketplaces, home-improvement financing providers and loan comparison services. The strongest commercial-adjacent queries include lender/rate comparison and eligibility questions, but users may also be researching the product without immediate borrowing intent.

## Competitor / SERP review

| Competitor | Current observed emphasis | Opportunity / gap for USAJIO |
|---|---|---|
| NerdWallet HELOC Calculator | Estimate how much a homeowner could draw based on home equity; explains draw and repayment phases; page showed updated Nov 24, 2026 | Strong borrowing-capacity and editorial coverage. USAJIO can pair line-limit estimate with payment shock, rate scenarios, and transparent schedule in one interface. |
| Bankrate HELOC Payoff Calculator | Current balance, APR, payoff goal, monthly charges, annual fee and future draws; payoff scenarios | Strong payoff planning. USAJIO can more clearly distinguish draw-period payment from post-draw repayment and estimate potential line capacity. |
| Regions Bank HELOC Payment Calculator | Balance, rate, draw period, payment method (interest-only or 1/360 + interest), repayment period, minimum payment; chart, table and amortization schedule | Strong detailed payment modeling. Match essential payment-method transparency, but keep first-use flow simpler and include a borrowing-limit view. |
| Calculator.net HELOC Calculator | Costs, closing costs and annual fees; discusses APR/cost comparison | Fees are a useful feature. Show fees and total cost transparently, but do not label a simple fee-adjusted ratio as statutory APR. |
| LendingTree Home Equity Loan and HELOC Calculator | Home value, mortgage balance and credit score range; borrowing capacity using typical lender CLTV assumptions; lender marketplace | Borrowing limit and eligibility context are well-covered. Avoid claiming qualification; make max-CLTV a user-adjustable scenario assumption and explain underwriting differences. |

### SERP conclusion

This is not a low-competition keyword. Strong incumbents include major finance publishers and lenders. A generic “HELOC calculator” clone is unlikely to stand out. USAJIO needs a useful, accurate tool and a distinct explanation of the draw-to-repayment payment shock, with supporting original content and transparent methodology.

## AdSense RPM planning estimate

**Planning range only:** US page RPM roughly **$7–$22 per 1,000 pageviews** for this high-commercial-intent lending/home-equity topic; an India planning range roughly **$0.80–$2.40** using the earlier third-party country benchmark as a broad directional multiplier.

These are not HELOC-specific verified publisher benchmarks, not Google guarantees, and not USAJIO revenue data. The keyword CPC and top-of-page bid above are advertiser-side metrics and are not the basis for a direct RPM conversion. Actual page RPM depends on geography, user/device mix, ad demand, viewability, consent, ad layout, seasonality and policy eligibility.

## Calculator specification

### Product positioning

**H1:** HELOC Calculator  
**Subheading:** Estimate your HELOC payments during the draw period and repayment period, compare rate scenarios, and explore how much home equity may be available.

### Recommended interface

Two modes or tabs:

1. **Payment calculator** — primary default view.
2. **Borrowing limit estimator** — secondary view, linked to payment mode to prefill an estimated line amount.

### Inputs — Payment mode

Required:
- Current HELOC balance or planned amount drawn ($).
- Current annual interest rate / APR (%).
- Draw period (years).
- Repayment period (years).
- Draw-period payment method:
  - Interest-only (default, clearly labeled as an assumption).
  - Interest plus principal (user-specified monthly principal amount or explicit lender-style formula).
- Repayment rate assumption (%); default to same as entered rate but separately editable.

Optional:
- Upfront/closing costs ($).
- Annual fee ($).
- Additional monthly fee ($).
- Extra principal payment during draw (if modeled).
- Rate stress scenario (e.g. +1%, +2%, +3%); user-editable and clearly described as hypothetical.

### Inputs — Borrowing-limit mode

- Estimated home value ($).
- Current first mortgage balance ($).
- Other liens secured by the property ($).
- Maximum CLTV assumption (%), editable by user (no universal default represented as guaranteed lender limit).

Formula:
`Estimated available line = max(0, Home value × assumed maximum CLTV − existing mortgage balance − other liens)`

Show:
- Estimated equity = home value − total existing liens.
- Assumed maximum total secured debt at selected CLTV.
- Estimated available line under that assumption.

Disclose that lender eligibility also depends on credit, income, debt-to-income ratio, property, appraisal, lien position, state and lender rules. The calculator does not determine approval. Do not assume every lender allows 85% CLTV.

### Outputs — Payment mode

- Estimated draw-period monthly payment.
- Estimated repayment-period monthly principal-and-interest payment.
- Dollar and percentage change (“payment shock”) when repayment starts.
- Estimated total interest in draw period (under selected payment and balance assumptions).
- Estimated total interest during repayment.
- Estimated upfront and recurring fees entered.
- Estimated total modeled cost (interest + entered fees).
- Remaining balance at end of draw period.
- Amortization schedule and year-by-year summary.
- Rate scenario comparison at base, +1%, +2%, +3%.

### Core formulas and assumptions

For a simplified interest-only draw period with a constant balance and constant rate:
`Draw monthly interest payment = balance × annual rate / 12`

For repayment-period fully amortizing principal-and-interest:
`M = P × r × (1+r)^n / ((1+r)^n − 1)`
where P is the balance entering repayment, r is monthly interest rate (annual rate / 12), and n is repayment months. If rate is zero, payment is P / n.

Important: HELOC agreements vary. Some require interest-only payments; others require interest plus principal, a percentage of balance, minimum floor, variable rate changes, or even a balloon payment. The first release should label its draw-period method and repayment amortization assumptions, avoid suggesting it reproduces every lender's contract, and direct users to their agreement. Do not silently simulate additional draws or variable index changes unless those features are actually implemented.

Rate stress test must be explicitly hypothetical. For a variable rate, actual payments may change as the index and lender margin change; a single constant-rate scenario is not a rate forecast.

### Validation and edge cases

- Empty, negative, malformed and non-finite inputs rejected.
- APR cannot be negative; allow 0% as a valid mathematical case.
- Draw and repayment durations must be positive whole months / valid supported ranges; guard against zero repayment term.
- Balance may be zero; zero-balance outputs must remain zero without NaN/Infinity.
- Fees cannot be negative.
- CLTV must be in a bounded range (0–100% or another documented supported maximum); available line cannot go below zero.
- Existing mortgage plus other liens greater than assumed CLTV ceiling must show $0 estimated available line, not a negative line.
- Payment at end of draw must carry the modeled balance into repayment exactly.
- Amortization schedule must reconcile principal paid + ending balance to starting balance (within rounding tolerance).
- Total interest must equal the sum of period interest in the schedule.
- Rate increase scenarios must not lower the calculated payment when all else is equal.
- Very high APR and long terms must not overflow.
- Format USD with cents in detailed schedule and rounded dollars in summary; disclose rounding.
- Keyboard, screen-reader labels, mobile layout, 320px width, and no data transmission/persistence for user-entered financial values unless separately disclosed and approved.

## Suggested SEO keyword map

One canonical page should target the calculator cluster, avoiding multiple thin pages for near-identical terms:

- Primary: HELOC calculator.
- Secondary: HELOC payment calculator; HELOC loan calculator; HELOC repayment calculator; home equity line of credit calculator.
- Supporting sections / FAQs: HELOC interest-only payment calculator; HELOC draw period payment; HELOC repayment period payment; HELOC payment shock; how much HELOC can I borrow; HELOC monthly payment; HELOC payoff calculator.
- Related guide intent: HELOC vs home equity loan; HELOC vs cash-out refinance; HELOC fees and closing costs; variable HELOC rates; what happens when draw period ends.

Do not create separate pages for “HELOC loan calculator” and “HELOC payment calculator” without evidence of distinct SERPs and unique value. Use headings and FAQ sections on one canonical calculator page.

## Proposed page outline

1. Intro: what the calculator estimates and who it helps.
2. Calculator UI (above the fold).
3. Results explanation: draw payment, repayment payment, payment shock, total interest and fees.
4. How a HELOC works: revolving line, draw period and repayment period.
5. How the estimate is calculated: formulas, assumptions, constant-rate caveat.
6. How much might be available: home value, liens and assumed CLTV; lender underwriting caveat.
7. Variable rates: index + margin, teaser rates, caps and stress testing.
8. Fees: application, appraisal, closing, annual, transaction and early termination fees.
9. HELOC vs home equity loan vs cash-out refinance.
10. Tax note: interest may be deductible only in qualifying circumstances when proceeds are used to buy, build or substantially improve the home securing the loan, subject to IRS limits and itemization requirements; do not promise deductibility.
11. Risks: home secures the debt, payment shock, line freeze/reduction, balloon payment, foreclosure risk.
12. FAQ.
13. Sources, methodology, author/editor, reviewed/updated date and financial disclaimer.

## Primary authoritative sources to cite in the page

- CFPB — What is a HELOC? https://www.consumerfinance.gov/ask-cfpb/what-is-a-home-equity-line-of-credit-heloc-en-107/
- CFPB — HELOC vs home equity loan: https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-a-home-equity-loan-and-a-home-equity-line-of-credit-heloc-en-247/
- CFPB — official HELOC booklet (updated Sept 2026): https://files.consumerfinance.gov/f/documents/cfpb_heloc-booklet-web.pdf_202610.pdf
- CFPB Regulation Z §1026.40 — HELOC disclosures/payment terms: https://www.consumerfinance.gov/rules-policy/regulations/1026/40/
- IRS Publication 936 (2025) — mortgage interest and qualifying home-equity use: https://www.irs.gov/publications/p936
- IRS FAQ — home-equity interest deductibility: https://www.irs.gov/faqs/itemized-deductions-standard-deduction/real-estate-taxes-mortgage-interest-points-other-property-expenses/real-estate-taxes-mortgage-interest-points-other-property-expenses-2

## Research sources (competitor and keyword)

- KWS Trends US HELOC Calculator report (updated Nov 2, 2026): https://www.kwstrends.com/keywords/us/heloc-calculator
- NerdWallet HELOC Calculator: https://www.nerdwallet.com/mortgages/calculators/heloc
- Bankrate HELOC payoff calculator: https://www.bankrate.com/home-equity/heloc-calculator/
- Bankrate home equity calculator index: https://www.bankrate.com/home-equity/calculators/
- Regions HELOC payment calculator (updated Oct 1, 2026): https://www.regions.com/insights/personal/calculator/how-to-calculate-home-equity-line-of-credit
- Calculator.net HELOC calculator: https://www.calculator.net/heloc-calculator.html
- LendingTree home equity loan and HELOC calculator (updated Nov 16, 2026): https://www.lendingtree.com/home/home-equity/home-equity-loan-calculator/

## Development and QA acceptance criteria (pending)

- [x] Confirm no existing HELOC route or duplicate page in the default branch immediately before implementation.
- [x] Implement responsive calculator UI with Payment and Borrowing Limit modes, semantic labels, keyboard-visible focus and live result announcements.
- [x] Implement monthly amortization, interest-only / principal-plus-interest draw modeling, CLTV estimate and rate scenarios; add browser known-answer and edge-case tests (execution pending).
- [x] Add editable rate stress test, upfront/annual/monthly fee estimates, and fee disclosure.
- [x] Add original US-focused guide content with CFPB and IRS primary citations, calculation assumptions, risks, FAQ and review date.
- [x] Add relevant mortgage/refinance/loan internal links, homepage calculator card, canonical metadata and sitemap entry on the feature branch.
- [x] Add HELOC known-answer / edge-case browser regression assertions; [ ] run CI and fix any failures.
- [ ] Run accessibility checks (axe WCAG 2.1 A/AA), keyboard and mobile width checks in CI.
- [ ] Run Lighthouse mobile and desktop and review findings.
- [x] Add title, description, canonical, H1, social metadata, internal links and sitemap entry; [ ] verify through the automated site audit.
- [ ] Open a draft PR after the implementation bundle is complete; do not deploy until review/merge approval.

## Source and evidence caveats

- KWS Trends is a third-party estimate source; search volume, KD, CPC and trends are estimates, not Search Console results or guaranteed traffic.
- Competitor pages were reviewed on 2026-11-28; UI and rankings can change.
- The CPC figure is advertiser-side and must never be reported as AdSense RPM.
- No USAJIO AdSense earnings, GA4 audience distribution, or conversion data was available.
- Finance is YMYL. The tool must not provide a loan recommendation, guarantee approval, imply a user qualifies, or promise tax deductions.


## Implementation notes — 2026-11-28
- Branch: `feature/heloc-calculator-2026-11-28`.
- Implemented file: `heloc-calculator.html` (single page with embedded responsive styling and calculation logic).
- Payment mode: editable draw and repayment terms/rates, interest-only or fixed monthly principal draw scenario, closing/annual/monthly fees, rate stress scenarios, payment shock, first 24 amortization rows.
- Borrowing-limit mode: home value, first mortgage, other liens and editable CLTV assumption; output is floored at zero and clearly not lender approval.
- Editorial content: draw/repayment explanation, formulas, limitations, variable-rate and foreclosure risks, HELOC vs home-equity loan/cash-out refinance, tax caveat and official CFPB/IRS sources.
- Added homepage listing (20th calculator), sitemap URL (now 38 URLs), and browser QA coverage including expected payment values, zero-rate handling, negative-rate rejection, CLTV floor and mode switching.
- Important modeling scope: no future draws, no index forecast, no contract-specific minimum payment floors, and no balloon-payment simulation. Users are told to check their contract. The draw method is an explicit simplified scenario.
- No production deployment or merge has occurred. CI results, accessibility, Lighthouse, review and merge remain pending.
