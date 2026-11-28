# USAJIO — 2026 State Paycheck Withholding Source Matrix

**Research date:** 2026-11-28  
**Branch:** `research/paycheck-calculator-2026-11-28`  
**Purpose:** Evidence register for the proposed US paycheck calculator. This is a source-discovery and validation tracker, not executable tax data.

## Release rule

A jurisdiction is **not enabled** merely because a general tax rate or a third-party calculator exists. Before enabling a state result, archive and review that state's official tax authority's current-year employer withholding guide/table/formula, confirm effective dates and pay frequencies, map filing status and W-4/state certificate inputs, model any relevant locality and employee payroll programs, and add independently checked known-answer tests. If the official source is not verified, the UI must explicitly omit that jurisdiction's state/local withholding estimate; it must never silently return $0 or imply all-state coverage.

## Verified primary-source entries (2026)

| Jurisdiction | Official authority / source | 2026 evidence and scope | Status |
|---|---|---|---|
| California | [EDD 2026 schedules](https://edd.ca.gov/siteassets/files/pdf_pub_ctr/26metha.pdf) captured above | Source found; algorithm extraction and tests pending | SDI source/rate review pending |
| Illinois | [IDOR IL-700-T 2026](https://tax.illinois.gov/forms/withholding/currentyear/il-700-t-withholding-guide-tables.html) captured above | Source found; algorithm extraction/tests pending | Local review pending |
| New York | [NYS-50-T-NYS (1/26)](https://www.tax.ny.gov/pdf/publications/withholding/nys50_t_nys.pdf), [NYC/Yonkers 2026 publication index](https://www.tax.ny.gov/forms/withholding_cur_forms.htm) captured above | Source found; algorithm extraction/tests pending | NYC and Yonkers address logic/tests pending |
| Ohio | [Ohio DOR 2026 employer withholding tables](https://tax.ohio.gov/business/employer-withholding) captured above | Source found; algorithm extraction/tests pending | Municipal/local coverage not validated |

## State / district inventory

The following list is the complete 50-state + DC scope. Unless named in the verified-source table above, each row remains **unverified**: no current 2026 official employer withholding publication has yet been captured and reviewed in this project. This is deliberately not a claim that the jurisdiction has no income tax or no payroll deduction.

| Jurisdiction | 2026 official employer withholding source | State algorithm | Local / employee payroll programs |
|---|---|---|---|
| Alabama | [AL DOR — Withholding Tax Tables and Instructions, revised Jan. 2026](https://www.revenue.alabama.gov/wp-content/uploads/2026/01/whbooklet_0126.pdf) | Source captured; algorithm/local tax review pending | Local occupational taxes excluded pending review |
| Alaska | Pending discovery | Not validated | Not validated |
| Arizona | [AZ Form A-4 (2026), official ADOR PDF](https://azdor.gov/sites/default/files/document/FORMS_WITHHOLDING_2026_A-4_f.pdf) — official URL located; reader returned 403 | Source located; extraction/tests pending | Not validated |
| Arkansas | Pending discovery (a third-party lead pointed to a legacy PDF, not accepted as 2026 source) | Not validated | Not validated |
| California | EDD 2026 schedules captured above | Pending extraction/tests | Pending review |
| Colorado | [CO DR 1098 — 2026 withholding worksheet](https://tax.colorado.gov/sites/default/files/documents/DR_1098_Colorado_Withholding_Worksheet_for_Employees.pdf) | Source captured; algorithm/tests pending | Not validated |
| Connecticut | [CT DRS TPG-211 — 2026 withholding calculation rules](https://portal.ct.gov/-/media/drs/forms/2025/wth/tpg-211_1225.pdf) | Source captured; algorithm/tests pending | Not validated |
| Delaware | Pending discovery | Not validated | Not validated |
| District of Columbia | [DC OTR 2026 D-40ES booklet](https://otr.cfo.dc.gov/sites/default/files/dc/sites/otr/publication/attachments/2026_D40ES_Book_wLinks04012026.pdf) | Official 2026 individual-tax booklet captured; employer withholding-specific method still needs confirmation | Not validated |
| Florida | [Florida DOR](https://floridarevenue.com/taxes/) — official landing page; no individual wage-income tax lead, specific employer-payroll confirmation pending | No state income-tax result not yet enabled | Other payroll programs/local rules not validated |
| Georgia | [GA DOR 2026 Employer's Withholding Tax Guide](https://dor.georgia.gov/document/document/2026-employers-tax-guide-updated-september-2026/download) | Source captured; algorithm/tests pending | Not validated |
| Hawaii | [Hawaii Revised Statutes §235-51](https://www.capitol.hawaii.gov/hrscurrent/Vol04_Ch0201-0257/HRS0235/HRS_0235-0051.htm) | Official statute located; reader returned 403; withholding guide still needed | Not validated |
| Idaho | Pending discovery | Not validated | Not validated |
| Illinois | IDOR IL-700-T 2026 captured above | Pending extraction/tests | Pending review |
| Indiana | [IN DOR Departmental Notice #1 (2026)](https://www.in.gov/dor/files/dn01.pdf) | Official 2026 rate/exemption notice captured; employer method still needs confirmation | County tax treatment needs source/test review |
| Iowa | [Iowa DOR 2026 withholding formula](https://revenue.iowa.gov/media/53/download?inline=) | Source captured; algorithm/tests pending | Not validated |
| Kansas | Pending discovery | Not validated | Not validated |
| Kentucky | [KY 2026 Withholding Tax Formula](https://revenue.ky.gov/Forms/2026%20Withholding%20Formula.pdf) | Source captured; algorithm/tests pending | Local occupational tax coverage not validated |
| Louisiana | [LA DOR R-1306 (1/26)](https://dam.ldr.la.gov/taxforms/1306-1-26.pdf) | Source captured; algorithm/tests pending | Not validated |
| Maine | [Maine Revenue Services 2026 withholding tables](https://www.maine.gov/revenue/sites/maine.gov.revenue/files/inline-files/26_wh_tab_instr.pdf) — official URL located; reader returned 403 | Source located; extraction/tests pending | Not validated |
| Maryland | [Maryland Comptroller — 2026 state and local withholding information](https://www.marylandcomptroller.gov/content/dam/mdcomp/md/state-payroll/memos/2026/2026-maryland-state-and-local-withholding-information.pdf) | Source captured; algorithm/tests pending | County/local rates included in source; mapping/tests pending |
| Massachusetts | [MA Circular M 2026](https://www.mass.gov/doc/massachusetts-circular-m-income-tax-withholding-tables-at-50-effective-january-1-2026/download) — official URL located; reader returned 403 | Source located; extraction/tests pending | Not validated |
| Michigan | [Michigan Form 446 — 2026 Withholding Guide](https://www.michigan.gov/taxes/-/media/Project/Websites/taxes/Forms/SUW/TY2026/446_Withholding-Guide_2026.pdf) | Source captured; algorithm/tests pending | City income-tax coverage needs review |
| Minnesota | [MN DEED 2026 Paid Leave premium designation](https://mn.gov/deed/assets/paid-leave-small-employer-premium-rate-designation-acc_tcm1045-716947.pdf) | Employee payroll program source captured; state income-tax withholding source still pending | Paid Leave program only; income-tax/local scope pending |
| Mississippi | [MS DOR Publication 89-700-25-1 (revised Jan. 13, 2026)](https://www.dor.ms.gov/sites/default/files/tax-forms/business/89700251revised1.13.2026.pdf) | Source captured; algorithm/tests pending | Not validated |
| Missouri | [MO DOR 2026 Withholding Formula](https://dor.mo.gov/forms/Withholding%20Formula_2026.pdf) | Source captured; algorithm/tests pending | Not validated |
| Montana | [Montana Employer and Information Agent Guide](https://revenuefiles.mt.gov/files/Forms/Montana_Employer_and_Information_Agent_Guide_with_Tax_Tables.pdf) | Official guide captured; confirm exact 2026 table/version and algorithm before use | Not validated |
| Nebraska | [NE DOR Circular EN 2026 percentage method tables](https://revenue.nebraska.gov/sites/revenue.nebraska.gov/files/doc/business/Cir_En_2025/2026_percent.pdf) | Source captured; algorithm/tests pending | Not validated |
| Nevada | Pending primary employer-tax source verification; no individual wage income tax lead only | Not validated | Not validated |
| New Hampshire | Pending primary employer-tax source verification; no wage income tax lead only | Not validated | Not validated |
| New Jersey | [NJ DOL 2026 benefit-rate notice](https://www.nj.gov/labor/lwdhome/press/2025/20251229_newbenefitrates2026.shtml) | Employee payroll-program source captured; NJ income-tax withholding guide still pending | UI/TDI/FLI wage bases; formula/rates/tests pending |
| New Mexico | [NM TRD FYI-104 (rev. 11/2025; effective Jan. 1, 2026)](https://realfile.tax.newmexico.gov/FYI-104.pdf) — official file located; reader could not decode content type | Source located; extraction/tests pending | Not validated |
| New York | NYS / NYC / Yonkers official 2026 sources captured above | Pending extraction/tests | NYC and Yonkers sources found; address logic pending |
| North Carolina | [NC DOR NC-30 2026](https://www.ncdor.gov/income-tax-withholding-tables-and-instructions-employers/open) | Source captured; algorithm/tests pending | Not validated |
| North Dakota | [ND Office of State Tax Commissioner 2026 withholding booklet](https://www.tax.nd.gov/sites/www/files/documents/forms/individual/2026-iit/2026-income-tax-withholding-rates-booklet.pdf) | Source captured; algorithm/tests pending | Not validated |
| Ohio | Ohio Department of Taxation 2026 tables captured above | Pending extraction/tests | Municipal/local scope not validated |
| Oklahoma | Pending discovery | Not validated | Not validated |
| Oregon | [Oregon DOR 2026 Withholding Tax Formulas, 150-206-436](https://www.oregon.gov/dor/forms/FormsPubs/withholding-tax-formulas_206-436_2026.pdf) | Source captured; algorithm/tests pending | Statewide Transit Tax/other payroll deductions need separate tests |
| Pennsylvania | [PA DCED Municipal Statistics — local withholding lookup](https://apps.dced.pa.gov/munstats-public/findlocaltax.aspx) | Local-tax official register captured; PA state withholding method still pending | Local EIT/LST lookup is address-specific; local coverage not implemented |
| Rhode Island | [RI Division of Taxation ADV 2025-22](https://tax.ri.gov/sites/g/files/xkgbur541/files/2025-11/ADV_2025_22_Inflation_Adjustments.pdf) | Official 2026 inflation-adjusted income thresholds located; employer withholding guide still pending | Not validated |
| South Carolina | [SC DOR WH-1603F (2026)](https://dor.sc.gov/sites/dor/files/forms/WH1603F_2026.pdf) | Source captured; algorithm/tests pending | Not validated |
| South Dakota | [SD DOR — Individual Taxes](https://dor.sd.gov/individuals/taxes/) | Official state tax page captured; wage withholding no-income-tax conclusion requires payroll-specific confirmation | Not validated |
| Tennessee | Pending primary employer-tax source verification; no wage income tax lead only | Not validated | Not validated |
| Texas | [Texas Comptroller — Taxes](https://comptroller.texas.gov/taxes/) | Official tax landing page captured; employer/payroll no-income-tax scope needs final confirmation | Not validated |
| Utah | [Utah Tax Commission Publication 14](https://tax.utah.gov/forms-pubs/pub-14/) | Official withholding guide captured; algorithm/tests pending | Not validated |
| Vermont | Pending discovery | Not validated | Not validated |
| Virginia | [Virginia employer withholding instructions](https://www.tax.virginia.gov/sites/default/files/vatax-pdf/employer-withholding-instructions.pdf) — official URL located; reader timed out | Source located; extraction/tests pending | Not validated |
| Washington | [WA Paid Leave Employer Wage Reporting and Premiums Toolkit (2026 update)](https://paidleave.wa.gov/app/uploads/2021/12/Employer-Wage-Reporting-and-Premiums-Toolkit-v25.1-2026.06.26.pdf) | Employee payroll-program source captured; state income-tax withholding not applicable but confirm other payroll items | Paid Leave and WA Cares employee shares/wage caps require test fixtures |
| West Virginia | [WV IT-100.2A, March 2026](https://tax.wv.gov/Documents/Withholding/it100.2a.pdf) | Source captured; algorithm/tests pending | Not validated |
| Wisconsin | [WI DOR Publication W-166 (Jan. 2026)](https://www.revenue.wi.gov/DOR%20Publications/pb166.pdf) | Source captured; algorithm/tests pending | Not validated |
| Wyoming | Pending primary employer-tax source verification; no wage income tax lead only | Not validated | Not validated |

## Cross-jurisdiction payroll items to validate separately

- Federal withholding: IRS Publication 15-T (2026), including updated 2026 Form W-4 worksheets and both Step 2 schedules: https://www.irs.gov/publications/p15t
- Federal withholding guidance: IRS Publication 505 (2026): https://www.irs.gov/publications/p505
- Social Security wage base and rates: SSA 2026 contribution and benefit base: https://www.ssa.gov/OACT/COLA/cbb.html
- Additional Medicare / FICA: SSA 2026 COLA fact sheet: https://www.ssa.gov/cola/factsheets/2026.html
- State programs beyond income tax may include paid family/medical leave, disability, unemployment, long-term care, transit, and local occupational taxes. Each needs an official authority source, employee/employer split, wage cap, effective date and test.
- Secondary discovery leads only (not accepted as tax-data authority): EY's 2026 state supplemental/flat/highest withholding-rate report dated Aug. 28, 2026; a commercial state-by-state table index. These can help find official publications, but every rate/table must be checked against the primary agency source before use.

## Research snapshot and next actions

- Official 2026 withholding sources or closely related payroll-source material captured/located across 30+ jurisdictions; source types and fetch limitations are individually marked in the inventory. Direct employer withholding guides are captured for multiple states, but only four were in the initial fully reviewed subset.
- Complete inventory created: 50 states + DC.
- Source discovery remains incomplete for a smaller subset; several other jurisdictions have partial sources (e.g. payroll-program notices or income-tax booklets) but still lack verified employer withholding algorithms.
- No withholding formula has yet been implemented or independently validated for any state. “Source found” is not the same as calculation support.
- Next: capture official sources for the remaining jurisdictions in batches; record publication title, URL, effective date, method, filing-status inputs, pay-frequency tables, locality coverage, and source retrieval date. Then transcribe formulas/tables into versioned data with test fixtures and reviewer sign-off.
- Do not start state withholding code, state landing pages, sitemap changes, or all-state marketing claims until owner approval and source/test readiness.
