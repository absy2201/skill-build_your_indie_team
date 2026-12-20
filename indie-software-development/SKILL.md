---
name: indie-software-development
description: Implement, diagnose, refactor, or optimize game software and production tools. Use for engine or runtime changes, gameplay code, build tooling, reproducible defects, and read-only code investigation.
---

# Indie Software Development

1. Follow the applicable project instructions. Trace the requested behavior through its normal entry point. Establish the expected result from the user's request and existing contracts. For read-only investigation, return evidence and uncertainties without editing.
2. Choose the method below. Use the smallest coherent change that satisfies the expectation and preserves supported behavior, including data from previous versions. When work spans persisted state, third-party calls, or multiple steps, check what a partial failure and retry leave behind.
3. Run the most relevant check through the changed interface, then any required project checks. Record commands, observed outputs and material gaps. Compile, integration, performance, and player experience need their own evidence.

| Work | Method |
| --- | --- |
| Feature or tooling | Identify callers and effect. Prefer an existing module or interface if its contract fits. Check a real input through the entry point, plus the relevant failure or compatibility case. For a tool, test the downstream consumer or actual artist workflow when available. |
| Defect | Read [diagnosis and regression](references/diagnosis-and-regression.md). |
| Refactor | Capture the behavior at the existing interface, including caller ordering, failure behavior, and persisted inputs where relevant. Change structure in small steps and rerun the same checks. |
| Optimization | Read [performance measurement](references/performance.md). |

Use an available project-approved Matt Pocock skill when it adds a relevant method. Common matches are `diagnosing-bugs`, `tdd`, `codebase-design`, `domain-modeling`, and `code-review`. Resolve by the client's catalog or an explicitly readable skill file. Apply the companion's invocation rules. If unavailable, use the baseline method here and continue. This skill requires no companion installation, game engine, or studio.
