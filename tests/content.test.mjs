import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { beforeEach, test } from 'node:test';
import { makeSite } from './make-site.mjs';

let root;
beforeEach(async () => { root = await makeSite('checker', { projects: 2, moments: 2, posts: 1 }); });

const edit = (file, from, to) => {
  const source = readFileSync(`${root}/${file}`, 'utf8');
  assert.ok(source.includes(from), `${file} should contain ${from}`);
  writeFileSync(`${root}/${file}`, source.replace(from, to));
};
const check = () => {
  const { status, stdout, stderr } = spawnSync(process.execPath, ['scripts/check-content.mjs'], { env: { ...process.env, SITE_ROOT: root }, encoding: 'utf8' });
  assert.equal(stderr, '');
  return { status, stdout };
};
const fails = (...expected) => {
  const { status, stdout } = check();
  assert.equal(status, 1, stdout);
  for (const part of expected) assert.ok(stdout.includes(part), `expected "${part}" in:\n${stdout}`);
};

const project = 'content/projects/project-0/index.mdx';
const moment = 'content/journey/moment-0/index.mdx';

test('a complete site passes, and drafts may keep [Mock]', () => assert.deepEqual(check(), { status: 0, stdout: 'Content is ready.\n' }));
test('missing title', () => { edit(project, 'title: Project 0\n', ''); fails(project, 'title: is missing'); });
test('wrong category', () => { edit(project, 'category: software', 'category: sofware'); fails(project, 'category:'); });
test('misspelled setting', () => { edit(project, 'featured:', 'feature:'); fails(project, "feature: isn't a known setting"); });
test('impossible date', () => { edit(project, 'date: 2026-12-01', 'date: 2026-13-01'); fails(project, 'date: must be a real date'); });
test('end before start', () => { edit(project, 'endDate: 2026-12-01', 'endDate: 2020-01-01'); fails(project, 'endDate:'); });
test('missing photo is named', () => { edit(moment, './images/b.jpg', './images/nope.jpg'); fails(moment, "photos[1].src: can't find ./images/nope.jpg"); });
test('missing image in the text', () => { edit(project, '](./images/cover.jpg "', '](./images/nope.jpg "'); fails(project, "can't find ./images/nope.jpg"); });
test('missing photo of the owner', () => { edit('data/site.yaml', './me.jpg', './nope.jpg'); fails('data/site.yaml', "photo.src: can't find ./nope.jpg"); });
test('photo without a description', () => { edit(moment, 'alt: A tall picture', 'alt: ""'); fails(moment, 'photos[1].alt'); });
test('text image without a description', () => { edit(project, '![A picture in the text]', '![]'); fails(project, 'describe it'); });
test('two special projects name both', () => { edit(project, 'draft: false', 'draft: false\nspecial: true'); fails(project, 'content/projects/project-1/index.mdx', 'only one'); });
test('[Mock] in a published entry', () => { edit(moment, 'The full story.', '[Mock] story'); fails(moment, '[Mock]'); });
test('[Mock] in site details', () => { edit('data/site.yaml', 'I test this site.', '"[Mock] I test"'); fails('data/site.yaml', '[Mock]'); });
test('missing word in text.yaml', () => { edit('data/text.yaml', '  aboutMe: "About me"', '  # gone'); fails('data/text.yaml', 'home.aboutMe: is missing'); });
test('highlighted skill that is not in the list', () => { edit('data/skills.yaml', 'best:\n    - Python', 'best:\n    - Pyton'); fails('data/skills.yaml', 'best: every name must also be in `items`'); });
test('broken settings', () => { edit(project, 'title: Project 0', 'title: "Project 0'); fails(project, "can't be read"); });
test('bad folder name', () => { renameSync(`${root}/content/projects/project-0`, `${root}/content/projects/My Project`); fails('My Project', 'folder name'); });
test('folder without a text file', () => { mkdirSync(`${root}/content/writing/empty`); fails('content/writing/empty/index.mdx', 'missing'); });
test('several problems are listed together', () => {
  edit(project, 'title: Project 0\n', '');
  rmSync(`${root}/content/journey/moment-1/images/a.jpg`);
  fails('title: is missing', 'content/journey/moment-1/index.mdx');
});
test('a large image is only a suggestion', () => {
  writeFileSync(`${root}/content/projects/project-0/images/cover.jpg`, Buffer.alloc(600 * 1024));
  const { status, stdout } = check();
  assert.equal(status, 0);
  assert.ok(stdout.includes('600 KB'));
});
