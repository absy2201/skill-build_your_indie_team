# Studio 2.0 — Skill Contracts

**Status:** Phase 1 specification\
**Related:** [Architecture](studio-2.0-architecture.md) · [Research](../research/studio-2.0-research.md) · [Implementation and validation plan](studio-2.0-implementation-plan.md)

This document defines normative behavior to implement in the skills. Example records are conceptual interfaces for communication, not mandatory JSON, forms, project files or CLI parameters. For simple tasks, ordinary concise conversation suffices.

## 1. Common contract

Each first-party skill has a concise `SKILL.md` containing its activation conditions, scope, behavior, minimum viable workflow, stopping conditions and a reference index. References provide deeper methods, examples and tool-neutral checklists when useful. Avoid generic roleplay and repeated instructions. Reference material must add a method or decision rule rather than serve as a textbook. Do not copy another skill's instructions or require external network access for core behavior.

All skills must:

1. Use the user's actual request, supplied references and applicable project instructions. A brief can be one sentence. Read relevant current files only when available and within authorized scope; avoid broad mandatory discovery for a small request. Ask only about material ambiguities that would require guessing consequential decisions. Offer alternatives or bounded reversible exploration where clarification is unnecessary.
2. Respect the difference between exploring, recommending, reviewing and executing. Do not expand a critique into implementation, treat a speculative proposal as approved, or silently change creative intent, roster, scope, architecture rules, model or tool settings. If a user explicitly delegates a choice, make it within that scope and state consequential assumptions.
3. Choose a methodology relevant to this work. A single vertical can be invoked without the studio, router or other skills. It can suggest a handoff without automatically triggering a second workflow when direct invocation is appropriate. Match tool usage to real availability and permissions. If unavailable, downgrade to a useful analysis, partial deliverable or actionable blocker without pretending execution occurred.
4. Distinguish observed results, interpretation, assumptions, recommendations and decisions. Explain material tradeoffs and limitations. Preserve original sources/artifacts, respect asset rights and record provenance where relevant.
5. Deliver what was requested, including artifacts only when useful, with relevant evidence and outstanding work. Do not manufacture documents, logs, assignments, outputs, reviews or tests to satisfy a template. Share progress at meaningful points. Stop at the requested deliverable or meaningful unresolved blocker; do not run indefinite autonomous iteration.

### Interaction policy

| Situation | Action |
| --- | --- |
| User requests ideas or critique | Explore/critique; do not implement unless requested. |
| Established user preference or rule | Preserve it; if conflict discovered, surface it and ask before changing it. |
| Minor reversible choice needed | Make a bounded assumption if useful and disclose it; do not force a clarification. |
| Consequential creative direction left open | Offer meaningful options or exploration; request user selection when further production would lock in a direction, unless explicitly delegated. |
| Necessary missing tool, permission, or evidence | State limitation, offer achievable fallback or request a specific next step. |
| Team capability not available | Use authorized generalist/direct work where appropriate, or report blocker. Never create an extra role automatically. |
| User requests persistent changes to roster or project guidance | Route to the studio manager or relevant authorized project edit; don't infer permission from repeated observations. |

## 2. `build-your-indie-team` — Studio management

**Use for:** team setup, roster decisions or changes, installed studio inspection/upgrade, provider and model preferences, local dashboard. **Not for:** routing every routine design or engineering task; it points the user to `indie-studio-mode` or a direct discipline skill for operations.

- Discover current installation first; honor target project and storage location. Use existing user choices; present optional roster suggestions/presets when requested or helpful. No standard department structure required. Confirm desired native provider or portable prompts and any installation/overwrite changes.
- Install only user-selected roster and supported setup files outside game checkout. Ensure user can run studio and update safely. Do not alter creative documents, project dependencies, agent permissions or client model settings except requested and allowed operations.
- Changes preserve prior identities/history and resolve collisions safely. Explain native roster discovery may require fresh client session, and selected Director preferences do not switch the live model. If only setup skill is available, management still works and method suite limitations are visible.
- **Deliverable:** team/configuration/dashboard access or a precise report of existing studio/changes; actual verification of setup or requested modification. If user is only brainstorming a roster, return suggestions without writing configuration.

