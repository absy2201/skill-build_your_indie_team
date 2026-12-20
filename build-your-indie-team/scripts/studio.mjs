import { createServer } from 'node:http';
import { lstat, mkdir, readFile, readdir, realpath, rename, unlink, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomUUID } from 'node:crypto';
import { homedir } from 'node:os';
import { confinedFile, depthOptions, fileInfo, methodSkills, planInstall, readableSkills, setupSkill } from './suite.mjs';

const source = dirname(fileURLToPath(import.meta.url));
const [command, ...args] = process.argv.slice(2);
const providers = {
  codex: { title: 'Codex', folder: '.codex', override: 'CODEX_HOME', extension: '.toml' },
  claude: { title: 'Claude Code', folder: '.claude', override: 'CLAUDE_CONFIG_DIR', extension: '.md' },
  grok: { title: 'Grok Build Agents Window', folder: '.cursor', extension: '.md' },
  manual: { title: 'Portable prompts', extension: '.md' }
};
const mattPocockSkills = 'https://github.com/mattpocock/skills';
const roomColors = ['violet', 'teal', 'rose', 'blue', 'amber', 'moss', 'plum', 'slate'];
const states = ['queued', 'running', 'review', 'blocked', 'completed', 'failed', 'cancelled'];
const stages = ['explore', 'plan', 'produce', 'review', 'verify', 'integrate'];
const evidenceStates = ['pass', 'fail', 'passed', 'failed', 'blocked', 'not-run', 'not-applicable', 'observed'];
const decisionStates = ['proposed', 'approved', 'rejected', 'deferred'];
// Install dependencies before switching the runner that imports them.
const runtimeFiles = ['suite.mjs', 'dashboard/worker-names.mjs', 'dashboard/index.html', 'dashboard/style.css', 'dashboard/floor.js',
  'dashboard/residents.png', 'dashboard/workstation.webp', 'studio.mjs'];
const validId = value => typeof value === 'string' && /^[a-z][a-z0-9_-]{0,63}$/.test(value);
const json = value => JSON.stringify(value, null, 2) + '\n';
const parse = async path => JSON.parse(await readFile(path, 'utf8'));
const required = (value, message) => { if (!value) throw new Error(message); };
const isText = (value, max = 200) => typeof value === 'string' && value.trim() && value.length <= max;
const toml = value => JSON.stringify(value);

async function optional(path, encoding = 'utf8') {
  try { return await readFile(path, encoding); }
  catch (error) { if (error.code !== 'ENOENT') throw error; return null; }
}

async function entries(path) {
  try { return await readdir(path); }
  catch (error) { if (error.code !== 'ENOENT') throw error; return []; }
}

function validate(spec) {
  required(spec && typeof spec === 'object' && [undefined, 1, 2].includes(spec.schemaVersion), 'Unsupported studio profile version.');
  required(Object.hasOwn(providers, spec.provider), 'Use codex, claude, grok, or manual as the provider.');
  if (spec.methodology !== undefined) {
    const { methodology } = spec;
    required(methodology && typeof methodology === 'object' && !Array.isArray(methodology), 'Invalid methodology preferences.');
    required(methodology.defaultDepth === undefined || depthOptions.includes(methodology.defaultDepth), 'Invalid default methodology depth.');
    required(methodology.suiteRoot === undefined || (isText(methodology.suiteRoot, 4096)
      && isAbsolute(methodology.suiteRoot) && !/[\r\n]/.test(methodology.suiteRoot)), 'Use an absolute methodology suite path.');
  }
  required(isText(spec.project), 'Set project to a display name.');
  required(validId(spec.team) && spec.team.length <= 24, 'Set a unique lowercase team ID of at most 24 characters.');
  if (spec.guidance !== undefined) {
    required(Array.isArray(spec.guidance) && spec.guidance.every(item => isText(item, 500)),
      'guidance must be a list of short project document references with their triggers.');
  }
  required(Array.isArray(spec.roles) && spec.roles.length >= 1, 'Include a Director.');
  if (spec.roomColors !== undefined) {
    required(spec.roomColors && typeof spec.roomColors === 'object' && !Array.isArray(spec.roomColors),
      'roomColors must map department names to palette colors.');
    for (const [department, color] of Object.entries(spec.roomColors)) {
      required(spec.roles.some(role => role.department === department) && roomColors.includes(color),
        'Unknown department or room color: ' + department);
    }
  }
  const ids = new Set();
  for (const role of spec.roles) {
    required(validId(role.id) && role.id.length <= 32 && !ids.has(role.id), 'Each role needs a unique lowercase id.');
    required(role.archived === undefined || typeof role.archived === 'boolean', 'Invalid archive status for ' + role.id + '.');
    required(role.id !== 'director' || !role.archived, 'The Director must remain on the team.');
    ids.add(role.id);
    for (const field of ['name', 'title', 'department']) {
      required(isText(role[field]), role.id + ' needs a ' + field + '.');
    }
    if (role.id !== 'director') {
      required(isText(role.description, 1000), role.id + ' needs a routing description.');
      required(isText(role.instructions, 16000), role.id + ' needs project-specific instructions.');
    }
    const { model, effort } = modelSettings(spec, role);
    if (model !== undefined) required(isText(model), role.id + ' has an invalid model for ' + spec.provider + '.');
    if (effort !== undefined) required(effortOptions(spec.provider).includes(effort), role.id + ' has an invalid reasoning effort for ' + spec.provider + '.');
    if (spec.provider === 'grok' && role.id !== 'director' && effort) required(model && model !== 'inherit' && !model.includes('['), role.id + ' needs an unqualified model ID when specifying a Grok effort.');
  }
  required(ids.has('director'), 'Use id "director" for the main thread.');
}

function effortOptions(provider) {
  const levels = ['low', 'medium', 'high', 'xhigh', 'max'];
  return provider === 'codex' ? ['none', 'minimal', ...levels, 'ultra', 'persistent'] : levels;
}

