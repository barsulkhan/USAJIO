# USAJIO — Next Chat Start Here (2026-12-03)

> Read this file first when resuming USAJIO work in a new chat. It is the current operational handoff, not a replacement for the master project plan, work log, page inventory, or individual research notes.

## Repository and verified baseline

- Repository: https://github.com/barsulkhan/USAJIO
- Default branch: `main`
- Verified main HEAD during this audit: `4199f9210a7b7b8ad6ec8eba1f1db87a5ba512ab`
- GitHub Pages URL: https://barsulkhan.github.io/USAJIO/
- Latest main-branch Pages deployment for this HEAD: workflow run https://github.com/barsulkhan/USAJIO/actions/runs/46950424268 — completed successfully.
- Do not claim every route was visually checked in a live browser. Deployment success is verified; live visual smoke review remains a separate QA task.

## Current pull requests

### PR #105 — Personal Finance Workspace
- Merged and closed.
- https://github.com/barsulkhan/USAJIO/pull/105
- Finance Workspace exists on main: `finance-workspace.html`, `finance-workspace.css`, `finance-workspace.js`.
- Includes an encrypted local vault (AES-GCM), passphrase unlock/lock, transactions, monthly budgets, savings goals, debt planner, six-month cashflow chart, CSV export and encrypted backup/restore.
- Post-merge visual smoke review is still recommended; do not imply it was independently certified.

### PR #106 — Finance content and quality refresh
- Merged and closed.
- https://github.com/barsulkhan/USAJIO/pull/106
- Main includes the updated student-loan and retirement content and the removal of unsupported homepage trust claims.
- Browser QA and Lighthouse passed on the tested PR head before merge; see PR checks and work log for exact run/head evidence.

### PR #107 — Public Guidance Center foundation
- Open, Draft, not merged: https://github.com/barsulkhan/USAJIO/pull/107
- Branch: `feat/public-guidance-action-center`
- Latest observed head at first audit: `00f159545cf935f9713bf20cf25ede2f8cf9ee67`; subsequent handoff/test commits are on the same branch. Re-fetch current HEAD before continuing.
- The branch now includes the first Public Guidance page (`guidance.html`), styles (`guidance.css`), deterministic topic matcher (`guidance.js`), homepage navigation/promo edits, browser QA additions, and the supporting specifications/research/handoff docs. It is still unmerged and therefore not part of the verified `main` deployment.
- Browser QA run https://github.com/barsulkhan/USAJIO/actions/runs/46955556275 failed on a matcher assertion: the Federal Reserve SHED card is correctly tagged for bill/cash-flow context, but the test expected only the CFPB card. The test was updated to expect both reviewed sources; this is a test expectation correction, not a change to the matching logic. New runs for the handoff commit were in progress: Browser QA https://github.com/barsulkhan/USAJIO/actions/runs/46955742752 and performance audit https://github.com/barsulkhan/USAJIO/actions/runs/46955742457. Recheck current branch HEAD and exact run results before any merge.
- The PR contains source policy, product requirements, MVP plan and tool-to-guidance mapping. The mapping explicitly preserves all existing calculators, planners and Cashflow Collision Radar; official guidance is a supporting, contextual evidence layer only.

## Repository audit — current product surface

This is a static HTML/CSS/JavaScript GitHub Pages site. No backend, authenticated account service or bank-data integration is present in this baseline. Keep features compatible with this architecture unless a separately researched and approved migration is made.

### Existing calculators and planning tools on main

- Compound Interest
- Loan Calculator
- Auto Loan Calculator
- Mortgage Calculator
- Mortgage Refinance Calculator
- HELOC Calculator
- Monthly Budget
- Savings Goal
- Emergency Fund
- Debt Payoff
- Credit Card Payoff
- Credit Card Minimum Payment
- Credit Utilization
- Debt-to-Income
- Rent Affordability
- Rent vs. Buy
- Retirement Calculator
- Net Worth Calculator
- Paycheck Calculator
- Cash Flow Planner (weekly; recurring income/expense events; 4/8/13-week forecast; buffer breaches and weekly schedule)
- Monthly Spending Planner
- Finance Dashboard
- Private Finance Workspace