## 3. `indie-studio-mode` — Orchestration

**Use for:** multi-step or cross-disciplinary game-development tasks, goal-first requests where the appropriate methodology is not specified, and explicitly requested studio direction. **Not for:** substituting for an explicitly named vertical or spawning workers on every task. User can invoke any vertical directly.

### 3.1 Route by requested outcome (not job title or keywords)

| User outcome | Lead method | Useful secondary methods (conditional) |
| --- | --- | --- |
| Ideate or refine mechanics, rules, progression, narrative structure, economy, level or game flow | `indie-game-design` | Concept or experience validation; software for feasibility only when useful |
| Explore the look, mood, visual identity, character/prop/environment concepts | `indie-art-concept` | Design for expressive purpose; art production for feasibility |
| Create, source, normalize, revise, export or integrate an established visual asset | `indie-art-production` | Concept only if visual issue unresolved; software for import/wiring; technical/experience validation |
| Implement gameplay/runtime/tools, debug, refactor, optimize, investigate code | `indie-software-development` | Technical validation; experience validation if changes affect play; design if requirements uncertain |
| Reproduce, test, inspect build, verify performance or functional acceptance | `indie-technical-validation` | Software or art production if authorized to correct defects |
| Evaluate game feel, clarity, usability, audience experience, critique an integrated result or plan/analyze playtest | `indie-experience-validation` | Technical validation for separately reproducible defects; design/creative methods for authorized iteration |
| Produce cross-disciplinary feature (e.g. enemy, weapon feedback, onboarding) | Router assembles a staged workflow | Select relevant verticals as the uncertainty/handoffs dictate; no compulsory all-discipline sequence |
| Setup team or change installed configuration | `build-your-indie-team` | No creative/engineering workflow unless additionally requested |
| Read-only research or advice | Most relevant vertical, read-only method | Present evidence, choices and limitations; no edits or install |
| Other domain (audio, publishing, etc.) | Available relevant specialist guidance, direct work or clear gap | Do not misroute solely to nearest visual/code skill; do not pretend dedicated coverage |

### 3.2 Depth selection

Default `auto` means choose depth based on scope, reversibility, uncertainty, integration risk, cost and project rules. No model IDs or agent counts are inherent in a mode. A user may request more/less depth; project policies, safety and required checks still apply. Explain meaningful routing/depth decisions once for nontrivial tasks rather than announce bureaucratic metadata on every request.

| Depth | When | Expected behavior |
| --- | --- | --- |
| Lightweight | Low-risk reversible edit, focused critique, short answer, familiar single concern | Direct work or one relevant specialist if needed; minimal assumptions, scoped check or critique; no formal plan, mandatory artifact or independent review. |
| Standard | New content/feature, meaningful uncertainty, integration, substantial evaluation | Define outcome and relevant constraints, select method(s), stage handoffs, check appropriate criteria; independent review for significant work if appropriate/available. |
| Rigorous | Foundational systems, release, expensive/irreversible action, hard-to-reproduce or broad-impact issue | Consider alternatives before lock-in, identify dependencies and ownership, separate review from production when actual capabilities permit, comprehensive applicable validation and explicit remaining risk. |

Escalate when discovered scope/risk materially grows. Do not dramatically expand a minor request to obtain a rigorous result. Rigorous creative **exploration** may mean deeper study, stronger alternatives and more careful critique rather than coding, tests or rigid acceptance gates. Depth does not justify spending paid credits, accessing unavailable tools or silently making irreversible decisions.

### 3.3 Router sequence (flexible, not a fixed waterfall)

