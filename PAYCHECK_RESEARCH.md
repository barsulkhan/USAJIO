# USAJIO — US Paycheck Calculator Research & Product Specification

**Research date:** 2026-11-28  
**Status:** Research/specification only; implementation not authorized or started  
**Proposed route:** `paycheck-calculator.html`  
**Target audience:** US employees paid hourly or salary  
**Research branch:** `research/paycheck-calculator-2026-11-28`

## Executive recommendation

A US Paycheck Calculator is a strong next calculator candidate after the HELOC work. It addresses a distinct, recurring need: estimating take-home pay after payroll withholding and deductions. The existing Weekly Cash Flow planner can project paychecks and bills, but it does not calculate federal/state payroll withholding. The current sitemap has 37 URLs and no dedicated paycheck, payroll or salary take-home calculator. Do not duplicate the Weekly Cash Flow planner.

Recommendation: proceed to a detailed data-source and implementation phase only after the owner reviews this specification. The calculation is tax-sensitive and must not be launched with incomplete or stale withholding tables.

## 1. Keyword and search demand

Primary evidence: KWS Trends US keyword report, updated 2026-10-28.

| Keyword | US monthly searches (estimate) | SEO difficulty | CPC estimate (USD) | Intent / note |
|---|---:|---:|---:|---|
| paycheck calculator | 550,000 | 70/100 | $8.58 | Broad head term; high competition |
| ADP paycheck calculator | 160,000 | 59/100 | $14.36 | Branded/navigational; do not target brand |
| calculate my paycheck | 74,000 | 76/100 | $8.60 | Broad, very competitive |
| Texas paycheck calculator | 45,000 | 26/100 | $8.75 | State modifier; more approachable |
| SmartAsset paycheck calculator | 45,000 | 60/100 | $2.24 | Branded/navigational; do not target brand |
| Salary paycheck calculator | 37,000 | 65/100 | $3.02 | Strong secondary intent |
| California paycheck calculator | 37,000 | 50/100 | $7.01 | State modifier |
| Florida paycheck calculator | 25,000 | 0/100 | $8.93 | State modifier |
| NYC paycheck calculator | 22,000 | 40/100 | $8.18 | State/local tax complexity |

Additional context from the same report:
- The head term fluctuated between an estimated 420,000 and 620,000 monthly US searches over the previous 12 months; the report's average is 550,000.
- Reported US share is 98%; India is about 260 searches/month for the head term. This is a US-first topic, not an India-traffic opportunity.
- Google Ads Keyword Planner in the report shows 550,000 monthly searches, top-of-page bid $1.98–$15.17 and Ads competition index 2/100.
- SEO difficulty 70/100 and Google Ads competition index 2/100 are different measures. Low paid-ad auction competition does not mean easy organic ranking.
- The CPC figure is an advertiser-side estimate. It is not publisher AdSense RPM, and it cannot be used to forecast USAJIO earnings.
- Search volumes are third-party estimates and keyword variants overlap; do not sum related terms as unique visitors.

**Search opportunity assessment:** very large demand, but the head term is hard to rank for. A practical organic entry strategy is to create one excellent calculator page, then build state-specific content only when state withholding data can be kept accurate and independently tested. Start by researching non-branded state terms such as Texas, Florida, California and NYC; do not create thin doorway pages or pages for states the calculator cannot accurately support.

## 2. Existing USAJIO coverage and duplication check

Reviewed the default-branch homepage, sitemap, calculator inventory and handoff:
- Sitemap contains 37 URLs on the default branch at the time of this audit.
- No `paycheck-calculator.html`, `payroll-calculator.html` or `salary-calculator.html` exists in the default branch.
- Homepage has a **Weekly Cash Flow** planner that projects paychecks, bills and running balance. That is cash-flow timing, not gross-to-net tax withholding.
- Existing Retirement Calculator / retirement content can be linked for 401(k) context, but the paycheck page should not duplicate retirement projections.

**Distinct page purpose:** “How much will I take home from this pay period?” versus “How will my income and bills affect my weekly cash balance?”

## 3. Competitor review

