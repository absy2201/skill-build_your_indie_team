# Contributing to Build Your Indie Team

Pull requests are welcome for the skill, provider integrations, dashboard, and documentation.

1. [Fork the repository](https://github.com/absy2201/skill-build_your_indie_team/fork) on GitHub. Clone your fork, then create a branch for your change.
2. Run the checks that cover your change. Use a disposable game checkout and keep test teams and run history out of the pull request.
3. Commit to your branch and push it to your fork. [Open a pull request from your branch](https://docs.github.com/en/pull-requests/how-tos/create-pull-requests/creating-a-pull-request-from-a-fork) targeting `absy2201/skill-build_your_indie_team:main`.
4. Describe what changed and how you verified it. Include the assistant client and version for a provider-specific change, or a screenshot for a visual change.

Run the package and runtime checks from the repo root.

```text
node --check build-your-indie-team/scripts/studio.mjs
node --check build-your-indie-team/scripts/suite.mjs
node --check build-your-indie-team/scripts/dashboard/floor.js
node --test tests/skill-packages.test.mjs tests/studio-runtime.test.mjs
```

For setup, roster, and migration changes, use a disposable project and client home. Check that the expected worker definitions are generated, the dashboard reflects the team, and setup leaves the game checkout untouched. For methodology changes, keep the portable `name` and `description` manifest, bundle local references, and update the relevant [behavior fixtures](tests/fixtures/). When possible, give the evaluator only the prompt and fixture context, then score against the criteria. Record client and model when known, exact observations, and blocked checks. Keep generated teams, unpublished assets, and live provider credentials out of the repository.

For bugs, [open an issue](https://github.com/absy2201/skill-build_your_indie_team/issues/new) with the assistant client and version, OS, Node.js version, reproduction steps, and expected behavior. Use a reduced example that you can share publicly.
