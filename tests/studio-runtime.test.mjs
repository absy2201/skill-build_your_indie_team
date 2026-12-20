import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { methodSkills } from '../build-your-indie-team/scripts/suite.mjs';
import { pickWorkerName, workerNames } from '../build-your-indie-team/scripts/dashboard/worker-names.mjs';

const distribution = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const runner = join(distribution, 'build-your-indie-team', 'scripts', 'studio.mjs');
const brief = {
  team: 'fixture',
  project: 'Fixture game',
  roles: [
    { id: 'director', name: 'Alex', title: 'Director', department: 'Direction' },
    { id: 'gameplay', name: 'Sam', title: 'Engineer', department: 'Engineering',
      description: 'Build mechanics.', instructions: 'Own movement.',
      models: { codex: { model: 'codex-fixture', effort: 'high' },
        claude: { model: 'sonnet', effort: 'medium' }, grok: { model: 'grok-fixture', effort: 'low' } } },
  ],
};

test('worker name pool is unique and random selection excludes roster names and the current entry', () => {
  assert.ok(workerNames.length >= 128);
  assert.equal(new Set(workerNames.map(name => name.trim().normalize('NFC').toLowerCase())).size, workerNames.length);
  assert.ok(workerNames.every(name => name.trim() === name && name.length > 0));
  assert.equal(pickWorkerName([' AARAV ', 'ada'], () => 0), 'Adele');
  assert.equal(pickWorkerName(['ZEV'], () => 0.999), 'Suki');
  assert.equal(pickWorkerName(workerNames, () => 0), undefined);
});

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'indie-studio-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const home = join(root, 'home');
  const project = join(root, 'game');
  const teams = join(root, 'teams');
  const input = join(root, 'brief.json');
  await mkdir(home);
  await mkdir(project);
  await writeFile(input, JSON.stringify(brief));
  const env = { ...process.env, HOME: home, USERPROFILE: home, CODEX_HOME: join(home, '.codex'),
    CLAUDE_CONFIG_DIR: join(home, '.claude'), LOCALAPPDATA: join(root, 'appdata') };
  delete env.CURSOR_API_KEY;
  delete env.ANTHROPIC_MODEL;
  function run(script, args, expected = 0) {
    const result = spawnSync(process.execPath, [script, ...args], { cwd: root, env, encoding: 'utf8', timeout: 10_000 });
    assert.ifError(result.error);
    assert.equal(result.status, expected, result.stderr || result.stdout);
    return (expected ? result.stderr : result.stdout).trim();
  }
  const cli = (args, expected) => run(runner, args, expected);
  const team = join(teams, brief.team);
  const installed = (args, expected) => run(join(team, 'studio.mjs'), args, expected);
  return { root, home, project, teams, input, env, team, cli, installed };
}

for (const [provider, folder, agentName, modelLine, registered] of [
  ['codex', '.codex', 'indie_fixture_gameplay.toml', 'model = "codex-fixture"', 'indie_fixture_gameplay'],
  ['claude', '.claude', 'indie-fixture-gameplay.md', 'model: "sonnet"', 'indie-fixture-gameplay'],
  ['grok', '.cursor', 'indie-fixture-gameplay.md', 'model: "grok-fixture[effort=low]"', 'indie-fixture-gameplay'],
  ['manual', null, 'indie-fixture-gameplay.md', undefined, 'indie-fixture-gameplay'],
]) {
  test(`${provider} setup resolves skills and preserves provider-specific registration`, async t => {
    const { home, project, teams, input, team, cli, installed } = await fixture(t);
    const args = ['setup', input, project, teams, '--provider', provider];
    if (folder) {
      const installArgs = ['skills', 'install', provider, distribution];
      const status = JSON.parse(cli(['skills', 'check', provider, distribution]));
      assert.equal(status.missingInstalled.length, 8);
      assert.deepEqual(status.missingFromDistribution, []);
      assert.equal(JSON.parse(cli(installArgs)).installed.length, 8);
      assert.equal(JSON.parse(cli(installArgs)).unchanged.length, 8);
      const path = join(home, provider === 'claude' ? '.claude' : '.agents', 'skills');
      assert.deepEqual((await readdir(path)).sort(), ['build-your-indie-team', ...methodSkills].sort());
    } else args.push('--suite-root', distribution);
    cli(args);
    cli(args);
    assert.deepEqual(await readdir(project), []);
    const definition = await readFile(folder ? join(home, folder, 'agents', agentName) : join(team, 'roles', agentName), 'utf8');
    if (modelLine) assert.ok(definition.includes(modelLine));
    assert.ok(definition.includes('Own movement.'));
    const director = await readFile(join(team, 'DIRECTOR.md'), 'utf8');
    assert.ok(director.includes(registered) && director.includes('indie-studio-mode'));
    const methods = JSON.parse(installed(['methods']));
    assert.deepEqual(methods.missing, []);
    assert.equal(Object.keys(methods.found).length, 7);
    const [status] = JSON.parse(cli(['check', project, teams]));
    assert.deepEqual(status.changes, []);
    assert.equal(status.methodology.enabled, true);
  });
}

