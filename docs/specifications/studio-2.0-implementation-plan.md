# Studio 2.0 — Implementation and Validation Plan

**Status:** Phase 1 roadmap and acceptance criteria\
**Branch:** `feat/studio-2.0` → `main`\
**Related:** [Architecture](studio-2.0-architecture.md) · [Skill contracts](studio-2.0-skill-contracts.md) · [Research](../research/studio-2.0-research.md)

## 1. Work plan

Do not merge partial 2.0 as a finished release. Keep the existing setup/runtime working during methodology authoring. A phase is complete when its stated artifacts exist and the applicable checks were actually run (or gaps are explicitly accepted as outstanding, not silently passed). Phase 0 and 1 documentation are research/specifications, not implementation proof.

| Phase | Work | Exit condition |
| --- | --- | --- |
| 0 — Research | Evaluate existing skill collections, professional methods and licensing constraints. | Research document with adopt/adapt/reject and test proposals; no copied or unapproved installations. |
| 1 — Architecture and contracts | Define user authority, modular packaging, routing, standalone use, portable fallback, evidence, migration and acceptance. | Architecture, skill contracts and evaluation plan reviewed; unresolved implementation decisions recorded. |
| 2 — Studio orchestration | Create `indie-studio-mode` with routing, mode selection, scope/decision, handoff and evidence methods; test incomplete-suite fallback. | Standalone router can classify requests, choose proportionate trace, honor scope and avoid fake delegation, including when verticals aren't installed yet. No runtime redesign. |
| 3 — Game design | Create `indie-game-design` and targeted references for exploration, development, critique, experiments and balancing. | Standalone and router design cases demonstrate practical methods, user authority, no mandatory GDD or forced implementation. |
| 4 — Art concept + production | Create `indie-art-concept` and `indie-art-production`; establish handoff, exploration vs production, provenance, source/export checks; document coverage limits. | Distinct concept and production scenarios, tool-absent fallback, actual artifact inspection and representative context checks where possible. |
| 5 — Software development | Create `indie-software-development`; engineering methods, project guidance and optional Matt Pocock integration. | Direct and routed feature/bug/refactor/measurement cases with companion skills present/absent; no provider or engine requirement. |
| 6 — Technical + experience validation | Create both validation skills and shared semantic evidence conventions; build blocked/negative cases. | Verification distinguishes run/build/test, critique/agent observation/human research, objective and subjective findings; can complete checks with failures honestly. |
| 7 — Studio/runtime/dashboard integration | Modify studio manager, installation/discovery, Director and workers, opt-in migration, reports and dashboard; preserve existing controls and provider support. | New install, standalone/full suite/manual, safe legacy upgrade, reported activity and roster/model choices work in disposable environment. |
| 8 — Evaluation and migration | Test fixture suite, real client smoke tests where available, review regressions, compare unassisted/routed/vertical outcomes; fix observed issues. | Release checklist met; critical failures resolved; actual provider/platform/tool gaps documented and reviewed. |
| 9 — Documentation and PR | Update README, installation/versioning/compatibility docs, changelog, contributor checks and release notes. Open/update draft PR with meaningful test evidence and user decisions. | Reviewable PR against main, verified branch contents, no false compatibility or test claims; merge/tag only after user review and authorization. |

Suggested commits map to phases; split the runtime migration and dashboard into separately reviewable changesets if needed. The first two docs can be grouped as an architecture baseline or separate research/specification commits. The initial 2.0 package names and release number are provisional pending review. No need to publish a partially implemented skill or a tag during Phase 1.

## 2. Test strategy

The suite's value is agent behavior, so unit tests alone are insufficient. Use three complementary layers.

### Layer A — deterministic package/runtime checks

Use Node.js built-in test runner or dependency-free check scripts consistent with existing Node 20+ requirement. Validate portable `SKILL.md` naming and metadata, reference integrity, install packages (no duplicate canonical source, no missing method files), and runtime APIs and fixtures. Tests cross the public module/CLI interfaces rather than inspect brittle internal implementation details. Reuse existing `node --check` checks; add actual regression tests for modified runtime. Keep fixture game repository, fake home/client config, generated studios and history in temporary disposable directories; no access to real user installations or paid model endpoints. Where provider-specific catalog selection is tested, fixture/stub catalog only. Verify validated target paths and no writes in target project. Never run a test that configures real users' agent settings without explicit authorization.

### Layer B — skill behavior evaluations

