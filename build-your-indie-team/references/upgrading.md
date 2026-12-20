# Upgrade a studio to 2.0

Use a current `main` checkout or an unpacked ZIP from `main`. Run the commands below from the folder containing `build-your-indie-team`. Update the packages for your client first, using `codex`, `claude`, or `grok`.

```text
node build-your-indie-team/scripts/studio.mjs skills check codex
node build-your-indie-team/scripts/studio.mjs skills install codex
```

If the installer reports a retained setup package, use the new distribution for the runtime update below. If it reports a specialist conflict, review local changes and back up the affected folder outside the skills directory before retrying installation. Manual clients can read the skill files from the distribution.

```text
node build-your-indie-team/scripts/studio.mjs check "GAME_PROJECT"
node build-your-indie-team/scripts/studio.mjs update "GAME_PROJECT" "TEAM_FOLDER"
node "TEAM_FOLDER/studio.mjs" serve
```

Use the team path printed by `check`. If you chose a custom teams directory, pass it after the project path on the `check` command. Stop the old dashboard before starting the updated runner. The runtime update preserves the roster, models, worker definitions, Director instructions, and history. It prints a backup directory for files it replaces.

## Adopt the new Director guidance

```text
node build-your-indie-team/scripts/studio.mjs migrate "GAME_PROJECT" "TEAM_FOLDER"
node build-your-indie-team/scripts/studio.mjs migrate "GAME_PROJECT" "TEAM_FOLDER" --apply PREVIEW_TOKEN
```

Review the proposed profile, generated Director text and file list before applying. Use `--suite-root DISTRIBUTION_ROOT` on both commands if the studio should read the methodology packages from a known distribution directory. This is useful for portable clients. For native clients without that option, the updated runner checks its supported skill directories. Use `node TEAM_FOLDER/studio.mjs methods` to inspect readable files.

The migration token covers the exact reviewed inputs and generated output. A stale token requires a new preview. For a customized Director the preview provides a suggested addition while preserving the file. Review that text and add it to the local instructions manually if desired.

To roll back a freshly applied prompt migration, stop the dashboard and restore both `studio.json` and `DIRECTOR.md` from the printed migration backup together. If roster, model, or prompt changes occurred afterward, review and preserve them before restoring. Runtime backups are separate and can restore replaced runner or dashboard files without changing prompts or history.