function agentName(spec, role) {
  const name = 'indie_' + spec.team + '_' + role.id;
  return spec.provider === 'codex' ? name : name.replaceAll('_', '-');
}

function modelSettings(spec, role) {
  return role.models?.[spec.provider] ?? (spec.provider === 'codex' ? { model: role.model, effort: role.effort } : {});
}

function clientDirectory(provider) {
  const client = providers[provider];
  return resolve((client.override && process.env[client.override]) || join(homedir(), client.folder));
}

function agentDirectory(provider, target) {
  const client = providers[provider];
  return client.folder
    ? join(clientDirectory(provider), 'agents')
    : join(target, 'roles');
}

function personalSkills(provider) {
  if (provider === 'manual') return null;
  return provider === 'claude' ? join(clientDirectory(provider), 'skills') : join(homedir(), '.agents', 'skills');
}

function methodologyRoots(spec) {
  const project = spec.projectRoot;
  const local = {
    codex: ['.agents'],
    claude: ['.claude'],
    grok: ['.agents', '.cursor', '.grok'],
    manual: [],
  };
  return [...new Set([
    spec.methodology?.suiteRoot,
    project && local[spec.provider].map(folder => join(project, folder, 'skills')),
    personalSkills(spec.provider),
  ].flat().filter(Boolean))];
}

async function manageSkills(action, provider, distribution) {
  required(['check', 'install'].includes(action) && Object.hasOwn(providers, provider),
    'Usage: studio.mjs skills check|install codex|claude|grok|manual [DISTRIBUTION_ROOT]');
  const root = resolve(distribution ?? join(source, '..', '..'));
  const destination = personalSkills(provider);
  if (action === 'check') {
    const ids = [setupSkill, ...methodSkills];
    const installed = await readableSkills(destination ? [destination] : [], ids);
    const bundled = await readableSkills([root], ids);
    console.log(json({ provider, destination, installed, bundled,
      missingInstalled: destination ? ids.filter(id => !installed[id]) : [],
      missingFromDistribution: ids.filter(id => !bundled[id]) }).trimEnd());
    return;
  }
  required(destination, 'For a manual client, read the desired SKILL.md files from the distribution.');
  await mkdir(destination, { recursive: true });
  const opened = await realpath(destination);
  const lock = join(opened, '.indie-studio-install.lock');
  await writeFile(lock, String(process.pid), { flag: 'wx' });
  try {
    const { install, existing, retained, changes } = await planInstall(root, opened);
    await applyChanges(changes, path => confinedFile(opened, path));
    console.log(json({ provider, destination: opened, installed: install, unchanged: existing, retained }).trimEnd());
  } finally {
    await unlink(lock);
  }
}

function modelChoices(entries) {
  const models = new Map();
  for (const { id, label, efforts } of entries) {
    if (!isText(id) || /[\r\n]/.test(id) || id === 'inherit' || models.has(id)) continue;
    models.set(id, { id, label: isText(label) ? label : id, efforts });
  }
  return [...models.values()];
}

async function codexModels() {
  const home = clientDirectory('codex');
  const files = (await entries(home)).filter(name => /^models_cache(?:\.[\w-]+)?\.json$/.test(name));
  const caches = await Promise.all(files.map(name => parse(join(home, name)).catch(() => null)));
  caches.sort((a, b) => (Date.parse(b?.fetched_at) || 0) - (Date.parse(a?.fetched_at) || 0));
  for (const cache of caches) {
    if (!Array.isArray(cache?.models)) continue;
    const models = modelChoices(cache.models.filter(model => model?.visibility === 'list').map(model => ({
      id: model.slug,
      label: model.display_name,
      efforts: Array.isArray(model.supported_reasoning_levels)
        ? model.supported_reasoning_levels.map(level => level?.effort).filter(value => effortOptions('codex').includes(value))
        : undefined
    })));
    if (models.length) return models;
  }
  return [];
}

async function claudeModels(projectRoot) {
  const project = join(projectRoot, '.claude');
  const files = [join(clientDirectory('claude'), 'settings.json'), join(project, 'settings.json'), join(project, 'settings.local.json')];
  const settings = await Promise.all(files.map(file => parse(file).catch(() => null)));
  const allowed = settings.flatMap(item => Array.isArray(item?.availableModels) ? item.availableModels : []);
  const aliases = new Map([['opus', 'Claude Opus'], ['sonnet', 'Claude Sonnet'], ['haiku', 'Claude Haiku']]);
  const configured = process.env.ANTHROPIC_MODEL || settings.findLast(item => isText(item?.model))?.model;
  return modelChoices((allowed.length ? allowed : [...aliases.keys(), configured]).map(id => ({ id, label: aliases.get(id) })));
}

async function grokModels() {
  const key = process.env.CURSOR_API_KEY;
  if (key) {
    const result = await fetch('https://api.cursor.com/v1/models', {
      headers: { Authorization: 'Bearer ' + key }, redirect: 'error', signal: AbortSignal.timeout(2500)
    }).then(response => response.ok ? response.json() : null).catch(() => null);
    if (Array.isArray(result?.items)) {
      return { source: 'account', models: modelChoices(result.items.filter(Boolean).map(model => ({
        id: model.id,
        label: model.displayName,
        efforts: (model.parameters?.find(param => param.id === 'effort')?.values ?? [])
          .map(option => option.value).filter(value => effortOptions('grok').includes(value))
      }))) };
    }
  }
  return { source: 'defaults', models: modelChoices([
    { id: 'grok-4.7', label: 'Grok 4.7' }, { id: 'grok-4.6', label: 'Grok 4.6' },
    { id: 'grok-4.5', label: 'Grok 4.5' }, { id: 'composer-2.5', label: 'Composer 2.5' }
  ]) };
}

async function modelCatalog(spec) {
  if (spec.provider === 'codex') return { source: 'local', models: await codexModels() };
  if (spec.provider === 'claude') return { source: 'local', models: await claudeModels(spec.projectRoot) };
  if (spec.provider === 'grok') return grokModels();
  return { models: [] };
}

