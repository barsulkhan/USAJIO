# Cashflow Collision Radar — Product Design and MVP

**Status:** Design baseline / first engine slice in progress  
**Date:** 2026-12-03  
**Primary surface:** Private Finance Workspace  
**Related existing tool:** Weekly Cash Flow Planner

## 1. Product definition

Cashflow Collision Radar is a near-term liquidity-planning view that explains when dated outflows and expected inflows create a projected reserve-buffer breach. It extends the existing Workspace and planner; it does not replace either.

### Primary user questions
1. On which exact date does my projected balance first fall below my chosen reserve?
2. Which scheduled events contribute to that pressure window?
3. How low does the balance go, and for how long?
4. When does it recover to the reserve threshold?
5. What changes if I reduce or delay an outflow I marked adjustable?

## 2. MVP user flow

1. User opens the Private Finance Workspace and unlocks the existing encrypted vault.
2. User selects the new Cashflow Radar view.
3. User confirms an opening cash balance and the date it applies to; Radar never silently derives an opening cash balance from the historical transaction ledger.
4. User sets a reserve buffer.
5. User adds dated income, bills, and variable-spending estimates. Each item has an explicit next date and recurrence.
6. Radar calculates a 30-day daily projection.
7. A summary shows lowest projected balance, first reserve breach, total days below reserve, and recovery date (if recovered inside the horizon).
8. A timeline/table shows each date, inflows, outflows, closing balance, reserve gap and named events.
9. A pressure-window explanation names the relevant outflows and nearby expected income; all dates and values remain user-editable.
10. A what-if panel changes only items explicitly marked adjustable. The baseline remains visible for comparison.

## 3. Data and calculation boundaries

### Scheduled item schema (proposed)

```js
{
  id: "stable-local-id",
  name: "Rent",
  type: "expense", // or "income"
  amountCents: 95000,
  nextDate: "2026-12-05",
  frequency: "once|daily|weekly|biweekly|monthly",
  flexibility: "fixed|adjustable",
  category: "housing", // optional, user-selected
  note: "" // optional, max length enforced
}
```

Store schedules as `scheduledItems` inside the existing encrypted Workspace state. Existing historical `transactions` remain distinct. The current version-1 vault may be normalized to include `scheduledItems: []` and a default Radar configuration without changing its encryption algorithm.

### Radar configuration (proposed)

```js
{
  startDate: "YYYY-MM-DD",
  startingBalanceCents: 0,
  reserveBufferCents: 0,
  horizonDays: 30
}
```

The opening balance and buffer must be explicit user inputs. Currency uses the existing Workspace display preference.

### Deterministic arithmetic

- All money calculations use integer cents.
- Each calendar day begins with the prior day's closing balance.
- Dated income is added; dated expenses are subtracted.
- Recurrence is expanded only inside the requested horizon.
- Monthly recurrence uses the original day-of-month anchor and clamps to the last valid day of shorter months.
- A reserve breach occurs when closing balance is strictly less than the user-set reserve buffer.
- A negative balance is a distinct, more severe arithmetic state; do not conflate it with a positive balance below reserve.
- No intraday ordering is inferred. Same-day events are netted together and the UI says so.
- No probabilities or “AI risk scores” are generated.

### Collision / pressure definition

A **pressure window** is a contiguous sequence of calendar days where the projected closing balance is below the user's reserve buffer.

A **collision date** is a date in a pressure window with one or more scheduled outflows. The first day of a pressure window is its first reserve-breach date. Nearby scheduled inflows and outflows are shown as drivers, not as causal certainty.

A **recovery date** is the first later date within the forecast horizon where the projected closing balance returns to or above the reserve buffer. If no such date occurs inside the horizon, show “Not recovered within this 30-day forecast.”

## 4. What-if design

Baseline schedule and baseline forecast are immutable while a scenario is being explored.

MVP scenario controls:
- Reduce adjustable expenses by a selected percentage (0–100%).
- Shift an adjustable expense's next date by a selected number of days (initially 0–7).
- Recompute the same deterministic engine.
- Show delta to lowest balance, days below reserve and recovery date.
- Label the result “What-if estimate”; never imply the user has actually changed a bill or payment.
- Fixed/essential expenses cannot be changed by these controls.

