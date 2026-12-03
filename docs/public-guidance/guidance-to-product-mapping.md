# Public Guidance → USAJIO Product Mapping

**Decision date:** 2026-12-03  
**Principle:** Public guidance enriches the existing USAJIO product roadmap. It does not replace, shrink, or remove the planned calculators, Cashflow Collision Radar, or other finance tools.

## Product direction

Keep the existing USAJIO finance tools and planned calculators. Add a contextual evidence layer that surfaces official guidance and research only when it materially relates to the user's current tool, calculation, selected situation, or detected risk.

The experience is:

1. User opens a calculator, planner, or Radar.
2. The tool calculates or detects a condition using its own documented rules.
3. USAJIO checks the curated evidence catalog for relevant official resources or research.
4. If a genuine match exists, show a compact "Related official guidance" panel.
5. Explain why it matches, show jurisdiction/date/caveats, and link to the original source.
6. If no reviewed source matches, show no panel. Never force a connection.

## Mapping matrix

| USAJIO tool / situation | Potentially relevant official material | Display rule |
|---|---|---|
| Cashflow Collision Radar: multiple bills clustered together | CFPB bill calendar, bill prioritization and cash-flow budget tools | Show when user has bill timing/cash-flow pressure; say it is an educational resource, not a directive to skip payment. |
| Cashflow Radar: variable or irregular income | CFPB income tracking and cash-flow adjustment worksheets | Show when user selects variable income or enters non-regular pay dates. |
| Emergency fund / savings calculator | CFPB emergency savings resources; Federal Reserve SHED emergency-expense findings | Separate official educational guidance from survey statistics; do not treat survey results as personal advice. |
| Debt payoff calculator | CFPB debt collection, credit card, and debt management educational resources | Match by debt type and situation; do not infer legal rights without state/federal context. |
| Credit / loan calculator | CFPB loan and credit education; relevant official disclosures | Show only if source applies to the product and jurisdiction. |
| Mortgage / housing calculator | HUD housing counseling and foreclosure prevention resources | Show when user selects housing hardship or mortgage distress; do not claim eligibility. |
| Tax / paycheck calculator | IRS withholding estimator and official tax guidance | Display tax-year clearly; link out for current rules; never present a rough calculator as a tax determination. |
| Fraud or suspicious financial offer | FTC scam resources and relevant regulator alerts | Show when user explicitly selects scam/fraud concern or content matches reviewed alert taxonomy. |
| Retirement calculator | Social Security Administration and IRS retirement resources | Match age/product context; preserve tax-year and eligibility caveats. |
| Student loan calculator | Federal Student Aid / Department of Education official loan guidance | Match loan type and current program status; verify current program details before publication. |

## Current official examples to seed and verify

- CFPB Your Money, Your Goals toolkit: https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/
- CFPB adult financial education tools and resources: https://www.consumerfinance.gov/consumer-tools/educator-tools/adult-financial-education/tools-and-resources/
- Federal Reserve SHED 2025 report page: https://www.federalreserve.gov/consumerscommunities/shed.htm
- Federal Reserve 2025 report executive summary (published May 2026): https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-executive-summary.htm
- Treasury / FLEC 2026 National Strategy announcement (October 2, 2026): https://home.treasury.gov/news/press-releases/sb0646
- Treasury / FLEC official program page: https://home.treasury.gov/policy-issues/consumer-policy/financial-literacy-and-education-commission
- FTC consumer resources: https://consumer.ftc.gov/
- IRS official guidance: https://www.irs.gov/
- HUD housing counseling: https://www.hud.gov/counseling
- Federal Student Aid: https://studentaid.gov/

## Editorial rules for contextual cards

Every card must include:
- Issuing organization and source type.
- Official source link.
- Publication/update date if stated by publisher.
- Date checked by USAJIO.
- Applicable jurisdiction and audience.
- Why it is shown in this tool.
- What it does not establish.
- USAJIO is independent and is not endorsed by the issuing agency.

Do not display:
- A generic government logo that could imply endorsement.
- An unverified claim that a user qualifies for a benefit, relief, or legal protection.
- An old guide as current without a visible date/caveat.
- A source merely because it contains a similar keyword.
- A government recommendation of a particular commercial product unless the source explicitly says so.

## Example UX copy

**Related official guidance**

"Your forecast shows several bills due close together. The CFPB has a bill-calendar and cash-flow budgeting toolkit that can help you organize due dates and expected income."

"Why you're seeing this: You entered multiple recurring bills within the same pay period."

"Source: Consumer Financial Protection Bureau · Toolkit · Publisher's update date: June 2020 · USAJIO checked: December 3, 2026."

"USAJIO summary, not government advice. Review the official source for current details."

## Scope guardrail

Do not remove or defer the previously planned calculators because of this evidence layer. The calculators remain core product functionality. Government guidance is an optional, relevant supporting layer. Implementation order should be based on the existing product roadmap and dependencies, not on the addition of this research feature.
