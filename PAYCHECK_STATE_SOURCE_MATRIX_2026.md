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
| Alaska | [Alaska Office of the State Assessor — Alaska Tax Facts (revised Nov. 4, 2026)](https://www.commerce.alaska.gov/web/dcra/officeofthestateassessor/alaskataxfacts) | Official state source explicitly states there is no personal state income tax. No Alaska personal-income-tax withholding should be calculated; federal withholding still applies | Employee UI and other payroll programs require separate validation |
| Arizona | [AZ Form A-4 (2026), official ADOR PDF](https://azdor.gov/sites/default/files/document/FORMS_WITHHOLDING_2026_A-4_f.pdf) — official URL located; reader returned 403 | Source located; extraction/tests pending | Not validated |
| Arkansas | [AR DFA 2026 Regular Income Tax Tables](https://www.dfa.arkansas.gov/wp-content/uploads/withholdTaxTablesRegularIncome_2026.pdf); [2026 employer instructions](https://www.dfa.arkansas.gov/wp-content/uploads/withholdInstructions_2026.pdf) | Official 2026 tables and instructions located; formula/table algorithm extraction pending | Not validated |
| California | EDD 2026 schedules captured above | Pending extraction/tests | Pending review |
| Colorado | [CO DR 1098 — 2026 withholding worksheet](https://tax.colorado.gov/sites/default/files/documents/DR_1098_Colorado_Withholding_Worksheet_for_Employees.pdf) | Source captured; algorithm/tests pending | Not validated |
| Connecticut | [CT DRS TPG-211 — 2026 withholding calculation rules](https://portal.ct.gov/-/media/drs/forms/2025/wth/tpg-211_1225.pdf) | Source captured; algorithm/tests pending | Not validated |
| Delaware | [DOR employer withholding regulations, §17 and §24](https://revenue.delaware.gov/employers-guide-withholding-regulations-employers-duties/); [current withholding-table index](https://revenue.delaware.gov/employers-guide-withholding-tables/); [2026 lookback thresholds](https://revenue.delaware.gov/business-tax-forms/lookback-period/) | DOR's regulations page labels its bracket tables “Effective January 1, 2025 (No changes from January 1, 2014)” and provides an annualized calculation formula; however the linked current-index PDFs are titled 2000-WIT and show a 2000 effective date, while §24 links files titled WITHHOLDING TY 2014.xls. Source versions conflict. No 2026-specific confirmation; do not enable until DOR clarifies which tables are operative for 2026 | DE Paid Leave payroll deduction needs separate source/tests |
| District of Columbia | [DC OTR 2026 D-40ES booklet](https://otr.cfo.dc.gov/sites/default/files/dc/sites/otr/publication/attachments/2026_D40ES_Book_wLinks04012026.pdf) | Official 2026 individual-tax booklet captured; employer withholding-specific method still needs confirmation | Not validated |
| Florida | [Florida DOR FAQ — no personal income tax](https://floridarevenue.com/faq/Pages/FAQDetails.aspx?FAQID=1466) | Official no-personal-income-tax statement captured; no state wage withholding income tax result subject to final payroll review | Other payroll programs/local rules not validated |
| Georgia | [GA DOR 2026 Employer's Withholding Tax Guide](https://dor.georgia.gov/document/document/2026-employers-tax-guide-updated-september-2026/download) | Source captured; algorithm/tests pending | Not validated |
| Hawaii | [Hawaii Revised Statutes §235-51](https://www.capitol.hawaii.gov/hrscurrent/Vol04_Ch0201-0257/HRS0235/HRS_0235-0051.htm) | Official statute located; reader returned 403; withholding guide still needed | Not validated |
| Idaho | [Idaho State Tax Commission — 2026 withholding tables updated July 31, 2026](https://tax.idaho.gov/pressrelease/withholding-tables-updated-for-2026/) | Official 2026 percentage and wage-bracket tables confirmed; table extraction/tests pending | Not validated |
| Illinois | IDOR IL-700-T 2026 captured above | Pending extraction/tests | Pending review |
| Indiana | [IN DOR Departmental Notice #1 (2026)](https://www.in.gov/dor/files/dn01.pdf) | Official 2026 rate/exemption notice captured; employer method still needs confirmation | County tax treatment needs source/test review |
| Iowa | [Iowa DOR 2026 withholding formula](https://revenue.iowa.gov/media/53/download?inline=) | Source captured; algorithm/tests pending | Not validated |
| Kansas | [Kansas DOR KW-100](https://www.ksrevenue.gov/kw100.html) | Current official page still exposes allowance values and withholding tables without a verified 2026 effective-date revision; prior July 1, 2024 rate note remains unresolved. Do not treat the live page as a verified 2026 schedule | 2026 rate/table refresh required |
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
| Nevada | [Nevada Department of Taxation — Income Tax in Nevada](https://tax.nv.gov/about-nevada-department-of-taxation/income-tax-in-nevada/) | Official source confirms no individual income tax on wages/salaries | No wage income-tax result only; other employer payroll taxes excluded |
| New Hampshire | [NH DRA — Interest & Dividends Tax](https://www.revenue.nh.gov/taxes-glance/interest-and-dividends-tax) | Official source confirms no W-2 wage income tax and I&D repeal after 2024 | No wage income-tax result only; other payroll programs excluded |
| New Jersey | [NJ DOL 2026 benefit-rate notice](https://www.nj.gov/labor/lwdhome/press/2025/20251229_newbenefitrates2026.shtml) | Employee payroll-program source captured; NJ income-tax withholding guide still pending | UI/TDI/FLI wage bases; formula/rates/tests pending |
| New Mexico | [NM TRD FYI-104 (rev. 11/2025; effective Jan. 1, 2026)](https://realfile.tax.newmexico.gov/FYI-104.pdf) — official file located; reader could not decode content type | Source located; extraction/tests pending | Not validated |
| New York | NYS / NYC / Yonkers official 2026 sources captured above | Pending extraction/tests | NYC and Yonkers sources found; address logic pending |
| North Carolina | [NC DOR NC-30 2026](https://www.ncdor.gov/income-tax-withholding-tables-and-instructions-employers/open) | Source captured; algorithm/tests pending | Not validated |
| North Dakota | [ND Office of State Tax Commissioner 2026 withholding booklet](https://www.tax.nd.gov/sites/www/files/documents/forms/individual/2026-iit/2026-income-tax-withholding-rates-booklet.pdf) | Source captured; algorithm/tests pending | Not validated |
| Ohio | Ohio Department of Taxation 2026 tables captured above | Pending extraction/tests | Municipal/local scope not validated |
| Oklahoma | [Oklahoma Tax Commission — 2026 OW-2 withholding tables](https://oklahoma.gov/content/dam/ok/en/tax/documents/resources/publications/businesses/withholding-tables/WHTables-2026.pdf); [withholding tax page](https://oklahoma.gov/tax/businesses/withholding.html) | Official 2026 payroll-period tables captured; extraction/tests pending | Not validated |
| Oregon | [Oregon DOR 2026 Withholding Tax Formulas, 150-206-436](https://www.oregon.gov/dor/forms/FormsPubs/withholding-tax-formulas_206-436_2026.pdf) | Source captured; algorithm/tests pending | Statewide Transit Tax/other payroll deductions need separate tests |
| Pennsylvania | [PA DCED Municipal Statistics — local withholding lookup](https://apps.dced.pa.gov/munstats-public/findlocaltax.aspx) | Local-tax official register captured; PA state withholding method still pending | Local EIT/LST lookup is address-specific; local coverage not implemented |
| Rhode Island | [RI Division of Taxation ADV 2025-22](https://tax.ri.gov/sites/g/files/xkgbur541/files/2025-11/ADV_2025_22_Inflation_Adjustments.pdf) | Official 2026 inflation-adjusted income thresholds located; employer withholding guide still pending | Not validated |
| South Carolina | [SC DOR WH-1603F (2026)](https://dor.sc.gov/sites/dor/files/forms/WH1603F_2026.pdf) | Source captured; algorithm/tests pending | Not validated |
| South Dakota | [SD DOR — Individual Taxes](https://dor.sd.gov/individuals/taxes/) | Official state tax page captured; wage withholding no-income-tax conclusion requires payroll-specific confirmation | Not validated |
| Tennessee | [Tennessee DOR GEN-34](https://revenue.support.tn.gov/hc/en-us/articles/360057595051-GEN-34-Income-Tax-Withholding) | Official source confirms no state income tax on earned income and no withholding requirements | No wage income-tax result only; other payroll programs excluded |
| Texas | [Texas Comptroller — Taxes](https://comptroller.texas.gov/taxes/) | Official tax landing page captured; employer/payroll no-income-tax scope needs final confirmation | Not validated |
| Utah | [Utah Tax Commission Publication 14](https://tax.utah.gov/forms-pubs/pub-14/) | Official withholding guide captured; algorithm/tests pending | Not validated |
| Vermont | [Vermont Department of Taxes — Withholding for Employers](https://tax.vermont.gov/business/withholding) | Official 2026 GB-1210-2026 instructions/tables listed; document extraction/tests pending | Child Care Contribution payroll deduction needs separate source/tests |
| Virginia | [Virginia employer withholding instructions](https://www.tax.virginia.gov/sites/default/files/vatax-pdf/employer-withholding-instructions.pdf) — official URL located; reader timed out | Source located; extraction/tests pending | Not validated |
| Washington | [WA Paid Leave Employer Wage Reporting and Premiums Toolkit (2026 update)](https://paidleave.wa.gov/app/uploads/2021/12/Employer-Wage-Reporting-and-Premiums-Toolkit-v25.1-2026.06.26.pdf) | Employee payroll-program source captured; state income-tax withholding not applicable but confirm other payroll items | Paid Leave and WA Cares employee shares/wage caps require test fixtures |
| West Virginia | [WV IT-100.2A, March 2026](https://tax.wv.gov/Documents/Withholding/it100.2a.pdf) | Source captured; algorithm/tests pending | Not validated |
| Wisconsin | [WI DOR Publication W-166 (Jan. 2026)](https://www.revenue.wi.gov/DOR%20Publications/pb166.pdf) | Source captured; algorithm/tests pending | Not validated |
| Wyoming | [Wyoming State Auditor — 2025 ACFR, Note 1](https://sao.wyo.gov/wp-content/uploads/2026/01/2025-ACFR-12.22.25.pdf) | Official state financial report explicitly states Wyoming does not impose income, earnings, or other taxes based on wages or other income. No Wyoming wage-income-tax withholding should be calculated; other payroll programs remain separate | Other employer payroll programs excluded pending review |

## Cross-jurisdiction payroll items to validate separately

- Federal withholding: IRS Publication 15-T (2026), including updated 2026 Form W-4 worksheets and both Step 2 schedules: https://www.irs.gov/publications/p15t
- Federal withholding guidance: IRS Publication 505 (2026): https://www.irs.gov/publications/p505
- Social Security wage base and rates: SSA 2026 contribution and benefit base: https://www.ssa.gov/OACT/COLA/cbb.html
- Additional Medicare / FICA: SSA 2026 COLA fact sheet: https://www.ssa.gov/cola/factsheets/2026.html
- State programs beyond income tax may include paid family/medical leave, disability, unemployment, long-term care, transit, and local occupational taxes. Each needs an official authority source, employee/employer split, wage cap, effective date and test.
- Secondary discovery leads only (not accepted as tax-data authority): EY's 2026 state supplemental/flat/highest withholding-rate report dated Aug. 28, 2026; a commercial state-by-state table index. These can help find official publications, but every rate/table must be checked against the primary agency source before use.

## Supplemental source verification — 2026-11-28

- Alaska: official Alaska Office of the State Assessor Tax Facts page (revised Nov. 4, 2026) explicitly states there is no personal state income tax. Mark state wage-income-tax withholding as not applicable, but separately validate unemployment insurance and any employee payroll deductions. Source: https://www.commerce.alaska.gov/web/dcra/officeofthestateassessor/alaskataxfacts.
- Wyoming: the 2025 State Auditor ACFR (Note 1) explicitly states the state does not impose income taxes, earnings taxes, or other taxes based on wages or other income. Mark state wage-income-tax withholding as not applicable, but separately validate employee payroll programs. Source: https://sao.wyo.gov/wp-content/uploads/2026/01/2025-ACFR-12.22.25.pdf.

- Delaware source reconciliation (2026-11-29): the current standalone withholding-table index links PDFs titled 2000-WIT.PDF (weekly.pdf / semi-mth.pdf), which show a 2000 effective date. Separately, the DOR regulations page §24 explicitly labels its own bracket-table series “Effective January 1, 2025 (No changes from January 1, 2014)” and links files titled WITHHOLDING TY 2014.xls (e.g. weekly16.pdf and semi-mth16.pdf). Section 17 provides an annualized calculation method and a 2025 tax computation table, but §17's exemption-credit and standard-deduction text includes older amounts. These sources are internally inconsistent / mixed-vintage. The 2026 lookback thresholds concern employer remittance frequency only. Do not infer 2026 validity; request written DOR confirmation of the operative employee withholding method and all current parameters. Sources: https://revenue.delaware.gov/employers-guide-withholding-tables/ ; https://revenue.delaware.gov/employers-guide-withholding-regulations-employers-duties/ ; https://revenuefiles.delaware.gov/docs/weekly.pdf ; https://revenuefiles.delaware.gov/docs/weekly16.pdf ; https://revenuefiles.delaware.gov/docs/semi-mth16.pdf.
- Kansas: the live official KW-100 guide provides a withholding method and allowance schedule, but this review did not find a clearly dated 2026 revision; the guide's effective-date note remains stale/ambiguous. Do not use as a 2026 source until Kansas DOR confirms the current schedule. Source: https://www.ksrevenue.gov/kw100.html.
- Alaska: the Alaska Office of the State Assessor's Tax Facts page, revised November 4, 2026, explicitly states there is no personal state income tax. This is adequate evidence for excluding a state wage-income-tax withholding calculation, but not for treating unemployment insurance or other payroll programs as zero. Source: https://www.commerce.alaska.gov/web/dcra/officeofthestateassessor/alaskataxfacts.
- Wyoming: the Wyoming Department of Revenue official site was reviewed, but no direct employer withholding guide or clear wage-income-tax statement was captured. The State Auditor report is not sufficient for a production tax rule. Keep the state unverified pending direct authority/statutory confirmation. Source reviewed: https://revenue.wyo.gov/.

## Research snapshot and next actions

- Official 2026 withholding or relevant payroll-source material is now captured/located for most jurisdictions. Direct current-year employer withholding guides are available for multiple states; a source link is not yet an implementation approval.
- Complete inventory created: 50 states + DC.
- Alaska and Wyoming now have official state-level evidence confirming no personal/wage income tax for this purpose; this does not clear separate employee payroll programs. Source-year gaps remain for Delaware (2026 employer remittance thresholds found, but 2026 employee withholding table not found) and Kansas (current-year rate version not confirmed). Several other jurisdictions have official sources located but still need algorithm extraction, local/payroll-program review and regression tests.
- No withholding formula has yet been implemented or independently validated for any state. “Source found” is not the same as calculation support.
- Next: capture official sources for the remaining jurisdictions in batches; record publication title, URL, effective date, method, filing-status inputs, pay-frequency tables, locality coverage, and source retrieval date. Then transcribe formulas/tables into versioned data with test fixtures and reviewer sign-off.
- Do not start state withholding code, state landing pages, sitemap changes, or all-state marketing claims until owner approval and source/test readiness.

### 2026-11-28 — Delaware/Kansas recheck and implementation guardrail

- Kansas DOR's live KW-100 page explicitly labels its wage-withholding rates as applicable to wages paid on and after July 1, 2024, and provides the percentage formula, K-4 allowances, payroll-frequency tables and rounding method. This is a usable official *method reference*, but no independently confirmed 2026 revision was found; do not label it a 2026-issued table. Source: https://ksrevenue.gov/kw100.html.
- Delaware Division of Revenue's official withholding-tables landing page lists daily, weekly, biweekly, semimonthly and monthly bracket tables. The page itself does not establish that these are revised for 2026; the previously observed 2025 effective-date gap remains open. Source: https://revenue.delaware.gov/employers-guide-withholding-tables/.
- Validation: checked the two current official agency pages on 2026-11-28; no independent known-answer calculation or automated regression test performed.
- Release gate remains unchanged: no state result is enabled until the relevant current-year effective dates, employer method, state certificate fields, employee payroll deductions and test cases are validated. Research only; no calculator implementation or production deployment.


### 2026-11-29 — Direct inspection of Delaware withholding table PDFs
- [x] Opened the actual official Delaware weekly and semi-monthly table PDFs linked from the current Division of Revenue withholding-table index.
- [x] Both PDFs explicitly state “EFFECTIVE JANUARY 1, 2000”; this supersedes the earlier assumption that the live tables might be 2025-effective. They are legacy tables and must not be treated as a verified 2026 schedule.
- [x] Confirmed the 2026 lookback page is about employer remittance filing frequency, not employee wage withholding calculation.
- [ ] Obtain written Delaware DOR confirmation or a current employee withholding publication before supporting Delaware calculations.
- [ ] Kansas KW-100 remains a July 1, 2024 schedule; obtain a 2026-current confirmation/publication before treating it as current.
- Sources: https://revenuefiles.delaware.gov/docs/weekly.pdf ; https://revenuefiles.delaware.gov/docs/semi-mth.pdf ; https://revenue.delaware.gov/employers-guide-withholding-tables/.


- Kansas detail (2026-11-29): the current KW-100 landing page labels its withholding rates effective July 1, 2024; the official PDF's percentage-method tables retain a Jan. 1, 2021 effective-date note. Kansas FY2026 Circular 26-P-014 is explicitly for federal withholding tables, so it is not evidence of a Kansas state withholding update. The current KW-100 remains the best official method reference, but no 2026-specific state schedule or confirmation was found. Sources: https://ksrevenue.gov/kw100.html ; https://www.ksrevenue.gov/pdf/kw100.pdf ; https://admin.ks.gov/offices/accounts-reports/informational-messages-and-circulars/payroll-circulars/p-fy-2026a.


### 2026-11-29 — Delaware DOR source reconciliation (second pass)
- [x] Compared both official DOR publication paths rather than treating the standalone table index as the only source.
- [x] Standalone index links weekly/semi-monthly PDFs titled `2000-WIT.PDF`, with 2000 effective-date content.
- [x] Regulations page §24 separately labels its own table series “Effective January 1, 2025 (No changes from January 1, 2014)” and links PDFs titled “WITHHOLDING TY 2014.xls” (weekly16.pdf, semi-mth16.pdf).
- [x] Section 17 also exposes an annualized method and a 2025 tax computation table, but surrounding standard-deduction/exemption-credit text includes older values. Treat as mixed-vintage evidence, not a clean 2026 spec.
- [ ] Ask Delaware DOR to confirm in writing which payroll tables/method and parameters apply to wages paid in 2026, including standard deduction, credits/allowances, rounding and nonresident treatment.
- [ ] Keep Delaware disabled in product scope until the source conflict and current parameters are resolved.
- Evidence: https://revenue.delaware.gov/employers-guide-withholding-tables/ ; https://revenue.delaware.gov/employers-guide-withholding-regulations-employers-duties/ ; https://revenuefiles.delaware.gov/docs/weekly.pdf ; https://revenuefiles.delaware.gov/docs/weekly16.pdf ; https://revenuefiles.delaware.gov/docs/semi-mth16.pdf.
