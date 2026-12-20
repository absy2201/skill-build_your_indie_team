# Local assistant setup

Use [the example spec](../assets/studio.example.json) as a starting point. The required top-level fields are `team` (a unique lowercase ID of up to 24 characters), `project` (a display name), and `roles`. One role has ID `director` for the main thread. Workers have unique lowercase IDs, display names, job titles, department names, routing descriptions, and project-specific instructions. Add or remove roles to fit the discussion. Use the [TOML examples](../assets/agents/) for ideas about each role's instructions.

Set the provider in the brief or pass `--provider codex|claude|grok|manual`. The default is Codex. Every registered worker has a client-appropriate machine name prefixed by its local team ID.

| Provider | Personal worker location | Client |
| --- | --- | --- |
| `codex` | `$CODEX_HOME/agents` or `~/.codex/agents` | [Local Codex clients](https://learn.chatgpt.com/docs/agent-configuration/subagents#custom-agents) |
| `claude` | `$CLAUDE_CONFIG_DIR/agents` or `~/.claude/agents` | [Claude Code](https://code.claude.com/docs/en/sub-agents) |
| `grok` | `~/.cursor/agents` | [Grok Build Agents Window](https://docs.grok.com/build/agents-window/subagents) |
| `manual` | `roles/` in the generated team folder | Use the portable prompts with your assistant |

Use a unique team ID for each installation. Grok's Terminal UI and hosted clients have different agent discovery behavior. Use portable prompts for a surface without a native installer. Setup flags differing existing files for review.

Use the optional `guidance` list in a brief to point workers to the real project documents and state when each applies. An example is `"docs/architecture.md — before choosing an implementation boundary"`. The generated worker prompts ask each agent to read the current repository rules, including scoped rules, and report the actual verification commands and outcomes. The Director passes the relevant rules with each assignment and checks the returned evidence before integration.

Teams default to `%LOCALAPPDATA%/BuildYourIndieTeam/teams` on Windows or `$XDG_DATA_HOME/BuildYourIndieTeam/teams` on systems that set it. The fallback is `~/.local/share/BuildYourIndieTeam/teams`. Pass an optional fourth argument, after the project root, to choose a different teams directory outside the project. Use a separate team ID for each project. Team briefs, generated instructions, and dashboard history stay local.

Start the Director inside the matching project and point it to that team's generated `DIRECTOR.md` so it uses the correct project and roster.

The eight skill folders use the same Markdown and bundled references for all clients. Codex and Grok Build discover personal skills under `~/.agents/skills/`. Claude Code uses `~/.claude/skills/`. To check which studio methods can be read, run `node TEAM_FOLDER/studio.mjs methods`. With portable prompts or a local distribution you can set `--suite-root DISTRIBUTION_ROOT` during setup or [migration](upgrading.md). A worker can receive an explicit readable skill path when its client does not offer activation.

## Optional Matt Pocock skills

[Matt Pocock's skills suite](https://github.com/mattpocock/skills) is recommended for engineering work. Follow its [installation instructions](https://github.com/mattpocock/skills#installation-30-second-setup) for the chosen client. Use a personal install when the client offers one so the game checkout stays untouched. Install only at the user's request.

Use `diagnosing-bugs` for hard defects, `tdd` for test-driven changes, `codebase-design` for module design, and `code-review` for reviewing changes. The Director can name the relevant skill in a delegation brief. Codex workers inherit available skills. Claude Code workers can invoke installed skills on demand. On clients that do not expose a skill directly to workers, give the worker its installed `SKILL.md` path if it can read it. Respect skills reserved for user invocation.

Reuse the project's existing issue tracker, triage labels, and domain docs. Consider `setup-matt-pocock-skills` when the chosen workflow requires configuration the project lacks. Follow the project's rules about keeping that configuration local.

## Model and effort

Use role fields under `models.<provider>`, for example `"models": {"codex":{"model":"gpt-6.2-sol","effort":"high"},"claude":{"model":"sonnet","effort":"high"}}`. The top-level `model` and `effort` fields remain available for Codex. Use models supported by the chosen account and client. Grok Build requires a specific model ID to specify effort in a generated worker configuration.

The Director is the main conversation. Saving Director preferences in the dashboard records them in `DIRECTOR.md`. Set the active model and effort in the client, such as the [model controls under the Codex composer](https://learn.chatgpt.com/docs/models#choose-a-model).

Use more reasoning for difficult gameplay changes, cross-system integration, and ambiguous regressions. Routine asset processing and known QA checklists usually need less. Specialist authoring still depends on the tools connected to Codex and available on the project machine.

Stage assignments within the session's available slots. When supported, the Codex `agents.max_concurrent_threads_per_session` setting controls spawned threads and excludes the main thread.