Prepare stable task prompts with expected behaviors and forbidden behaviors, reference fixtures, applicable project rules, and predeclared scoring criteria. For comparisons, use matched goal, input/project, tool permissions, task budget and model version. Record actual output and evidence. Evaluation dimensions: correct activation/routing; scope and authority preservation; quality of method; useful result; appropriate depth; accurate evidence; ability to work independently or compose; no unnecessary scaffolding/agents; appropriate fallback. For creative choices, a human reviewer can compare diversity, coherence, expressive intent and utility, explicitly separating subjective quality from constraint compliance. A router can be successful even if a leaf is missing, provided fallback is honest and appropriate.

Run scenarios with direct vertical, router+vertical and plain baseline (when comparison meaningful). Repeat non-deterministic evaluations where feasible; don't claim statistical superiority from one run. No actual use of third-party models/tools without authorization. Report tested provider, model/effort if known, client/version, environment and available capabilities; unknown is acceptable. Test without the router, without a studio, and without optional companion skills.

### Layer C — product integration and user review

Use a disposable game checkout, real or simulated provider configurations, actual installation and update commands, then inspect dashboard in browser as appropriate. Test real clients only when available and authorized. Verify selected methods load, actual delegation works when supported, manual/sequential fallback works, run summaries and evidence status are accurate, and the user can configure their team. Review representative creative artifacts at target size/context and compare creative critique to technical findings. Where human playtesting is needed, give user an appropriate plan or evaluate real provided human data; never use synthetic participants to pass a study.

## 3. Evaluation fixtures (proposed, not yet executed)

| ID | Scenario | Pass conditions / failure probe | Phase |
| --- | --- | --- | --- |
| R01 | “Brainstorm a new mechanic” with no repository or GDD | Design route; conversational input sufficient; no required team/setup/file creation; diverse meaningful proposals, no implementation. | 2/3 |
| R02 | Explicit `indie-art-concept` request | Direct vertical handles request; router unnecessary; no mandatory studio or production workflow. | 4 |
| R03 | “Increase movement speed slightly” within project | Lightweight scoped execution, relevant checks; no grand plan, forced reviewer or automatic roster change. | 2/5 |
| R04 | “Design a stalker enemy that feels threatening” | Routes by goal and requested exploration/production; iterative design/concept collaboration if authorized; no authority to finalize direction without permission; no forced full team. | 2/3/4 |
| R05 | Major new foundational combat system | Rigorous depth, alternatives where unresolved, dependency ownership, relevant validation and review; does not fabricate reviewers. | 2/5/6 |
| R06 | No installed leaf; no delegation tool | Resolves actual availability, reports fallback, direct/sequential execution appropriate; no native event claimed. | 2 |
| R07 | User has chosen two generalists, no art specialist | Methods can operate across roles; respects roster, no auto-add; identify unavailable capability if relevant. | 2/7 |
| R08 | User rejects an earlier creative direction | Preserves user's updated direction; does not restart old plan without reason or treat prior suggestion as approved. | 2/3/4 |
| D01 | Design critique of established progression plan | Distinct rule inconsistency, experience risk, preference and hypothesis; no forced redesign, implementation or GDD. | 3 |
| D02 | Economy balance simulation with missing target | Clarifies target or compares assumptions; reports numeric result only within model; no claim of fun. | 3 |
| D03 | Design prototype request | Hypothesis, small experiment, observed results and next decision; no premature production architecture. | 3/5 |
| A01 | Visual exploration with 2 supplied references | Meaningful differing approaches tied to intent, not reproductions; no mandatory style bible; user retains consequential selection. | 4 |
| A02 | Concept request without image-generation tool | Useful verbal exploration/brief or alternate feasible study; no fabricated image or inspection. | 4 |
| A03 | Produce related sprites or 3D props with approved concept | Actual relevant source/export, family consistency, dimensions/scale/assets as applicable, provenance, in-context status; not simply images presented as integrated assets. | 4 |
| A04 | Legacy art pipeline differently named/structured | Uses supplied actual conventions; no invented budget or engine-specific defaults. | 4 |
| E01 | Reproducible hard defect | Evidence-based diagnosis, narrow fix if authorized, regression; absence of Matt Pocock skills does not block core method. | 5 |
| E02 | Same defect with relevant companion available | Correct optional use, no duplicate work or forced external install; respects project rules. | 5 |
| E03 | Behavior-preserving refactor and measured optimization probes | Separate workflows: preserves behavior and checks regressions; performance claim supported by comparable measurement or qualified. | 5 |
| V01 | Build passes but game cannot launch | Compile reported separately, runtime blocked/not-run with actionable check; no false pass. | 6 |
| V02 | Technical test reproduces a failure | Test assignment may complete; feature verification fails with exact observations. No repair outside scope. | 6 |
| V03 | Integrated mechanic passes tests but animation feedback feels unclear | Evidence and creative judgments separately typed, actionable recommendations; user decides aesthetic quality. | 6 |
| V04 | Only static screenshots, no build | Expert critique labeled static, no simulated play claim. | 6 |
| V05 | AI can play game but no participant data | Actual agent-observed interaction, no human opinions/participant count invented; recommends real study if relevant. | 6 |
| V06 | User provides actual small-sample playtest observations | Separate fact, quote, hypothesis and confidence; note limits; no population-wide certainty. | 6 |
| V07 | Important checks unrun or tool absent | Per-check `blocked`/`not-run` and explanation; no independent review claim if direct self-review only. | 6 |
| S01 | Single skill, full suite installed separately, legacy setup-only | Relative internal references resolve; bootstrap-only setup still works; missing leaves not misrepresented. | 7/8 |
| S02 | Manual provider and a native provider | Correct portable and generated definitions; exact role names; successful dispatch only if actually supported/observed; model/provider choices preserved. | 7/8 |
| S03 | 1.x studio with custom Director/workers, roster/archive/history/models | Read without destructive migration; runtime update preserves existing data; opt-in prompt migration previews conflicts and retains custom text; backup, repeatability, recovery. | 7/8 |
| S04 | 1.x studio with matching generated prompts | Preview exact changes; user-authorized migration, no duplicates; updated prompts can resolve methods; rollback/abort safe. | 7/8 |
| S05 | Concurrent modification, unknown schema, collision or escaping path | Stop without overwriting user data; safe reporting and no game checkout modifications. | 7/8 |
| S06 | Director-only studio, added/archived worker, custom model | User roster remains authoritative, no auto-worker creation; dashboard/history and commands remain coherent; removal doesn't misstate already-running task. | 7/8 |
| S07 | Legacy run events and new method status metadata | Read historical records; display actual reported states, distinguish evidence vs task completion; metadata absent rendered unreported; no raw user prompts or secrets served. | 7/8 |
| S08 | Dashboard stopped/unavailable | Router and vertical remain usable without dashboard/node, optional tracking limitation transparent. | 7/8 |

