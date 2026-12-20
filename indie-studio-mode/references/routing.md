# Routing and playbooks

Select the playbook by the immediate outcome, not a keyword, role name, engine, or the project's nominal production phase. Start from the user's existing decisions. Use the playbooks as minimal fallback guidance when a selected leaf is not available; a fallback is not a replacement for specialist expertise. Compose relevant stages rather than making the user follow a full studio pipeline.

## Scope choices

| Requested action | Routing decision |
| --- | --- |
| Explore, brainstorm, propose | Diverge then narrow through rationale or a focused experiment. Do not commit a direction or implement assets/software without permission. |
| Refine, critique, review | Inspect requested materials, compare to known intent, identify problems/options; stop at recommendations unless changes are authorized. |
| Create, develop, implement | Establish which choices are fixed and which are open. Select suitable production methods and validation; ask only if a consequential decision is blocking. |
| Verify, test, diagnose | Distinguish technical behavior, creative fit and user experience. Reproduce/observe first; a request for verification is not automatic permission to fix. |
| Manage team | Route to `build-your-indie-team`. Creative tasks don't create new roles; native worker availability is separate from method selection. |

## Playbooks

Select the shortest sequence that delivers the requested result. `→` denotes a normal dependency, not an unconditional step; loop back when evidence warrants. **Lead** is a method ID, not a mandatory worker assignment.

| Goal | Lead | Sequence and stopping condition |
| --- | --- | --- |
| Design exploration | `indie-game-design` | Intent/question → distinct options → compare player actions, likely dynamics, constraints and tradeoffs → recommend or request selection if required. Stop with useful options when exploration requested. |
| Design refinement or critique | `indie-game-design` | Inspect current design → assess intent and rule interactions → identify gaps and alternatives → scoped specification or recommendations. Keep established choices and distinguish testable hypotheses. |
| Prototype a design hypothesis | `indie-game-design` | Define question and observable learning goal → minimal experiment (software/asset method only if authorized) → observe → recommend keep/change/drop or next experiment. No premature production architecture. |
| Visual concept exploration | `indie-art-concept` | Understand intent/references → materially different studies or descriptions → compare composition/shape/readability/context → refine selected direction or stop at proposals. Explicitly label written-only fallback. |
| Visual critique | `indie-art-concept` | Inspect supplied material → compare visual properties with intended communication → distinguish preference, constraint conflicts and perceptual observations → useful refinements. Do not generate or edit automatically. |
| Visual asset production | `indie-art-production` | Derive task-specific constraints from approved direction and target use → create/source/edit with authorized tools → inspect source/export → integrate or hand off → context check when possible. No invented format/budget or engine-ready claim. |
| New technical feature | `indie-software-development` | Scope expected behavior and current interfaces → choose viable implementation → implement and check representative behavior → technical review/validation → experience review if player-facing and relevant. |
| Defect investigation or correction | `indie-software-development` | Reproduce actual symptom or report blocked → test hypotheses → scoped fix if requested → regression and relevant behavior checks. For investigation only, stop at findings. |
| Refactoring | `indie-software-development` | Establish existing behavior and motivation → small behavior-preserving changes → regression and relevant review. No opportunistic unrelated changes. |
| Optimization | `indie-software-development` | Measure representative baseline → isolate bottleneck → scoped change → remeasure comparable scenario → state effort and tradeoffs. Do not claim a speedup without measurements. |
| Technical validation | `indie-technical-validation` | Identify expected behavior/build and scenarios → select relevant checks → actually observe → report results and limitations separately. Failing tests can be a successful verification assignment. |
| Game feel / UX / experience critique | `indie-experience-validation` | Establish the intent or question → inspect artifact or actually interact with build → distinguish observation, interpretation, and hypothesis → actionable priorities. Do not imply human sentiment or implement without authority. |
| Human playtest planning or analysis | `indie-experience-validation` | Identify audience/research question → choose neutral scenarios and methods → plan evidence/interpret actual supplied human observations → report limits and next decisions. Never invent participants. |
| Release preparation | `indie-technical-validation` | Read actual release criteria → risk-based checks, real build/package and regression if available → review remaining risk; experience validation for applicable player-facing criteria. Do not publish or merge without authorization. |
| Technical/artistic research | Relevant vertical | Define question → inspect authoritative/current evidence and applicable project materials → compare consequences → recommendation with unresolved unknowns. Keep read-only. |

## Multi-discipline workflow patterns

- **Unknown creative direction:** design/concept exploration may happen independently and inform one another. Return the alternatives and tradeoffs. Ask for a consequential direction choice only before committing production, unless the user delegated it. No obligatory GDD or visual bible.
- **Approved feature with multiple surfaces:** identify actual design constraints and shared interfaces; split independent content from code; stage dependent integrations; verify functional behavior and creative/experiential fit separately. If an asset or technical constraint changes the concept, bring the choice back to the user when consequential.
- **Polish:** inspect current artifact/build first; identify what is weak and whether it is a technical issue, desired experience or subjective taste; select the smallest relevant changes within authorized scope, compare before/after where possible.
- **Mixed defect and experience problem:** document reproducible functional defect separately from aesthetic or experiential judgment. A failed test may require software repair; unsatisfying feedback can require design, animation, art or audio. Do not route every issue to programming.
- **Outside coverage (audio, publishing, other craft):** use available suitable specialist guidance and authorized tools, or offer limited direct research/help. An existing audio specialist is authorized only for their actual assigned scope; do not classify sound as visual art just to force a match. A missing method is a limitation, not permission to invent a skill or role.

## Illustrative routes

For design-led requests, load `indie-game-design` and let its entrypoint select the method. A request to model a progression curve uses its balance reference. A request about how the current build feels starts with experience validation and can return to design when observations identify a rule to revisit.

- “What would make a stalker enemy interesting?” → game design, optionally visual concept as idea generator, lightweight or standard exploration; no production. A user-supplied mood image is sufficient context to discuss visual implications; don't require a GDD.
- “Implement the approved stalker enemy with its existing character model” → software lead with relevant design rules, existing art production/integration as needed, technical validation, then experience validation for how threatening the result appears/behaves. Ask only materially unresolved behavior or production decisions.
- “Make this sprite less noisy” → concept review if the visual change isn't clear, otherwise art production; lightweight for a small reversible revision. In-game readability check if actual target and tools available.
- “All tests passed; combat still feels flat” → experience validation and design/visual/audio inquiry, not another technical pass by default. Distinguish observed timing or feedback from inferred feeling; propose focused experiments.
