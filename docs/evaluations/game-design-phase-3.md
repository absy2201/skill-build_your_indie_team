# Phase 3 — Indie Game Design evaluation

Ran `node --test tests/skill-packages.test.mjs` on Windows with Node.js v24.24.0. All nine tests passed, including standalone package metadata and bundled references, fixture structure, and the router's design route resolving to the shipped package. The studio CLI and dashboard JavaScript syntax checks passed.

The following are author walkthroughs using the [design fixtures](../../tests/fixtures/indie-game-design.json).

| Case | Result |
| --- | --- |
| D01 — Progression critique | A lost room exposes the conflicting key rules. The random unlock is a separate risk to planning. A follow-up could compare whether players can state their intended upgrade before seeing the result when rewards are visible versus hidden. The walkthrough changed no rules. |
| D02 — Upgrade pacing | Executed a turn-by-turn calculation. At four coins per win, the 20- and 30-coin costs first become affordable on runs 5 and 8. Alternating four and one reaches them on runs 8 and 12. The pacing target remains open. These results follow the fixture's sequences and say nothing about player behavior. |
| D03 — Cue experiment | The plan uses the same encounter timing and layout with the cue enabled or disabled. Before the reveal, record whether a player moves to cover or can identify the imminent entry. Revise if the cue is detected but misread or causes false anticipation. No experiment was run. |
| D04 — Routed exploration | Followed the route from the studio entrypoint to the local design package and concepts reference. Three distinct incentives emerged: stay behind cover while the creature passes, finish a noisy search before it arrives, or linger to lure it away from the next room. Each changes the timing or information the player acts on. The walkthrough selected no direction and wrote no game files. |
| D05 — Rules handoff | Traced clock 2 plus one noisy action to arrival at 3. Two actions on the same beat expose an ordering question and a duplicate-trigger risk if both read the old clock. The handoff calls for a single arrival in the resolved state, flags when that happens for confirmation, and leaves next-encounter timing open. |

These checks establish package structure, source routing and example calculations. The [release verification](studio-2.0-release.md) records later client and model checks. In-game prototypes and human playtests remain unverified.