No recommendation to skip, delay or deprioritize essential bills. User can decide which items are adjustable.

## 5. Public Guidance relationship

Public Guidance remains optional and separate:
- Core forecast and what-if functions work without guidance catalog availability.
- If a reviewed official resource genuinely matches a selected situation, show a compact “Related official guidance” panel after the forecast.
- Show publisher, source date, USAJIO review date, why it matches and caveats.
- Do not let guidance alter arithmetic or prescribe which bill to pay.
- Do not imply an agency has assessed the user's finances.

## 6. Non-goals

- Bank connections, credentials, transaction aggregation, payment initiation or remote sync.
- Automatic import of historical transactions as future commitments.
- AI risk scores, probabilistic overdraft claims, or opaque recommendations.
- Shared household vaults or cross-device cloud storage.
- Benefit/legal/tax eligibility decisions.
- Replacing the Weekly Cash Flow Planner, calculators, Workspace or any roadmap track.

## 7. Acceptance criteria

### Calculation
- 30 calendar days are generated for a valid start date.
- Each date's closing balance reconciles to prior balance + income − expenses to the cent.
- One-time, daily, weekly, biweekly and monthly recurrences occur on correct dates.
- Month-end recurrence and leap-year cases are correct.
- Same-day events net together and are individually visible in the event list.
- A negative balance that recovers before week end is still detected on the exact date.
- Reserve-breach windows are contiguous and have correct first-breach/recovery dates.
- Invalid dates, negative/zero amounts, invalid frequencies and invalid horizons are rejected.

### Workspace / privacy
- Existing vaults and backups without Radar fields still unlock and restore.
- Radar data is saved only in the existing encrypted vault.
- No financial input appears in URLs, analytics, network requests or console logs.
- Locking clears the in-memory Radar state from the active UI.
- Historical transactions are never silently converted into scheduled items.

### UX / accessibility
- Opening balance, date, currency and reserve buffer are clearly labeled.
- Every schedule item is keyboard-operable and removable/editable.
- Status/error messaging is announced.
- A table/text equivalent accompanies any visual timeline.
- 320px viewport has no horizontal page overflow.
- Color is not the only indication of pressure or negative balance.

### QA / release
- Unit tests cover normal, boundary, invalid, recurrence, rounding and scenario cases.
- Browser QA tests unlock/lock, persistence, backup compatibility, schedule CRUD, forecast and stale-result invalidation.
- axe WCAG 2.1 A/AA, mobile/desktop Lighthouse and manual keyboard/responsive checks run on the exact final PR head.
- No merge until all required checks pass; deployment verification is a separate post-merge step.

## 8. Implementation sequence

1. **Slice 1 (this branch):** pure deterministic daily forecast engine and Node unit tests. No UI or vault schema change in this slice.
2. Slice 2: add backward-compatible scheduled-item/config fields to the encrypted Workspace vault and backup restore.
3. Slice 3: add Radar view, event editor, daily timeline and pressure-window explanation.
4. Slice 4: add adjustable expense what-if controls and baseline comparison.
5. Slice 5: add optional Public Guidance context, only for reviewed matches.
6. Slice 6: full regression, accessibility, responsive, privacy and performance QA.

## 9. Implemented Workspace slice (2026-12-03)

The first integrated UI slice is now present on the Radar feature branch:
- Workspace navigation and Radar view.
- Scheduled event create/edit/delete, with fixed/adjustable classification.
- Explicit opening balance, start date and reserve-buffer form.
- 30-day daily table and contiguous pressure-window explanations.
- What-if comparison for reducing/shifting adjustable expenses.
- Optional `scheduledItems` and `radarConfig` fields normalized into the existing encrypted Workspace state.
- Older encrypted vault state and backups without Radar fields are normalized to empty/default Radar values; the restore path re-saves through the existing encrypted vault.
- Browser QA has coverage for the integrated workflow, but the latest exact-head checks remain pending until confirmed.

This does not constitute release approval. Manual accessibility review, backup fixture coverage for a genuine pre-Radar encrypted backup, and exact-head CI/Lighthouse completion remain release gates.