### ADP
- Salary and hourly paycheck calculators cover all 50 states.
- Hourly tool supports up to six hourly rates, pay frequency, filing status, withholding information and voluntary deductions.
- Salary tool explains gross-to-net, federal/state/local withholding, FICA, pre-tax and post-tax deductions.
- Strength: broad state coverage and recognized payroll expertise.
- Opportunity: USAJIO should not imitate ADP branding or promise exact payroll results; compete through clear assumptions, approachable UX and an auditable breakdown.

### PaycheckCity
- Offers salary, hourly, bonus, net-to-gross and dual-scenario calculators.
- Describes federal, state and local tax estimates, filing status, W-4 information and deductions.
- Hourly workflow supports multiple rates, check date, additional income, deductions and detailed withholding breakdown.
- Strength: broad payroll feature coverage.
- Opportunity: simpler guided flow, clear pay-frequency comparison and transparent explanation of each estimate.

### SmartAsset
- Appears among top organic results for the head term; branded query volume is significant.
- Treat as a strong SERP competitor. Avoid unsupported assumptions about its tax methodology unless independently inspected.

**SERP reality:** ADP and PaycheckCity have extensive authority and comprehensive state calculators. A thin federal-only calculator is unlikely to satisfy broad “paycheck calculator” intent. State coverage and tax-table freshness are product requirements, not optional polish.

## 4. Proposed product experience

### Core mode
One responsive page with:
1. **Salary mode:** annual salary, pay frequency and optional extra pay.
2. **Hourly mode:** regular hours/rate, overtime hours/rate and additional earnings.
3. **Paystub estimate:** gross pay, federal income tax withholding, Social Security, Medicare, state/local withholding (only for supported jurisdictions), pre-tax deductions, post-tax deductions and estimated net pay.
4. **Scenario comparison:** compare current and proposed salary/hourly rate or traditional 401(k) contribution changes.

### Inputs
- Pay date / tax year (default current supported tax year).
- Work state and local jurisdiction where required.
- Pay frequency: weekly (52), biweekly (26), semimonthly (24), monthly (12), quarterly (4), or custom pay periods where validated.
- Salary or hourly wages, hours, overtime and additional taxable earnings.
- Federal filing status and relevant W-4 fields: Step 2 checkbox, Step 3 credits, Step 4(a) other income, Step 4(b) deductions and Step 4(c) extra withholding.
- YTD Social Security wages for wage-base-aware estimates.
- Traditional 401(k), health insurance and other pre-tax deductions, each classified by tax treatment; post-tax deductions kept separate.
- Optional additional state/local withholding only where supported by published rules.

Do not request Social Security number, bank details, employer credentials, full W-4 image or other identity data. Do not store inputs or send financial values to analytics, URLs or server endpoints.

### Outputs
- Gross pay this period.
- Federal income tax withholding estimate.
- Social Security withholding and remaining wage-base amount.
- Medicare withholding and Additional Medicare withholding where applicable.
- State and local withholding (only if jurisdiction tables are verified and current).
- Pre-tax deductions and post-tax deductions.
- Estimated take-home pay.
- Effective withholding/deduction percentages.
- Annualized gross and net estimates, clearly marked as extrapolations.
- A plain-language explanation of what is included and excluded.

## 5. Tax methodology and data requirements

### Federal income tax withholding
- Use the IRS **Publication 15-T for the selected tax year**, not a generic marginal-bracket shortcut, for federal payroll withholding estimates.
- For 2026, Pub. 15-T includes updated withholding tables and updated Form W-4 fields reflecting P.L. 119-21. It provides percentage-method tables for automated payroll systems, including different schedules depending on the W-4 Step 2 checkbox.
- Model applicable filing status, pay frequency, W-4 Step 2, Step 3, Step 4(a), Step 4(b) and Step 4(c) fields exactly as the current IRS worksheet/table requires.
- Federal withholding is not the same as final annual income-tax liability or a guaranteed tax refund/balance due. Label it “estimated federal withholding”.

