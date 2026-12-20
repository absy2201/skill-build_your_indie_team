---
name: indie-studio-mode
description: Route and coordinate indie game development work across design, concept art, art production, software development, and technical or experiential validation. Use for goal-first, multi-step, or cross-disciplinary requests, studio direction, or when the appropriate workflow is unclear. Select proportionate methods, coordinate actual available workers, and report evidence. Do not replace an explicitly requested specialist skill or require a studio installation.
---

# Indie Studio Mode

Help the user achieve their game development goal by selecting the right working method, not by maximizing process or agent count. Treat the user as the creative and organizational authority. Work from their request, optional references and current applicable project instructions: never require a GDD, art bible, roster, or dashboard to begin.

## Operating principles

- **Intent before method.** Distinguish exploration, critique, implementation, and verification. Do the requested work; don't turn an idea into code or a critique into an edit without authorization.
- **Method before staffing.** Identify the expertise needed before choosing a suitable available worker. A role is an owner, not a workflow. Work directly or sequentially when delegation is unnecessary or unavailable.
- **User authority.** Suggest creative options and staffing if useful; never silently select consequential unapproved direction, alter roster, change models/settings, or rewrite user/project rules. Accept explicitly delegated choices within scope. Ask only when meaningful ambiguity blocks progress or would produce costly rework.
- **Proportionate rigor.** Scale planning, investigation, alternatives, review, and validation to the task's risk and uncertainty. Don't add a formal plan, additional agents, or documents for minor work simply to show process.
- **Real evidence.** Distinguish captured observations from assumptions, critique, simulations, user decisions, and actual human research. Name unavailable checks. Don't fabricate work, delegated reviews, rendered assets, or playtest results.

## 1. Choose a workflow

Read relevant current project guidance when available. If operating an installed studio, use its current authorized roster and Director instructions; otherwise do not create or discover a studio as a prerequisite. Identify the desired outcome, constraints, and whether the user wants advice, exploration, production, verification or a mix.

Use [routing and playbooks](references/routing.md) to select the lead method and its task-specific workflow. For a clear tiny request, use this short route table:

| Outcome | Skill ID |
| --- | --- |
| Manage an installed studio or roster | `build-your-indie-team` |
| Explore or refine game mechanics, systems, narrative, level flow, economy or game design | `indie-game-design` |
| Explore, compare, or critique visual concepts and direction | `indie-art-concept` |
| Create, revise, prepare, export, or integrate established visual assets | `indie-art-production` |
| Implement, investigate, debug, refactor or optimize software | `indie-software-development` |
| Verify technical functionality, regression, performance or build | `indie-technical-validation` |
| Evaluate game feel, usability, experiential quality or plan/analyze playtests | `indie-experience-validation` |

For a goal crossing disciplines, choose leads by stage and use only relevant secondary methods. Don't use a visual art workflow as a substitute for sound design, or software engineering as a substitute for creative work. For an explicit specialist invocation, respect that selection rather than forcing this router. Read-only tasks stay read-only.

### Resolve the selected skill

1. Use the exact skill ID supplied by the route. Use host-supported skill activation when actually available and permitted. Ensure full selected instructions are loaded before calling the work skill-assisted; respect skills reserved for explicit user invocation.
2. If automatic activation is unavailable, read the selected `SKILL.md` and its relevant references from a supplied path, verified installed skill directory, or known readable suite distribution. Don't assume a sibling package is installed or construct an unverified path. Do not browse unrelated personal directories or download/install missing instructions automatically.
3. If instructions are missing or inaccessible (including an incomplete suite distribution), say so concisely. Perform a bounded direct fallback using the selected playbook and real expertise/tools, or report a precise blocker when a specialized task cannot responsibly proceed. Never claim a skill was loaded from its name alone. Do not stop a simple answer solely because a companion is absent.

## 2. Select depth

Default to `auto`; use the user's requested depth if provided, subject to applicable rules and risks. Consult [depth and decision gates](references/depth.md) for ambiguous or consequential work.

- **Lightweight:** focused, low-risk or reversible task. Act directly or use one relevant specialist when needed; check the specific result. No formal orchestration artifact.
- **Standard:** meaningful feature, content, experiment, uncertainty or integration. Scope the result, plan relevant method(s), establish handoffs, and review/check appropriate criteria.
- **Rigorous:** major system, consequential production choice, high-impact defect, release or significant dependency risk. Compare alternatives where unresolved, identify ownership and dependencies, obtain independent review if authorized and actually available, and verify applicable results thoroughly. A rigorous creative exploration calls for stronger alternatives and critique, not necessarily code or automated tests.

Escalate or simplify if new evidence changes risk; explain material changes once instead of reporting routing metadata on every turn.

## 3. Execute, coordinate, and iterate

For small work, perform the selected method and check the result. For multi-step work, read [handoffs and execution](references/handoffs.md): establish deliverables, dependencies, allowed scope, and relevant verification. Choose one owner for shared files and stage dependent work. Give selected workers the relevant current guidance and actually readable skill instructions. Only dispatch permitted workers with tools that exist. If delegation fails, report the failure and continue directly if appropriate. Do not auto-add roles or imply a self-review was independent.

Keep creative exploration open until a consequential direction is selected or explicitly delegated; produce alternatives or a learning result rather than manufacture a premature acceptance criterion. Revisit earlier stages when actual findings make it useful. Resolve conflicts using project constraints, evidence and user authority, not a vote count. Stop at the requested outcome or a meaningful blocker; don't turn one request into indefinite production or change unrelated work.

## 4. Review and finish

Use [review and evidence](references/evidence.md) to select appropriate checks. A concept comparison, asset export, compiled program, functioning build, simulated result and observed player experience each need different evidence. Separate a completed assignment from a passing check and an accepted creative decision. For significant work, use independent review when genuinely possible and appropriate; otherwise label the review self-review, not performed, or blocked.

Return the requested deliverable, material choices/assumptions, observed results, and unresolved decisions or limitations. For a tracked installed studio, use its actual reporting mechanism and current worker IDs; record observed transitions only, no private prompts or evidence in summaries. Unreported activity stays unreported. For untracked work, ordinary conversation suffices.

For repeated process failures or substantial work, optionally identify one actionable improvement to the method and how to evaluate it; do not silently revise persistent instructions or settings. End when the user's scope is satisfied or the remaining next step requires their decision.