Existing guides include budgeting, cash flow budgeting, debt payoff, emergency funds, auto financing, mortgage basics, mortgage/retirement planning, student loans and credit scores. Check `USAJIO_PAGE_INVENTORY.md` before adding another page to avoid duplication.

### Important existing implementation files

- `index.html`, `styles.css`, `script.js`: public homepage and shared site behavior.
- `cash-flow-planner.html`, `cash-flow-planner.js`: current weekly cash-flow forecast.
- `finance-dashboard.html`, `finance-dashboard.js`, `finance-dashboard.css`: finance dashboard.
- `monthly-spending-planner.html`, `monthly-spending-planner.js`, `monthly-spending-planner.css`: monthly spending tool.
- `finance-workspace.html`, `finance-workspace.js`, `finance-workspace.css`: private encrypted workspace.
- `calculator-pages.css`, `premium.css`: shared page styling.

## Product direction — preserve the full roadmap

USAJIO remains a broad U.S.-focused personal-finance toolkit for ordinary households and working people. Do not reduce it to a guidance directory or remove/replace existing calculators.

### Priority product track: Cashflow Collision Radar

Build on the existing Cash Flow Planner and Workspace rather than duplicating their basic features.

MVP direction:
1. Manual, privacy-first inputs; no bank connection initially.
2. Recurring income, bills and variable/day-to-day spending.
3. Daily projected balance over 30 days.
4. Identify exact dates where income timing and expenses collide; show low-balance and reserve-buffer windows.
5. Explain the drivers of each pressure window (timing overlap, liquidity gap, uncertain income/expense timing, flexibility and recovery time).
6. Show a practical recovery path and a what-if simulator.
7. Use deterministic arithmetic and label assumptions; do not present an uncalibrated probability or “AI risk score” as fact.

A working baseline formula is daily balance = previous balance + dated inflows − dated outflows. The reserve threshold is a user-set buffer. Distinguish projected balance from actual bank balance. Preserve the existing weekly planner and calculators.

### Supporting track: Public Guidance & Action Center

- Official U.S. government and regulator resources (CFPB, Federal Reserve, Treasury/FLEC, FDIC, FTC, IRS, HUD, and other relevant agencies) should be matched only when the topic genuinely relates to a user's selected tool or situation.
- Keep official source, USAJIO explanation, research evidence and suggested action visually/semantically distinct.
- Show source title, agency, URL, publication/update date where available, review date, why it appears and caveats.
- No implied government affiliation/endorsement, no legal/tax/benefit eligibility decisions, and no unsupported individualized financial advice.
- This layer supplements, never replaces, calculators, planners, Radar or independent guides.

### Other roadmap areas to retain

Debt payoff and debt-cost calculators; emergency-fund and savings tools; paycheck/income and tax context; credit and loan tools; mortgage/housing tools; retirement and student-loan tools; private workspace; content/SEO quality and AdSense readiness. Consult the master project file, finance workspace roadmap, page inventory and research notes for details. Do not silently discard older roadmap commitments.

## Required quality and safety rules

1. Before any feature design/code, follow `docs/USAJIO_COMPETITIVE_RESEARCH_AND_QUALITY_CHARTER.md`: inspect at least two relevant competitor experiences where available, document actual observations, identify a concrete improvement, and define measurable acceptance criteria.
2. Read the relevant existing calculator code and research notes before modifying formulas or adding a similar tool.
3. Keep financial calculations deterministic, independently testable and transparent. Record assumptions, rounding, validation and edge cases.
4. Keep private financial records out of analytics, URLs, third-party services and server logs. Do not add bank credentials/account numbers/card data fields.
5. Maintain keyboard access, responsive mobile layouts, visible focus, semantic labels, accessible errors and chart text summaries.
6. Do not invent personal credentials, contact details, business/legal status, user approvals, external research findings or government endorsement.
7. Use a feature branch and pull request. Do not push feature work directly to `main`.
8. Re-run Browser QA and mobile/desktop Lighthouse against the exact final PR head after changes. Do not use an older green run to certify a newer commit.
9. Review the actual diff and check for regressions before merge. A successful Pages deployment is not a substitute for live visual smoke QA.
10. Do not buy a domain, paid API, subscription, hosting or other paid service without explicit approval.

