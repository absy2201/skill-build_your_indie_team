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

function workstation(index, status) {
  const scene = make('div', 'desk-scene');
  scene.dataset.state = status;
  scene.setAttribute('aria-hidden', 'true');
  const person = document.createElement('canvas');
  person.className = 'portrait';
  person.width = 72;
  person.height = 86;
  const ctx = person.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  if (portraitAtlas.complete && portraitAtlas.naturalWidth) {
    const slot = index % 16;
    ctx.drawImage(portraitAtlas, (slot % 8) * 72, Math.floor(slot / 8) * 86, 72, 86, 0, 0, 72, 86);
  }
  const monitor = make('span', 'monitor', monitorGlyph[status]);
  scene.append(person, make('span', 'desk-edge'), monitor);
  return scene;
}

let selectedRun = '';
let selectedRole = '';
let snapshot;
let signature = '';

function state(value) {
  const node = make('span', 'state', statusLabel[value] ?? value);
  node.dataset.value = value;
  return node;
}

function render() {
  const { project, roles, recent, run } = snapshot;
  const events = run?.events ?? [];
  byId('project').textContent = project;
  document.title = project + ' · Studio Floor';
  byId('runs').replaceChildren(new Option('Latest run', ''), ...recent.map(item => new Option(item.title, item.id)));
  byId('runs').value = selectedRun;
  byId('notice').textContent = run ? 'Director-reported progress · updated ' + new Date(events.at(-1)?.at ?? run.started).toLocaleTimeString() : 'Awaiting the first studio run.';
  const groups = new Map();
  const byRole = Map.groupBy(roles, role => role.department);
  for (const [department, members] of byRole) {
    const room = make('section', 'room');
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
      const info = make('div', 'desk-copy');
      info.append(make('span', 'desk-name', role.name), make('span', 'desk-role', role.title), state(value));
      desk.append(workstation(roles.indexOf(role), value), info);
      desk.addEventListener('click', () => {
        selectedRole = selectedRole === role.id ? '' : role.id;
        render();
        for (const button of byId('floor').querySelectorAll('.desk')) {
          if (button.dataset.role === role.id) { button.focus(); break; }
        }
      });
      desks.append(desk);
    }
    room.append(header, desks);
    groups.set(department, room);
  }
  byId('floor').replaceChildren(...groups.values());

  const role = roles.find(item => item.id === selectedRole);
  byId('run-title').textContent = [run?.title, role?.name].filter(Boolean).join(' · ');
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
    item.append(heading, make('p', '', event.summary), time);
    if (event.threadId) item.append(make('p', '', 'Thread ' + event.threadId));
    log.append(item);
  }
}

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
