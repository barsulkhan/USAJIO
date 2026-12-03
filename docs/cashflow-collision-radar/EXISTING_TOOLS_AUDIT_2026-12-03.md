# Cashflow Collision Radar — Existing Tools Audit

**Audit date:** 2026-12-03  
**Baseline:** `main` at `4199f9210a7b7b8ad6ec8eba1f1db87a5ba512ab`  
**Method:** Source-level review of committed HTML, CSS, JavaScript, roadmap, handoff, and existing browser QA. No live browser session was performed for this audit.

## Executive decision

Build Radar as a new capability that reuses the existing finance product surface and encrypted Workspace storage. Do not replace the Weekly Cash Flow Planner, reinterpret historical transactions as future commitments, create an unencrypted second financial database, or remove any roadmap item.

## 1. Weekly Cash Flow Planner

Files:
- `cash-flow-planner.html`
- `cash-flow-planner.js`
- `docs/WEEKLY_CASH_FLOW_PLANNER_RESEARCH_2026-11-23.md`

### Verified capabilities

- User-entered starting balance, forecast start date, reserve buffer, currency, and 4/8/13-week horizon.
- One-time, weekly, biweekly, and monthly income/expense events.
- Monthly recurrence clamps a 29th–31st anchor to the final day of shorter months.
- Date-only values are parsed/advanced as UTC calendar dates to avoid daylight-saving drift.
- A daily running balance is calculated internally, even though the primary rendered schedule is weekly.
- Lowest daily balance, negative-balance weeks, and days below the chosen buffer are summarized.
- Inputs are validated; dates before forecast start and non-positive event amounts are rejected.
- Existing results are invalidated when relevant inputs change.
- Inputs are held in page memory; no financial record is persisted by this planner and no financial input is submitted to a server.

### Gaps relevant to Radar

1. The rendered output is weekly, so it does not expose the exact day-by-day pressure sequence or a collision timeline.
2. No dedicated variable/day-to-day spending estimate or adjustable/fixed classification exists.
3. No explanation connects a low-balance window to the specific dated events that caused it.
4. No duration-to-recovery metric or pressure-window grouping exists.
5. No deterministic what-if controls exist for reducing or shifting flexible outflows.
6. The planner's schedule is not saved into the encrypted Workspace vault or shared with another tool.
7. The page accepts a non-negative starting balance only; it does not model a negative opening balance.
8. Existing manual planner entries should not be silently imported into Workspace because they are not persisted.

### Preserve

Keep the current Weekly Cash Flow Planner, its 4/8/13-week horizon, existing controls, explanations, and standalone workflow. Radar's 30-day daily view is an additional focused layer, not a replacement.

## 2. Private Finance Workspace

Files:
- `finance-workspace.html`
- `finance-workspace.js`
- `finance-workspace.css`
- `docs/finance-workspace-roadmap.md`

### Verified capabilities

- Single encrypted IndexedDB vault (`usajio-private-workspace`, object store `vault`, key `primary`).
- PBKDF2-SHA-256 with 310,000 iterations derives an AES-256-GCM key.
- A fresh 12-byte random IV is generated for each encrypted save.
- The passphrase and derived CryptoKey are not persisted.
- Vault state currently contains `transactions`, `budgets`, `goals`, `debts`, and `currency`.
- Transaction records contain date, description, income/expense type, amount, category and optional note.
- Encrypted backup download/restore and CSV export exist.
- Workspace transaction and budget changes are persisted to the encrypted vault.
- No bank aggregation, server-side sync, or remote financial-record storage exists.

### Gaps relevant to Radar

1. Transactions are historical/recorded entries, not a schedule of future recurring commitments.
2. The current vault schema has no scheduled-event collection, recurrence rules, reserve buffer, or Radar assumptions.
3. The six-month chart is historical income/expense aggregation, not a dated future balance forecast.
4. The Workspace has no explicit per-account cash balance; a Radar opening balance must be user-entered and labeled.
5. Backup restore validates the current four arrays; any schema extension must remain backward-compatible with existing v1 backups.
6. Any Radar data must remain inside the same encrypted vault while unlocked. Do not use localStorage, URL parameters, analytics, third-party services, or a new plaintext IndexedDB store.
7. Do not make assumptions about the meaning of a historical transaction's recurrence or treat it as a future event without user confirmation.

### Integration constraints

- Prefer a new optional `scheduledItems` collection and Radar configuration inside the existing encrypted state.
- Normalize older v1 vaults that do not yet contain the optional fields to safe empty defaults after successful decryption.
- Preserve existing encryption metadata and backup compatibility; do not change key derivation or cryptographic primitives as part of this feature.
- Ensure backup restore validates and normalizes optional Radar fields before saving.
- Do not expose decrypted values outside the Workspace page's in-memory state.
- Avoid silently importing transient planner inputs. Offer an explicit user-controlled transfer only if a later design provides a safe, clear mechanism.

## 3. Product and roadmap dependencies

- PR #105 is merged; the Workspace files are present on `main`.
- PR #80 remains open but is an older Workspace implementation branch. Do not treat it as the current source of truth or merge it over PR #105.
- `docs/finance-workspace-roadmap.md` remains active: recurring templates/calendar, net worth, debt payoff depth, savings history, reporting, and hardening remain planned.
- The master roadmap is Issue #85. Radar work must not close or silently remove any existing roadmap items.
- Public Guidance remains a contextual educational layer. It cannot calculate the forecast, replace the planner, or be required to use Radar.

## 4. Initial risk register

| Risk | Severity | Control / follow-up |
|---|---|---|
| Old encrypted vaults fail after schema extension | High | Backward-compatible normalization and old-backup restore tests |
| Duplicate scheduled events from history import | High | No implicit conversion; explicit user confirmation only |
| Floating-point drift | High | Integer cents internally and known-answer tests |
| Month-end / leap-year recurrence errors | High | Calendar-date arithmetic and recurrence fixtures |
| Stale forecast after edits | High | Invalidate and recompute from one canonical engine |
| Privacy leak from analytics/URL/console | Critical | Keep all financial inputs in encrypted Workspace state; audit network and logging |
| Misleading risk/probability language | High | Deterministic labels and explicit assumptions; no uncalibrated probability score |
| Flexible expense interpreted as guaranteed saving | Medium | Show as user-controlled scenario only; never present as guaranteed outcome |
| Accessibility regression | High | Keyboard, labels, live status, text/table equivalents, axe and manual checks |

## 5. Audit limitations

- This is a source-level audit of the committed main baseline, not a rendered visual certification.
- The current PR #107 branch was inspected separately; its latest Browser QA run fails on the unmatched-topic empty-state assertion. It remains Draft and is not part of main.
- No physical Android/TalkBack testing was performed.
- No user financial records were accessed.
