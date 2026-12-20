# Upgrade a studio to 2.0

Run these commands from a complete release checkout or unpacked distribution. Replace the paths with the actual project and team paths.

```text
node build-your-indie-team/scripts/studio.mjs check GAME_PROJECT
node build-your-indie-team/scripts/studio.mjs update GAME_PROJECT TEAM_FOLDER
```

The runtime update leaves the roster, model settings, worker definitions, Director and history in place. Restart the dashboard to use the new runner. The command prints the backup directory for files it replaced.

## Adopt the new Director guidance

```text
node build-your-indie-team/scripts/studio.mjs migrate GAME_PROJECT TEAM_FOLDER
node build-your-indie-team/scripts/studio.mjs migrate GAME_PROJECT TEAM_FOLDER --apply PREVIEW_TOKEN
```

Review the proposed profile, generated Director text and file list before applying. Use `--suite-root DISTRIBUTION_ROOT` on both commands if the studio should read the methodology packages from a known distribution directory. This is useful for portable clients. For native clients without that option, the updated runner checks its supported skill directories. Use `node TEAM_FOLDER/studio.mjs methods` to inspect readable files.

The migration token covers the exact reviewed inputs and generated output. A stale token requires a new preview. For a customized Director the preview provides a suggested addition while preserving the file. Review that text and add it to the local instructions manually if desired.

To roll back a freshly applied prompt migration, stop the dashboard and restore both `studio.json` and `DIRECTOR.md` from the printed migration backup together. If roster, model, or prompt changes occurred afterward, review and preserve them before restoring. Runtime backups are separate and can restore replaced runner or dashboard files without changing prompts or history.
