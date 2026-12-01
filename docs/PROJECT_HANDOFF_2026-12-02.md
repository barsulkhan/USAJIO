# USAJIO — Project Handoff (2026-12-02)

Repository: https://github.com/barsulkhan/USAJIO  
Live site: https://barsulkhan.github.io/USAJIO/  
Roadmap: https://github.com/barsulkhan/USAJIO/issues/85

## Current status

### PR #105 — Finance Workspace
- PR: https://github.com/barsulkhan/USAJIO/pull/105
- Status: **MERGED** (squash merge).
- Merge commit: `97ddcd0e21fea995584be0fc97fceb72b5e758b7`.
- Source head tested: `0b18c7f1b8aefefa484036eefe01ce28908ae503`.
- Browser QA run #291: passed — https://github.com/barsulkhan/USAJIO/actions/runs/46719582822
- Lighthouse run #258: Desktop and Mobile passed — https://github.com/barsulkhan/USAJIO/actions/runs/46719582789
- Rendered visual review was not independently certified before merge. Do a post-merge visual smoke test of the Finance Workspace when resuming.
- Verify GitHub Pages deployment and live browser QA after merge; do not assume deployment is complete merely because PR merged.

### PR #106 — Finance content / calculator audit / AdSense quality
- PR: https://github.com/barsulkhan/USAJIO/pull/106
- Status: **OPEN, NOT MERGED**.
- Branch: `content/student-loan-tax-and-autopay-refresh-2026-12-02`
- Head at last validation: `7ea40bf02a6d5574c507203cc7d9b21e163cef11`.
- Before PR #105 merged, GitHub reported PR #106 mergeable. After PR #105 merged into main, a fresh PR read showed `mergeable: false`. Likely a base-branch conflict; inspect actual conflict details before deciding.
- Do not force merge. Resolve/rebase PR #106 onto updated main (which now contains PR #105), inspect the diff carefully, then rerun Browser QA and Lighthouse on the new exact head. Only then merge.
- Latest pre-rebase Browser QA run #314 passed on the old head: https://github.com/barsulkhan/USAJIO/actions/runs/46722431969
- Latest pre-rebase Lighthouse run #281 passed on the old head; both Desktop and Mobile jobs passed: https://github.com/barsulkhan/USAJIO/actions/runs/46722431905
- Important: those green runs are for the old PR #106 head and are NOT validation of any conflict-resolution/rebase commit.

## Work completed in PR #106
- Updated Student Loan Guide with Federal Student Aid IDR discharge-tax caveat for discharges on/after Jan 1, 2026, distinguishing PSLF federal treatment and state tax variation.
- Added temporary 1-percentage-point federal autopay rate reduction information through June 30, 2028, including eligibility/enrollment timing and servicer-confirmation caveat.
- Updated Retirement Savings Calculator for 2027 catch-up limits: $8,500 general age-50+ and $11,750 age-60–63, additional to $25,500 regular elective deferral limit, with plan eligibility caveats.
- Replaced unsupported homepage “Trusted” / “Reliable & Accurate” claims with factual wording.
- Audited all 23 calculator/planner/tool pages against current JavaScript formulas, guards, storage and worked examples; independently recomputed examples and checked official source destinations.
- Fixed Debt Payoff default APR mismatch: personal loan $2,500 at 12%; credit card $5,000 at 24%. Recomputed Snowball: 38 months / $2,886.21 interest; Avalanche: 37 months / $2,548.22.
- Refreshed review dates and updated project work log, page inventory, AdSense readiness plan and current handoff files.
- No AdSense submission or approval has been made or claimed.

## Release / review gates
1. Resume by checking current main, PR #106 conflict state, and whether any new commits have appeared.
2. Resolve PR #106 conflict safely; preserve both PR #105 Finance Workspace and PR #106 content changes.
3. Rerun latest-head Browser QA and Lighthouse Mobile/Desktop after conflict resolution. Validate exact tested SHA.
4. Perform rendered visual checks for Finance Workspace and relevant changed pages; automated checks alone do not establish visual correctness.
5. Merge PR #106 only after the above are green and inspect merge result.
6. Verify GitHub Pages deployment and the live site after merge; run a live smoke test.
7. Update Issue #85 checklist and handoff with verified outcomes.
8. Do not submit AdSense until its separate readiness checklist is genuinely complete.

## Roadmap status comment
Latest status comment added to Issue #85: https://github.com/barsulkhan/USAJIO/issues/85#issuecomment-7322609641  
It records PR #105 merged and PR #106 blocked by mergeability recalculation after #105.

## Important working rules
- User prefers that the assistant performs tests independently; do not ask the user to run tests.
- Mark only tasks proven complete by actual evidence.
- Never claim visual review, deployment, live QA, or AdSense approval unless verified.
- No need to merge or deploy without first resolving conflicts and validating the new exact commit.