test('installation detects a customized specialist before writing any package', async t => {
  const { home, cli } = await fixture(t);
  const path = join(home, '.agents', 'skills', 'indie-game-design');
  await mkdir(path, { recursive: true });
  await writeFile(join(path, 'SKILL.md'), 'Local content');
  assert.match(cli(['skills', 'install', 'codex', distribution], 1), /Installed skill differs/);
  assert.deepEqual(await readdir(dirname(path)), ['indie-game-design']);
  assert.equal(await readFile(join(path, 'SKILL.md'), 'utf8'), 'Local content');
});

test('installer reports a retained bootstrap separately from identical packages', async t => {
  const { home, cli } = await fixture(t);
  const path = join(home, '.agents', 'skills', 'build-your-indie-team');
  await mkdir(path, { recursive: true });
  const original = '---\nname: build-your-indie-team\ndescription: Local setup instructions.\n---\n';
  await writeFile(join(path, 'SKILL.md'), original);
  const installed = JSON.parse(cli(['skills', 'install', 'grok', distribution]));
  assert.deepEqual(installed.retained, ['build-your-indie-team']);
  assert.deepEqual(installed.unchanged, []);
  assert.equal(installed.installed.length, 7);
  assert.equal(await readFile(join(path, 'SKILL.md'), 'utf8'), original);
});

test('ordinary runtime updates preserve customized prompts and refuse an unknown profile version', async t => {
  const { project, input, teams, team, cli, installed } = await fixture(t);
  cli(['setup', input, project, teams, '--provider', 'manual']);
  const profile = join(team, 'studio.json');
  const director = join(team, 'DIRECTOR.md');
  const settings = JSON.parse(await readFile(profile, 'utf8'));
  delete settings.methodology;
  delete settings.schemaVersion;
  settings.localPreference = { retained: true };
  const customProfile = JSON.stringify(settings);
  await writeFile(profile, customProfile);
  await writeFile(director, 'User-authored direction');
  await writeFile(join(team, 'dashboard', 'floor.js'), '// Earlier runtime');
  const id = installed(['start', 'Existing history']);
  const history = await readFile(join(team, 'runs', id, 'run.json'), 'utf8');
  const [status] = JSON.parse(cli(['check', project, teams]));
  assert.deepEqual(status.changes, ['dashboard/floor.js']);
  assert.equal(JSON.parse(cli(['migrate', project, team])).status, 'customized');
  assert.match(cli(['migrate', project, team, '--apply', 'a'.repeat(64)], 1), /preview changed/);
  cli(['update', project, team]);
  assert.equal(await readFile(profile, 'utf8'), customProfile);
  assert.equal(await readFile(director, 'utf8'), 'User-authored direction');
  assert.equal(await readFile(join(team, 'runs', id, 'run.json'), 'utf8'), history);
  assert.equal((await readdir(join(team, 'runtime-backups'))).length, 1);
  await writeFile(profile, JSON.stringify({ ...settings, schemaVersion: 99 }));
  assert.match(cli(['update', project, team], 1), /Unsupported studio profile version/);
});