function projectGuidance(spec) {
  return [
    'Read the current repository instructions before starting work. Check the project root and the relevant paths for scoped guidance such as AGENTS.md, CLAUDE.md, or adapter-specific project instructions. Read the linked architecture, content, and verification guidance that applies to the assignment. Treat project rules and their documented precedence as authoritative for project files.',
    ...(spec.guidance ?? []).map(item => '- ' + item),
    'Use the relevant installed Matt Pocock skill when it fits the assignment, such as diagnosing-bugs, tdd, codebase-design, or code-review. Use the client’s skill mechanism when available. If given a readable installed SKILL.md path, read it and its relevant references, subject to the skill’s invocation rules. Continue with the project workflow when the suite is unavailable.',
    'Use the checks required by the project and relevant to the work. Record the instructions used, exact commands run, results, and any required checks that could not run. Surface conflicting instructions or failed gates to the Director. A read-only assignment should report its evidence without claiming implementation checks passed.'
  ].join('\n\n');
}

function agent(spec, role) {
  const { model, effort } = modelSettings(spec, role);
  const prompt = [
    'Project checkout: ' + spec.projectRoot + '. Use this folder for assigned project work.',
    'Project instructions and verification\n\n' + projectGuidance(spec),
    'Role assignment\n\n' + role.instructions
  ].join('\n\n');
  if (spec.provider !== 'codex') {
    const lines = ['---', 'name: ' + toml(agentName(spec, role)), 'description: ' + toml(role.description)];
    if (model && spec.provider !== 'manual') {
      const selected = spec.provider === 'grok' && effort ? model + '[effort=' + effort + ']' : model;
      lines.push('model: ' + toml(selected));
    }
    if (effort && spec.provider === 'claude') lines.push('effort: ' + toml(effort));
    return [...lines, '---', '', prompt, ''].join('\n');
  }
  const lines = [
    '# Generated by Build Your Indie Team from the local studio brief.',
    'name = ' + toml(agentName(spec, role)),
    'description = ' + toml(role.description),
    'developer_instructions = ' + toml(prompt)
  ];
  if (model) lines.push('model = ' + toml(model));
  if (effort) lines.push('model_reasoning_effort = ' + toml(effort));
  return lines.join('\n') + '\n';
}

function director(spec, target, legacy = false) {
  const launch = 'node ' + JSON.stringify(join(target, 'studio.mjs').replaceAll('\\', '/'));
  const studioCommand = line => '    ' + launch + ' ' + line;
  const roster = spec.roles.filter(role => role.id !== 'director' && !role.archived)
    .map(role => '- ' + agentName(spec, role) + ' (' + role.name + ', ' + role.title + ') — ' + role.description);
  const { model, effort } = modelSettings(spec, spec.roles.find(role => role.id === 'director'));
  const methods = spec.schemaVersion === 2 && spec.methodology !== undefined;
  const methodInstructions = [
    '## Studio methods', '',
    'Use indie-studio-mode for work requiring routing or coordination. Follow explicit specialist selections. Load the actual selected SKILL.md and only the relevant references. Use the client’s skill mechanism or run the methods command below for readable paths. Continue directly when a skill or delegation feature is unavailable, and report any material gap. Preserve the user’s creative decisions and roster.', '',
    'Default workflow depth: ' + (spec.methodology?.defaultDepth ?? 'auto') + '. Changes in scope and risk can warrant a different depth.', '',
    studioCommand('methods'), '',
    'When delegating, name the relevant skill and give its readable path when the worker needs it. Assign within the worker’s role. Execute directly when useful or when no suitable worker is available.', '',
  ];
  return [
    '# ' + spec.project + ' studio direction', '',
    'Project folder: ' + spec.projectRoot, 'Client: ' + providers[spec.provider].title, '',
    methods
      ? 'You are the Director in the main assistant thread. Use the user’s outcome and scope to choose a method. Delegate independent work to relevant workers when available and appropriate. Give each assignment a deliverable, allowed scope, and dependencies. Assign shared files to a single writer and verify the integrated result.'
      : 'You are the Director in the main assistant thread. Define the outcome and delegate independent work to the relevant named workers. Give each assignment a deliverable, the allowed edit scope, and dependencies. Assign shared files to a single writer. Integrate the changes and run the relevant project checks.', '',
    ...(!legacy && (model || effort) ? [
      'Director preferences for the main session: model ' + (model ?? 'client default') + ', effort ' + (effort ?? 'client default') + '. Apply these through the client’s model controls.', ''
    ] : []),
    '## Project instructions and verification', '',
    projectGuidance(spec), '',
    'Name the relevant guidance and verification expectations in each assignment. Review the worker’s evidence and any integration gaps before marking the assignment complete. Report outstanding failures and unrun checks against the project’s own acceptance criteria.', '',
    'Name the relevant installed skill in a delegation brief when it fits. If the worker cannot discover that skill through its client, give it the installed SKILL.md path when accessible. Use existing project workflow configuration for skills that need it.', '',
    ...(methods ? methodInstructions : []),
    '## Roster', '',
    ...(!legacy ? ['Read this file again before staffing each task so additions and removals are reflected. Delegate using the registered names below. If a new worker is absent from the client’s catalog, refresh the catalog or open a fresh session and return the actual delegation outcome.', ''] : []),
    ...roster, '',
    ...(spec.provider === 'manual'
      ? ['Worker prompts are in the roles folder next to this file. Use your client’s supported delegation feature or have the user run those prompts in separate conversations. Record only work you can confirm.', '']
      : ['Delegate by registered agent name using the client’s native subagent controls.', '']),
    '## Report activity', '',
    'These commands work from any folder. The registered worker names above are for spawning. Use the short role IDs from studio.json when reporting progress. Start a run before delegating. Keep the returned run ID. Create a distinct assignment ID for each task or retry. Use short status updates without private prompts or secrets.', '',
    studioCommand('start "Feature or task title"'),
    studioCommand('mark RUN_ID ASSIGNMENT_ID ROLE_ID queued "Task summary"'),
    studioCommand('mark RUN_ID ASSIGNMENT_ID ROLE_ID running "Task summary" THREAD_ID'),
    studioCommand('mark RUN_ID ASSIGNMENT_ID ROLE_ID completed "Observed outcome"'),
    studioCommand('finish RUN_ID completed "Integration and verification outcome"'), '',
    ...(methods ? [
      'Optionally append --method SKILL_ID --depth DEPTH --stage STAGE to start, mark or finish. On assignment reports, --depends-on ASSIGNMENT_ID links an existing assignment. Use --evidence to report actual check or observation status. Use --decision proposed|approved|rejected|deferred to report an actual user decision or a proposal awaiting the user. An assignment may be completed even when a check failed.', '',
    ] : []),
    'Mark running after a successful spawn. Mark review, blocked, failed or cancelled when observed. Use completed only for a returned result you have checked. You can omit THREAD_ID when unavailable. Report your own assignment using ROLE_ID director or let start and finish supply the Director status.', '',
    'Open the floor with the command below. Activity is based on the reports you send.', '', studioCommand('serve'), ''
  ].join('\n');
}

