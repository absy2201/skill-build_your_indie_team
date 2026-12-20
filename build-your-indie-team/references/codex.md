# Local Codex setup

Use [the example spec](../assets/studio.example.json) as a starting point. The required top-level fields are `team` (a unique lowercase ID of up to 24 characters), `project` (a display name), and `roles`. One role has ID `director` for the main thread. Workers have unique lowercase IDs, display names, job titles, department names, routing descriptions, and project-specific instructions. Add or remove roles to fit the discussion. Use the [TOML examples](../assets/agents/) for ideas about each role's instructions.

The setup command registers personal custom agents as `indie_<team>_<role>` in `$CODEX_HOME/agents` or `~/.codex/agents` when `CODEX_HOME` is unset. The game repository is used to scope the team and is not a setup destination. Reuse an existing matching role or choose a unique team ID when another studio already exists. Setup flags differing existing files for review.

Teams default to `%LOCALAPPDATA%/BuildYourIndieTeam/teams` on Windows or `$XDG_DATA_HOME/BuildYourIndieTeam/teams` on systems that set it. The fallback is `~/.local/share/BuildYourIndieTeam/teams`. Pass an optional fourth argument, after the project root, to choose a different teams directory outside the project. Use a separate team ID for each project. Team briefs, generated instructions, and dashboard history stay local.

Codex discovers personal role definitions independently of the current directory. Start the Director inside the matching project and point it to that team's generated `DIRECTOR.md` so it staffs that project's roster. See the [Codex custom-agent schema](https://learn.chatgpt.com/docs/agent-configuration/subagents#custom-agents).

## Model and effort

The worker spec may include `model` and `effort`. Use values supported by the user's account and each model. A value pinned in the resulting agent file takes precedence over that setting at spawn. Leave a field out when the Director should choose per assignment. Set the Director's model and effort in the main thread. See [model configuration and inheritance](https://learn.chatgpt.com/docs/agent-configuration/subagents#choosing-models-and-reasoning).

Use more reasoning for difficult gameplay changes, cross-system integration, and ambiguous regressions. Routine asset processing and known QA checklists usually need less. Specialist authoring still depends on the tools connected to Codex and available on the project machine.

Stage assignments within the session's available slots. When supported, the Codex `agents.max_concurrent_threads_per_session` setting controls spawned threads and excludes the main thread.
