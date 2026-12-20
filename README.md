# Build Your Indie Team

Build a local indie game studio with **OpenAI Codex, Claude Code, or Grok Build**. Studio 2.0 includes eight standalone skills for studio setup, workflow coordination, game design, art, engineering, and validation. Use a skill in conversation or give a team of named workers its own pixel-art dashboard. Bring any game engine.

[Install](#install-the-skill-suite) · [Use a single skill](#use-a-single-skill) · [Set up a studio](#set-up-a-studio) · [Upgrade an existing studio](#upgrade-an-existing-studio)

## Install the skill suite

1. Install Node.js 20 or newer for the installer, studio setup, and dashboard. Standalone Markdown skills can be used without Node.js.
2. [Download and extract the ZIP from `main`](https://github.com/absy2201/skill-build_your_indie_team/archive/refs/heads/main.zip), or clone the repository and enter it.

   ```bash
   git clone https://github.com/absy2201/skill-build_your_indie_team.git
   cd skill-build_your_indie_team
   ```

3. From the folder containing this README, run the installer for your client.

   | Client | Command | Default personal skills folder |
   | --- | --- | --- |
   | [OpenAI Codex](https://developers.openai.com/codex/skills) | `node build-your-indie-team/scripts/studio.mjs skills install codex` | `~/.agents/skills/` |
   | [Claude Code](https://code.claude.com/docs/en/skills) | `node build-your-indie-team/scripts/studio.mjs skills install claude` | `~/.claude/skills/` |
   | [Grok Build](https://docs.grok.com/build/agents-window/skills) | `node build-your-indie-team/scripts/studio.mjs skills install grok` | `~/.agents/skills/` |

4. Open a fresh conversation and ask for the skill by name. For studio setup, open the conversation in your game checkout.

Use `skills check` in place of `skills install` to see which packages are installed and which are bundled. Codex and Grok Build share their default personal skills folder, so a single install there covers both local clients.

The installer skips identical packages. If it reports `build-your-indie-team` as `retained`, the existing setup skill stays in place. Run setup and update commands from the new distribution. To replace a retained setup skill or resolve a specialist conflict, review local changes, move the affected folder outside the client's skills folder as a backup, and rerun the installer.

## Use a single skill

Copy the complete skill folder into your client's skills directory, or ask your assistant to read its `SKILL.md` and linked references. This also works for assistants that can read files directly.

> Use indie-game-design to explore three ways an enemy could pursue the player between rooms.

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

## Set up a studio

In a conversation opened in your game checkout, ask the assistant to set up the studio.

> Use build-your-indie-team to set up a local studio for this project. Help me choose the roles, then install the team and open the dashboard.

Start with a Director alone or choose your departments and workers. Give each project a unique team ID. Setup stores the roster, `DIRECTOR.md`, dashboard, and run history outside the game checkout.

### Run setup directly

Copy [the example brief](build-your-indie-team/assets/studio.example.json) outside the game project and customize it. Run these commands from the distribution folder, substituting your paths. Replace `codex` with `claude`, `grok`, or `manual` as needed.

```text
node build-your-indie-team/scripts/studio.mjs setup "PATH_TO_BRIEF.json" "PATH_TO_GAME_PROJECT" --provider codex
node "PATH_TO_GENERATED_TEAM_FOLDER/studio.mjs" serve
```

The Grok native worker adapter targets Agents Window. Use `--provider manual` for portable worker prompts where native worker registration is unavailable. Add `--suite-root "PATH_TO_DISTRIBUTION"` to setup if the studio should read methods from an unpacked suite or clone. [Client and model setup](build-your-indie-team/references/codex.md)

### Use the dashboard

1. Open the localhost address printed by `serve`. Pass a different port after `serve` to run multiple studios.
2. Ask the assistant to act as Director using the generated `DIRECTOR.md`.
3. Use **Add worker** to expand the roster. **Random name** offers 160 suggestions and skips names used by active or former workers. The floor has 32 character portraits.
4. Select a worker to set the model and reasoning effort for future assignments. Select a run to see reported workflow, dependencies, evidence, and decisions. Use the client's agent panel for live thread activity. [Dashboard reporting and roster controls](build-your-indie-team/references/dashboard.md)

## Upgrade an existing studio

Download or pull the current `main`, run the suite installer, and [update your studio runtime](build-your-indie-team/references/upgrading.md). The update preserves the roster, models, worker definitions, Director instructions, and history. Migrating generated 1.x Director guidance is a separate optional step with a preview and backup.

## Compatibility and verification

Codex discovered all eight skills in a disposable project. Claude Code and Grok Build passed isolated installation and worker-file checks. Live skill invocation and native worker dispatch in those two clients remain unverified. [Verification record](docs/evaluations/studio-2.0-release.md) · [Changelog](CHANGELOG.md)

Matt Pocock's engineering skills are optional. [Companion skill setup](build-your-indie-team/references/codex.md#optional-matt-pocock-skills)

## Contribute

Fork the repository and open a pull request against `main`. [Contribution guide](CONTRIBUTING.md) · [Open an issue](https://github.com/absy2201/skill-build_your_indie_team/issues/new)

## License

[MIT](LICENSE). Optional companion [Skills for Real Engineers](https://github.com/mattpocock/skills) by Matt Pocock, copyright © 2026 Matt Pocock, is distributed separately under its [upstream MIT license](https://github.com/mattpocock/skills/blob/main/LICENSE).
