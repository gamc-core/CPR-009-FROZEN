# CPR-009 — Formal closure (EN)

Date: 2026-02-19
Location: Lima, Peru

## Identification
- Artifact: CPR-009
- Operative condition: Baseline-relative withdrawal (not absolute threshold)
- Status: FROZEN

Frozen means: no new traces can be produced by execution.
Any execution that produces new traces constitutes a different run and is not CPR-009.

## Intended condition
The regulator must withdraw when pressure drops relative to its own stable baseline, not against an absolute value.

## Observed evidence
- WITHDRAWN is reached under baseline-relative criteria.
- Withdrawal shows discipline: no restoration, no compensation.
- Withdrawal does not depend on being “good” in absolute terms.

Evidence: see logs in `CPR-009/logs/`.

## What is NOT proven (explicit negatives)
- No claim of optimality.
- No claim of generalization across environments.
- No proof the baseline definition is universally correct.
- No proof against adversarial manipulation.
- No proof withdrawal is always desirable.
- No proof under budgets/configs not executed here.

## Failures / limits
- Limit: “stable baseline” depends on measurement method and windowing.
- Limit: pressure signal is a proxy (aggregate memory), not full-system load.
- Limit: no ground truth for “system health”; only observed pressure.

## Freeze decision
CPR-009 is frozen as an operational fossil because:
- The condition is verifiable in traces.
- Withdrawal is driven by relative criteria, not absolute thresholds.
- The artifact testifies the law without narrative.

## CPR invariants (operative layer)
1) No optimization during withdrawal.
2) Withdrawal is an explicit state, not “lower intensity”.
3) Validated by traces, not explanations.
4) Preserve failures as evidence when they appear.
5) Editing breaks fossil status.

## Final state
CPR-009 is sealed. Any improvements move to CPR-010+.