async function atomic(path, data) {
  await mkdir(dirname(path), { recursive: true });
  const temporary = path + '.' + randomUUID() + '.tmp';
  await writeFile(temporary, data, { flag: 'wx' });
  await rename(temporary, path);
}

async function rejectProjectPath(directory, root) {
  let ancestor = directory;
  while (true) {
    try {
      const actual = await realpath(ancestor);
      const relativeToProject = relative(root, actual);
      required(relativeToProject.startsWith('..' + sep) || relativeToProject === '..' || isAbsolute(relativeToProject), 'Choose team and agent directories outside the project.');
      return;
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      ancestor = dirname(ancestor);
    }
  }
}

async function agentDefinitions(directory, extension) {
  const paths = await readdir(directory, { recursive: extension === '.md', withFileTypes: true })
    .catch(error => { if (error.code === 'ENOENT') return []; throw error; });
  const files = paths.filter(item => item.isFile() && item.name.endsWith(extension));
  return Promise.all(files.map(async item => {
    const path = join(item.parentPath ?? item.path, item.name);
    const raw = await readFile(path, 'utf8');
    const frontmatter = extension === '.md' ? raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '' : raw;
    const name = frontmatter.match(/^\s*name\s*[:=]\s*["']?([a-zA-Z0-9_-]+)/m)?.[1];
    return { path, name };
  }));
}

function teamsDirectory(studioHome) {
  const data = process.env.LOCALAPPDATA ?? process.env.XDG_DATA_HOME ?? join(homedir(), '.local', 'share');
  return resolve(studioHome ?? join(data, 'BuildYourIndieTeam', 'teams'));
}

async function runtimeChanges(target, root) {
  const files = await Promise.all(runtimeFiles.map(async name => {
    const path = join(target, name);
    await rejectProjectPath(dirname(path), root);
    const before = await confinedFile(target, path);
    const after = await readFile(join(source, name));
    return { name, path, before, after };
  }));
  return files.filter(({ before, after }) => !before?.equals(after));
}

async function installedStudio(target, root) {
  const profile = await confinedFile(target, join(target, 'studio.json'));
  const spec = profile ? JSON.parse(profile) : null;
  if (!isText(spec?.projectRoot, 32768)) return null;
  const project = await realpath(spec.projectRoot).catch(error => { if (error.code === 'ENOENT') return null; throw error; });
  if (!project || relative(root, project) !== '') return null;
  spec.provider ??= 'codex';
  validate(spec);
  return spec;
}

async function checkStudios(projectRoot, studioHome) {
  const root = await realpath(projectRoot);
  const home = teamsDirectory(studioHome);
  const studios = [];
  for (const name of (await entries(home)).sort().filter(validId)) {
    const target = join(home, name);
    if (!(await lstat(target)).isDirectory()) continue;
    const spec = await installedStudio(target, root);
    if (!spec) continue;
    const changes = await runtimeChanges(target, root);
    const found = await readableSkills(methodologyRoots(spec));
    const migration = await migrationPlan(root, target, undefined, changes.length === 0);
    studios.push({ team: spec.team, provider: spec.provider ?? 'codex', path: target,
      changes: changes.map(({ name }) => name),
      methodology: { enabled: spec.methodology !== undefined, available: Object.keys(found), migration: migration.status } });
  }
  console.log(json(studios).trimEnd());
}

async function updateStudio(projectRoot, teamFolder) {
  const root = await realpath(projectRoot);
  const target = await realpath(teamFolder);
  await rejectProjectPath(target, root);
  required(await installedStudio(target, root), 'Choose an installed studio for this project.');
  const changes = await runtimeChanges(target, root);
  if (!changes.length) {
    console.log('Studio is up to date: ' + target);
    return;
  }

  const backup = join(target, 'runtime-backups', new Date().toISOString().replaceAll(':', '-') + '-' + randomUUID());
  for (const { name, before } of changes) {
    if (!before) continue;
    const path = join(backup, name);
    await rejectProjectPath(dirname(path), root);
    await confinedFile(target, path);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, before, { flag: 'wx' });
  }
  await applyChanges(changes.map(({ path, before, after }) => [path, before, after]), path => confinedFile(target, path));
  console.log('Updated studio runtime: ' + changes.map(({ name }) => name).join(', '));
  if (changes.some(({ before }) => before)) console.log('Previous files: ' + backup);
  console.log('Restart the studio dashboard to use the updated runtime.');
}

async function migrationPlan(root, target, suiteRoot, runtimeCurrent) {
  const manifestPath = join(target, 'studio.json');
  const directorPath = join(target, 'DIRECTOR.md');
  const before = await confinedFile(target, manifestPath);
  const original = await confinedFile(target, directorPath);
  const spec = await installedStudio(target, root);
  required(spec, 'Choose an installed studio for this project.');
  required(before?.equals(await confinedFile(target, manifestPath)), 'Studio settings changed. Run the preview again.');
  if (spec.schemaVersion === 2 && spec.methodology !== undefined) return { status: 'current', files: [] };
  if (!original || ![director(spec, target), director(spec, target, true)].includes(original.toString())) {
    return {
      status: 'customized',
      files: [],
      suggestedAddition: 'Use indie-studio-mode when the work benefits from routing. Load the relevant SKILL.md and references from the client catalog or the installed runner’s methods command. When a method or worker is unavailable, work directly within the user’s scope and report any material gap.',
    };
  }
  if (!(runtimeCurrent ?? (await runtimeChanges(target, root)).length === 0)) {
    return { status: 'runtime-update-required', files: [] };
  }
  const next = { ...spec, schemaVersion: 2, methodology: {
    ...spec.methodology, ...(suiteRoot && { suiteRoot }),
  } };
  validate(next);
  const updated = [Buffer.from(json(next)), Buffer.from(director(next, target))];
  const token = createHash('sha256')
    .update(JSON.stringify([target, before.toString(), original.toString(), ...updated.map(bytes => bytes.toString())]))
    .digest('hex');
  return { status: 'ready', files: ['studio.json', 'DIRECTOR.md'], token,
    changes: [[manifestPath, before, updated[0]], [directorPath, original, updated[1]]] };
}

async function migrateStudio(projectRoot, teamFolder, approval, suitePath) {
  const root = await realpath(projectRoot);
  const requested = resolve(teamFolder);
  required((await fileInfo(requested))?.isDirectory(), 'Choose a regular team directory.');
  const target = await realpath(requested);
  await rejectProjectPath(target, root);
  const suiteRoot = suitePath && await realpath(suitePath);
  if (suiteRoot) {
    const files = await readableSkills([suiteRoot]);
    required(files['indie-studio-mode'], 'Choose a suite directory with a readable indie-studio-mode package.');
  }
  const plan = () => migrationPlan(root, target, suiteRoot);
  if (!approval) {
    const { changes, ...preview } = await plan();
    if (changes) {
      preview.profile = JSON.parse(changes[0][2]);
      preview.director = changes[1][2].toString();
    }
    console.log(json(preview).trimEnd());
    return;
  }
  const lock = join(target, 'roster-update.lock');
  await writeFile(lock, String(process.pid), { flag: 'wx' });
  try {
    const { token, changes, files } = await plan();
    required(token && approval === token, 'Migration preview changed or is unavailable. Run the preview again.');
    const backup = join(target, 'migration-backups', randomUUID());
    for (const [index, name] of files.entries()) {
      const path = join(backup, name);
      await confinedFile(target, path);
      await mkdir(dirname(path), { recursive: true });
      await writeFile(path, changes[index][1], { flag: 'wx' });
    }
    await applyChanges(changes, path => confinedFile(target, path));
    console.log(json({ status: 'migrated', files, backup }).trimEnd());
  } finally {
    await unlink(lock);
  }
}

async function setup(specPath, root, studioHome, provider, suiteRoot) {
  const spec = await parse(resolve(specPath));
  spec.provider = provider ?? spec.provider ?? 'codex';
  required(Object.hasOwn(providers, spec.provider), 'Use codex, claude, grok, or manual as the provider.');
  if (suiteRoot) spec.methodology = { ...spec.methodology, suiteRoot: await realpath(suiteRoot) };
  validate(spec);
  spec.schemaVersion = 2;
  spec.methodology ??= {};
  spec.projectRoot = await realpath(root);
  const target = join(teamsDirectory(studioHome), spec.team);
  const client = providers[spec.provider];
  const agents = agentDirectory(spec.provider, target);
  for (const directory of [target, agents]) {
    await rejectProjectPath(directory, spec.projectRoot);
  }
  const files = new Map();
  const projectAgents = client.folder ? join(spec.projectRoot, client.folder, 'agents') : null;
  const localDefinitions = projectAgents ? await agentDefinitions(projectAgents, client.extension) : [];
  const personalDefinitions = await agentDefinitions(agents, client.extension);
  const registeredNames = new Set();
  for (const role of spec.roles.filter(role => role.id !== 'director' && !role.archived)) {
    const registered = agentName(spec, role);
    required(!registeredNames.has(registered), 'Role names collide after provider normalization: ' + registered);
    registeredNames.add(registered);
    const filename = registered + client.extension;
    for (const local of localDefinitions) {
      required(local.path !== join(projectAgents, filename) && local.name !== registered, 'Project agent conflicts with ' + registered + ': ' + local.path);
    }
    for (const personal of personalDefinitions) {
      required(personal.path === join(agents, filename) || personal.name !== registered, 'Agent already exists at ' + personal.path);
    }
    const path = join(agents, filename);
    const prior = await optional(path);
    required(prior === null || prior === agent(spec, role), 'Existing agent needs review before replacing: ' + path);
    files.set(path, agent(spec, role));
  }
  const runtime = await Promise.all(runtimeFiles.map(async name => [name, await readFile(join(source, name))]));
  for (const [path, data] of [['studio.json', json(spec)], ['DIRECTOR.md', director(spec, target)], ...runtime]) {
    const full = join(target, path);
    const prior = await readFile(full).catch(error => { if (error.code === 'ENOENT') return null; throw error; });
    required(prior === null || prior.equals(Buffer.from(data)), 'Existing studio file needs review before replacing: ' + full);
    if (prior === null) files.set(full, data);
  }
  for (const path of files.keys()) await rejectProjectPath(dirname(path), spec.projectRoot);
  for (const [path, data] of files) {
    await mkdir(dirname(path), { recursive: true });
    try { await writeFile(path, data, { flag: 'wx' }); }
    catch (error) { if (error.code !== 'EEXIST' || !(await readFile(path)).equals(Buffer.from(data))) throw error; }
  }
  console.log('Studio installed at ' + target);
  console.log('Director instructions: ' + join(target, 'DIRECTOR.md'));
  console.log(client.folder ? client.title + ' agents: ' + agents : 'Portable worker prompts: ' + agents);
  const methods = await readableSkills(methodologyRoots(spec));
  const missing = methodSkills.filter(id => !methods[id]);
  if (missing.length) console.log('Methods unavailable: ' + missing.join(', ') + '. Install the skill suite or continue with direct work.');
  console.log('Optional engineering skills by Matt Pocock: ' + mattPocockSkills);
}

const runIdPattern = /^\d{13}-[a-f0-9-]{36}$/;
const runPath = id => {
  required(runIdPattern.test(id ?? ''), 'Invalid run ID.');
  return join(source, 'runs', id);
};

function reportArgs(raw, positions, optionalThread = false) {
  const allowed = ['--method', '--depth', '--stage', '--evidence', '--decision', '--depends-on'];
  const base = raw.slice(0, positions);
  const options = raw.slice(positions);
  if (optionalThread && options.length % 2) base.push(options.shift());
  required(options.length % 2 === 0, 'Pass report metadata as flag/value pairs.');
  const fields = new Map();
  for (let index = 0; index < options.length; index += 2) {
    const flag = options[index];
    required(allowed.includes(flag) && !fields.has(flag), 'Unknown or duplicate report field: ' + flag);
    fields.set(flag, options[index + 1]);
  }
  const values = {};
  for (const [flag, value] of fields) {
    if (flag === '--method') {
      const methods = value.split(',');
      required(methods.every(method => methodSkills.includes(method)) && new Set(methods).size === methods.length,
        'Report known studio method IDs separated by commas.');
      values.methods = methods;
    } else if (flag === '--depth') {
      required(depthOptions.includes(value), 'Unknown workflow depth.');
      values.depth = value;
    } else if (flag === '--stage') {
      required(stages.includes(value), 'Unknown workflow stage.');
      values.stage = value;
    } else if (flag === '--evidence') {
      required(evidenceStates.includes(value), 'Unknown evidence status.');
      values.evidence = value;
    } else if (flag === '--decision') {
      required(decisionStates.includes(value), 'Unknown decision status.');
      values.decision = value;
    } else {
      const dependencies = value.split(',');
      required(dependencies.every(validId) && new Set(dependencies).size === dependencies.length,
        'Use distinct assignment IDs for dependencies.');
      values.dependencies = dependencies;
    }
  }
  return [base, Object.keys(values).length ? values : undefined];
}

async function readRunMetadata(id) {
  const contents = await confinedFile(source, join(runPath(id), 'run.json'));
  required(contents, 'Run not found.');
  return JSON.parse(contents);
}

async function readRun(id) {
  const path = runPath(id);
  const metadata = await readRunMetadata(id);
  const files = (await entries(path)).filter(name => /^\d{16}-[a-f0-9-]{36}\.json$/.test(name)).sort();
  const events = await Promise.all(files.map(async name => {
    const file = await confinedFile(source, join(path, name));
    required(file, 'A run event could not be read.');
    return JSON.parse(file);
  }));
  return { ...metadata, events };
}

async function record(id, values) {
  const time = performance.timeOrigin + performance.now();
  const order = Math.round(time * 1000).toString().padStart(16, '0');
  await atomic(join(runPath(id), order + '-' + randomUUID() + '.json'), json({ ...values, at: new Date(time).toISOString() }));
}

async function applyChanges(changes, read = optional) {
  const same = (a, b) => Buffer.isBuffer(a) && Buffer.isBuffer(b) ? a.equals(b) : a === b;
  const applied = [];
  try {
    for (const [file, before, after] of changes) {
      if (same(before, after)) continue;
      required(same(await read(file), before), 'A studio file changed during the update. Reload and review it.');
      if (after === null) await unlink(file);
      else if (before === null) {
        await mkdir(dirname(file), { recursive: true });
        await writeFile(file, after, { flag: 'wx' });
      } else await atomic(file, after);
      applied.push([file, before, after]);
    }
  } catch (error) {
    for (const [file, before, after] of applied.reverse()) {
      if (!same(await read(file), after)) continue;
      if (before === null) await unlink(file);
      else await atomic(file, before);
    }
    throw error;
  }
}

function saveModelSettings(spec, role, values) {
  required(values && typeof values.model === 'string' && typeof values.effort === 'string', 'Provide a model and effort.');
  const model = values.model.trim();
  required(!/[\r\n]/.test(model) && model.length <= 200, 'Enter a model ID supported by the client.');
  role.models = { ...role.models, [spec.provider]: {
    ...(model ? { model } : {}),
    ...(values.effort ? { effort: values.effort } : {})
  } };
}

async function currentDirector(spec) {
  const path = join(source, 'DIRECTOR.md');
  const original = await optional(path);
  required(original === director(spec, source) || original === director(spec, source, true),
    'The local Director file differs from the generated instructions. Review local edits before changing it.');
  return [path, original];
}

async function configureWorker(action, id, values = {}) {
  const path = join(source, 'studio.json');
  const lock = join(source, 'roster-update.lock');
  await writeFile(lock, String(process.pid), { flag: 'wx' }).catch(error => {
    if (error.code === 'EEXIST') throw new Error('A roster change is already in progress.');
    throw error;
  });
  try {
    const contents = await optional(path);
    const spec = JSON.parse(contents);
    spec.provider ??= 'codex';
    validate(spec);
    const client = providers[spec.provider];
    const directory = agentDirectory(spec.provider, source);
    await rejectProjectPath(directory, spec.projectRoot);
    let role = spec.roles.find(item => item.id === id);
    if (role?.id === 'director' && action === 'model') {
      required(client.folder, 'Set the Director preferences in the assistant used for this portable team.');
      const current = await currentDirector(spec);
      saveModelSettings(spec, role, values);
      validate(spec);
      await applyChanges([[path, contents, json(spec)], [...current, director(spec, source)]]);
      return;
    }
    const current = action === 'model' ? null : await currentDirector(spec);
    if (action === 'add') {
      required(validId(id) && !role && id !== 'director', 'Use a unique lowercase worker ID.');
      required(values && typeof values === 'object' && !Array.isArray(values), 'Provide a worker brief.');
      const { name, title, department, description, instructions } = values;
      const fallback = 'Use for ' + title + ' assignments in ' + department + '.';
      role = { id, name, title, department, description: description ?? fallback, instructions };
      spec.roles.push(role);
    } else {
      required(role && role.id !== 'director', 'Select an existing worker.');
    }
    const registered = agentName(spec, role);
    const agentPath = join(directory, registered + client.extension);
    const previous = await optional(agentPath);
    if (action === 'add' || action === 'restore') {
      required(action === 'add' || role.archived, 'This worker is already active.');
      required(previous === null, 'An agent file already exists for this worker ID.');
      const personal = await agentDefinitions(directory, client.extension);
      const local = client.folder ? await agentDefinitions(join(spec.projectRoot, client.folder, 'agents'), client.extension) : [];
      required(![...personal, ...local].some(item => item.name === registered || item.path.endsWith(sep + registered + client.extension)),
        'An agent with this registered name already exists.');
      for (const other of spec.roles) {
        if (other !== role && !other.archived) required(agentName(spec, other) !== registered, 'Another worker has the same registered name.');
      }
      delete role.archived;
    } else {
      required(!role.archived, 'Restore this worker before changing its settings.');
      required(previous !== null && previous === agent(spec, role), 'The local agent file differs from the generated definition. Review local edits before changing it.');
      if (action === 'archive') {
        role.archived = true;
      } else {
        required(action === 'model' && client.folder, 'Set the model in your client when using portable prompts.');
        saveModelSettings(spec, role, values);
      }
    }
    validate(spec);
    const next = role.archived ? null : agent(spec, role);
    const changes = [[agentPath, previous, next], [path, contents, json(spec)]];
    if (current) changes.push([...current, director(spec, source)]);
    await applyChanges(changes);
  } finally {
    await unlink(lock);
  }
}

async function requestJson(request) {
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    required(size <= 24 * 1024, 'The worker brief is too long.');
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString('utf8')); }
  catch { throw new Error('Invalid JSON in worker settings.'); }
}

