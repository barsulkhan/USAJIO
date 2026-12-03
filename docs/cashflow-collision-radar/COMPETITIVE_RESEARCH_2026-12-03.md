# Cashflow Collision Radar — Competitor Research

**Research date:** 2026-12-03  
**Research type:** Public official product/help pages; no paid account or hands-on logged-in product test.  
**Purpose:** Identify baseline user value and a defensible USAJIO opportunity before implementation.

## User job

A household wants to know whether the timing of upcoming income and expenses will push its available cash below a chosen reserve, which dates create the pressure, how long it may last, and how a clearly labeled change to flexible spending or timing affects the projection.

## Competitor observations

### 1. Quicken Simplifi — Projected Cash Flow

Official sources:
- https://support.simplifi.quicken.com/en/articles/3357429-using-projected-cash-flow
- https://support.simplifi.quicken.com/en/articles/4109588-using-the-bills-income-section
- https://www.quicken.com/features/projected-cashflow

Observed from current public product/help material:
- Starts from the current account balance and projects forward using recurring income reminders, recurring bill/subscription reminders, expected refunds, and future-dated transactions.
- Provides a configurable time range and a date-based projected-balance chart.
- Hovering/selecting a date reveals reminders for that date; a linked reminder list supports management.
- Bills & Income includes a monthly calendar, past-due reminders, recurring series management, and a combined multi-account cash-flow view.
- Public marketing describes projections up to one year. Help documentation explicitly notes that Planned Spend items and Savings Goals are not included in the account-level projection.
- Transfers are treated separately from income/expense to avoid double-counting between accounts.

Strengths:
- Clear day-level balance movement and strong event visibility.
- Forecast is connected to recurring reminders and account balances.
- Multi-account perspective and direct reminder management.

USAJIO opportunity:
- Offer a manual-first alternative without bank linking or subscription dependency.
- Make reserve-buffer breaches, contiguous pressure windows, exact first breach, and recovery timing first-class outputs.
- Keep assumptions and limitations visible; do not claim account synchronization or real-time accuracy.

### 2. Monarch Money — Cash Flow and Forecasting

Official sources:
- https://help.monarch.com/hc/en-us/articles/20504904768020-Cash-Flow
- https://help.monarch.com/hc/en-us/articles/48344305092244-Forecasting-in-Monarch
- https://help.monarch.com/hc/en-us/articles/4890751141908-Tracking-Recurring-Expenses-and-Bills

Observed from current public product/help material:
- Cash Flow reports summarize income, spending and net cash flow over selected monthly, quarterly or yearly periods, with category/group/merchant breakdowns and charts.
- Recurring tracking includes bills, subscriptions, transfers and paychecks, with detection based on synced transactions.
- Forecasting uses account data, spending history, assumptions and life events to project cash flow and net worth. The help material describes trailing 12-month actual income/expenses as a baseline and editable assumptions.
- Forecasting is explicitly positioned as directional rather than exact prediction and is a Plus-tier feature according to the current help page.

Strengths:
- Rich household context and long-horizon scenario modeling.
- Recurring item visibility and category/merchant analysis.
- Clear warning against treating long-range forecasts as precise predictions.

USAJIO opportunity:
- Focus on the near-term 30-day liquidity problem rather than duplicating long-term net-worth forecasting.
- Make the calculation inspectable event-by-event, with no account-link requirement.
- Separate deterministic cash arithmetic from uncertain user-entered estimates.

### 3. YNAB — Scheduled Transactions and Pay-Cycle Planning

Official sources:
- https://support.ynab.com/a/414243-scheduled-transactions
- https://support.ynab.com/en_us/how-to-add-transactions-in-ynab-HyDwA_byi
- https://support.ynab.com/en_us/how-to-adjust-your-plan-on-any-pay-cycle-HkpGZdW1o

Observed from current public help material:
- Scheduled transactions can be one-time or recurring and include daily, weekly, every-other-week, twice-monthly, monthly, quarterly, yearly and other frequencies.
- Upcoming scheduled transactions are visible in account registers and category details.
- Scheduled entries do not automatically mean the user has funded a category; users plan/assign available money and review underfunded categories.
- YNAB describes adapting the plan to different pay cycles and variable income.

Strengths:
- Detailed recurrence options and practical pay-cycle workflow.
- Explicit distinction between scheduled events and money already received.
- Strong connection between upcoming obligations and category funding.

USAJIO opportunity:
- Start with the recurrence frequencies needed for a 30-day MVP, but design a versioned schedule model that can grow.
- Clearly distinguish expected income from received income.
- Add a dated liquidity view alongside—not instead of—budget allocation.

## Cross-competitor synthesis

| User need | Market baseline | Radar decision |
|---|---|---|
| Future balance by date | Established in Quicken | Daily deterministic forecast |
| Recurring income/bills | Established in all three | Manual scheduled items in encrypted Workspace |
| Variable spending | Category/history-based or planned | User-entered estimated variable outflow, clearly labeled |
| Low-balance visibility | Quicken emphasizes projected lows | User-set reserve threshold and breach windows |
| Event-level explanation | Reminders/calendars available | Explain exact contributing events and timing gap |
| Scenario modeling | Monarch offers longer-range life events; YNAB supports plan adjustments | Near-term flexible-spend and timing what-if |
| Privacy / no bank link | Varies by product workflow | Manual-first, no bank connection in MVP |
| Data persistence | Account-backed or app-backed | Reuse existing encrypted Workspace vault |

## Build / defer / reject

### Build in MVP
- 30-day daily running balance from a user-confirmed opening balance.
- Manual one-time and recurring income/outflow schedule.
- Daily variable-spending estimate with adjustable/fixed classification.
- User-set reserve buffer.
- Exact first-breach date, low-balance windows, lowest balance and recovery date.
- Event-level explanation and transparent assumptions.
- Deterministic what-if for adjustable outflows.

### Defer
- Longer horizons, multiple accounts, shared household members, advanced recurrence patterns, reminders/notifications, imports, and richer scenario comparisons.
- Contextual official guidance cards, which remain optional and separate from the core calculation.

### Reject for current static-site architecture
- Bank credentials or account aggregation.
- Server-side storage of financial schedules.
- AI-generated risk scores or uncalibrated probability-of-overdraft claims.
- Automatic payment initiation or instructions to skip essential bills.

## Sources and evidence caveat

The observations above are based on public official feature descriptions and help documentation, not a hands-on test of logged-in competitor apps. Product availability, pricing, and UI may change. No claim is made that all competitors were tested on every device or plan.

## USAJIO value proposition hypothesis

A free, privacy-first 30-day cash timing tool that makes reserve-buffer pressure and the path back above the user's chosen buffer easy to understand—without pretending a manual forecast is a bank balance or a prediction of certainty.
