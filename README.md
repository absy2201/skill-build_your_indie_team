# Build Your Indie Team

Build a local indie studio with **OpenAI Codex, Claude Code, or Grok Build**. Choose your departments and specialists through a conversation. Each team gets named agents and a compact pixel-art floor with color-coded department rooms, animated work states, and 32 distinct characters. Use it with commercial, open-source, or custom game engines.

The default studio has a Director, Gameplay Engineer, Game Client Engineer, Artist, VFX Artist, Sound Designer and Composer, and QA Specialist. Change the roster to match the project.

## Install the skill suite

The skill and dashboard are available under the [MIT license](LICENSE). You can [download the ZIP](https://github.com/absy2201/skill-build_your_indie_team/archive/refs/heads/main.zip) without a GitHub account. Extract it, or clone the repository if you have Git.

```bash
git clone https://github.com/absy2201/skill-build_your_indie_team.git
```

Each skill is a self-contained folder. Copy any single folder into your client's personal skills directory, including its references, or read its `SKILL.md` directly. The methodology skills work in conversation without Node.js. Use Node.js 20 or newer for the installer, studio setup, and dashboard.

| Client | Personal skills folder | Setup option |
| --- | --- | --- |
| [OpenAI Codex](https://developers.openai.com/codex/skills) | `~/.agents/skills/` | `--provider codex` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `~/.claude/skills/` | `--provider claude` |
| [Grok Build](https://docs.grok.com/build/agents-window/skills) | `~/.agents/skills/` | `--provider grok` for Agents Window workers |
| Other assistants | Read the included `SKILL.md` | `--provider manual` |

Run these from the extracted or cloned repository. Replace `codex` with `claude` or `grok` for that client. The check lists installed and bundled packages separately.

```text
node build-your-indie-team/scripts/studio.mjs skills check codex
node build-your-indie-team/scripts/studio.mjs skills install codex
```

The installer skips identical packages, reports an older or customized setup skill as retained, and stops before writing if a specialist package differs. To replace a retained setup skill, review its local changes, move the old folder outside the skill roots as a backup, and rerun installation. Run commands from the updated distribution while retaining the older setup folder.

Codex and both Grok Build surfaces share the default personal skills location. The Grok worker adapter still targets Agents Window. For other clients or Grok Build surfaces without those worker controls, invoke the skills directly or use portable worker prompts. [Grok Build discovery paths](https://docs.grok.com/build/agents-window/skills)

Start a fresh local assistant session and ask for a skill by name. To create a studio, start in the game checkout and invoke `build-your-indie-team`.

> Use $build-your-indie-team to set up a studio for this project. Help me choose the departments, roles, and names, then install the team and open its dashboard. Keep the setup outside the game repository.

The skill reviews the project and turns your answers into a team brief. Personal Codex agent definitions use a team prefix. The local team folder holds the dashboard, run history, and a `DIRECTOR.md` specific to that project. Use a unique team ID for each project. Setup leaves the target game repository untouched.
Workers receive the project's applicable architecture, content, and verification guidance. They read the current instructions and return the actual check results to the Director.

For debugging, test-driven development, architecture, and review, we recommend [Matt Pocock's skills suite](https://github.com/mattpocock/skills) as an optional companion. The Director and workers use relevant skills when they are available in the local client. [Setup and client notes](build-your-indie-team/references/codex.md#optional-matt-pocock-skills)

## Skills in Studio 2.0

| Skill | Use it to |
| --- | --- |
| [Build Your Indie Team](build-your-indie-team/) | Set up, update, and manage a local studio. |
| [Indie Studio Mode](indie-studio-mode/) | Choose a workflow, coordinate authorized work, and report evidence. |
| [Indie Game Design](indie-game-design/) | Explore or specify mechanics, critique designs, and model balance. |
| [Indie Art Concept](indie-art-concept/) | Explore or critique visual direction. |
| [Indie Art Production](indie-art-production/) | Create, export, or integrate visual assets from an established direction. |
| [Indie Software Development](indie-software-development/) | Implement, diagnose, refactor, and measure game software. |
| [Indie Technical Validation](indie-technical-validation/) | Check builds, runtime behavior, and regressions. |
| [Indie Experience Validation](indie-experience-validation/) | Review game feel and usability, and plan or analyze human playtests. |

## Use the studio

1. Open the localhost dashboard printed by setup. Pass another port after `serve` to open two projects at once.
2. Start a local assistant conversation in the game checkout and tell it to act as Director using the team's generated `DIRECTOR.md`. The Director rereads this file before staffing a task.
3. Give the Director a project task, such as “Have the Gameplay Engineer and QA investigate why a capture sometimes scores twice.” Use the registered agent ID shown on a worker's desk details when assigning work by name.
4. Use **Add worker** for a new specialist. This writes a client agent definition and adds the worker to `DIRECTOR.md`. If your current client session has cached its agent list, refresh it or start a fresh local session before delegating. The Director's reports populate the run log.

Select a worker to save the model and effort used for future delegations. Select the Director to save preferences for the main thread, then apply them in your assistant's model controls. The live Director uses the model and effort selected in its conversation. [Client and model setup](build-your-indie-team/references/codex.md)

## Run setup directly

Copy [the example brief](build-your-indie-team/assets/studio.example.json), customize it, and keep it outside the game project. From this repository:

```text
node build-your-indie-team/scripts/studio.mjs setup PATH_TO_BRIEF.json PATH_TO_GAME_PROJECT --provider codex
node PATH_TO_GENERATED_TEAM_FOLDER/studio.mjs serve
```

The dashboard displays updates reported by the Director. It shows department rooms, character and monitor animations, assignments, and run history. Use the assistant's native agent panel to inspect unreported thread activity. [Client and model setup](build-your-indie-team/references/codex.md) · [Dashboard reporting](build-your-indie-team/references/dashboard.md).

Add or remove workers during the project from the floor. Removed workers keep their run history and can be restored. Select a worker to set its model and reasoning effort for future assignments. [Roster controls and CLI](build-your-indie-team/references/dashboard.md#change-the-roster)

## Update an installed studio

Run the latest copy of the skill again for the same game project. It checks for an existing studio and offers to refresh the runner and dashboard when files differ. The update keeps your roster, model selections, Director instructions, and run history. It backs up the files it replaces.

```text
node build-your-indie-team/scripts/studio.mjs check PATH_TO_GAME_PROJECT [TEAMS_DIRECTORY]
node build-your-indie-team/scripts/studio.mjs update PATH_TO_GAME_PROJECT PATH_TO_GENERATED_TEAM_FOLDER
```

Use the team path printed by `check`. Pass `TEAMS_DIRECTORY` if you chose a custom parent folder during setup. Restart the dashboard after applying an update.

To adopt Studio 2.0 guidance in an existing studio, [preview and apply the separate migration](build-your-indie-team/references/upgrading.md). See the [verification record](docs/evaluations/studio-2.0-release.md) and [changelog](CHANGELOG.md) for compatibility evidence and release status.

## Contribute

Fork the repository and open a pull request against `main`. Bug reports, documentation, client support, and dashboard improvements are welcome. [Fork this repository](https://github.com/absy2201/skill-build_your_indie_team/fork) · [Open an issue](https://github.com/absy2201/skill-build_your_indie_team/issues/new) · [Contribution guide](CONTRIBUTING.md)

## License

[MIT](LICENSE)

Optional companion [Skills for Real Engineers](https://github.com/mattpocock/skills) by Matt Pocock, copyright © 2026 Matt Pocock, is distributed separately under its [upstream MIT license](https://github.com/mattpocock/skills/blob/main/LICENSE).
