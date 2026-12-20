# Dashboard reporting

The dashboard listens on localhost. It reads a single team's studio file and reports from the same local team folder. Start each team using its own generated `studio.mjs`; use different ports if running them concurrently.

The Director calls `start` to begin a run and `mark` when it queues, spawns, blocks, completes, fails, or cancels actual assignments. It calls `finish` after integration. The generated `DIRECTOR.md` contains the exact commands with the correct local script path. Include the Codex thread ID when it is available. Use a distinct ID for each assignment or retry.

The floor groups desks by department and includes sixteen distinct portraits. The portraits and monitors animate according to reported assignment states, including review and blocked work. Select a historical run or click a worker to filter its activity. The timestamps are report times.

Keep raw prompts, credentials, and private evidence out of status summaries. The project directory is used to scope the Director and workers and is not served to the dashboard.
