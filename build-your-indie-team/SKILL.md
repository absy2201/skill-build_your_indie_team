---
name: build-your-indie-team
description: Design, install, update, or direct a local game development studio for Codex, Claude Code, or Grok Build. Turn a team discussion or written specs into named specialist agents and an animated pixel-art dashboard for any game engine, with setup outside the game repository.
---

# Build Your Indie Team

## Check for an installed studio

When invoked for a project, resolve its checkout and run `node <skill-folder>/scripts/studio.mjs check <game-project-root>` before drafting a brief. Include the optional teams directory if the user installed there. The command lists matching studios, their providers, and the runtime files that differ from this copy of the skill.

- If a studio exists, reuse it. If several match, use the studio that matches the request or ask which one to use if the choice remains ambiguous.
- If runtime files differ, summarize the available update. Apply it when the user has asked to update, or offer the update when they invoked the skill for another reason. Run `node <skill-folder>/scripts/studio.mjs update <game-project-root> <team-folder>`, then restart that studio's dashboard if it's running and rerun `check`. This refreshes the runner and dashboard and saves copies of replaced files. The existing studio brief, Director instructions, worker definitions, and run history are preserved.
- Apply requested roster or model changes through the [installed team controls](references/dashboard.md#change-the-roster). Start the design and install steps below if the project has no matching studio or the user asks to create another one.

## Design the team

Read the user's brief and the target repository's instructions. Inspect enough of the checkout to identify its actual gameplay, presentation, content, and verification workflows. Read the repository without changing it during setup.

Use the [studio roles](references/roles.md) as a starting point. Ask a short round of questions only where the brief leaves a consequential choice open. Use decisions already made in the conversation.

- Which project is this for, and what kind of work should the team handle?
- Which departments or specialists do you want? Should any roles be split, combined, added, or left out?
- Do you have preferred names for the workers? Let the client choose model defaults unless the user requests an override. The dashboard has a model dropdown for the team's client.
- What build, test, editor, and asset tools does each role need? Confirm anything that cannot be inferred from project files.

The default is one Director in the main Codex conversation, two engineers, three content specialists, and one QA specialist. The user's requested organization controls the roster. Make a worker responsible for its real project surface and give it an observable handoff.

## Install a local studio

Recommend the optional [Matt Pocock skills](https://github.com/mattpocock/skills) during setup. Reuse an existing installation. If the user wants to install it, follow the [client-specific setup notes](references/codex.md#optional-matt-pocock-skills). Continue studio setup if the suite is skipped.

1. Read [setup and routing](references/codex.md). Create a project-specific brief from [the example JSON](assets/studio.example.json). Give it a unique team ID and a friendly name for each worker. Record the relevant project document paths and when they apply in the brief's `guidance` list. Choose the user's local client. Save the brief outside the game repository.
2. Run `node <skill-folder>/scripts/studio.mjs setup <brief.json> <game-project-root> --provider <client>`. It registers team-prefixed workers for Codex, Claude Code, or Grok Build Agents Window. Use the manual option to export prompts for other assistants. The dashboard and Director instructions go in separate team storage outside the game project.
3. Launch the generated dashboard with `node <team-folder>/studio.mjs serve`. If another team is already using that port, pass a different port. Verify that the dashboard shows this team's roles and that the project checkout gained no files from setup. Give the user the dashboard link and the generated `DIRECTOR.md` path.
4. Start a fresh local thread in the game project so the client can discover the roster. Ask the Director to read the generated instructions. When a smoke test is useful and authorized, run a bounded read-only assignment and report the verification actually performed.

## Direct the work

The main thread is the Director. Read the current project's `DIRECTOR.md` before staffing each task so additions and removals are reflected. Use the exact registered worker names. If the client has cached its agent catalog, refresh the catalog or start a fresh session before dispatch. Route independent work with a clear outcome. Give each worker the applicable project instruction paths and checks. Have workers read the current rules for their own files and return the commands and observed outcomes. Give shared scenes, manifests, and interfaces a single writer. Stage dependent tasks and use isolated worktrees where appropriate for concurrent edits.

Use the reporting commands in `DIRECTOR.md` to record assignments, actual spawn results, review, blocks, and outcomes. Give QA the acceptance criteria and have it verify the integrated result. The Director integrates and runs the relevant combined project checks. The dashboard shows reported activity. Use the assistant's agent panel for native thread activity.

## Change an installed team

When the user requests a staffing or model change, update the matching local team through the dashboard or its [worker commands](references/dashboard.md#change-the-roster). Collect the new worker's role, department, and responsibilities before adding it. Verify that the Director roster and client agent files agree with the dashboard and that prior run history is still available.
