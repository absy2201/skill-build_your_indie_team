import { pickWorkerName } from './worker-names.mjs';

const byId = id => document.getElementById(id);
const make = (tag, cls, label) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (label) node.textContent = label;
  return node;
};

const portraitAtlas = new Image();
portraitAtlas.src = '/residents.png';
portraitAtlas.addEventListener('load', () => { if (snapshot) render(); });

const statusLabel = {
  idle: 'Idle', queued: 'Queued', running: 'Working', review: 'In review',
  blocked: 'Blocked', completed: 'Done', failed: 'Failed', cancelled: 'Cancelled'
};
const monitorGlyph = {
  idle: '·', queued: '•••', running: '›_', review: '?',
  blocked: '!', completed: '✓', failed: '×', cancelled: '–'
};
const roomColors = ['violet', 'teal', 'rose', 'blue', 'amber', 'moss', 'plum', 'slate'];

function paintDesk(canvas, index) {
  const ctx = canvas.getContext('2d');
  const pixel = (color, x, y, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  pixel('#2b273b', 2, 28, 50, 4);
  pixel('#252334', 5, 23, 46, 7);
  pixel('#8d5b53', 6, 25, 43, 3);
  pixel('#dfac7d', 4, 22, 47, 3);
  pixel('#f2c89b', 6, 21, 43, 1);
  pixel('#b88265', 5, 24, 45, 1);
  pixel('#74515a', 8, 28, 5, 3);
  pixel('#9c7168', 9, 27, 3, 3);
  pixel('#74515a', 44, 28, 4, 3);
  pixel('#9c7168', 44, 27, 3, 3);
  pixel('#292d41', 31, 8, 19, 13);
  pixel('#5c687c', 32, 8, 16, 11);
  pixel('#1d3647', 33, 9, 15, 10);
  pixel('#78baaa', 34, 10, 1, 2);
  pixel('#4a857d', 35, 11, 8, 1);
  pixel('#315e62', 35, 14, 9, 1);
  pixel('#56647b', 39, 19, 3, 2);
  pixel('#92808a', 37, 21, 7, 1);
  pixel('#9b7465', 18, 22, 12, 2);
  pixel('#e3d3ba', 18, 22, 10, 1);
  pixel('#f5d285', 5, 20, 4, 3);
  pixel('#9b654f', 6, 21, 2, 1);
  if (index % 3 === 0) {
    pixel('#6c856b', 4, 16, 4, 4);
    pixel('#94ad78', 5, 15, 2, 3);
  } else {
    pixel('#eabd8d', 6, 18, 2, 2);
  }
}

function workstation(index, status) {
  const scene = make('div', 'desk-scene');
  scene.dataset.state = status;
  scene.setAttribute('aria-hidden', 'true');
  const furniture = document.createElement('canvas');
  furniture.className = 'furniture';
  furniture.width = 54;
  furniture.height = 33;
  paintDesk(furniture, index);
  const person = document.createElement('canvas');
  person.className = 'portrait';
  person.width = 18;
  person.height = 22;
  const ctx = person.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  if (portraitAtlas.complete && portraitAtlas.naturalWidth) {
    const slot = index % 32;
    ctx.drawImage(portraitAtlas, (slot % 8) * 18, Math.floor(slot / 8) * 22, 18, 22, 0, 0, 18, 22);
  }
  const monitor = make('span', 'monitor', monitorGlyph[status]);
  scene.append(furniture, person, monitor);
  return scene;
}

let selectedRun = '';
let selectedRole = '';
let snapshot;
let signature = '';
let settingsRole = '';
let savingRoster = false;

function state(value) {
  const node = make('span', 'state', statusLabel[value] ?? value);
  node.dataset.value = value;
  return node;
}

function workflowReport(workflow) {
  const row = make('div', 'workflow-report');
  const process = [
    ...(workflow?.methods ?? []),
    workflow?.depth && 'Depth ' + workflow.depth,
    workflow?.stage && 'Stage ' + workflow.stage,
    workflow?.dependencies?.length && 'Depends on ' + workflow.dependencies.join(', '),
  ].filter(Boolean);
  row.append(make('p', '', process.length ? process.join(' · ') : 'Workflow unreported'));
  row.append(make('p', '', 'Evidence ' + (workflow?.evidence ?? 'unreported')));
  if (workflow?.decision) row.append(make('p', '', 'Decision ' + workflow.decision));
  return row;
}

function render() {
  const { project, roles, recent, run } = snapshot;
  const events = run?.events ?? [];
  byId('project').textContent = project;
  document.title = project + ' · Studio Floor';
  byId('runs').replaceChildren(new Option('Latest run', ''), ...recent.map(item => new Option(item.title, item.id)));
  byId('runs').value = selectedRun;
  byId('notice').textContent = run ? 'Director-reported progress · updated ' + new Date(events.at(-1)?.at ?? run.started).toLocaleTimeString() : 'Awaiting the first studio run.';
  const groups = [];
  const active = roles.filter(role => !role.archived);
  const departments = [...new Set(roles.map(role => role.department))];
  const byRole = Map.groupBy(active, role => role.department);
  const usedSlots = new Set();
  for (const [department, members] of byRole) {
    const room = make('section', 'room');
    room.dataset.color = snapshot.roomColors?.[department] ?? roomColors[departments.indexOf(department) % roomColors.length];
    const header = make('header');
    header.append(make('h3', '', department), make('span', 'room-count', members.length + (members.length === 1 ? ' desk' : ' desks')));
    const desks = make('div', 'desks');
    for (const role of members) {
      const latest = new Map();
      for (const event of events.filter(item => item.role === role.id)) latest.set(event.assignment, event.status);
      const reported = events.findLast(item => item.role === role.id);
      const value = latest.get('studio-run') ?? (latest.size ? ['running','review','blocked','queued'].find(status => [...latest.values()].includes(status)) ?? reported.status : (role.id === 'director' && run ? 'running' : 'idle'));
      const desk = make('button', 'desk' + (selectedRole === role.id ? ' selected' : ''));
      desk.type = 'button';
      desk.dataset.role = role.id;
      desk.setAttribute('aria-pressed', String(selectedRole === role.id));
      desk.title = role.title + ' · ' + statusLabel[value];
      desk.setAttribute('aria-label', role.name + ', ' + role.title + ', ' + statusLabel[value]);
      const info = make('div', 'desk-copy');
      const signal = state(value);
      signal.textContent = monitorGlyph[value];
      signal.setAttribute('aria-hidden', 'true');
      info.append(signal, make('span', 'desk-name', role.name));
      let slot = roles.indexOf(role) % 32;
      while (usedSlots.size < 32 && usedSlots.has(slot)) slot = (slot + 1) % 32;
      usedSlots.add(slot);
      desk.append(workstation(slot, value), info);
      desk.addEventListener('click', () => {
        selectedRole = selectedRole === role.id ? '' : role.id;
        render();
        for (const button of byId('floor').querySelectorAll('.desk')) {
          if (button.dataset.role === role.id) { button.focus(); break; }
        }
      });
      desks.append(desk);
    }
    const decor = make('div', 'room-decor');
    decor.setAttribute('aria-hidden', 'true');
    room.append(header, decor, desks);
    groups.push(room);
  }
  byId('floor').replaceChildren(...groups);

  const role = roles.find(item => item.id === selectedRole);
  byId('activity-title').textContent = role?.name ?? 'Activity';
  byId('run-title').textContent = [role?.title, run?.title].filter(Boolean).join(' · ');
  byId('run-workflow').replaceChildren(...(run ? [workflowReport(run.workflow)] : []));
  renderRosterControls(role);
  const filtered = events.filter(item => !role || item.role === role.id).slice().reverse();
  const log = byId('events');
  log.replaceChildren();
  if (!filtered.length) {
    const empty = make('div', 'event');
    empty.append(make('p', '', 'No reported activity yet.'));
    if (role && (role.model || role.effort)) empty.append(make('p', '', [role.model, role.effort].filter(Boolean).join(' · ')));
    log.append(empty);
  }
  for (const event of filtered) {
    const item = make('article', 'event');
    const heading = make('div', 'event-head');
    heading.append(make('strong', '', roles.find(role => role.id === event.role)?.name ?? event.role), state(event.status));
    const time = make('time', '', new Date(event.at).toLocaleString());
    time.dateTime = event.at;
    item.append(heading, make('p', '', event.summary), workflowReport(event.workflow), time);
    if (event.assignment !== 'studio-run') item.append(make('p', '', 'Assignment ' + event.assignment));
    if (event.threadId) item.append(make('p', '', 'Thread ' + event.threadId));
    log.append(item);
  }
}

const customModelOption = '\n';
let displayedCatalog = '';

function selectedModel() {
  const model = byId('worker-model').value;
  return model === customModelOption ? byId('worker-custom-model').value.trim() : model;
}

function renderModelEffort(value, preserveSaved = false) {
  const model = selectedModel();
  const custom = byId('worker-model').value === customModelOption;
  const input = byId('worker-custom-model');
  input.hidden = input.disabled = !custom;
  input.required = custom;
  input.labels[0].hidden = !custom;

  const effort = byId('worker-effort');
  const needsModel = snapshot.provider === 'grok' && selectedRole !== 'director' && (!model || model === 'inherit' || model.includes('['));
  const models = snapshot.modelCatalog?.models ?? [];
  const efforts = needsModel ? [] : [...(models.find(option => option.id === model)?.efforts ?? snapshot.efforts)];
  if (preserveSaved && value && !efforts.includes(value)) efforts.push(value);
  effort.disabled = !efforts.length;
  effort.replaceChildren(new Option('Inherit or model default', ''), ...efforts.map(level => new Option(level, level)));
  effort.value = efforts.includes(value) ? value : '';
}

function renderRosterControls(role) {
  const controls = byId('worker-controls');
  const director = role?.id === 'director';
  const settings = byId('worker-settings');
  settings.hidden = !snapshot.efforts?.length;
  controls.hidden = !role || Boolean(role.archived) || (director && settings.hidden);
  byId('archive-worker').hidden = director;
  byId('director-preferences').hidden = !director;
  const registration = byId('worker-registration');
  registration.hidden = !role?.registeredName;
  registration.textContent = role?.registeredName ? 'Agent ID: ' + role.registeredName : '';
  const key = controls.hidden || settings.hidden ? '' : role.id + ':' + snapshot.provider;
  const catalog = JSON.stringify(snapshot.modelCatalog);
  if (key && (key !== settingsRole || catalog !== displayedCatalog)) {
    const model = byId('worker-model');
    const custom = byId('worker-custom-model');
    const sameRole = key === settingsRole;
    const value = sameRole ? selectedModel() : role.model ?? '';
    const effort = sameRole ? byId('worker-effort').value : role.effort ?? '';
    const editingCustom = sameRole && model.value === customModelOption;
    const models = snapshot.modelCatalog?.models ?? [];
    const savedModel = value && value !== 'inherit' && !models.some(option => option.id === value);
    model.replaceChildren(new Option('Inherit or client default', ''),
      ...models.map(option => new Option(option.label, option.id)), new Option('Custom model ID…', customModelOption));
    if (role.model === 'inherit') model.add(new Option('Inherit from parent', 'inherit'), 1);
    custom.value = editingCustom || savedModel ? value : '';
    model.value = editingCustom || savedModel ? customModelOption : value;
    byId('worker-model-label').textContent = snapshot.client ? snapshot.client + ' model' : 'Model';
    const note = byId('worker-model-source');
    note.textContent = !models.length ? 'Open your client to load its model list, or choose Custom model ID.'
      : snapshot.modelCatalog.source === 'defaults' ? 'Common models. Availability depends on your Grok Build plan.' : '';
    note.hidden = !note.textContent;
    renderModelEffort(effort, true);
  }
  settingsRole = key;
  displayedCatalog = catalog;

  const former = snapshot.roles.filter(item => item.archived);
  byId('archive').hidden = !former.length;
  byId('archived-workers').replaceChildren(...former.map(item => {
    const row = make('li');
    const restore = make('button', '', 'Restore');
    restore.type = 'button';
    restore.setAttribute('aria-label', 'Restore ' + item.name);
    restore.addEventListener('click', () => changeRoster({ action: 'restore', id: item.id }, 'Restored ' + item.name + '.'));
    row.append(make('span', '', item.name), restore);
    return row;
  }));
}

async function changeRoster(change, success, message = byId('roster-result')) {
  if (savingRoster) return false;
  savingRoster = true;
  message.hidden = false;
  message.textContent = 'Saving…';
  try {
    const response = await fetch('/api/roster', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(change)
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error ?? 'Could not update the roster.');
    }
    if (change.action === 'archive' && selectedRole === change.id) selectedRole = '';
    else if (change.action === 'add' || change.action === 'restore') selectedRole = change.id;
    settingsRole = '';
    await refresh();
    message.textContent = success;
    return true;
  } catch (error) {
    message.textContent = error.message;
    return false;
  } finally {
    savingRoster = false;
  }
}

