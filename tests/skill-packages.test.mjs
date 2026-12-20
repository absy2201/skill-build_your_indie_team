import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const packages = [
  { skillName: 'indie-studio-mode', minimumScenarios: 8 },
  { skillName: 'indie-game-design', minimumScenarios: 5 },
  { skillName: 'indie-art-concept', minimumScenarios: 2 },
  { skillName: 'indie-art-production', minimumScenarios: 2 },
  { skillName: 'indie-software-development', minimumScenarios: 4 },
  { skillName: 'indie-technical-validation', minimumScenarios: 3 },
  { skillName: 'indie-experience-validation', minimumScenarios: 4 },
];

for (const { skillName, minimumScenarios } of packages) {
  const packageRoot = join(root, skillName);
  const fixturePath = join(root, 'tests', 'fixtures', skillName + '.json');
  const body = await readFile(join(packageRoot, 'SKILL.md'), 'utf8');

  test(`${skillName}: uses portable package name and required frontmatter`, () => {
    const parsed = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(body);
    assert.ok(parsed, 'Expected YAML frontmatter');
    // This package deliberately uses the simple, scalar-only portable subset.
    const fields = new Map();
    for (const line of parsed[1].split(/\r?\n/)) {
      const match = /^(name|description): (.+)$/.exec(line);
      assert.ok(match, `Unexpected metadata field or non-scalar: ${line}`);
      assert.ok(!fields.has(match[1]), `Duplicate field: ${match[1]}`);
      fields.set(match[1], match[2]);
    }
    assert.equal(fields.get('name'), skillName);
    assert.match(fields.get('name'), /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(fields.get('name').length <= 64);
    assert.ok(fields.get('description')?.trim());
    assert.ok(fields.get('description').length <= 1024);
    assert.ok(body.split(/\r?\n/).length <= 500, 'Keep the activation document concise');
  });

  test(`${skillName}: every bundled reference is reachable from the entrypoint and stays within its package`, async () => {
    const links = [...body.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]);
    const actual = await readdir(join(packageRoot, 'references'), { withFileTypes: true });
    const declared = new Set();
    for (const link of links) {
      if (/^https?:\/\//i.test(link)) continue;
      const target = resolve(packageRoot, link.split('#')[0]);
      const rel = relative(packageRoot, target);
      assert.ok(rel && !rel.startsWith('..' + sep) && rel !== '..', `Reference escapes the skill: ${link}`);
      assert.ok((await stat(target)).isFile(), `Missing file: ${link}`);
      if (rel.startsWith('references' + sep)) declared.add(rel);
    }
    assert.ok(actual.length > 0, 'Expected focused reference material');
    for (const file of actual) {
      assert.ok(file.isFile() && file.name.endsWith('.md'), `Unexpected reference entry: ${file.name}`);
      assert.ok(declared.has(join('references', file.name)), `Undiscoverable reference: ${file.name}`);
      const ref = await readFile(join(packageRoot, 'references', file.name), 'utf8');
      assert.ok(ref.trim().startsWith('# '), `Missing reference title: ${file.name}`);
    }
  });

  test(`${skillName}: optional UI metadata has a valid invocation and short description`, async () => {
    const ui = await readFile(join(packageRoot, 'agents', 'openai.yaml'), 'utf8');
    const short = /^\s+short_description: "([^"]+)"$/m.exec(ui)?.[1];
    const prompt = /^\s+default_prompt: "([^"]+)"$/m.exec(ui)?.[1];
    assert.ok(short && short.length >= 25 && short.length <= 64);
    assert.ok(prompt?.includes('$' + skillName));
    assert.doesNotMatch(ui, /^dependencies:/m, 'Do not introduce implicit tool dependencies');
  });

  test(`${skillName}: evaluation fixtures contain distinct task prompts and explicit pass/fail criteria`, async () => {
    const fixture = JSON.parse(await readFile(fixturePath, 'utf8'));
    assert.equal(fixture.skill, skillName);
    assert.ok(fixture.cases.length >= minimumScenarios);
    const ids = new Set();
    for (const scenario of fixture.cases) {
      assert.ok(scenario.id && !ids.has(scenario.id), 'Scenario IDs must be unique');
      ids.add(scenario.id);
      assert.ok(scenario.prompt?.trim() && scenario.context?.trim());
      assert.ok(scenario.expect?.length && scenario.failIf?.length);
      assert.ok([...scenario.expect, ...scenario.failIf].every(item => typeof item === 'string' && item.trim()));
      assert.ok(!Object.hasOwn(scenario, 'result'), 'Expected criteria are not observed results');
    }
  });
}

test('studio specialist routes name the shipped packages', async () => {
  const router = await readFile(join(root, 'indie-studio-mode', 'SKILL.md'), 'utf8');
  const routes = new Map(
    Array.from(router.matchAll(/^\| ([^|]+) \| `([a-z-]+)` \|$/gm), ([, outcome, skill]) => [skill, outcome]),
  );
  for (const [skill, outcome] of [
    ['indie-game-design', /game mechanics/],
    ['indie-art-concept', /visual concepts/],
    ['indie-art-production', /established visual assets/],
    ['indie-software-development', /debug, refactor or optimize/],
    ['indie-technical-validation', /Verify technical functionality/],
    ['indie-experience-validation', /Evaluate game feel/],
  ]) {
    assert.match(routes.get(skill) ?? '', outcome);
  }
});
