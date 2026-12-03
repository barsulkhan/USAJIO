# USAJIO — Remaining Work & Field-Readiness Plan

**Reviewed:** 2026-12-03  
**Repository:** barsulkhan/USAJIO  
**Main baseline:** 4199f9210a7b7b8ad6ec8eba1f1db87a5ba512ab  
**Active feature branch:** feat/cashflow-collision-radar-2026-12-03  
**Scope:** Preserve all existing calculators, the Weekly Cash Flow Planner, Finance Workspace and the full roadmap. Public Guidance remains optional and supplemental.

This is a prioritized execution plan, not a claim that the site is launch-ready. Every check must be verified against the exact current commit and recorded with evidence.

## A. Immediate release gates — current PRs

### PR #108 — Cashflow Collision Radar
- [ ] Re-run Browser QA on the current exact PR head after the scheduled-item edit test was changed to wait for encrypted persistence.
- [ ] Resolve any further functional failures in schedule create/edit/delete, recurrence, reserve breach/recovery, what-if simulation, vault encryption, lock/unlock, legacy vault unlock and legacy backup restore.
- [ ] Verify the browser test actually confirms the restored old backup is normalized and re-encrypted, not merely that the restore toast appears.
- [ ] Verify all daily closing balances reconcile to opening + income - expenses to the cent, including same-day events, zero/negative balances, 90-day engine boundary and maximum safe amount handling.
- [ ] Run exact-head Lighthouse Mobile and Desktop; review all serious/critical accessibility issues and performance regressions.
- [ ] Complete manual keyboard, focus order, error/status announcement, 320px/375px responsive and table/text-equivalent review.
- [ ] Review the actual diff for XSS, unsafe HTML interpolation, secret/financial-data leakage, stale calculations, and unintended edits to existing tools.
- [ ] Keep Draft until all required automated and manual release gates are green. No merge/deployment claim before verification.

### PR #107 — Public Guidance (supporting layer only)
- [ ] Re-run exact-head Browser QA after the WCAG text-contrast adjustment.
- [ ] Resolve any remaining axe WCAG 2.1 A/AA violations, matcher false positives, hidden-state bugs, source-date/link problems and responsive issues.
- [ ] Run exact-head Lighthouse Mobile/Desktop and review the actual reports.
- [ ] Verify that Guidance is optional, contextual, source-attributed and clearly separate from the core finance calculations and tools.
- [ ] Keep Draft until all gates pass. It must not become a prerequisite for Radar or replace any calculator/planner.

### After approved merge
- [ ] Merge only after the owner has reviewed the final diff and exact-head evidence.
- [ ] Verify the GitHub Pages deployment succeeded for the exact merge commit.
- [ ] Smoke-test changed live routes (Workspace/Radar and Guidance) and the homepage navigation. Deployment success alone is not visual QA.

## B. Existing Workspace roadmap — retain and schedule after Radar release
From `docs/finance-workspace-roadmap.md`:
- [ ] Net-worth accounts/assets/liabilities snapshot inside the private Workspace (the public Net Worth Calculator is not a substitute for a saved Workspace account ledger).
- [ ] More complete debt payoff planning with snowball/avalanche projections.
- [ ] Savings contribution history and goal timelines.
- [ ] Monthly and annual reports with category trends.
- [ ] Printable reports and robust CSV export/import validation for Workspace reporting.
- [ ] Period comparison and transparent cash-flow insights.
- [ ] Recurring templates/calendar enhancements beyond the Radar MVP.
- [ ] Hardening: cross-browser testing, chart text alternatives, corrupted-record handling, storage-quota behavior, CSP/dependency review, and clear deletion confirmation.

Do not remove, silently defer or replace any roadmap item. Sequence the work into small researched PRs.

