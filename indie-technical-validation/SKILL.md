---
name: indie-technical-validation
description: Verify game behavior, regressions, builds, imports, performance or technical acceptance. Use for reproducible checks with expected and observed outcomes.
---

# Indie Technical Validation

1. Identify the build, configuration, and expected behavior. If criteria are missing, derive focused candidate checks from the request and say which expectation is assumed. Scope verification to the requested work.
2. Select the [check layers](references/check-layers.md) that establish the claim. Use clean fixtures or disposable saves for repeatable checks. Record the command or steps, actual result, and relevant environment. If a scenario cannot run, identify the missing condition and use partial evidence where useful.
3. Report each material check as **passed**, **failed**, **blocked**, or **not run**, with observable evidence and the check's level. Attribute teammate reports separately. When a defect is observed, give expected and actual results, shortest useful reproduction, and relevant impact. Finish the verification assignment with failures visible. Repair belongs to the separately authorized implementation scope.

Use this method independently or as part of a studio workflow. For how a result feels or how people use it, use experience validation where available.
