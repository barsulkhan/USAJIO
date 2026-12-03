# MVP Plan — Public Guidance & Action Center

## Goal
Ship a small, trustworthy source-first guidance library and deterministic situation matcher that can later connect to Cashflow Collision Radar.

## Release 1 scope

### Phase 0 — Repository and design audit
- Inspect existing USAJIO navigation, CSS conventions, accessibility and deployment workflow.
- Reuse the current site shell and design tokens.
- Do not change existing finance tools as part of this feature without a separate review.

### Phase 1 — Curated source catalog
Seed a small initial library:
1. CFPB Your Money, Your Goals toolkit — income tracking, bill calendar, paying bills, cash-flow budget.
2. CFPB adult financial education resources — cash flow, bill payments, overdraft, emergency savings.
3. Federal Reserve SHED report — household-level evidence, clearly labeled as survey research.
4. Treasury/FLEC national financial literacy strategy — national education priorities.
5. FTC consumer scam resources — fraud and scam next steps.

Each entry must have an evidence record per research-and-source-policy.md. Dates must be taken from the publisher page, not guessed.

### Phase 2 — Static user interface
- Guidance landing page.
- Situation category navigation.
- Search/filter by topic and publisher.
- Guidance detail card.
- Source date, jurisdiction, review date, original link and disclaimer.

### Phase 3 — Situation matcher
- Select situation and optional state.
- Return only source items with matching reviewed tags.
- Explain the match.
- If no relevant item exists, say so rather than inventing a recommendation.

### Phase 4 — Cashflow Radar integration
- Use forecast event types to suggest related educational resources.
- Keep guidance separate from forecast output.
- Never claim a government agency has assessed an individual user's situation.

## Suggested data model
```json
{
  "id": "cfpb-your-money-your-goals",
  "title": "Your Money, Your Goals toolkit",
  "publisher": "Consumer Financial Protection Bureau",
  "sourceType": "toolkit",
  "canonicalUrl": "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  "publishedAt": null,
  "updatedAt": "2026-04-24",
  "checkedAt": "2026-12-03",
  "jurisdiction": ["US"],
  "audiences": ["households", "workers", "financial-educators"],
  "topics": ["bills", "income-tracking", "cash-flow", "debt"],
  "situations": ["behind-on-bills", "variable-income", "bill-timing"],
  "summary": "A CFPB toolkit with worksheets for tracking income, paying bills and creating a cash-flow budget.",
  "caveats": ["The English toolkit is identified by CFPB as updated June 2020."],
  "reviewStatus": "source-checked",
  "reviewedBy": "USAJIO editorial review"
}
```

## Acceptance criteria
- Every published guidance card links to a real official source.
- Publisher, source type, date and jurisdiction are visible.
- USAJIO explanation is visually distinguished from official source content.
- Each card has a "why this may matter" rationale and limitations.
- Matcher uses only explicit user-selected topics and approved tags.
- Empty results are handled honestly.
- No user financial data is sent to analytics.
- Keyboard and screen-reader navigation works.
- Mobile layout works at narrow widths.
- Broken source links and stale records can be marked unpublished.
- Existing pages and calculators continue to work.

## Test cases
1. User selects "behind on bills" → CFPB bill calendar, bill prioritization and cash-flow materials appear.
2. User selects "variable income" → income tracker and cash-flow adjustment materials appear.
3. User selects "fraud/scam" → FTC resources appear, not unrelated budgeting items.
4. User selects a state → only resources with verified state applicability are labeled state-specific.
5. A source is stale → it is hidden or clearly marked "Needs recheck".
6. No source matches → the page says no reviewed match is available.
7. Source date is unknown → display "Date not stated by publisher", never fabricate a date.

## Definition of done
- Code reviewed and tested.
- Source catalog reviewed against the primary pages.
- Accessibility and mobile checks passed.
- Pull request merged only after CI and browser QA.
- Deployment verified separately before claiming the public site is updated.
