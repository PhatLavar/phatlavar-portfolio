// Checks everything in content/ and data/ before the site is built, and lists every problem at once.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { z } from 'astro/zod';
import { dataSchemas, entrySchemas } from '../src/lib/schemas.mjs';
import { root } from '../src/lib/root.mjs';

const MAX_KB = 500;
const problems = new Map();
const warnings = new Map();
const add = (list, file, message) => list.set(file, [...(list.get(file) ?? []), message]);

const settingName = (path) =>
  path.reduce((name, part) => (typeof part === 'number' ? `${name}[${part}]` : name ? `${name}.${part}` : part), '');

/** Reports what a file is missing or has wrong. */
function checkSettings(file, schema, value) {
  const result = schema.safeParse(value);
  for (const issue of result.error?.issues ?? []) {
    if (issue.code === 'unrecognized_keys') {
      for (const key of issue.keys) add(problems, file, `${settingName([...issue.path, key])}: isn't a known setting. Check the spelling`);
      continue;
    }
    const given = issue.path.reduce((current, part) => current?.[part], value);
    add(problems, file, `${settingName(issue.path) || 'settings'}: ${given === undefined ? 'is missing' : issue.message}`);
  }
}

function readYaml(file, source) {
  try {
    return parse(source);
  } catch (error) {
    add(problems, file, `settings: can't be read. ${error.message.split('\n')[0]}`);
  }
}

/** Reports an image that is missing or very large. */
function checkImage(file, setting, path, src) {
  if (!existsSync(path)) {
    add(problems, file, `${setting}: can't find ${src}`);
  } else if (statSync(path).size > MAX_KB * 1024) {
    add(warnings, file, `${setting}: ${src} is ${Math.round(statSync(path).size / 1024)} KB. Aim for under ${MAX_KB} KB`);
  }
}

// data/
for (const [name, schema] of Object.entries(dataSchemas)) {
  const file = `data/${name}.yaml`;
  if (!existsSync(join(root, file))) {
    add(problems, file, 'the file is missing');
    continue;
  }
  const source = readFileSync(join(root, file), 'utf8');
  const value = readYaml(file, source);
  if (value !== undefined) checkSettings(file, schema, value);
  const photo = value?.photo?.src;
  if (name === 'site' && typeof photo === 'string') checkImage(file, 'photo.src', join(root, 'data', photo), photo);
  if (JSON.stringify(value ?? '').includes('[Mock]')) add(problems, file, 'replace the [Mock] text with your own');
}

// content/
const imagePath = z.string().startsWith('./images/', 'must start with ./images/');
const schemas = entrySchemas(imagePath);
const special = [];

for (const [folder, schema] of Object.entries(schemas)) {
  const base = join(root, 'content', folder);
  if (!existsSync(base)) continue;

  for (const entry of readdirSync(base, { withFileTypes: true }).filter((item) => item.isDirectory())) {
    const dir = join(base, entry.name);
    const file = `content/${folder}/${entry.name}/index.mdx`;

    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry.name)) {
      add(problems, file, 'folder name: use only lowercase letters, numbers and hyphens');
    }
    if (!existsSync(join(dir, 'index.mdx'))) {
      add(problems, file, 'the file is missing');
      continue;
    }

    const source = readFileSync(join(dir, 'index.mdx'), 'utf8').replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
    const [, settings, body] = source.match(/^---\n([\s\S]*?)\n---(?:\n([\s\S]*))?$/) ?? [];
    if (settings === undefined) {
      add(problems, file, 'settings: must sit between two lines of ---');
      continue;
    }
    const value = readYaml(file, settings);
    if (value === undefined) continue;
    checkSettings(file, schema, value);

    const published = value?.draft === false;
    if (published && source.includes('[Mock]')) add(problems, file, 'replace the [Mock] text with your own');
    if (published && folder === 'projects' && value.special === true) special.push(file);

    const images = [];
    if (value?.cover?.src) images.push(['cover.src', value.cover.src]);
    if (Array.isArray(value?.photos)) value.photos.forEach((photo, n) => images.push([`photos[${n}].src`, photo?.src]));

    const text = (body ?? '').replace(/^(```|~~~)[\s\S]*?^\1/gm, '').replace(/`[^`\n]*`/g, '');
    for (const [, alt, src] of text.matchAll(/!\[([^\]]*)\]\(\s*<?([^\s)>]+)/g)) {
      if (!alt.trim()) add(problems, file, `image ${src}: describe it between the square brackets`);
      if (!/^https?:/.test(src)) images.push(['image', src]);
    }

    for (const [setting, src] of images) {
      if (typeof src === 'string') checkImage(file, setting, join(dir, src), src);
    }
  }
}

if (special.length > 1) {
  for (const file of special) add(problems, file, `special: only one published project can be special (found ${special.length})`);
}

const print = (list) => {
  for (const [file, messages] of list) console.log(`\n${file}\n${[...new Set(messages)].map((message) => `  ${message}`).join('\n')}`);
};

if (warnings.size) {
  console.log('Suggestions (these don\'t stop the site):');
  print(warnings);
}
if (problems.size) {
  console.log(`${warnings.size ? '\n' : ''}Fix these before publishing:`);
  print(problems);
  process.exit(1);
}
console.log('Content is ready.');
