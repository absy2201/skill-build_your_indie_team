# Studio roles

| Department | Role | Route work here when |
| --- | --- | --- |
| Direction | Director, main thread | Scope, coordination, integration, and the final verification decision. |
| Engineering | Gameplay engineer | Rules, simulation, AI, economy, progression, persistence, and gameplay-facing data. |
| Engineering | Game client engineer | Input, UI, camera, views, scene integration, and the mapping from gameplay outcomes to presentation. |
| Content | Artist | Visual concepts, characters, environments, UI assets, and asset preparation. |
| Content | VFX artist | Particles, animation and shader effects, impact feedback, readability, and motion tuning. |
| Content | Sound designer and composer | SFX, music, loops, levels, and preparation of audio assets. |
| QA | QA specialist | Independent test scenarios, reproductions, automated checks, playtests, and regression verification. |

A sound cue illustrates the handoff. Gameplay supplies the outcome if it isn't available. The game client owns when to trigger the cue. Audio owns the cue and its mix. QA checks both expected and repeated triggers in a representative build. Apply the same split to VFX triggers and effects.

For each project, document the actual ownership surface, build and test commands, content authoring tools, and artifact expectations. A role with no specialist tools can prepare a brief or inspect source assets with the tools it actually has. Report work that needs an editor, generator, or human review.

Staff from the roster according to the work. A simulation defect may need Gameplay and QA. Asset polish may need only Art. A feature crossing gameplay, UX, VFX, and sound can use staged assignments across all three departments.
