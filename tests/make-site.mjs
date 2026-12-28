// Makes a complete example site for the tests, so they never depend on the owner's real content.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { stringify } from 'yaml';

const SECRET = 'SECRETCAMERA';

export async function makeSite(name, { projects = 4, moments = 6, posts = 2, resume = true, photo = true } = {}) {
  const root = `tests/.sites/${name}`;
  rmSync(root, { recursive: true, force: true });
  mkdirSync(`${root}/data`, { recursive: true });
  cpSync('public', `${root}/public`, { recursive: true });
  cpSync('data/text.yaml', `${root}/data/text.yaml`);
  rmSync(`${root}/public/files`, { recursive: true, force: true });
  if (resume) {
    mkdirSync(`${root}/public/files`, { recursive: true });
    writeFileSync(`${root}/public/files/resume.pdf`, '%PDF-1.4\n%%EOF\n');
  }
  writeFileSync(`${root}/data/site.yaml`, stringify({
    name: 'Test Person', nickname: 'Tester', tagline: 'Web · AI · Games', intro: 'I test this site.',
    ...(photo ? { photo: { src: './me.jpg', alt: 'Test Person smiling' } } : {}),
    links: [{ label: 'GitHub', url: 'https://github.com/example' }, { label: 'LinkedIn', url: 'https://www.linkedin.com/in/example' }],
  }));
  writeFileSync(`${root}/data/skills.yaml`, stringify([{ group: 'Languages', items: ['Python', 'TypeScript'], best: ['Python'] }, { group: 'AI agents and automation', items: ['Microsoft Copilot Studio', 'Power Automate'] }, { group: 'Tools', items: ['Git'], best: ['Git'] }]));

  const picture = (width, height, colour) =>
    sharp({ create: { width, height, channels: 3, background: colour } })
      .withExif({ IFD0: { Make: SECRET }, IFD3: { GPSLatitudeRef: 'N', GPSLatitude: '10/1 46/1 0/1', GPSLongitudeRef: 'E', GPSLongitude: '106/1 39/1 0/1' } })
      .jpeg().toBuffer();
  const wide = await picture(1600, 900, '#3d7fb8');
  const square = await picture(1600, 1600, '#ffd84d');
  const tall = await picture(900, 1600, '#0b3b70'); // not square on purpose

  if (photo) writeFileSync(`${root}/data/me.jpg`, tall);

  const entry = (folder, id, settings, body, images) => {
    const dir = join(root, 'content', folder, id);
    mkdirSync(`${dir}/images`, { recursive: true });
    for (const [file, data] of Object.entries(images)) writeFileSync(`${dir}/images/${file}`, data);
    writeFileSync(`${dir}/index.mdx`, `---\n${stringify(settings)}---\n\n${body}\n`);
  };
  const date = (n) => `${2026 - Math.floor(n / 12)}-${String(12 - (n % 12)).padStart(2, '0')}-01`;

  const project = (n, extra = {}, id = `project-${n}`, file = 'cover.jpg') =>
    entry('projects', id, {
      title: `Project ${n}`, description: 'What it does, in one sentence.', date: date(n), category: ['software', 'ai-ml', 'research', 'game'][n % 4],
      role: 'Everything', tags: ['Python', 'React'], cover: { src: `./images/${file}`, alt: 'A blue picture' }, draft: false, featured: n < 4, ...extra,
    }, n % 2 ? 'Just a short story.\n\n## Only section\n\nThe end.'
      : `The start.\n\n## First part\n\n![A picture in the text](./images/${file} "A caption")\n\n## Second part\n\n\`\`\`python\nprint("a long line of code that keeps going and going and going so it has to scroll sideways")\n\`\`\``,
    { [file]: wide });

  // The special project is not the newest, so its place at the top is really tested.
  for (let n = 0; n < projects; n++) project(n, n === projects - 1 ? { special: true, links: { github: 'https://github.com/example/special' } } : { endDate: date(n) });

  const categories = ['career', 'learning', 'milestone', 'collecting'];
  for (let n = 0; n < moments; n++) {
    entry('journey', `moment-${n}`, {
      title: n === 1 ? 'A much longer title that has to fit on a small phone without breaking the card' : `Moment ${n}`,
      description: 'A small story.', date: date(n * 3), category: categories[n % 4], ...(n === 0 ? { place: 'Somewhere' } : {}),
      photos: [{ src: './images/a.jpg', alt: 'A yellow square' }, ...(n === 0 ? [{ src: './images/b.jpg', alt: 'A tall picture' }, { src: './images/a.jpg', alt: 'Another square' }] : [])],
      draft: false,
    }, 'The full story.', { 'a.jpg': square, 'b.jpg': tall });
  }

  for (let n = 0; n < posts; n++) {
    entry('writing', `post-${n}`, {
      title: `Post ${n}`, description: 'What the reader gets.', date: date(n), type: 'article', topics: ['AI'], draft: false,
      ...(n === 0 ? { cover: { src: './images/cover.jpg', alt: 'A cover' } } : {}),
    }, 'Hello.\n\n## A section\n\nGoodbye.', { 'cover.jpg': wide });
  }

  // Drafts must leave no trace in the built site.
  const hidden = { draft: true, title: '[Mock] DRAFTSECRET' };
  project(1, { ...hidden, featured: true }, 'draftsecret-project', 'draftsecret.jpg');
  entry('journey', 'draftsecret-moment', { title: 'DRAFTSECRET', description: 'x', date: '2026-01-01', category: 'career', photos: [{ src: './images/draftsecret.jpg', alt: 'x' }], draft: true }, 'DRAFTSECRET', { 'draftsecret.jpg': square });
  entry('writing', 'draftsecret-post', { title: 'DRAFTSECRET', description: 'x', date: '2026-01-01', type: 'article', topics: ['x'], draft: true }, 'DRAFTSECRET\n\n![x](./images/draftsecret.jpg)', { 'draftsecret.jpg': wide });

  return root;
}