test('generated 1.x migration requires the current preview and backs up the original profile and prompt', async t => {
  const { project, input, teams, team, cli, installed } = await fixture(t);
  cli(['setup', input, project, teams, '--provider', 'manual']);
  const profile = join(team, 'studio.json');
  const director = join(team, 'DIRECTOR.md');
  const worker = join(team, 'roles', 'indie-fixture-gameplay.md');
  const originalWorker = await readFile(worker, 'utf8');
  const original = (await readFile(join(distribution, 'tests', 'fixtures', 'legacy-director.md'), 'utf8'))
    .replaceAll('\r\n', '\n').replaceAll('{PROJECT}', project).replaceAll('{TEAM}', team.replaceAll('\\', '/'));
  const settings = JSON.parse(await readFile(profile, 'utf8'));
  delete settings.schemaVersion;
  delete settings.methodology;
  let prior = JSON.stringify(settings);
  await writeFile(profile, prior);
  await writeFile(director, original);
  const run = installed(['start', 'Legacy history']);
  await rm(join(team, 'suite.mjs'));
  const legacyLauncher = '// A legacy runner did not import suite.mjs.\n';
  await writeFile(join(team, 'studio.mjs'), legacyLauncher);
  const [status] = JSON.parse(cli(['check', project, teams]));
  assert.deepEqual(status.changes, ['suite.mjs', 'studio.mjs']);
  assert.equal(status.methodology.migration, 'runtime-update-required');
  cli(['update', project, team]);
  const [runtimeBackup] = await readdir(join(team, 'runtime-backups'));
  assert.equal(await readFile(join(team, 'runtime-backups', runtimeBackup, 'studio.mjs'), 'utf8'), legacyLauncher);

  const preview = JSON.parse(cli(['migrate', project, team]));
  assert.equal(preview.status, 'ready');
  assert.deepEqual(preview.files, ['studio.json', 'DIRECTOR.md']);
  assert.equal(preview.profile.schemaVersion, 2);
  assert.ok(preview.director.includes('Studio methods'));
  assert.equal(await readFile(director, 'utf8'), original);
  settings.customField = { kept: true };
  prior = JSON.stringify(settings);
  await writeFile(profile, prior);
  assert.match(cli(['migrate', project, team, '--apply', preview.token], 1), /preview changed/);
  const portable = ['migrate', project, team, '--suite-root', distribution];
  const confirmed = JSON.parse(cli(portable));
  assert.notEqual(confirmed.token, JSON.parse(cli(['migrate', project, team])).token);
  const result = JSON.parse(cli([...portable, '--apply', confirmed.token]));
  assert.equal(result.status, 'migrated');
  assert.equal(await readFile(join(result.backup, 'studio.json'), 'utf8'), prior);
  assert.equal(await readFile(join(result.backup, 'DIRECTOR.md'), 'utf8'), original);
  const migrated = JSON.parse(await readFile(profile, 'utf8'));
  assert.deepEqual(migrated, { ...settings, schemaVersion: 2, methodology: { suiteRoot: distribution } });
  assert.deepEqual(JSON.parse(installed(['methods'])).missing, []);
  assert.equal(await readFile(worker, 'utf8'), originalWorker);
  assert.equal((await readdir(join(team, 'runs')))[0], run);
  assert.equal(JSON.parse(cli(['migrate', project, team])).status, 'current');
});

test('runtime refuses a dashboard directory that resolves outside the studio', async t => {
  const { root, project, input, teams, team, cli } = await fixture(t);
  cli(['setup', input, project, teams, '--provider', 'manual']);
  const outside = join(root, 'other-dashboard');
  await mkdir(outside);
  await writeFile(join(outside, 'floor.js'), 'Keep this file.');
  await rm(join(team, 'dashboard'), { recursive: true });
  await symlink(outside, join(team, 'dashboard'), 'junction');
  assert.match(cli(['update', project, team], 1), /Expected a directory/);
  assert.equal(await readFile(join(outside, 'floor.js'), 'utf8'), 'Keep this file.');
});

