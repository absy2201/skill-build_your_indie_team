# Studio 2.0 verification

Studio 2.0 is in draft review on `feat/studio-2.0`. The source includes all eight skill packages, studio integration, migration and release documentation.

## Test results

- **Package and runtime:** 41 tests passed on Windows with Node.js v20.20.2 and v24.24.0. The suite checks portable manifests and references, installs all packages in disposable client layouts, verifies generated worker definitions and model settings, and checks retained bootstrap and specialist conflicts.
- **Legacy rollout:** Replayed setup with the 1.x runner from commit `658b4fb`. Updated it with 2.0, previewed generated guidance, then applied the reviewed profile and Director migration. Verified stale-token refusal, customized-prompt preservation, history, backup bytes, unsupported-schema refusal and directory confinement in the automated tests.
- **Dashboard:** Served an isolated manual studio. In the Codex in-app browser, switched between legacy and newer runs, checked evidence failed alongside completed work, filtered to a worker, and opened and canceled the add-worker dialog at a 390-pixel viewport. No horizontal overflow was observed. Also confirmed the separate decision and dependency labels in the final dashboard. API checks cover legacy arguments that resemble flags.
- **Portraits and names:** Reviewed all 32 revised tiles enlarged and at desk size, and checked the PNG for unique, connected sprites with transparent gutters and hard alpha edges. A 32-worker dashboard fixture rendered every portrait at 36 × 44 CSS pixels. At 390 pixels wide, rerolled a name and saved the suggested worker. The 160-name pool skips normalized roster names and the current entry.
- **Review:** Independent standards and specification reviews found compatibility risks in argument parsing, update ordering, migration visibility and reporting. The branch contains regression tests or revised behavior for those findings.

## Client compatibility

| Client | Verified | Outstanding |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills) | Installer and worker generation in isolated folders. Codex CLI 0.179.0-alpha.5.1 app-server discovered all eight packages from a disposable project skill root, with zero package errors. | Native dispatch using a generated worker and discovery from a production personal installation. |
| [Claude Code](https://code.claude.com/docs/en/skills) | Installer produced all eight packages in the documented personal skill layout and generated the expected agent Markdown and model/effort fields in a disposable home. | Live discovery, invocation and worker dispatch. The client was unavailable in the test environment. |
| [Grok Build](https://docs.grok.com/build/agents-window/skills) | Installer produced all eight packages in the documented shared personal skill layout and generated the existing Agents Window agent definition and model/effort form in a disposable home. | Live discovery, invocation and dispatch in Agents Window. Terminal UI native worker dispatch is outside this adapter's scope. |
| Portable | Direct source paths and bundled references resolved. Manual studio prompts, migration with explicit suite root, run reporting and dashboard were exercised. | Host-specific delegation for other assistants varies by client. |

## Matched Codex behavior check

Ran the synthetic balance fixture D02 in three fresh read-only Codex CLI sessions using GPT-6.2 Sol at low effort. The control received only the question, the direct condition also received the design skill and balance reference, and the routed condition received Studio Mode and its routing reference followed by the design instructions. Instructions were supplied as text after read-only shell approvals blocked direct file loading in the first attempt. No provider-specific behavior is inferred from the portable text comparison.

All three responses calculated 5 and 8 runs for all wins and 8 and 12 for alternating results. Each left the pacing choice conditional on the user's goal. The direct condition showed the preceding 19- and 29-coin balances, and the routed condition explicitly stated the model and purchase rule. This single fixture establishes no general quality advantage.

The per-skill records cover [Studio Mode](studio-mode-phase-2.md), [Game Design](game-design-phase-3.md), [Art](art-phase-4.md), [Software](software-phase-5.md) and [Validation](validation-phase-6.md). Human playtesting, 3D/DCC and game engine integration, and broader model and platform comparisons remain open. These results establish the tested packaging and runtime behavior. Release approval also requires reviewing the outstanding client coverage.
