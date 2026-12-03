# Product Requirements — Public Guidance & Action Center

**Version:** 0.1  
**Audience:** U.S. households and working people  
**Related product:** Cashflow Collision Radar

## 1. Product concept
A source-first public financial guidance center that helps a person find relevant government-published and credible research resources, understand them in plain language, and connect them to their current situation.

The service does not issue official guidance. It explains and routes users to the original source.

## 2. User problems
- Official information is spread across many agency websites.
- People do not know which guide applies to their situation.
- Guidance may be old, geographically limited, or intended for a different population.
- A generic article often fails to turn information into a practical next step.
- Users need to distinguish agency facts from interpretation and product suggestions.

## 3. Main user journeys
### Journey A: Browse by situation
1. User selects a situation: bills, rent/housing, paycheck changes, debt, bank fees, taxes, emergency savings, fraud/scams, job loss.
2. Center displays reviewed guidance cards.
3. Each card shows publisher, source type, publication/update date, jurisdiction, relevance and review date.
4. User opens the plain-language summary and the official source.

### Journey B: Match my situation
1. User answers a small set of optional prompts.
2. Matcher finds relevant guidance using explicit topic tags and geography.
3. Results explain why each item matches.
4. User can open original agency material or save a private checklist locally.

### Journey C: Guidance connected to Cashflow Radar
1. Radar detects a projected bill collision or low-cash window.
2. It may surface relevant reviewed education, such as CFPB cash-flow budgeting or bill-prioritization tools.
3. The card explains the connection: "Your forecast shows several payments close together; this resource explains cash-flow planning."
4. It never implies the agency reviewed the user's data or recommends a particular financial product.

## 4. Information architecture
- /guidance/ — landing page and situation categories.
- /guidance/bills-and-cash-flow/
- /guidance/housing-and-rent/
- /guidance/debt-and-credit/
- /guidance/banking-and-fees/
- /guidance/taxes-and-paychecks/
- /guidance/savings-and-emergencies/
- /guidance/fraud-and-scams/
- /guidance/job-loss-and-income-changes/
- Individual guidance detail pages or expandable cards with evidence record.

## 5. Guidance card fields
- Title.
- Publisher badge and agency name.
- Source type.
- Published/updated date.
- Jurisdiction and intended audience.
- "Why this may matter to you" explanation.
- 2–4 plain-language takeaways.
- "What this does not mean" caveat.
- Official source link.
- USAJIO review date and status.

## 6. Matching inputs
Required: selected situation/topic.  
Optional: U.S. state, broad household context (e.g., paycheck frequency), and whether the issue is urgent. Avoid collecting names, account numbers, Social Security numbers, bank credentials, exact income, or other unnecessary sensitive data.

The first version should match by deterministic tags and rules, not generative AI inference.

## 7. Non-functional requirements
- Mobile-first, accessible, keyboard navigable.
- Fast static pages with no required account.
- No third-party tracking on sensitive financial situation inputs.
- Do not send personal situation data to analytics.
- Clear privacy notice and ability to clear locally saved items.
- Source links open the canonical publisher URL.
- Date formats and currency clearly labeled.
- No fabricated publication dates, eligibility claims, agency quotations, or source endorsements.

## 8. Trust and legal language
Display a persistent notice:

"USAJIO is an independent educational resource. It is not affiliated with or endorsed by any government agency. We summarize public information for convenience; always review the original source for current requirements and eligibility. This is not legal, tax, credit, or investment advice."

## 9. Relationship to Cashflow Collision Radar
Guidance must be contextual but not prescriptive. Examples:
- Low projected balance → cash-flow budget and bill calendar resources.
- Multiple bills due together → bill prioritization and contacting creditors/providers resources.
- Variable income → income tracking and cash-flow adjustment resources.
- Emergency expense scenario → emergency savings and disaster-planning resources.
- Possible overdraft → official bank/CFPB overdraft education.

## 10. Out of scope for MVP
- Government benefit eligibility engine.
- Automated legal/tax interpretation.
- User document upload and OCR.
- Personalized investment recommendations.
- Bank aggregation or payment initiation.
- Unreviewed AI-generated financial guidance.
- Claims that a user qualifies for aid or a legal protection.
