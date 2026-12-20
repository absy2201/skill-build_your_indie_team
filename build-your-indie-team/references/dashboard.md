# Dashboard reporting

The dashboard listens on localhost. It reads a single team's studio file and reports from the same local team folder. Start each team using its own generated `studio.mjs`; use different ports if running them concurrently.

The Director calls `start` to begin a run and `mark` when it queues, spawns, blocks, completes, fails, or cancels actual assignments. It calls `finish` after integration. The generated `DIRECTOR.md` contains the exact commands with the correct local script path. Include the Codex thread ID when it is available. Use a distinct ID for each assignment or retry.

The floor groups desks in pairs inside each department room and includes 32 distinct sprites. Characters and monitors animate with reported assignment states. Reduced-motion settings turn off those animations. Select a historical run or click a worker to filter its activity. The timestamps are report times.

Rooms cycle through a palette by default. To set particular colors, add a `roomColors` object to the team brief, keyed by department name. Available colors are `violet`, `teal`, `rose`, `blue`, `amber`, `moss`, `plum`, and `slate`. For example, `"roomColors": {"Engineering": "teal", "QA": "moss"}`.

## Change the roster

Choose **Add worker** and enter a name, role, department, and responsibilities. The dashboard installs the native worker definition and updates `DIRECTOR.md`. Select the desk to see the registered agent ID the Director can delegate to. Removed workers leave the active roster and the Director's delegation list. Their prior reports remain available and **Former workers** allows restoration. A removal does not stop an already-running assignment.

For Codex, Claude Code, and Grok Build, select a worker to change the model and effort in its generated client definition. Use an ID and effort supported by your account. Leave either field blank to inherit or use the model default. Open or refresh the Director session if the client has cached its agent catalog. For Grok Build, provide a specific model ID to set its per-worker effort. Set models within your client when using portable prompts.

Select the Director to save model and effort preferences in the team configuration and `DIRECTOR.md`. Apply them through the model controls of the main conversation. Saving a preference does not switch the model in a running session.

The same local team can be changed from a shell. Run these commands with the installed team's `studio.mjs`:

```text
node PATH_TO_TEAM/studio.mjs worker add PATH_TO_WORKER_BRIEF.json
node PATH_TO_TEAM/studio.mjs worker archive WORKER_ID
node PATH_TO_TEAM/studio.mjs worker restore WORKER_ID
node PATH_TO_TEAM/studio.mjs worker model WORKER_ID MODEL_ID EFFORT
```

A worker brief uses `id`, `name`, `title`, `department`, and `instructions`, as in a worker entry in the [example studio spec](../assets/studio.example.json). The update checks for edits to generated agent or Director files before replacing them.

Keep raw prompts, credentials, and private evidence out of status summaries. The project directory is used to scope the Director and workers and is not served to the dashboard.