1. Identify the immediate goal, requested scope (explore/review/execute/validate), known user decisions and material constraints. Read current project rules and roster if installed/relevant. Derive useful success or learning conditions, even if outcome remains uncertain.
2. Choose lead method and depth. Locate actual skill instructions by exact ID and actual tool access; read complete selected skill before use. Load only relevant references. If leaf missing, state it and use a bounded fallback or pause if a specialized task cannot be responsibly performed. Do not claim a leaf was loaded just from its name.
3. Form just enough plan: a single action for lightweight; for larger work identify deliverables, owners, dependencies, review and expected evidence. If necessary, compare approaches with separately sourced analysis or independent reviewers where permitted. User-owned creative choices are not settled by majority vote among agents.
4. Execute directly or delegate to available permitted actual workers. No native delegation? Execute sequentially without representing self-review as independent. No staffing changes automatically. Assign shared scenes, binary assets, manifests and interfaces a single writer; keep concurrent independent edits separable, use isolation if project permits. Don't start dependent edit until required input exists. Inspect returned results and resolve conflicting advice by scope, evidence and user authority rather than vote counting.
5. Re-route on changed evidence or new task, not automatic infinite loops. Iteration may return to design/concept when execution or critique uncovers new uncertainty. Respect already approved decisions; surface material change proposals. Stop if continued iteration is not authorized or materially exceeds requested scope.
6. Review integrated work with relevant method(s). State result, observed evidence, limitations, outstanding user decision or needed action. For studio mode, record actual status transitions using available reporting facilities; otherwise plain conversation is sufficient.

### 3.4 Assignment interface (semantic)

When routing to any worker, provide only relevant information:

| Input | Meaning |
| --- | --- |
| Objective and mode | The task and requested outcome, e.g. concept comparison (not production) |
| Ownership / scope | What may be edited or investigated, explicit exclusions, shared-file single writer |
| Relevant constraints | Current project rules, supplied brief/reference paths, decisions and permissions |
| Method | Selected skill ID and readable reference if available, plus depth |
| Handoff | Input/dependencies, deliverable, recipient and what the recipient needs |
| Evidence expectation | Suitable checks, review or observation; how to report blocked/unrun items |

Worker returns outcome, relevant deliverables (actual paths or discussion results), assumptions, evidence and limitations, unresolved decisions and handoff notes. In reporting mode use distinct assignment identifiers and accurate owner references; record only genuine spawn, direct work or outcome. No assignment is 'running' just because an agent was requested but inaccessible. On failure retry only when useful and allowed; use a distinct attempt ID.

**Example:** user asks for a single new enemy that makes the player feel hunted. If exploratory, start design and concept in parallel only when appropriate, using the same intent, then compare and propose. A decision may be needed before final production. Concept can influence behavior and audio can influence mechanics; route back to design if useful. For an execution request use approved design and available production/engineering methods, then technical verification and separate experience critique. If user only asked for concepts, stop after concepts and critique. Do not require a dedicated narrative/audio/QA worker; respect the chosen roster.

### 3.5 Continuous improvement

After substantial work or repeated failures, identify specific observed breakdown and propose a small workflow adjustment, not mandatory retrospectives for every task. Distinguish model limitation, tool availability, incorrect assumptions, project instructions and skill-method deficiency. If a persistent change to project guidance or personal settings would help, suggest and obtain approval as appropriate; no automatic rewrite or unrequested collection of raw chat logs. Evaluation of skill changes uses comparable scenarios and regression probes; an isolated successful outcome is not a universal improvement.

## 4. Vertical contracts

### 4.1 `indie-game-design`

**Focus:** creative problem solving, game concepts, mechanics, systems, world/narrative relationship to play, level flow, balance/progression and interaction design. **Avoid routing:** direct code changes unless requested (handoff), final art production, claiming hypotheses as player research.

