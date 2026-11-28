# USAJIO — Paycheck Withholding Known-Answer Fixtures (Research Only)

**Research date:** 2026-11-29  
**Branch:** `research/paycheck-calculator-2026-11-28`  
**Purpose:** Capture independently reproducible arithmetic examples from official state employer publications before implementation. These fixtures are not a certification that the cited state schedules are current for wages paid in 2026.

## Status and guardrails

- These are source-transcription and arithmetic fixtures only; no production calculator code is included.
- Kansas fixture reproduces the official KW-100 example, whose page currently labels withholding rates for wages paid on/after July 1, 2024.
- Delaware fixture reproduces the DOR regulations page's annualized example and tax computation table labeled effective January 1, 2025. The same page contains mixed-vintage parameters, and the standalone table index links older PDFs. Delaware remains blocked pending written DOR confirmation of the operative 2026 method and parameters.
- Do not enable either state for 2026 until official current-year applicability is confirmed and the fixture is independently reconciled with the agency's answer.
- Store money as integer cents or use decimal arithmetic. Avoid binary floating-point rounding. Preserve each authority's rounding convention.

## Kansas — percentage-method example from KW-100

**Authority:** [Kansas DOR KW-100](https://www.ksrevenue.gov/kw100.html)  
**Source vintage:** Rates for wages paid on and after July 1, 2024 (not a 2026-dated revision).

Inputs:
- Payroll period: semi-monthly (24 periods/year)
- Gross wages: $2,000.00
- Filing status: married
- K-4 allowances: 3 (employee + spouse + one dependent)
- Spouse has no income

Official calculation:
1. Married filing-joint allowance: $18,320 / 24 = $763.33 (rounded to cents in source table).
2. One dependent allowance: $2,320 / 24 = $96.67.
3. Total allowance: $860.00.
4. Net wage for percentage table: $2,000 - $860 = $1,140.
5. Married semi-monthly table: 5.2% of amount over $343.
6. Tax: ($1,140 - $343) × 5.2% = $41.444, reported by source as $41.44.
7. Optional whole-dollar withholding rounding described by source: $41.

Expected:
- Before optional whole-dollar rounding: **$41.44**
- If applying Kansas's stated whole-dollar rounding: **$41**

Checks:
- Allowance components sum to $860.
- Percentage threshold applies to net wages, not gross wages.
- Do not apply Kansas whole-dollar rounding to federal withholding or to other states.

## Delaware — annualized wage example from DOR regulations page

**Authority:** [Delaware DOR Employer's Guide, Section 17](https://revenue.delaware.gov/employers-guide-withholding-regulations-employers-duties/)  
**Source vintage:** Tax computation table labeled effective January 1, 2025; page also includes older parameter text. Not certified for 2026.

Inputs:
- Payroll period: weekly (52 periods/year)
- Weekly gross wages: $480.769230... (annualized gross exactly $25,000.00)
- Filing status: single
- Personal exemptions/allowances: 1
- Standard deduction shown in source: $3,250
- Personal exemption credit shown in source: $110

Official calculation:
1. Annualized gross wages: $25,000.
2. Taxable income: $25,000 - $3,250 = $21,750.
3. Tax using the table: $741 + (($21,750 - $20,000) × 5.2%) = $832.
4. Personal exemption credit: 1 × $110 = $110.
5. Annual tax after credit: $832 - $110 = $722.
6. Weekly withholding: $722 / 52 = $13.884615..., source reports **$13.88**.

Expected:
- Annual tax after credit: **$722.00**
- Weekly amount before cent rounding: $13.884615...
- Source-reported weekly amount: **$13.88**

Important caveats:
- The published source's example shows $25,000 annualized wages; the weekly gross input above is the exact annualized equivalent, not a quoted weekly wage from the source.
- Delaware's current official pages expose conflicting table vintages (2000 PDFs on the standalone index; §24 of the regulations page labels another series effective 2025/no changes from 2014). Section 17's standard deduction and $110 exemption credit also need current-year confirmation.
- This fixture is useful to test transcription of the published example only. It must not be treated as a 2026 state withholding expected result.

## Implementation acceptance criteria

- [ ] Agency confirms applicable 2026 schedule/method and parameter values.
- [ ] Independently derive expected values from source tables or formulas, not by calling the calculator implementation.
- [ ] Test boundary values immediately below, at, and above every bracket threshold.
- [ ] Test all supported pay frequencies and filing statuses.
- [ ] Test allowances, additional withholding, supplemental wages, nonresident allocation, and missing/invalid forms.
- [ ] Test state-specific rounding exactly as published.
- [ ] Keep federal, state, FICA, and state payroll-program deductions as separate line items.
- [ ] Add regression tests only after source vintage is certified; do not silently substitute zero tax for unsupported states.
