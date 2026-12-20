# Check layers

| Layer | Match the claim to the evidence |
| --- | --- |
| Static inspection | Read source, diff, asset properties or logs. Establish only the inspected state. A report about a build needs explicit attribution and a matching revision before it can support inclusion. |
| Compile or package | Run the relevant build or package command for the target and record status and artifact identity. Build success can still coexist with startup or behavior failure. |
| Automated behavior | Test an observable interface with representative input and edge cases. Verify that a regression test exercises the intended path. Note fixtures, mocks, platforms and integration gaps that change interpretation. |
| Runtime or asset integration | Launch the actual target or import the actual asset and exercise the scenario. Record version, steps and visible results. Check recovery or repeated use when the modified path is stateful. |
| Performance or accessibility | Compare performance with a representative workload, baseline and matching configuration. For accessibility, name the actual interaction or technical criterion exercised and its scope. Human accessibility evaluation and certification need their own evidence. |

**Blocked** means a needed check could not run due to a stated obstacle. **Not run** means it was omitted deliberately or remains outstanding. A failed check is an observed mismatch, even if the investigation fulfilled the assignment.