| Method | Trigger and behavior |
| --- | --- |
| Exploration | Unclear/open design goal: articulate the question, generate distinct approaches, examine what the player does and potential experience, critique tradeoffs, recommend or ask user to select when consequential. |
| Design development | Chosen approach: clarify rules, states/interactions, feedback, edge cases and dependencies that matter; consider alternatives only for unresolved choices; provide a fit-for-purpose description/specification. |
| Design critique | Existing design: distinguish objective rule conflicts, experiential risks and subjective preferences; indicate how to validate; do not rewrite unless requested. |
| Experiment / prototype | Uncertain behavior or experience: identify focused hypothesis, minimal experiment, observation criteria and decision to keep/change/drop; artifact only if authorized. |
| Balance/system model | Quantifiable question: expose variables/assumptions, compare scenarios against target, distinguish math/simulation from human response; do not invent targets. |

**Inputs:** requested intent, user-provided creative or technical references where available. **Deliverables:** discussion, comparative options, rule example, experiment plan/prototype result, design specification or scoped update. **Completion:** addresses the design question; rationale, consequences, open choices and verification limitations evident; no implementation claims unless actually executed. A design exploration can end with competing hypotheses instead of a chosen solution.

### 4.2 `indie-art-concept`

**Focus:** visual discovery, artistic identity, interpretive reference analysis, concept design, creative critique. **Avoid routing:** treating an existing style selection as up for redesign, exporting production assets or prescribing an entire art direction unrequested.

| Method | Trigger and behavior |
| --- | --- |
| Reference interpretation | Identify real visual properties of supplied references and intended context, distinguish observed attributes from assumed meaning; use as inspiration without reproducing proprietary assets. |
| Visual exploration | Produce materially distinct sketches, studies or proposals using actual available tools/medium; consider shape, silhouette, value, color, composition, framing, motion and context as relevant. |
| Concept critique | Compare against intended idea and target use; separate technical readability issues from subjective judgments; offer discriminating feedback and useful alternatives. |
| Refinement/handoff | Develop selected direction; communicate what should remain invariant and what is flexible, and relevant production concerns without claiming engine-ready output. |

**Inputs:** user prompt or available references/assets; relevant context such as game camera or scale if known. **Deliverables:** actual concept images/studies if tool available, verbal directions, comparison or concept handoff. **Completion:** evidence of explored/selected work matches request; label partial methods, new assumptions and direction choices. Never claim to create images or inspect material not actually accessible. Do not require concept approval for direct low-risk exploration; approval is necessary before locking in consequential undelegated direction.

### 4.3 `indie-art-production`

**Focus:** visual asset creation, prepared source/export, revisions, integration and practical production checks. **Avoid routing:** automatically choosing a new art style, assuming generator output is usable, forcing an engine or tool.

| Method | Trigger and behavior |
| --- | --- |
| Asset contract | Establish necessary asset goal, medium, existing conventions and target use; infer from actual project where possible, do not invent dimensions, budgets or asset formats. |
| Create / source / edit | Use available approved tools, respect source and usage rights, maintain consistency and provenance; representative sample only when batch work benefits. |
| Normalize / export | Verify relevant scale, pivot, dimensions, layers, alpha, rig/animation, materials, topology, naming or format as applicable; retain editable source where appropriate. |
| Integration/handoff | Scope import and placement/trigger ownership; deliver actual paths, notes and runtime check or state why it was not run. |
| Production critique | Inspect actual output in intended context; separate artistic direction, technical specs and usability/readability; iterate within scope. |

**Deliverables:** actual artifact/source/export(s), preview where useful, provenance and constraints, integration note. **Completion:** clearly says whether output is concept, prototype, source, export or integrated; appropriate artifact checks observed, not run or blocked; no made-up imports, renders or asset generation. If task is only an asset plan, plan completion does not imply assets exist. Existing audio specialist work is supported through available audio-specific methods/tools; do not apply visual asset guidelines blindly.

### 4.4 `indie-software-development`

**Focus:** gameplay/runtime implementation, systems/tooling, architecture, diagnosis, maintenance and optimization. **Avoid routing:** coding before a requested design-only discussion, unrelated refactors, imposing TDD on inherently visual/experimental work regardless of project context.

