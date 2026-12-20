const byId = id => document.getElementById(id);
const make = (tag, cls, label) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (label) node.textContent = label;
  return node;
};

const outfits = ['#619996', '#8e739f', '#547abc', '#bd8261', '#627fa7', '#aa6179', '#58977d'];
const skins = ['#d49a76', '#b57855', '#e4b18b', '#975f48', '#d29462', '#e5ad98', '#9f735e'];
const hairs = ['#403145', '#1f2536', '#9e683d', '#623b36', '#d2a65b', '#713956', '#27283b'];

function paint(canvas, index, active) {
  const ctx = canvas.getContext('2d');
  const fill = (color, x, y, w, h) => { ctx.fillStyle = color; ctx.fillRect(x, y, w, h); };
  const color = outfits[index % outfits.length];
  const skin = skins[index % skins.length];
  const hair = hairs[index % hairs.length];
  fill('#3b3348', 0, 0, 128, 83);
  for (let y = 2; y < 36; y += 8) {
    for (let x = (y % 16 < 8 ? 0 : -8); x < 128; x += 16) {
      fill((x + y) % 3 ? '#494057' : '#453b52', x, y, 15, 7);
    }
  }
  fill('#2b2a3b', 0, 37, 128, 46);
  for (let y = 40; y < 83; y += 8) {
    for (let x = (y % 16 < 8 ? 0 : -6); x < 128; x += 12) {
      fill((x + y) % 3 ? '#403749' : '#3a3345', x, y, 11, 7);
    }
  }
  fill('#252433', 0, 36, 128, 4);
  fill('#675167', 0, 36, 128, 1);
  fill('#242436', 42, 4, 45, 26);
  fill('#755970', 44, 6, 41, 22);
  fill('#595270', 46, 8, 37, 18);
  fill('#a86b87', 46, 13, 37, 5);
  fill('#d2918d', 46, 18, 37, 4);
  fill('#454860', 46, 23, 37, 3);
  for (const [x, height] of [[46, 4], [51, 7], [57, 5], [63, 3], [68, 6], [75, 4], [80, 7]]) {
    fill('#49415e', x, 26 - height, 4, height);
  }
  fill('#4a3b50', 63, 8, 2, 18);
  fill('#282635', 6, 9, 19, 22);
  fill('#575772', 8, 11, 15, 17);
  fill('#7d6c91', 10, 13, 11, 2);
  fill('#9f8095', 10, 17, 8, 1);
  fill('#a398b0', 10, 20, 7, 1);
  fill('#5b4860', 103, 12, 16, 16);
  fill('#8a6a74', 104, 26, 15, 2);
  for (let i = 0; i < 4; i++) fill(outfits[(index + i) % outfits.length], 105 + i * 3, 17 - i % 2 * 2, 2, 9 + i % 2 * 2);

  fill('#292433', 18, 67, 94, 9);
  fill('#252535', 49, 52, 29, 14);
  fill('#242433', 51, 42, 25, 19);
  fill(color, 53, 45, 21, 15);
  fill('#211e2d', 52, 31, 23, 17);
  fill(hair, 54, 28, 18, 17);
  fill(hair, index % 2 ? 57 : 55, index % 3 ? 26 : 24, index % 2 ? 12 : 16, 5);
  if (index % 3 === 1) fill(hair, 72, 31, 4, 18);
  fill(skin, 56, 33, 15, 11);
  fill('#2b293b', 58, 36, 2, 2);
  fill('#2b293b', 67, 36, 2, 2);
  if (index % 3 === 0) {
    fill('#e6c9a4', 56, 35, 15, 1);
    fill('#444052', 57, 38, 12, 1);
  }
  if (index % 4 === 2) fill('#866176', 60, 41, 7, 2);
  fill('#8c5965', 62, 41, 3, 1);
  fill(skin, 50, 53, 6, 4);
  fill(skin, 72, 53, 6, 4);

  fill('#252332', 14, 57, 100, 15);
  fill('#ab755e', 16, 58, 96, 7);
  fill('#d49b71', 18, 58, 92, 3);
  fill('#734c49', 18, 65, 92, 3);
  fill('#986455', 22, 68, 7, 5);
  fill('#986455', 99, 68, 7, 5);
  fill('#222838', 82, 39, 25, 17);
  fill('#16414b', 84, 41, 21, 13);
  fill(active ? '#8ee2ba' : '#678b9c', 87, 44, 9, 1);
  fill('#539793', 87, 47, 14, 1);
  fill('#539793', 87, 50, 8, 1);
  fill(active ? '#b9ed9e' : '#6a798a', 100, 43, 2, 3);
  fill('#393449', 93, 55, 3, 4);
  fill('#524454', 89, 58, 11, 2);
  fill('#77576a', 54, 57, 18, 3);
  fill('#e4c3a3', 56, 57, 14, 1);
  fill('#b7888a', 30, 52, 6, 7);
  fill('#e6b395', 31, 52, 4, 1);
  fill('#bbbf9d', 24, 61, 11, 1);
  fill('#c2a180', 24, 62, 11, 1);
}

let selectedRun = '';
let selectedRole = '';
let snapshot;
let signature = '';

function state(value) {
  const node = make('span', 'state', value);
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
      const value = latest.get('studio-run') ?? (latest.size ? ['running','blocked','queued'].find(status => [...latest.values()].includes(status)) ?? reported.status : (role.id === 'director' && run ? 'running' : 'idle'));
      const desk = make('button', 'desk' + (selectedRole === role.id ? ' selected' : ''));
      desk.type = 'button';
      desk.dataset.role = role.id;
      desk.setAttribute('aria-pressed', String(selectedRole === role.id));
      const canvas = document.createElement('canvas');
      canvas.width = 128;
      canvas.height = 83;
      canvas.setAttribute('aria-hidden', 'true');
      paint(canvas, roles.indexOf(role), value === 'running');
      const info = make('div', 'desk-copy');
      info.append(make('span', 'desk-name', role.name), make('span', 'desk-role', role.title), state(value));
      desk.append(canvas, info);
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
