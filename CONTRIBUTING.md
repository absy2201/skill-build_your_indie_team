# Contributing to Build Your Indie Team

Pull requests are welcome for the skill, provider integrations, dashboard, and documentation.

1. [Fork the repository](https://github.com/absy2201/skill-build_your_indie_team/fork) on GitHub. Clone your fork, then create a branch for your change.
2. Run the checks that cover your change. Use a disposable game checkout and keep test teams and run history out of the pull request.
3. Commit to your branch and push it to your fork. [Open a pull request from your branch](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork) targeting `absy2201/skill-build_your_indie_team:main`.
4. Describe what changed and how you verified it. Include the assistant client and version for a provider-specific change, or a screenshot for a visual change.

For JavaScript changes, start with these checks from the repo root.

```text
node --check build-your-indie-team/scripts/studio.mjs
node --check build-your-indie-team/scripts/dashboard/floor.js
```

For a setup or roster change, run [the setup walkthrough](README.md#run-setup-directly) against a disposable checkout. Check that the expected worker definitions are generated, that the dashboard reflects the team, and that setup leaves the game checkout untouched. For skill instructions or docs, walk through the edited instructions using the intended client.

For bugs, [open an issue](https://github.com/absy2201/skill-build_your_indie_team/issues/new) with the assistant client and version, OS, Node.js version, reproduction steps, and expected behavior. Use a reduced example that you can share publicly.