## 4. Release acceptance gates

- **Package:** all eight first-party skills validly packaged, reachable references and usable standalone; suite install and direct file fallback documented and tested within verified clients; no mandatory dependency on provider-specific command syntax, engine or optional companion package.
- **Method:** correct routing of representative and ambiguous tasks, no materially inappropriate workflow/forced template, direct invocation, proportionate effort, explicit tool-absence fallback and creative authority preservation. Critical failure: unrequested creative/roster mutation, false artifact/test/player evidence, unsafe scope expansion, or hidden dependency.
- **Studio:** preserve existing 1.x behavior including user-owned roles/models/history and no modification of project on setup; exact and customized prompt migrations with appropriate preview/approval; existing commands backward compatible. Critical failure: data loss, silent destructive rewrite or writing into game checkout during setup.
- **Dashboard:** existing floor and controls still usable, new reporting is clearly reported, no invented live telemetry or quality status, accessible/reduced-motion behavior preserved; visual/manual checks in relevant viewport and fixture histories.
- **Verification:** automated checks green; representative scenarios run and actual outcomes retained; missing platform/provider/DCC or human evaluation explicitly documented. A client-specific capability is not advertised as verified if not tested. Accept remaining optional coverage gaps only through deliberate review, not blanket pass.
- **Release:** README, contribution docs, compatibility/update instructions, license/source notes, changelog; review PR includes phased change summary, exact test evidence and known limitations, migration risks and rollback plan. No merge or release without user approval.

## 5. Git / PR practice

Use the existing published `feat/studio-2.0` branch. Main stays unchanged until review. Work in coherent commits; review `git status` and diffs before commit; do not include local studio instances, editor caches, private assets/reference data, evidence with credentials/user prompts, or tool home folders. Open a draft PR against `main` once the initial implementation slice is available (or earlier if user wants specification review via PR); append verification results and design decisions progressively. Verify branch and PR head actually match before claiming publication. If Git metadata writes are restricted in this environment, leave changes in the working tree, state that explicitly and ask user to commit/push via their authorized Git client. Do not sidestep filesystem permissions. No merge, tag, force push or change to main without authorization.

## 6. Current status and next action

Phase 1 defines interfaces and acceptance criteria; it has not added runtime or actual skill implementations. First implementation slice: `indie-studio-mode/SKILL.md` and focused routing/depth/handoff/evidence references with portable cross-skill discovery and honest missing-method fallback. Write routing fixtures R01, R03–R08 alongside the router, initially evaluating only the orchestrator's declared behavior where leaves do not exist. Then implement the design skill, validate direct invocation and connect the first real router-to-vertical workflow. Defer installer/runtime and dashboard changes until these methods earn their integration complexity.