## C. Site-wide quality, content and accessibility
- [ ] Complete the remaining line-by-line source/claim/link audit of guides and trust/policy pages; update review dates only after substantive review.
- [ ] Reconcile the AdSense readiness checklist against the latest merged site, not stale branch snapshots.
- [ ] Confirm the contact route is real and maintained; owner must choose/provide a genuine support channel.
- [ ] Confirm maintainer/editor wording is truthful; do not invent qualifications or identity.
- [ ] Recheck privacy disclosures against actual GA4, cookies/consent and any future advertising behavior.
- [ ] Complete physical Android visual/touch and TalkBack testing using `docs/ANDROID_TALKBACK_MANUAL_QA.md`; this remains NOT TESTED until a real device and tester record evidence.
- [ ] Check every public page for mobile rendering, navigation/footer links, keyboard use, accessible labels, source links, metadata and table/chart alternatives.
- [ ] Continue current-year source checks for tax, student-loan, benefit and regulatory content before future revisions.

## D. Search, analytics and growth operations
- [ ] Verify the dedicated USAJIO GA4 property (not InfoJano) receives one page_view per page and that consent/privacy behavior matches the published policy.
- [ ] Reconcile the sitemap URL count with the live crawl and Search Console's actual sitemap fetch/processing status.
- [ ] Recheck the currently documented unknown-to-Google URLs; distinguish URL Inspection from Request Indexing.
- [ ] Owner action: request indexing for priority URLs only after confirming live status and sitemap processing.
- [ ] Owner action: custom-domain purchase/connection is optional and must not be initiated without explicit approval; the prior roadmap deferred sitemap migration until a custom domain exists.
- [ ] Review organic impressions/clicks only after a meaningful reporting window; do not promise rankings, traffic or RPM.
- [ ] Establish a monthly SEO/analytics review and record new evidence.

## E. AdSense readiness — not an application or approval claim
- [ ] Complete Phases 1–5 of `ADSENSE_READINESS_WORK_PLAN.md`.
- [ ] Confirm every public page has original, useful content and no placeholders, thin pages or unfinished UI.
- [ ] Confirm trust pages, contact route, privacy disclosures and navigation work.
- [ ] Review current Google Publisher and AdSense Program Policies against the actual deployed site.
- [ ] Check mobile experience, broken links, accessibility and performance.
- [ ] Prepare a page-by-page evidence checklist and unresolved-risk register.
- [ ] Present a final readiness report to the owner before any application decision.
- Actual USAJIO AdSense RPM/revenue is unknown until the site is approved and real publisher data exists.

## F. Product and implementation rules
1. Read the current handoff, project status, work log, page inventory, relevant roadmap and research before each new workstream.
2. Follow the competitive research charter before implementing product features; distinguish official evidence, competitor observations and hypotheses.
3. Preserve all existing calculators, Weekly Cash Flow Planner, Finance Workspace and roadmap commitments.
4. Keep finance records local and encrypted in the existing Workspace vault; no bank linking, remote financial storage, payment initiation or plaintext schedule store in the static-site MVP.
5. Public Guidance is a contextual evidence layer only. It does not calculate, replace or gate access to the finance tools.
6. Keep every PR Draft until exact-head CI, Lighthouse, diff review and required manual checks pass.
7. Never buy a domain, subscription, API or paid service without explicit owner approval.
8. Record every meaningful decision, source, code change, exact commit and test result in GitHub.

## G. Current verified findings at plan creation
- PR #105 Workspace and PR #106 finance content refresh are merged into main.
- PR #107 Guidance and PR #108 Radar remain separate Draft PRs.
- Radar Browser QA on head d07dc77 failed at the scheduled-item edit assertion after earlier calculator, planner, Workspace, privacy, responsive and keyboard checks passed. The assertion was updated on the next head to wait for asynchronous encrypted persistence; the new run must be inspected before counting it as passed.
- The same Browser QA run reported three borderline WCAG contrast findings on PR #107 (4.49:1). The affected muted text colors were darkened on its branch; new exact-head checks must be inspected.
- Radar source/engine syntax compilation passes in the current working session. This is not a substitute for the full browser suite.
- No merge or deployment of PR #107/#108 is claimed.
- Physical Android/TalkBack QA is not complete.