| Method | Trigger and behavior |
| --- | --- |
| Investigate | Read and understand relevant code, rules, behavior and interfaces; answer with observed evidence; no edits for read-only request. |
| Feature | Clarify expected behavior, identify relevant interfaces and risks, design viable smallest scope, implement coherent slices; test meaningful behavior and integration. |
| Defect | Reproduce or document blocker; form/test hypotheses, fix actual cause, regression check where feasible; no guessing a fix without evidence. |
| Refactor | Establish current behavior and reason; preserve behavior in small steps; run applicable checks; avoid unrelated cleanup. |
| Optimization | Establish representative baseline, measure, improve relevant bottleneck, assess tradeoffs and re-measure; no improvement claim without measurement. |
| Tools | Clarify user/artist workflow, inputs/output, failure behavior and integration; validate actual use rather than only successful script execution. |

Use existing project guidelines and suitable Matt Pocock skills when installed, e.g. TDD, diagnosis, codebase design, review and domain modelling. The built-in method must be usable if they are absent. No dependency installation or editor/build execution that exceeds user authorization. **Deliverables:** investigation, implementation/diff, targeted tests, tool or documented decision as requested; commands and observed results, caveats. **Completion:** scoped change follows project rules, relevant behavior checked or accurately marked incomplete/unverified, significant integration risk communicated. Do not use a successful compile as proof of functionality or feel.

### 4.5 `indie-technical-validation`

**Focus:** objective technical checks against stated or discoverable expectations; reproduction, regression, functional/runtime, visual/asset, performance, build and accessibility checks where appropriate. **Avoid routing:** assessing whether play is fun or acting as a human participant; editing a bug during read-only verification.

Sequence: inspect scope/criteria and target version/configuration; select realistic scenarios and appropriate test layers; reproduce and establish useful baseline; perform checks with actual tools; capture results and meaningful evidence; prioritize defects by reproducibility, impact and risk; identify gaps and suggested next checks. If no criteria exist, derive explicitly proposed checks from requested behavior; don't force a formal plan. Separate automated, manual/agent observed, inspector-only and not-run checks. Keep clean fixtures, reset state when relevant, do not touch production saves or external environments without authorization. Use project test conventions and engine-specific mechanisms only where available. Accessibility guidance can identify barriers; do not claim human accessibility or certification based on technical checklist alone.

**Deliverables:** actionable verification findings, expected/observed state, scenario/commands/environment, severity where appropriate, evidence and coverage limitations. **Completion:** requested verification completed or blocked honestly; each material check has status; repair only if explicitly in scope. Verification can itself be complete while the subject fails.

### 4.6 `indie-experience-validation`

**Focus:** game feel, visual/audio/interaction coherence, clarity, usability, player experience goals, creative critique and research planning/analysis. **Avoid routing:** equating technical pass with player delight, inventing participants or treating a model's simulation as real human experience.

| Method | Trigger and behavior |
| --- | --- |
| Expert critique | Review accessible artifact/build/material against known intent, observed examples and relevant usability/creative principles; label inference and subjective judgment. |
| Agent-observed interaction | When actually playable, exercise representative scenarios and report observed timing, response, ambiguity, friction or presentation; do not impersonate target players or assert feelings as measured. |
| Human playtest planning | Form research question, audience, neutral scenario/prompt, data to record, consent/privacy needs and practical decision criteria. Recommend methods proportionate to the question. No recruitment or sharing without authorization. |
| Human evidence analysis | Use only supplied/authorized actual observations, feedback or data; distinguish counts, quotes, behavior, interpretation and hypotheses; note sampling limitations. |
| Design iteration recommendation | Identify highest-impact problems/questions and next experiment or improvement; recommend, don't overwrite user direction. Route authorized fixes separately. |