## Immediate next-chat execution sequence

1. Read this file, then `CURRENT_PROJECT_STATUS.md`, `PROJECT_WORK_LOG.md`, `USAJIO_PAGE_INVENTORY.md`, `docs/finance-workspace-roadmap.md`, `docs/USAJIO_COMPETITIVE_RESEARCH_AND_QUALITY_CHARTER.md`, and `docs/public-guidance/*` from the relevant branch.
2. Recheck PR #107 exact head, changed files and both in-progress CI runs. Fix any failures; keep it Draft until documentation is complete and reviewed. Do not merge it merely to begin implementation.
3. Conduct a targeted functional/security/accessibility review of the existing Cash Flow Planner and Finance Workspace; record findings and tests. Prioritize defects that would affect the Radar integration.
4. Research the Cashflow Collision Radar job against at least two current competitors and relevant official consumer-finance research. Record source URLs and observation dates; distinguish observed facts from hypotheses.
5. Create a dedicated Radar implementation branch from the latest main. Design an integration plan that reuses the existing planner/workspace data model where appropriate and avoids duplicating calculators.
6. Implement a small, testable first slice (30-day daily forecast plus clear collision/low-buffer explanations), then what-if scenarios and contextual official guidance as separate increments.
7. Add/update tests and docs; run Browser QA, Lighthouse mobile/desktop and manual responsive/keyboard checks on the exact final head.
8. Open/update a Draft PR with findings, screenshots if available, limitations and QA evidence. Do not merge or claim production availability until gates pass.
9. After approved merge, verify the Pages deployment run and perform a live smoke test of changed routes.

## New chat kickoff prompt

Paste this into a new USAJIO chat:

“Continue the USAJIO project from the repository handoff. First read `docs/START_HERE_NEXT_CHAT_2026-12-03.md` on the current PR branch and verify the live repository/PR/CI state rather than assuming this handoff is still current. Preserve all existing calculators and the complete roadmap. Keep Public Guidance as a relevant supporting layer only. Prioritize a careful audit and then implementation of Cashflow Collision Radar by extending the existing Cash Flow Planner and private Finance Workspace, not replacing them. Follow the competitive research charter, privacy/security boundaries, branch/PR workflow, exact-head QA and deployment verification. Save decisions, research, code and handoff updates in GitHub so the project can resume without me repeating context. Do not merge or deploy unverified work.”

---
**Handoff accuracy note:** This file records the state observed on 2026-12-03. Always re-fetch GitHub branch, PR, workflow and deployment state before acting.


## Superseding update — latest work session (2026-12-03)

Read `docs/REMAINING_WORK_FIELD_READINESS_2026-12-03.md` for the full prioritized checklist and `docs/cashflow-collision-radar/SESSION_HANDOFF_2026-12-03.md` for the exact current Radar implementation and CI handoff. PR #108 head at last check: `720ed215822c5c9dde33223eb48122e34e6c3d04`; PR #107 head: `e86fefb31bbeb0c02a64148843b89612c9f3aa83`. Both remain Draft. Exact-head Browser QA and Lighthouse Mobile/Desktop runs were still in progress at last check: #47030167750/#47030167727 for Radar and #47030201457/#47030201447 for Guidance. Re-fetch status before action.

Latest corrections: malformed CSV export newline fixed; legacy encrypted backup restore now normalizes and re-saves old state; Radar edit test waits for asynchronous encrypted persistence; Public Guidance muted text colors darkened after axe reported 4.49:1 contrast. These corrections require new exact-head green checks. Project is not yet production/field ready. Preserve all calculators, Weekly Cash Flow Planner, Finance Workspace and roadmap. Public Guidance remains optional/supplemental. No merge or deploy until release gates pass and owner review is complete.