async function runCommand() {
  if (command === 'skills') {
    required(args.length >= 2 && args.length <= 3, 'Usage: studio.mjs skills check|install codex|claude|grok|manual [DISTRIBUTION_ROOT]');
    return manageSkills(...args);
  }
  if (command === 'migrate') {
    const [project, team, ...flags] = args;
    const options = new Map();
    for (let index = 0; index < flags.length; index += 2) {
      const [flag, value] = flags.slice(index, index + 2);
      required(['--suite-root', '--apply'].includes(flag) && value && !options.has(flag),
        'Use optional --suite-root DIRECTORY and --apply PREVIEW_TOKEN pairs.');
      options.set(flag, value);
    }
    const approval = options.get('--apply');
    required(project && team && (!approval || /^[0-9a-f]{64}$/.test(approval)),
      'Usage: studio.mjs migrate PROJECT_ROOT TEAM_FOLDER [--suite-root DIRECTORY] [--apply PREVIEW_TOKEN]');
    return migrateStudio(project, team, approval, options.get('--suite-root'));
  }
  if (command === 'check') {
    required(args.length >= 1 && args.length <= 2, 'Usage: studio.mjs check PROJECT_ROOT [TEAM_HOME]');
    return checkStudios(args[0], args[1]);
  }
  if (command === 'update') {
    required(args.length === 2, 'Usage: studio.mjs update PROJECT_ROOT TEAM_FOLDER');
    return updateStudio(args[0], args[1]);
  }
  if (command === 'setup') {
    required(args[0] && args[1], 'Usage: studio.mjs setup SPEC.json PROJECT_ROOT [TEAM_HOME]');
    const extra = args.slice(2);
    const providerIndex = extra.indexOf('--provider');
    const provider = providerIndex >= 0 ? extra.splice(providerIndex, 2)[1] : undefined;
    const suiteIndex = extra.indexOf('--suite-root');
    const suite = suiteIndex >= 0 ? extra.splice(suiteIndex, 2)[1] : undefined;
    required((providerIndex < 0 || (provider && !provider.startsWith('--')))
      && (suiteIndex < 0 || (suite && !suite.startsWith('--'))) && extra.length <= 1 && !extra[0]?.startsWith('--'),
    'Usage: studio.mjs setup SPEC.json PROJECT_ROOT [TEAM_HOME] [--provider codex|claude|grok|manual] [--suite-root DISTRIBUTION_ROOT]');
    return setup(args[0], resolve(args[1]), extra[0], provider, suite);
  }
  required(['start', 'mark', 'finish', 'serve', 'worker', 'methods'].includes(command),
    'Commands: check, setup, update, skills, methods, migrate, start, mark, finish, serve, worker');
  const spec = await parse(join(source, 'studio.json'));
  spec.provider ??= 'codex';
  validate(spec);
  if (command === 'methods') {
    const found = await readableSkills(methodologyRoots(spec));
    console.log(json({ found, missing: methodSkills.filter(id => !found[id]) }).trimEnd());
    return;
  }
  await rejectProjectPath(join(source, 'runs'), spec.projectRoot);

  if (command === 'worker') {
    const [action, id, model, effort] = args;
    required(['add', 'archive', 'restore', 'model'].includes(action), 'Use worker add BRIEF.json, worker archive ID, worker restore ID, or worker model ID MODEL EFFORT.');
    if (action === 'add') {
      const details = await parse(resolve(id));
      await configureWorker(action, details.id, details);
    } else await configureWorker(action, id, { model: model ?? '', effort: effort ?? '' });
    console.log('Roster updated.');
  } else if (command === 'start') {
    const [[title], workflow] = reportArgs(args, 1);
    required(isText(title, 300), 'Set a run title.');
    required(!workflow?.dependencies, 'Only assignment reports can have dependencies.');
    const time = Date.now();
    const id = time + '-' + randomUUID();
    const path = join(runPath(id), 'run.json');
    await confinedFile(source, path);
    await atomic(path, json({ id, title, started: new Date(time).toISOString(), workflow }));
    console.log(id);
  } else if (command === 'mark') {
    const [[id, assignment, role, status, summary, threadId], workflow] = reportArgs(args, 5, true);
    required(assignment !== 'studio-run' && validId(assignment) && spec.roles.some(item => item.id === role), 'Use a valid assignment ID and a configured role ID.');
    required(states.includes(status) && isText(summary, 1000), 'Pass a valid state and short summary.');
    required(threadId === undefined || isText(threadId, 200), 'Invalid thread ID.');
    await rejectProjectPath(runPath(id), spec.projectRoot);
    const run = await readRun(id);
    required(!run.events.some(event => event.assignment === assignment && event.role !== role), 'Assignment already belongs to another role.');
    required(!workflow?.dependencies || workflow.dependencies.every(dep => dep !== assignment
      && dep !== 'studio-run' && run.events.some(event => event.assignment === dep)), 'Dependencies must reference other reported assignments in this run.');
    const previous = run.events.findLast(event => event.assignment === assignment);
    await record(id, { assignment, role, status, summary, threadId: threadId ?? previous?.threadId, workflow });
  } else if (command === 'finish') {
    const [[id, status, summary], workflow] = reportArgs(args, 3);
    required(['completed', 'failed', 'cancelled'].includes(status) && isText(summary, 1000), 'Pass completed, failed, or cancelled and a short summary.');
    required(!workflow?.dependencies, 'Only assignment reports can have dependencies.');
    await rejectProjectPath(runPath(id), spec.projectRoot);
    await readRun(id);
    await record(id, { assignment: 'studio-run', role: 'director', status, summary, workflow });
  } else {
    const port = Number(args[0] ?? 5174);
    required(Number.isInteger(port) && port > 0 && port < 65536, 'Provide a valid port.');
    const assets = {
      '/': ['index.html', 'text/html; charset=utf-8'],
      '/style.css': ['style.css', 'text/css; charset=utf-8'],
      '/floor.js': ['floor.js', 'text/javascript; charset=utf-8'],
      '/worker-names.mjs': ['worker-names.mjs', 'text/javascript; charset=utf-8'],
      '/residents.png': ['residents.png', 'image/png'],
      '/workstation.webp': ['workstation.webp', 'image/webp']
    };
    let catalog;
    let catalogExpires = 0;
    function getCatalog() {
      if (Date.now() >= catalogExpires) {
        catalogExpires = Date.now() + 60_000;
        catalog = modelCatalog(spec).catch(() => ({ models: [] }));
      }
      return catalog;
    }
    const server = createServer(async (req, res) => {
      try {
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('Content-Security-Policy', "default-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'self'");
        const url = new URL(req.url, 'http://localhost');
        if (req.method === 'POST' && url.pathname === '/api/roster') {
          const host = req.headers.host;
          if (!['127.0.0.1:' + port, 'localhost:' + port].includes(host)
            || req.headers.origin !== 'http://' + host
            || req.headers['content-type'] !== 'application/json') {
            res.writeHead(403).end();
            return;
          }
          try {
            const change = await requestJson(req);
            required(change && ['add', 'archive', 'restore', 'model'].includes(change.action), 'Unknown roster action.');
            await configureWorker(change.action, change.id, change);
            res.writeHead(204).end();
          } catch (error) {
            res.writeHead(400, { 'Content-Type': 'application/json' }).end(json({ error: error.message }));
          }
          return;
        }
        if (req.method !== 'GET') { res.writeHead(405).end(); return; }
        if (url.pathname === '/api/studio') {
          const current = await parse(join(source, 'studio.json'));
          current.provider ??= 'codex';
          const ids = (await entries(join(source, 'runs'))).filter(id => runIdPattern.test(id)).sort().reverse();
          const requested = url.searchParams.get('run');
          const run = requested && ids.includes(requested) ? requested : ids[0];
          const recent = await Promise.all(ids.slice(0, 30).map(readRunMetadata));
          const payload = json({
            project: current.project,
            provider: current.provider,
            client: providers[current.provider]?.title,
            efforts: providers[current.provider]?.folder ? effortOptions(current.provider) : [],
            modelCatalog: await getCatalog(),
            roomColors: current.roomColors,
            roles: current.roles.map(role => {
              const { id, name, title, department, archived } = role;
              const registeredName = providers[current.provider]?.folder && id !== 'director' && !archived
                ? agentName(current, role) : undefined;
              return { id, name, title, department, archived, registeredName, ...modelSettings(current, role) };
            }),
            recent,
            run: run ? await readRun(run) : null
          });
          res.writeHead(200, { 'Content-Type': 'application/json' }).end(payload);
        } else if (Object.hasOwn(assets, url.pathname)) {
          const [name, type] = assets[url.pathname];
          const content = await readFile(join(source, 'dashboard', name));
          res.writeHead(200, { 'Content-Type': type }).end(content);
        } else {
          res.writeHead(404).end();
        }
      } catch (error) {
        console.error(error.message);
        if (!res.headersSent) res.writeHead(500);
        res.end();
      }
    });
    server.on('error', error => { console.error(error.message); process.exitCode = 1; });
    server.listen(port, '127.0.0.1', () => console.log('Studio floor: http://127.0.0.1:' + port));
  }
}

runCommand().catch(error => { console.error(error.message); process.exitCode = 1; });