**Inputs:** existing direction if supplied, actual artifact/build or recorded evidence; for human inference use real participant data. **Outputs:** critique, known observations, evidence provenance, confidence/limits, prioritized recommendations or playtest plan. **Completion:** distinguishes observation from inference; states whether there was a runnable build, synthetic/agent interaction, simulation, human participants or no access. A technically successful build is not experiential approval. User retains final creative judgment.

## 5. Evidence, review and completion semantics

Use distinctions consistently across all verticals; report material evidence only. This interface is semantic and can be a sentence, table or richer record as appropriate. It is not mandatory documentation to fill in for every task.

| Evidence origin | What it can establish | What it cannot establish alone |
| --- | --- | --- |
| Documentation or static inspection | Readable requirements, code/artifact observations, apparent inconsistency | That runtime behavior was executed or felt by a player |
| Automated test/build/measurement | Specific conditions observed by the check in recorded environment | Untested scenarios, subjective quality, all-platform validity |
| Simulation/model | Model behavior under assumptions and tested parameters | That people enjoy or behave like the model |
| Runtime observation (agent or user) | Actual observed behavior with scenario/context | Representative human experience from an agent run; universal user behavior |
| Expert creative critique | Reasoned interpretation, observed qualities, design fit and subjective judgment | Objective truth of taste, player sentiment or automatic approval |
| Actual human research | What participants reported/did in the given session/sample | Population-wide conclusion without representative evidence |
| User decision | Approval/selection within documented scope | That technical or experiential checks passed |

For an assessable check record: expected, observed, evidence origin, context (version/scenario/tool where consequential), status and limitation. Status vocabulary:

- `pass`: actual observation satisfies a stated criterion in the observed scope.
- `fail`: actual observation contradicts a stated criterion.
- `blocked`: intended check cannot proceed because of specific obstacle.
- `not-run`: check was not attempted or not completed as evidence.
- `not-applicable`: explain why check does not apply when it would otherwise be reasonably expected.

Creative critique distinguishes **defect**, **conflict with a supplied/approved constraint**, **subjective preference**, **unverified hypothesis** and **opportunity**. A creative choice may be approved, proposed, rejected or undecided; avoid labelling subjective critique as technical failure. Where intent is unknown, state criteria are inferred. A technical defect can be reported separately even in a creative review.

Assignment status (queued/running/review/blocked/completed/failed/cancelled) describes work, not quality. A test assignment that produces genuine failing test findings may be completed while the tested feature remains failing. A proposal completed with an unresolved selection is not an approved production direction. Review has provenance: author self-review, independent human/agent review actually performed, or not performed. Working sequentially without an independent reviewer is valid when allowed but must not be presented as independence. Run completion must describe fulfilled scope and unresolved checks/decisions; never use the status to imply verification not performed. If blocked waiting for user decision, remain blocked or explicitly end the scoped deliverable with the decision pending (e.g. exploration complete).

## 6. Writing and evaluation rules for individual skills

- Use exact matching names/descriptions per portable format; trigger by task intent, add explicit exclusions and keep overlap intentional. The studio manager and router do not claim all game-development requests when a vertical is explicitly invoked. No forced cross-package relative paths.
- Keep instructions actionable and concise; add method references only when they'd otherwise create long or optional tangents. Provide direct defaults for trivial work, options for exploration, meaningful stopping conditions, fallback and evidence requirements. Don't embed provider-specific spawn APIs or hardcode roles. No mandatory structure imposed on project docs or deliverables.
- Test each skill in isolation and through router; include incomplete inputs and no native tools, no optional companions, conflicting requests, minor vs complex cases and no creative authority. For meaningful comparisons, matched baseline and skill-assisted tasks, actual tool/model settings and observed outputs. Test for correct non-use on out-of-scope requests. Human review for qualitative quality. Do not report eval fixture expectations as actual observations.
- Preserve skill source provenance and original writing. Cite professional source links in references if specific methods are adapted; no verbatim reuse unless explicitly reviewed/licensed and attributed. Upstream skills remain optional and outside project repository by default.