test('Director-only studios keep control of worker lifecycle and model settings', async t => {
  const { home, project, input, teams, team, cli, installed } = await fixture(t);
  const [director, worker] = brief.roles;
  await writeFile(input, JSON.stringify({ ...brief, roles: [director] }));
  cli(['setup', input, project, teams, '--provider', 'codex']);
  const workerBrief = join(teams, 'new-worker.json');
  await writeFile(workerBrief, JSON.stringify(worker));
  installed(['worker', 'add', workerBrief]);
  installed(['worker', 'model', 'gameplay', 'codex-fixture', 'high']);
  const agent = join(home, '.codex', 'agents', 'indie_fixture_gameplay.toml');
  const approved = await readFile(agent, 'utf8');
  assert.ok(approved.includes('model_reasoning_effort = "high"'));
  installed(['worker', 'archive', 'gameplay']);
  assert.deepEqual(await readdir(dirname(agent)), []);
  installed(['worker', 'restore', 'gameplay']);
  assert.equal(await readFile(agent, 'utf8'), approved);
  assert.ok((await readFile(join(team, 'DIRECTOR.md'), 'utf8')).includes('indie_fixture_gameplay'));
  assert.deepEqual(await readdir(project), []);
});

async function freePort() {
  const server = createServer();
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  await new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
  return port;
}

test('dashboard serves old and new reports without treating completed work as passing evidence', async t => {
  const { project, input, teams, team, cli, installed, env } = await fixture(t);
  cli(['setup', input, project, teams, '--provider', 'manual']);
  const legacy = installed(['start', '--method']);
  installed(['mark', legacy, 'design', 'director', 'completed', 'Old summary', '--evidence']);
  installed(['finish', legacy, 'completed', '--stage']);
  const run = installed(['start', 'New run', '--method', 'indie-studio-mode', '--depth', 'standard']);
  installed(['mark', run, 'design', 'director', 'completed', 'Reviewed design', '--stage', 'review',
    '--decision', 'approved', '--evidence', 'not-applicable']);
  assert.match(installed(['mark', run, 'check', 'gameplay', 'completed', 'Check finished', '--depends-on', 'unknown'], 1), /other reported assignments/);
  installed(['mark', run, 'check', 'gameplay', 'completed', 'Check found a failure',
    '--method', 'indie-technical-validation', '--depth', 'lightweight', '--stage', 'verify',
    '--depends-on', 'design', '--evidence', 'failed']);
  installed(['finish', run, 'completed', 'Report delivered', '--evidence', 'failed']);
  const port = await freePort();
  const url = 'http://127.0.0.1:' + port;
  const server = spawn(process.execPath, [join(team, 'studio.mjs'), 'serve', String(port)], { env });
  const exit = new Promise(resolve => server.once('close', resolve));
  t.after(async () => { server.kill(); await exit; });
  await Promise.race([
    new Promise((resolve, reject) => {
      server.stdout.once('data', resolve);
      server.stderr.once('data', error => reject(new Error(error)));
      server.once('error', reject);
    }),
    exit.then(code => { throw new Error('Dashboard exited: ' + code); }),
  ]);
  assert.match(await (await fetch(url)).text(), /run-workflow/);
  const names = await fetch(url + '/worker-names.mjs');
  assert.equal(names.status, 200);
  assert.match(names.headers.get('content-type'), /javascript/);
  assert.match(await names.text(), /export function pickWorkerName/);
  const current = await (await fetch(url + '/api/studio?run=' + run)).json();
  const previous = await (await fetch(url + '/api/studio?run=' + legacy)).json();
  assert.deepEqual(current.run.workflow, { methods: ['indie-studio-mode'], depth: 'standard' });
  const check = current.run.events.find(event => event.assignment === 'check');
  const design = current.run.events.find(event => event.assignment === 'design');
  assert.equal(check.status, 'completed');
  assert.equal(check.workflow.evidence, 'failed');
  assert.deepEqual(check.workflow.dependencies, ['design']);
  assert.equal(design.workflow.decision, 'approved');
  assert.equal(design.workflow.evidence, 'not-applicable');
  assert.equal(previous.run.title, '--method');
  assert.equal(previous.run.events[0].threadId, '--evidence');
  assert.equal(previous.run.events[1].summary, '--stage');
  assert.equal(previous.run.events[0].workflow, undefined);
  assert.equal(previous.run.workflow, undefined);
});