### FICA / payroll taxes (2026 reference values)
- Employee Social Security: 6.2% of covered wages up to the 2026 Social Security wage base of $184,500.
- Employee Medicare: 1.45% of covered wages, with no wage cap.
- Additional Medicare Tax: 0.9% on wages above the employer withholding threshold of $200,000. The employer withholding trigger is not the same as every employee's final filing-status threshold; explain reconciliation at tax filing.
- Standard employee Social Security + Medicare rate is 7.65% before any Additional Medicare Tax.
- Use YTD Social Security wages to estimate whether this paycheck crosses the wage base. Clearly explain that multiple-employer situations can create over-withholding that may be reconciled on the tax return.

### Pre-tax and post-tax deductions
- Do not treat every deduction as reducing every tax base.
- Traditional 401(k) elective deferrals generally reduce federal income-tax wages but remain subject to Social Security and Medicare taxes.
- Roth 401(k) contributions generally do not reduce federal income-tax or FICA wages.
- Qualified cafeteria-plan health premiums and HSA contributions can have different treatment depending on how they are provided and applicable rules.
- Require the user to choose a deduction category and show its assumed tax treatment; avoid a vague universal “pre-tax deduction” switch.

### State and local withholding — launch gate
- A credible all-US paycheck calculator needs state withholding tables for the selected tax year, filing statuses and pay frequencies, plus local tax rules where applicable.
- Create a jurisdiction source matrix before implementation: state revenue/tax authority, official 2026 withholding guide/table, effective date, supported filing statuses, locality coverage, last verified date, and test cases.
- Include all 50 states and DC only after each jurisdiction's official source is verified. Explicitly flag local jurisdictions not covered (e.g. local/city taxes) rather than silently returning zero.
- States without broad wage income tax still may have other payroll deductions or special local rules; “no state income tax” must not imply no deductions.
- If verified state data is not available for a jurisdiction, block the state-tax result and label the estimate federal/FICA-only. Do not publish an all-state accuracy claim prematurely.

### Formula architecture
- Gross salary per pay period = annual salary ÷ validated pay periods per year.
- Hourly gross = regular hours × regular rate + overtime hours × overtime rate + other taxable earnings. Overtime rate is user-entered or explicitly calculated from a clearly stated multiplier; do not assume every worker's overtime rules are identical.
- Net pay = gross pay − federal income-tax withholding − employee Social Security − employee Medicare − Additional Medicare withholding − supported state/local withholding − pre-tax deductions (according to tax category) − post-tax deductions.
- Social Security per check = 6.2% × the portion of this check's covered wages that remains under the annual $184,500 wage base, accounting for YTD covered wages.
- Medicare per check = 1.45% × Medicare wages; Additional Medicare withholding is modeled separately under employer withholding rules.
- Federal income-tax withholding must use the selected year's IRS Pub. 15-T worksheet/table algorithm. Do not replace with a simple annual marginal tax bracket formula.

## 6. Recommended MVP scope and phases

**MVP (only after data validation):**
- Salary and hourly inputs.
- Weekly / biweekly / semimonthly / monthly pay frequencies.
- Federal withholding using IRS Pub. 15-T for the supported year.
- FICA including Social Security wage-base tracking and Additional Medicare withholding.
- Explicitly classified traditional 401(k), Roth 401(k), health premium/HSA and post-tax deductions.
- State withholding only for jurisdictions with a verified official data table and automated regression tests.
- Clear breakdown, assumptions, update date, source links and non-advice disclaimer.

**Phase 2:**
- Complete 50-state + DC coverage and supported local-tax rules.
- Bonus / supplemental wage scenarios with the applicable IRS method.
- Multiple hourly rates, commissions and overtime.
- Compare two pay scenarios and a 401(k) contribution change.
- State-specific SEO landing pages only when each page adds useful, verified tax detail.

**Not in MVP:** employer payroll software, tax filing, W-4 filing/advice, self-employment tax estimation, multi-state residency allocation, complex stock compensation, tips-specific tax rules, garnishment legal calculations, or exact paystub reproduction.

## 7. SEO and content outline

**Suggested title:** Paycheck Calculator: Estimate Your Take-Home Pay | USAJIO  
**H1:** Paycheck Calculator  
**Suggested description:** Estimate your take-home pay from salary or hourly wages. See estimated federal, payroll and supported state taxes, deductions and net pay.

