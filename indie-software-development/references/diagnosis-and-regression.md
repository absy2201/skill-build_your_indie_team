# Diagnosis and regression

1. Establish the exact symptom, build or revision, inputs, environment and expected behavior. Aim for a short repeatable sequence that shows the first divergence. If direct reproduction is unavailable, state the missing condition and identify evidence you can inspect.
2. Form plausible causes and choose the check that distinguishes them. Trace the state from the last known correct value to the first incorrect output. Record the result that rules a cause in or out. Keep investigation artifacts isolated from project saves or unrelated files.
3. When correction is in scope, fix the cause at the interface that owns the state or contract. Verify with the same reproduction and a relevant neighboring case. If fixtures or tests cover the behavior already, extend them only where they miss the regression. Verify a new regression check fails on the defect when possible. For investigation only, report the supported findings and proposed fix.
