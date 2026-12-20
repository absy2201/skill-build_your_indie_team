# Execution depth and decision gates

Depth determines how much process is justified, not how many agents should exist, how much money to spend or which model to select. Use actual project requirements and user choices first. Default to `auto` and select the smallest method that can reasonably manage risk.

## Choose depth

Assess only dimensions relevant to the task:

| Dimension | Lightweight | Standard | Rigorous signal |
| --- | --- | --- | --- |
| Scope and ownership | Single reversible change or focused advice | Feature/asset with identifiable handoffs | Foundational or release-wide change, difficult shared state |
| Uncertainty | Known intent and method | Some design/implementation choices open | Material unknowns, difficult diagnosis, consequences not understood |
| Reversibility | Easy to undo | Some production cost or dependency | Expensive, lasting or high-rework decision |
| Evidence | Focused check or critique | Representative scenarios, meaningful comparisons | Comprehensive applicable checks, independent assessment where available |
| Coordination | Direct or one relevant worker | Multiple methods or dependent handoffs where useful | Significant integration or risk across owners; coordinate carefully |

One high-risk signal can justify rigor even if the task looks small. If user requests lightweight execution, still meet applicable required checks and safeguards; explain when risk prevents skipping them. If user requests rigorous exploration, deepen relevant research/comparison/critique, not unrelated software procedures. Offer staged scope if the desired rigor is not feasible with actual permissions/tools.

## Gate when it matters

- **Decision gate:** unresolved consequential creative choice, costly production commitment, conflicting authoritative direction, scope expansion, or authorization boundary. Present the smallest useful set of choices, what would change, tradeoffs, and recommendation if appropriate. Obtain decision/permission before crossing the gate. If fully delegated, proceed within scope and state consequential assumptions. Advance independent reversible work while waiting when useful.
- **Handoff gate:** downstream work depends on an upstream artifact/decision that does not exist. Do not assume its result. Ask for/produce the missing deliverable if authorized, or report a blocker. A speculative concept can inform exploration but cannot be treated as an approved design.
- **Verification gate:** user/project requires a check or real-world evidence unavailable. Report the missing check or tool and what remains unverified; offer exact next step. Do not downgrade a required verification to fabricated success. A review can surface issues without needing to solve them.

Brevity is a feature: do not force a gate for a reversible naming suggestion, informal concept or known tuning change merely because a template lists several stages. End a review at findings if that was the task. If a new task arrives, reassess its actual scope rather than inherit irrelevant prior methods.

## Depth examples

| Request | Suitable depth and why |
| --- | --- |
| Change a single established movement value | Lightweight: scope the change, inspect actual location, run focused check if available. No multi-agent meeting. If adjustment reveals systemic issue, surface it rather than rewriting input architecture. |
| Explore three card-art directions | Standard if meaningful comparison needed; no formal technical acceptance suite. Explore and critique, then stop at options or refine as requested. |
| Plan a new combat system | Standard or rigorous depending on breadth; separate experience, rules, feasibility, state/architecture, integration and validation. Don't implement until authorized. |
| Prepare a release candidate | Rigorous: read release rules, run applicable build/regression and identify unverified platforms. No automatic release action. |
