# Performance measurement

1. Define the metric and representative scenario, including build/configuration, hardware, workload, warm-up, and capture interval. For frame pacing consider frame times and tails. For memory include load and release behavior where relevant.
2. Take a baseline and isolate the cost using the project's measurement tools. Change one important factor where feasible. If the bottleneck is elsewhere, report the measurement before proceeding with an unrelated optimization.
3. Rerun with a comparable capture and check that the game behavior or output still meets its contract. Report absolute and relative effects, run-to-run variation where measured, and tradeoffs such as load time or memory. When no comparable measurement exists, describe the change and the verification gap.
