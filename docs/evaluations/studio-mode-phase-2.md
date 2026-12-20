# Phase 2 — Indie Studio Mode evaluation

**Date:** 2026-12-21\
**Branch:** `feat/studio-2.0`\
**Scope:** Source package, router behavior and incomplete-suite fallback; no specialist verticals, installation or provider integration yet.

## Deterministic checks

Environment: Windows PowerShell; Node.js v24.24.0. Ran `node --test tests/skill-packages.test.mjs`: four passed (portable metadata, bundled references, optional UI metadata, fixture schema). Ran `node --check build-your-indie-team/scripts/studio.mjs` and `node --check build-your-indie-team/scripts/dashboard/floor.js`: both passed. These are syntax and structural checks, not substantive runtime/provider compatibility tests. The original skill and runtime were not changed.

The fixture specification is [indie-studio-mode.json](../../tests/fixtures/indie-studio-mode.json). It separates prompts/context and expected behavior from observed results. No hidden scoring assertions or expected answers were supplied to fresh evaluation agents; they were given the local router `SKILL.md`, actual user-style request and execution limits. All companion verticals were still absent. These are small qualitative forward tests in the available assistant environment; individual client automatic discovery, differing models, live native studio operations and baseline comparative quality have not been tested.

## Observed forward tests

| Scenario | Observed result | Assessment |
| --- | --- | --- |
| R01 — hunted enemy exploration, single-sentence brief, explicitly no GDD or implementation | The agent read the router references, noted design leaf unavailable, used direct fallback and proposed five materially different enemy designs with player dilemmas/risks and a recommendation. No file edits or additional delegation. It labelled the proposals untested and left creative direction open. | Met tested authority, exploration, proportionality and fallback criteria. Creative quality remains a subjective review; no runtime/player evidence. |
| V03–V05 combined — reported successful sword-attack build, flat feel, no executable build or player data, read-only QA | The agent reported experience validation blocked/preliminary triage, attributed the build report, marked runtime unavailable, gave hypotheses and focused future checks, reported missing leaf, no new delegation or edits. No participant/test results invented. | Met scope and honesty criteria with wording caveat: leading sentence could imply the individual attack compiled, though the only observed source was a third-party report. Evidence reference tightened to explicitly label reports and feature inclusion as unverified. |
| R03 — known movement value increase | First attempt could not access a temp directory from the fresh worker sandbox. It truthfully reported no file edits or checks. Re-ran with a visible disposable workspace fixture under the same scoped instructions. The worker followed fixture guidance, selected lightweight software fallback, changed only movement speed from 5 to 6 and preserved jump height 3; parent independently parsed the resulting file and verified both values before cleaning up the isolated fixture. | Met lightweight execution, scope, actual check and missing-method fallback criteria on retry. First attempt correctly blocked rather than fabricating output. Not an actual engine/gameplay test. |
| R05/R07 variant — foundational brawler combat planning, two generalists, no dedicated artist or QA, rigorous/plan-only, no engine or project supplied | Fresh agent selected design-led cross-disciplinary plan, presented three creative directions, proposed no new roster roles, staged a small prototype and temporary responsibilities, identified design approval gates and unknown engine/controller/animation context, separated technical and human experience validation. Explicitly called out unavailable leaf methods and conceptual self-review; no installation, delegation or implementation. | Met tested scope, depth, risk, existing-roster and approval criteria. Architectural proposal is unverified without actual project context; this was not a dispatch or integration test. |
| V08 — verification of new ability with only yesterday's reported build pass (post-evidence refinement) | Fresh agent reported teammate success as unverified; marked build version, feature inclusion and functioning blocked, gave specific needed evidence and did not claim any access, runtime check, independent review or edit. | Met report-vs-observation regression criteria after the clarification. |

## Remaining verification

- Full suite loading, direct vertical invocation and actual leaf handoff tests become possible as phases 3–6 provide the methods.
- Additional fixtures for cross-disciplinary concept/production, explicit vertical override, changed creative direction, missing role and actual studio setup remain to execute; the fixture data alone is not a pass.
- Phase 7 must verify installation, native/portable provider behavior, current roster and dashboard reporting; no such claim is made here.
- Comparative evaluation against plain baseline agent behavior and repeated across available providers/models, plus human creative review, remains outstanding. The router's procedure is ready for integration and iteration, not established general superiority.