byId('add-worker').addEventListener('click', () => {
  if (!snapshot) return;
  const names = [...new Set(snapshot.roles.filter(role => !role.archived).map(role => role.department))];
  byId('departments').replaceChildren(...names.map(name => new Option(name, name)));
  byId('new-error').hidden = true;
  byId('name-status').textContent = '';
  byId('worker-dialog').showModal();
});
byId('random-name').addEventListener('click', () => {
  const input = byId('new-name');
  const name = pickWorkerName([...snapshot.roles.map(role => role.name), input.value]);
  if (name) input.value = name;
  byId('name-status').textContent = name ? '' : 'No other unused names are available.';
  input.focus();
});
byId('cancel-worker').addEventListener('click', () => byId('worker-dialog').close());
byId('worker-form').addEventListener('submit', async event => {
  event.preventDefault();
  const details = Object.fromEntries([...new FormData(event.currentTarget)].map(([key, value]) => [key, value.trim()]));
  const stem = details.name.normalize('NFKD').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^[^a-z]+|-+$/g, '').slice(0, 24) || 'worker';
  const used = new Set(snapshot.roles.map(role => role.id));
  let id = stem;
  for (let index = 2; id === 'director' || used.has(id); index++) id = stem + '-' + index;
  const saved = await changeRoster({ ...details, action: 'add', id }, 'Added ' + details.name + '.', byId('new-error'));
  if (saved) {
    byId('worker-form').reset();
    byId('worker-dialog').close();
  }
});
byId('archive-worker').addEventListener('click', () => {
  const role = snapshot.roles.find(item => item.id === selectedRole);
  if (!role || !window.confirm('Remove ' + role.name + ' from future assignments? Their activity will stay in the run history.')) return;
  changeRoster({ action: 'archive', id: role.id }, 'Removed ' + role.name + ' from the active team.');
});
byId('worker-model').addEventListener('change', () => {
  renderModelEffort(byId('worker-effort').value);
  if (byId('worker-model').value === customModelOption) byId('worker-custom-model').focus();
});
byId('worker-custom-model').addEventListener('input', () => renderModelEffort(byId('worker-effort').value));
byId('worker-settings').addEventListener('submit', event => {
  event.preventDefault();
  changeRoster({
    action: 'model',
    id: selectedRole,
    model: selectedModel(),
    effort: byId('worker-effort').value
  }, selectedRole === 'director'
    ? 'Preferences saved. Use the chat’s model controls to apply them.'
    : 'Saved for future delegations.');
});

async function refresh() {
  const query = '?run=' + encodeURIComponent(selectedRun);
  try {
    const response = await fetch('/api/studio' + query);
    if (!response.ok) throw new Error('Unavailable');
    const next = await response.json();
    if (query !== '?run=' + encodeURIComponent(selectedRun)) return;
    const key = JSON.stringify(next);
    if (key !== signature) {
      signature = key;
      snapshot = next;
      render();
    }
    byId('connection').textContent = 'Local connection';
  } catch {
    byId('connection').textContent = 'Disconnected';
  }
}

byId('runs').addEventListener('change', event => {
  selectedRun = event.target.value;
  signature = '';
  refresh();
});
refresh();
setInterval(refresh, 1500);
