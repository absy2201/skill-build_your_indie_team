# Studio 2.0 — Architecture

**Status:** Phase 1 specification for implementation and review\
**Branch:** `feat/studio-2.0`\
**Research:** [Phase 0](../research/studio-2.0-research.md)\
**Related:** [Skill contracts](studio-2.0-skill-contracts.md) · [Implementation and validation plan](studio-2.0-implementation-plan.md)

## 1. Product contract

Build Your Indie Team is a portable suite of game-development methodologies and an optional local studio manager. It enables a single agent, a generalist team, or a specialized studio to conduct creative and technical work with appropriate rigor. Its value is how work is approached, not the number of agents or artifacts produced.

| User owns | Suite owns |
| --- | --- |
| Creative direction, taste, game goals, references and creative choices | Methods for exploring, producing, reviewing and validating work |
| Team composition, responsibility and model/provider preferences | Routing, assignment proposals, dependency management, proportionate workflow depth |
| Project rules, authorization and decisions to change them | Respecting applicable rules, identifying missing evidence, reporting and proposing improvements |

No GDD, art bible, design pillars, production roadmap, decision log, reference board, roster template, project-file mutation or dashboard is required to activate a disciplinary skill. A short conversational request is sufficient where the task can reasonably proceed. Existing documents and references are inputs if available, not mandatory forms. The suite neither chooses the game's vision unprompted nor treats agent-generated suggestions as user-approved decisions.

Non-goals: build a new AI provider, model router, engine, DCC, asset generator, issue tracker or continuous unattended execution platform; require native delegation, commercial tools, a specific engine, Git as a methodology, or a fixed studio hierarchy; claim universal agent compatibility or human playtest evidence without actual validation.

## 2. Package architecture

One Git repository and shared release version; eight independently usable skill directories. The existing folder remains the studio setup/management entry point. The router and methodologies are first-party portable skills, not hardcoded runtime tasks or roles.

```text
skill-build_your_indie_team/
  build-your-indie-team/            # Existing studio management skill
    SKILL.md
    agents/                        # Client-specific optional metadata
    assets/
    references/
    scripts/                       # Existing studio runtime and dashboard
  indie-studio-mode/               # Portable orchestration skill
    SKILL.md
    references/                    # Routing, handoffs, review, depth, workflows
  indie-game-design/
    SKILL.md
    references/
  indie-art-concept/
    SKILL.md
    references/
  indie-art-production/
    SKILL.md
    references/
  indie-software-development/
    SKILL.md
    references/
  indie-technical-validation/
    SKILL.md
    references/
  indie-experience-validation/
    SKILL.md
    references/
  docs/
    research/
    specifications/
  tests/                           # Shared fixture-based checks and evaluations
  README.md
  CONTRIBUTING.md
  LICENSE
```