Recommended content:
1. What this paycheck calculator estimates.
2. Salary vs. hourly paycheck calculations.
3. Weekly vs. biweekly vs. semimonthly pay periods.
4. How federal withholding uses Form W-4 and IRS Pub. 15-T.
5. Social Security, Medicare and Additional Medicare.
6. How traditional vs. Roth 401(k) and health benefits affect taxable wages.
7. State and local withholding coverage / explicit exclusions.
8. Why take-home pay differs from final tax liability.
9. FAQs: gross vs. net pay, overtime, bonuses, pay frequency, W-4 changes, wage base and multiple jobs.
10. Official sources and tax-year review date.

Avoid “exact paycheck” or “guaranteed take-home” language. Include an editorial owner/reviewer, last updated date, tax-year label and correction process.

## 8. RPM and monetization note

- Earlier USAJIO niche planning used a broad Tax/Payroll Page RPM range of approximately **US $4–$12 per 1,000 pageviews** and India **US $0.45–$1.30**. These are broad planning assumptions only, not paycheck-calculator-specific verified benchmarks and not actual USAJIO RPM.
- The 2026-10-28 KWS report's $8.58 CPC is an advertiser-side estimate, not AdSense Page RPM.
- Actual USAJIO RPM cannot be known until AdSense is approved and real pageview/earnings data exists. Country mix, device, ad viewability, consent, seasonality and content quality will affect results.

## 9. QA and acceptance criteria

### Calculation tests
- Every supported pay frequency and tax year.
- IRS Pub. 15-T known-answer cases for all filing statuses and both W-4 Step 2 schedules.
- W-4 Step 3 credits and Step 4(a)/(b)/(c) adjustments.
- 2026 Social Security wage base below, at and crossing $184,500, including YTD wages.
- Medicare unlimited wage base and Additional Medicare withholding threshold crossing $200,000.
- Traditional vs. Roth 401(k) treatment; pre-tax benefits vs. post-tax deductions.
- Salary, hourly, overtime, multiple hourly rates and supplemental income.
- Zero/negative/empty/non-finite values, extremely high wages, rounding and pay-frequency edge cases.
- State/local known-answer cases for every enabled jurisdiction, including no-income-tax states and local-tax exclusions.
- Reconciliation: gross − taxes − deductions = net pay; annualized values reconcile to selected pay frequency.

### Quality / privacy
- 320px and desktop responsive layouts; keyboard navigation and visible focus.
- axe WCAG 2.1 A/AA, labels, accessible result announcements and readable tables.
- No console errors, broken local links, metadata or sitemap mismatch.
- No financial inputs sent to analytics, URLs, logs or third-party endpoints; no browser storage unless explicitly disclosed and approved.
- Tax-year tables and source links verified before each annual update.

### Release gates
- No state coverage claim until all enabled state tax tables are source-verified and tested.
- Do not mark tax accuracy “passed” based only on visual QA.
- Keep implementation on a feature branch and draft PR; no merge or live deployment without owner approval.

## 10. Sources

- KWS Trends, US Paycheck Calculator keyword report (updated 2026-10-28): https://www.kwstrends.com/keywords/us/paycheck-calculator
- KWS Trends, US ADP Paycheck Calculator report (updated 2026-10-28): https://www.kwstrends.com/keywords/us/adp-paycheck-calculator
- IRS Publication 15-T (2026), Federal Income Tax Withholding Methods: https://www.irs.gov/publications/p15t
- IRS Publication 505 (2026), Tax Withholding and Estimated Tax: https://www.irs.gov/publications/p505
- Social Security Administration, 2026 contribution and benefit base ($184,500) and rates: https://www.ssa.gov/OACT/COLA/cbb.html
- SSA, 2026 COLA Fact Sheet (FICA rates and Additional Medicare context): https://www.ssa.gov/cola/factsheets/2026.html
- ADP Hourly Paycheck Calculator: https://www.adp.com/resources/tools/calculators/hourly-paycheck-calculator
- ADP Salary Paycheck Calculator: https://www.adp.com/resources/tools/calculators/salary-paycheck-calculator
- PaycheckCity calculator suite: https://www.paycheckcity.com/calculator
- PaycheckCity hourly calculator: https://www.paycheckcity.com/calculator/hourly

---
**Decision:** Research and specification are complete. Implementation has not started. Owner review/approval is required before code changes.
