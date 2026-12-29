import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { before, test } from 'node:test';
import { gzipSync } from 'node:zlib';
import sharp from 'sharp';
import { makeSite } from './make-site.mjs';

async function build(name, options) {
  const out = `tests/.sites/${name}-dist`;
  const env = { ...process.env, SITE_ROOT: await makeSite(name, options), SITE_OUT: out };
  const { status, stdout, stderr } = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build', '--force'], { env, encoding: 'utf8' });
  assert.equal(status, 0, stdout + stderr);
  return out;
}
const files = (dir) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((item) => item.isFile()).map((item) => join(item.parentPath, item.name));
const page = (out, path) => readFileSync(`${out}/${path}index.html`, 'utf8');

let full, empty, large;
before(async () => {
  large = await build('large', { projects: 30, moments: 100, posts: 100 });
  empty = await build('empty', { projects: 1, moments: 0, posts: 0, resume: false, photo: false });
  full = await build('full'); // last, because the browser tests use it
});

test('drafts leave no text, page or image', () => {
  for (const file of files(full)) {
    assert.ok(!file.toLowerCase().includes('draftsecret'), file);
    assert.ok(!readFileSync(file).includes('DRAFTSECRET'), file);
  }
});

test('photos carry no camera or location details', async () => {
  const photos = files(full).filter((file) => /\.(jpe?g|webp|png|avif)$/.test(file));
  assert.ok(photos.length > 10);
  for (const file of photos) assert.equal((await sharp(file).metadata()).exif, undefined, file);
});

test('empty sections and a missing resume disappear', () => {
  assert.ok(!existsSync(`${empty}/writing`));
  for (const path of ['', 'projects/', 'journey/']) {
    const html = page(empty, path);
    assert.ok(!html.includes('/writing/') && !html.includes('resume.pdf'), path);
  }
  assert.ok(!page(empty, '').includes('Get my CV') && page(empty, '').includes('Contact me'));
  assert.ok(!page(empty, '').includes('Latest moment') && !page(empty, '').includes('Latest writing'));
  assert.ok(page(empty, '').includes('class="figure"') && !page(full, '').includes('class="figure"')); // a drawing until there is a photo
  assert.ok(!page(empty, 'journey/').includes('data-show'));
  assert.ok(page(full, '').includes('/writing/') && page(full, '').includes('resume.pdf'));
});

test('every page has its own title, description and existing preview image', () => {
  const pages = files(full).filter((file) => file.endsWith('.html'));
  const titles = new Set();
  for (const file of pages) {
    const html = readFileSync(file, 'utf8');
    titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    const image = html.match(/og:image" content="https:\/\/phatlavar\.github\.io\/phatlavar-portfolio([^"]+)"/)[1];
    assert.ok(existsSync(full + image), `${file}: ${image}`);
  }
  assert.equal(titles.size, pages.length);
});

test('every local link and file exists', () => {
  for (const file of files(full).filter((name) => name.endsWith('.html'))) {
    for (const [, link] of readFileSync(file, 'utf8').matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
      assert.ok(link.startsWith('/phatlavar-portfolio'), `${file}: ${link}`);
      const path = full + link.replace('/phatlavar-portfolio', '');
      assert.ok(existsSync(path.endsWith('/') ? `${path}index.html` : path), `${file}: ${link}`);
    }
  }
});

test('pages stay light: 10 KB of JavaScript and 20 KB of CSS, compressed', () => {
  for (const file of files(full).filter((name) => name.endsWith('.html'))) {
    const html = readFileSync(file, 'utf8');
    const local = (link) => readFileSync(full + link.replace('/phatlavar-portfolio', ''), 'utf8');
    let js = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map((match) => match[1]).join('');
    for (const [, src] of html.matchAll(/<script[^>]*src="([^"]+)"/g)) js += local(src);
    let css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1]).join('');
    for (const [, href] of html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)) css += local(href);
    assert.ok(css.length > 1000, 'the styles should be found');
    assert.ok(gzipSync(js).length < 10 * 1024, `${file}: ${gzipSync(js).length} bytes of JavaScript`);
    assert.ok(gzipSync(css).length < 20 * 1024, `${file}: ${gzipSync(css).length} bytes of CSS`);
  }
});

test('30 projects, 100 moments and 100 posts all get pages', () => {
  assert.equal(readdirSync(`${large}/projects`, { withFileTypes: true }).filter((item) => item.isDirectory()).length, 30);
  assert.equal(readdirSync(`${large}/journey`, { withFileTypes: true }).filter((item) => item.isDirectory()).length, 100);
  assert.equal(readdirSync(`${large}/writing`, { withFileTypes: true }).filter((item) => item.isDirectory()).length, 100);
});
