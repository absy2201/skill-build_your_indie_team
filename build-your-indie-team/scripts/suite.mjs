import { lstat, readFile, readdir } from 'node:fs/promises';
import { isAbsolute, join, relative, sep } from 'node:path';

export const setupSkill = 'build-your-indie-team';
export const methodSkills = [
  'indie-studio-mode',
  'indie-game-design',
  'indie-art-concept',
  'indie-art-production',
  'indie-software-development',
  'indie-technical-validation',
  'indie-experience-validation',
];
export const depthOptions = ['auto', 'lightweight', 'standard', 'rigorous'];

export async function fileInfo(path) {
  try { return await lstat(path); }
  catch (error) { if (error.code === 'ENOENT') return null; throw error; }
}

export async function readableSkills(roots, ids = methodSkills) {
  const found = {};
  for (const id of ids) {
    for (const root of roots) {
      const file = join(root, id, 'SKILL.md');
      try {
        if (hasManifest(await readFile(file, 'utf8'), id)) {
          found[id] = file;
          break;
        }
      } catch (error) {
        if (!['ENOENT', 'ENOTDIR', 'EACCES', 'EPERM', 'EISDIR'].includes(error.code)) throw error;
      }
    }
  }
  return found;
}

function hasManifest(text, id) {
  const yaml = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text)?.[1];
  return yaml?.split(/\r?\n/).includes('name: ' + id) && /^description: +\S/m.test(yaml);
}

async function packageFiles(root, directory) {
  if (!(await fileInfo(directory))?.isDirectory()) throw new Error('Expected a package directory: ' + directory);
  const files = new Map();
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      for (const [name, contents] of await packageFiles(root, path)) files.set(name, contents);
    } else {
      if (!entry.isFile()) throw new Error('Expected a regular package file: ' + path);
      files.set(relative(root, path), await readFile(path));
    }
  }
  return files;
}

// Preflight every package so a conflict leaves all installed folders untouched.
export async function planInstall(distribution, destination) {
  const install = [];
  const existing = [];
  const retained = [];
  const changes = [];
  for (const id of [setupSkill, ...methodSkills]) {
    const source = join(distribution, id);
    const incoming = await packageFiles(source, source);
    if (!hasManifest(incoming.get('SKILL.md')?.toString() ?? '', id)) {
      throw new Error('Missing or invalid skill manifest: ' + id);
    }

    const target = join(destination, id);
    const entry = await fileInfo(target);
    if (entry) {
      if (entry.isSymbolicLink() && id === setupSkill && (await readableSkills([destination], [id]))[id]) {
        retained.push(id);
        continue;
      }
      const current = await packageFiles(target, target);
      const matches = current.size === incoming.size
        && Array.from(incoming).every(([name, bytes]) => current.get(name)?.equals(bytes));
      if (matches) {
        existing.push(id);
        continue;
      }
      if (id === setupSkill && hasManifest(current.get('SKILL.md')?.toString() ?? '', id)) {
        retained.push(id);
        continue;
      }
      if (current.size) throw new Error('Installed skill differs: ' + target + '. Review that package before replacing it.');
    }
    install.push(id);
    for (const [name, contents] of incoming) changes.push([join(target, name), null, contents]);
  }
  return { install, existing, retained, changes };
}

// Only regular files and directories within the opened root participate in a write.
export async function confinedFile(root, path) {
  const name = relative(root, path);
  if (!name || name === '..' || name.startsWith('..' + sep) || isAbsolute(name)) {
    throw new Error('File escapes its destination: ' + path);
  }
  const parts = name.split(sep);
  let current = root;
  for (const part of parts.slice(0, -1)) {
    current = join(current, part);
    const entry = await fileInfo(current);
    if (entry && !entry.isDirectory()) throw new Error('Expected a directory: ' + current);
  }
  const entry = await fileInfo(path);
  if (entry && !entry.isFile()) throw new Error('Expected a regular file: ' + path);
  return entry ? readFile(path) : null;
}