Each skill folder is the canonical source of its instructions; do not check in second copies inside another package. A release contains the complete set. Prefer the portable [Agent Skills specification](https://agentskills.io/specification): `name` matches directory, `description` states the real trigger, optional references use relative paths within that skill. Provider-specific metadata is optional; it must not determine the methodology. Avoid provider-specific commands, implicit environment variables, custom slash-command assumptions or cross-skill relative links that fail when folders are independently installed.

The names above are the working public names for 2.0. Further specialist verticals may become standalone skills after demonstrating independent use cases. Within design, cover systems, narrative, level flow, UX and economy through relevant references initially. Within art, treat animation and VFX production as appropriate to its actual medium; audio/sound design remains an explicit extension point and existing studio roles remain supported. Route it to appropriate available specialist guidance; never claim that a visual methodology adequately covers sound production. A dedicated audio skill is not part of the initial eight-package release unless scope is explicitly expanded.

## 3. Interfaces and seams

The implementation should prefer small interfaces and deep modules over speculative frameworks. Separate only where variation is real.

| Module | Interface | What stays inside |
| --- | --- | --- |
| Studio management skill/runtime | Create, inspect, update studio; roster/model changes | Existing profile validation, generation, installed file ownership, dashboard and safe update operations |
| Router skill | Goal + available context/capabilities -> selected methods, depth, assignments, review and final result | Intent routing, adaptive workflow, orchestration and fallback decisions |
| Vertical skill | Scoped goal + relevant context -> appropriate deliverable, evidence and limitations | Discipline-specific principles, methods, choices, critique, reference files |
| Skill resolution | Resolve exact skill ID to readable current instructions or unavailable | Client discovery, explicit file path and known installed package resolution |
| Provider adapter | Register/read/change native worker definitions, expose available model choices | Provider-specific paths, file syntax, model/effort support and conflicts |
| Run reporting | Start/report/finish actual studio work; read history | Local persistence, validation, status reduction, compatibility |
| Dashboard | Render current roster and reported run state; authorized roster/model actions | Local display, accessibility, filtering and interaction |

The router is an instruction-level orchestrator, not a Node scheduler. The current assistant executes skills, directly performs work or uses genuinely available native delegation. The local runtime must not spawn arbitrary processes, send prompts to provider APIs, run the model, or charge usage in order to execute middleware. Do not create a general plugin system, workflow DSL or provider abstraction for capabilities that aren't yet variable. Provider-specific behavior already varies in generation and model catalog; isolate those functions when runtime work warrants it, not as a prerequisite for authoring skills.

## 4. Skill discovery, resolution and distribution

Three supported execution profiles:

1. **Standalone skill:** user installs or explicitly reads one vertical. It answers directly and does not require a studio, router or Node. Optional handoff to another skill can be a recommendation if unavailable. A vertical can execute its own task without needing every other package.
2. **Full suite, no studio:** user installs all eight skill directories in the client-supported location, or explicitly reads the router and sibling skill files from the distribution. The router uses exact skill IDs and loads selected instructions, including only relevant reference files. The host may support native invocation; if not, reading the full selected `SKILL.md` is the portable fallback. If missing/unreadable, proceed honestly with the available methodology or request the missing prerequisite for substantial work.
3. **Installed studio:** setup reuses existing provider registration and local studio folder. The Director uses `indie-studio-mode` on work requests, can resolve the suite through a user-installed copy, and routes to current roster. A project-specific generated pointer to a readable suite root may be recorded with user authorization. Where client discovery is unavailable, supply explicit readable file paths in the local Director/worker context. A moved or missing root requires repair or fallback, not fabricated availability.

The public installation documentation will provide (a) individual skill copy instructions, (b) suite installation instructions that install named folders in the supported client skill root, (c) explicit file usage for clients without automatic discovery, and (d) compatibility with original `build-your-indie-team`-only installs. The bootstrap must detect whether companion methodologies are available, explain missing methods, and optionally help the user install the complete release; it must not download, install external skills, overwrite other files or silently claim a full suite. A legacy bootstrap-only installation remains usable for team management. No manual copies of canonical skill contents into `DIRECTOR.md` or provider definitions. Resolve by ID; pass paths only where needed. Respect host permissions and user-invocation rules.

Matt Pocock is the initial optional third-party integration. The software skill checks whether an appropriate companion is installed and usable, invokes or references it where supported, or follows its own baseline method without it. Resolve unknown versions conservatively. No compulsory dependency, auto-install, runtime network request or model selection as a prerequisite for a methodology. Other portfolios from Phase 0 are research sources until deliberately promoted through separate compatibility/effectiveness/license evaluation.

## 5. Studio integration and migration

The existing studio profile and storage remain the source of truth for roster setup. Do not duplicate a roster in the router. Existing stable role IDs, titles, user-defined responsibilities, archives, client models, provider, paths and run history remain intact. The Director is the organizing main conversation, not the user's creative authority. For an optional solo studio, allow the Director alone after roster/dashboard validation is updated; standalone suite use works without such an installation today. Suggestions for worker roles or presets are advisory. Never auto-add, archive, rename, change models, or grant tools to a worker.

Changes to profile schema must be additive wherever practical. Introduce explicit `schemaVersion` only when persistent structure changes. Interpret absent version as current 1.x format; do not require destructive rewrite just to read it. Unknown later versions fail clearly rather than being clobbered. Proposed optional 2.0 profile field: `methodology` with `suiteRoot` (optional local reference path) and `defaultDepth` (`auto`, `lightweight`, `standard`, `rigorous`; default `auto`). These are preferences, not requirements. Preserve unknown fields during updates. No required creative data, copied project docs, or role-to-skill mapping: dispatch is driven by role responsibilities and task needs, not hardcoded department names.

### Update contract

- `check` remains read-only and identifies the matching studio and required update categories (runtime, methodology access, generated guidance/schema when applicable). Legacy callers remain supported.
- A routine runtime update preserves profile, all generated/custom instructions and history. A 2.0 migration requires a separate preview that states which files would change and flags conflicts; no change on unknown or edited file without review.
- New studio setup links to the available router instructions and uses a small generated Director prompt with project guidance, roster and reporting instructions. Worker definitions remain small, role-specific, project-aware and receive relevant exact skill guidance per assignment. Do not make every worker load every skill.
- For existing studios, offer a separate opt-in prompt/schema migration. Preserve user-authored text; if a generated prior version matches a known template, propose replacement; if customized or baseline cannot be proven, preserve and offer an explicit separate supplemental instruction reference or user-reviewed edit. Never append silently or duplicate existing blocks. Confirm preview before changes. Back up affected files and verify before/after content; stop on conflict, path escape or concurrent modification. An updated runtime must still read 1.x profiles/runs even when prompt migration is declined.
- Keep studio storage and personal agent definitions outside the game checkout, respect scoped paths and no-clobber protections. Preserve runtime backup/atomic-update behavior. Test on disposable directories and fake provider homes, not real installed teams.
- No forced sync of provider models, settings, default skill directories or project instructions. Manual provider uses portable prompts; native worker registration is optional and depends on the selected client.

## 6. Reporting and dashboard contract

Reporting is optional for standalone tasks and based on explicit observations for studios. Existing CLI and history must continue to work (`start`, `mark`, `finish`, `worker`, `check`, `setup`, `update`, `serve`). Retain local-only server, existing security constraints, project-scoped personal data isolation and roster/model controls. Do not expose arbitrary local file paths/contents or credentials through new dashboard endpoints. New UI continues the animated floor rather than replacing it with a mandatory task manager.

Workflow reporting extends actual event data with optional summarized methodology IDs, depth, stage, dependency/assignment references, outcome and evidence status. It is not an agent execution engine or complete creative record. Avoid raw prompts, full specs, screenshots, audio, personal player data and confidential evidence in event summaries; use minimal safe references or summaries. Persist only when a studio run is deliberately being tracked. Missing metadata must display as not reported, not a fabricated stage or verified status. Existing historical data must remain readable, including archived roles and legacy event shapes. The dashboard presents reported process state separately from validation result and user decisions. Native live activity belongs to the client agent panel. The router can function with dashboard stopped or absent.

Prefer additive fields and event kinds with an explicit version only when needed. Design event schema and concrete CLI extensions in Phase 7, after validating methodology reporting shows useful information; don't introduce a generic DAG workflow engine or mandatory plan database now. Contracts for intent, assignments and evidence are in the [skill contracts](studio-2.0-skill-contracts.md).

## 7. Decisions deferred with rationale

| Decision | Reason / when to resolve |
| --- | --- |
| Detailed adapter implementation layout | Only split runtime modules when the existing change surface warrants it; Phase 7. |
| Exact automated suite installer | Validate actual client discovery and independent copy behavior first; phases 2 and 7. |
| Persistent schema/event additions and dashboard layout | Need real methodology runs and evidence summaries; Phase 7. |
| Audio, narrative, level design, UX, animation dedicated packages | Evaluate independent methodology depth and routing overlap; follow-up release or explicit scope change. |
| Third-party skill integrations beyond Matt Pocock | Evaluate availability, effectiveness, overlap, license and maintenance first. |
| Creative attributes, scoring or review thresholds | User/project-specific; no global taste score or forced quality metric. |

This architecture deliberately uses instructions and existing reporting before adding software infrastructure. Phase 2 should deliver a usable router as a standalone skill with explicit unresolved-vertical fallback; Phase 3–6 fill in methods; Phase 7 connects the matured suite to the studio installation/runtime. Do not mark the architecture validated until the planned fixtures and real client smoke tests are exercised.
