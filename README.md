# Build Your Indie Team

Turn a game development brief into a local Codex studio. Choose your departments and specialists through a conversation. Each team gets its own named agents, Director instructions, and a pixel-art dashboard. The same skill works with commercial, open-source, and custom game engines.

The default studio has a Director, Gameplay Engineer, Game Client Engineer, Artist, VFX Artist, Sound Designer and Composer, and QA Specialist. Change the roster to match the project.

## Install the skill

Clone or download this repository. Copy its inner [`build-your-indie-team`](build-your-indie-team/) folder to your personal Codex skills directory, typically `~/.agents/skills/`. The dashboard runtime requires Node.js 20 or newer. See [Codex skills](https://developers.openai.com/codex/skills).

Start Codex in a target game repository and ask:

> Use $build-your-indie-team to set up a studio for this project. Help me choose the departments, roles, and names, then install the team and open its dashboard. Keep the setup outside the game repository.

The skill reviews the project and turns your answers into a team brief. Personal Codex agent definitions use a team prefix. The local team folder holds the dashboard, run history, and a `DIRECTOR.md` specific to that project. Use a unique team ID for each project. Setup leaves the target game repository untouched.

## Run it directly

Copy [the example brief](build-your-indie-team/assets/studio.example.json), customize it, and keep it outside the game project. From this repository:

```text
node build-your-indie-team/scripts/studio.mjs setup PATH_TO_BRIEF.json PATH_TO_GAME_PROJECT
node PATH_TO_GENERATED_TEAM_FOLDER/studio.mjs serve
```

Open the localhost link printed by the dashboard command. Pass a port such as `5175` after `serve` to run a second team's dashboard at the same time. Then open a fresh local Codex thread in the game project and ask it to act as Director using the generated `DIRECTOR.md`.

The dashboard displays updates reported by the Director using the included commands. It shows departments, named pixel characters, assignments, run history, and optional Codex thread IDs. To inspect native threads or unreported subagent activity, use Codex's subagent panel. [Dashboard reporting details](build-your-indie-team/references/dashboard.md).

## License

[MIT](LICENSE)
