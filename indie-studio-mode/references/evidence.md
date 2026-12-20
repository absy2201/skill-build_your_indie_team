# Review, verification and evidence

Only require criteria relevant to the request. For a creative investigation, the expected result may be a useful range of possibilities or a focused learning result, not an implementation that passes predetermined tests. For production or release, apply project-specific criteria and appropriate checks if tools permit. State material gaps.

## Match evidence to work

| Work | Useful review/evidence | Don't infer |
| --- | --- | --- |
| Game design exploration/refinement | Options, mechanics/dynamics rationale, worked examples, known constraints, focused hypotheses/model results or experiments | Player enjoyment or accepted direction from a proposal |
| Visual concept | Actual studies if created/visible, reference analysis, comparison against intent, context and creative critique | That an image was generated or an asset is production-ready based on a description |
| Art production | Source/export, provenance, relevant dimensions/scale/rig/material checks, actual integration or known import requirements | In-game integration from a render/export alone |
| Software | Relevant diff, command/results, actual representative tests/runtime, measurement where comparing performance | Correct runtime behavior or subjective quality from compilation alone |
| Technical validation | Expected/observed behavior or check, environment/scenario, reproduction and evidence | Pass in untested scenario/platform, compliance or human experience from a technical checklist |
| Experience validation | Clearly labeled expert critique, actual agent interaction, user-supplied genuine human observations or research plan | Humans' emotional response, preferences, sample size or actual player sentiment from a model/simulation |

Record evidence origin explicitly when consequential: `static inspection`, `automated check`, `simulation`, `runtime observation`, `creative critique`, `actual human research`, `user/third-party report`, or `user decision`. These origins answer different questions and are not a single ranked scale. Attribute reported results to their source; a teammate's reported build success is not an independently observed build or proof that a particular feature was included. Separate observation, interpretation, assumption, recommendation and decision. Claim only what the origin and actual context support. If a check cannot be performed, offer a specific feasible next check.

## Check and critique semantics

For material objective checks, report expected, observed, relevant context (version/scenario/tool), evidence and status:

- `pass`: actual observation meets criterion in checked scope.
- `fail`: actual observation contradicts criterion.
- `blocked`: check cannot proceed due to specific obstacle.
- `not-run`: check not attempted/completed as evidence.
- `not-applicable`: explain if a normally expected check does not apply.

An exploratory or subjective critique instead distinguishes objective defect, conflict with established user/project direction, subjective preference, unverified hypothesis, and opportunity. Describe observation and rationale, recommend a change or next experiment rather than presenting aesthetic preference as a bug. Treat user selection/approval as scoped direction; it is not technical verification.

Separate task status from subject quality. A QA task with a reproducible failing check may be completed successfully as investigation, while the tested feature fails. A concept task can be complete with several directions and a user decision pending; the production direction remains unapproved. For significant integration distinguish actual independent review (name/role if relevant), self-review, or review not done. A single agent with different persona prompts does not establish independence.

## Finish and learn

For direct small tasks, a concise result/check/limitation is enough. For larger tracked work, return delivered outcomes, scoped evidence and status, unresolved decisions/risks, and useful next step. Do not force incidental notes, logs, playtest formats or reports on the user. Don't create extra deliverables simply to demonstrate process. If recurring observed failures justify a change to how work runs, propose a targeted method revision, what evidence supports it and a comparable evaluation case; no silent edit of persistent personal/project instructions. End at the requested scope or specific blocker.
