# USAJIO — 2026 State Paycheck Withholding Source Matrix

**Research date:** 2026-11-28  
**Branch:** `research/paycheck-calculator-2026-11-28`  
**Purpose:** Evidence register for the proposed US paycheck calculator. This is a source-discovery and validation tracker, not executable tax data.

## Release rule

A jurisdiction is **not enabled** merely because a general tax rate or a third-party calculator exists. Before enabling a state result, archive and review that state's official tax authority's current-year employer withholding guide/table/formula, confirm effective dates and pay frequencies, map filing status and W-4/state certificate inputs, model any relevant locality and employee payroll programs, and add independently checked known-answer tests. If the official source is not verified, the UI must explicitly omit that jurisdiction's state/local withholding estimate; it must never silently return $0 or imply all-state coverage.

## Verified primary-source entries (2026)

| Jurisdiction | Official authority / source | 2026 evidence and scope | Status |
|---|---|---|---|
| California | [California EDD — 2026 Withholding Schedules, Method A](https://edd.ca.gov/siteassets/files/pdf_pub_ctr/26metha.pdf) | 2026 wage-bracket tables and Method B exact calculation method; Method A is limited to wages below $1 million and not intended for computer calculation. DE 4 / W-4 interaction requires careful implementation. | **Source found; algorithm extraction and tests pending** |
| Illinois | [Illinois Department of Revenue — 2026 IL-700-T](https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html) | Effective Jan. 1, 2026; 4.95% rate, $2,925 exemption allowance, tables by payroll period and allowance; formula method also published. | **Source found; algorithm extraction and tests pending** |
| New York | [NY Department of Taxation and Finance — 2026 withholding tax rate changes](https://www.tax.ny.gov/bus/wt/rate.htm); [NYS-50-T-NYS (1/26)](https://www.tax.ny.gov/pdf/publications/withholding/nys50_t_nys.pdf); [NYC table index](https://www.tax.ny.gov/forms/withholding_cur_forms.htm); [Yonkers table index](https://www.tax.ny.gov/forms/withholding_cur_forms.htm) | 2026 NYS, NYC and Yonkers tables/methods effective Jan. 1, 2026; NYS rates revised; NYC tables retained without legislative rate changes. Local residency/address allocation is material. | **State and named local sources found; algorithm extraction and tests pending** |
| Ohio | [Ohio Department of Taxation — Employer Withholding](https://tax.ohio.gov/business/employer-withholding); [2026 percentage method](https://dam.assets.ohio.gov/image/upload/tax.ohio.gov/employer_withholding/2026%20Withholding%20Tables/WHT_PercentageMethod_2026.pdf) | New tables effective Aug. 1, 2026, with separate payroll-period tables and optional methods. Ohio municipal/local tax coverage is not established by this state source. | **State source found; algorithm extraction and local-tax review pending** |

## State / district inventory

The following list is the complete 50-state + DC scope. Unless named in the verified-source table above, each row remains **unverified**: no current 2026 official employer withholding publication has yet been captured and reviewed in this project. This is deliberately not a claim that the jurisdiction has no income tax or no payroll deduction.

| Jurisdiction | 2026 official employer withholding source | State algorithm | Local / employee payroll programs |
|---|---|---|---|
| Alabama | Pending discovery | Not validated | Not validated |
| Alaska | Pending discovery | Not validated | Not validated |
| Arizona | Pending discovery | Not validated | Not validated |
| Arkansas | Pending discovery | Not validated | Not validated |
| California | EDD 2026 schedules captured above | Pending extraction/tests | Pending review |
| Colorado | Pending discovery | Not validated | Not validated |
| Connecticut | Pending discovery | Not validated | Not validated |
| Delaware | Pending discovery | Not validated | Not validated |
| District of Columbia | Pending discovery | Not validated | Not validated |
| Florida | Pending discovery | Not validated | Not validated |
| Georgia | Pending discovery | Not validated | Not validated |
| Hawaii | Pending discovery | Not validated | Not validated |
| Idaho | Pending discovery | Not validated | Not validated |
| Illinois | IDOR IL-700-T 2026 captured above | Pending extraction/tests | Pending review |
| Indiana | Pending discovery | Not validated | Not validated |
| Iowa | Pending discovery | Not validated | Not validated |
| Kansas | Pending discovery | Not validated | Not validated |
| Kentucky | Pending discovery | Not validated | Not validated |
| Louisiana | Pending discovery | Not validated | Not validated |
| Maine | Pending discovery | Not validated | Not validated |
| Maryland | Pending discovery | Not validated | Not validated |
| Massachusetts | Pending discovery | Not validated | Not validated |
| Michigan | Pending discovery | Not validated | Not validated |
| Minnesota | Pending discovery | Not validated | Not validated |
| Mississippi | Pending discovery | Not validated | Not validated |
| Missouri | Pending discovery | Not validated | Not validated |
| Montana | Pending discovery | Not validated | Not validated |
| Nebraska | Pending discovery | Not validated | Not validated |
| Nevada | Pending discovery | Not validated | Not validated |
| New Hampshire | Pending discovery | Not validated | Not validated |
| New Jersey | Pending discovery | Not validated | Not validated |
| New Mexico | Pending discovery | Not validated | Not validated |
| New York | NYS / NYC / Yonkers official 2026 sources captured above | Pending extraction/tests | NYC and Yonkers sources found; address logic pending |
| North Carolina | Pending discovery | Not validated | Not validated |
| North Dakota | Pending discovery | Not validated | Not validated |
| Ohio | Ohio Department of Taxation 2026 tables captured above | Pending extraction/tests | Municipal/local scope not validated |
| Oklahoma | Pending discovery | Not validated | Not validated |
| Oregon | Pending discovery | Not validated | Not validated |
| Pennsylvania | Pending discovery | Not validated | Not validated |
| Rhode Island | Pending discovery | Not validated | Not validated |
| South Carolina | Pending discovery | Not validated | Not validated |
| South Dakota | Pending discovery | Not validated | Not validated |
| Tennessee | Pending discovery | Not validated | Not validated |
| Texas | Pending discovery | Not validated | Not validated |
| Utah | Pending discovery | Not validated | Not validated |
| Vermont | Pending discovery | Not validated | Not validated |
| Virginia | Pending discovery | Not validated | Not validated |
| Washington | Pending discovery | Not validated | Not validated |
| West Virginia | Pending discovery | Not validated | Not validated |
| Wisconsin | Pending discovery | Not validated | Not validated |
| Wyoming | Pending discovery | Not validated | Not validated |

## Cross-jurisdiction payroll items to validate separately

- Federal withholding: IRS Publication 15-T (2026), including updated 2026 Form W-4 worksheets and both Step 2 schedules: https://www.irs.gov/publications/p15t
- Federal withholding guidance: IRS Publication 505 (2026): https://www.irs.gov/publications/p505
- Social Security wage base and rates: SSA 2026 contribution and benefit base: https://www.ssa.gov/OACT/COLA/cbb.html
- Additional Medicare / FICA: SSA 2026 COLA fact sheet: https://www.ssa.gov/cola/factsheets/2026.html
- State programs beyond income tax may include paid family/medical leave, disability, unemployment, long-term care, transit, and local occupational taxes. Each needs an official authority source, employee/employer split, wage cap, effective date and test.
- Secondary discovery leads only (not accepted as tax-data authority): EY's 2026 state supplemental/flat/highest withholding-rate report dated Aug. 28, 2026; a commercial state-by-state table index. These can help find official publications, but every rate/table must be checked against the primary agency source before use.

## Research snapshot and next actions

- Official 2026 source captured: 4 jurisdictions (CA, IL, NY including NYC/Yonkers, OH).
- Complete inventory created: 50 states + DC.
- Remaining source discovery: 47 jurisdictions.
- No withholding formula has yet been implemented or independently validated for any state. “Source found” is not the same as calculation support.
- Next: capture official sources for the remaining jurisdictions in batches; record publication title, URL, effective date, method, filing-status inputs, pay-frequency tables, locality coverage, and source retrieval date. Then transcribe formulas/tables into versioned data with test fixtures and reviewer sign-off.
- Do not start state withholding code, state landing pages, sitemap changes, or all-state marketing claims until owner approval and source/test readiness.
