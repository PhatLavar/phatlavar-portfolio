// Browser tests on the example site that build.test.mjs makes.
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const paths = ['', 'projects/', 'projects/project-0/', 'projects/project-3/', 'journey/', 'journey/moment-0/', 'journey/moment-1/', 'writing/', 'writing/post-0/', 'writing/post-1/', '404.html'];
const isPhone = (page: Page) => page.viewportSize()!.width < 760;

for (const theme of ['day', 'night'] as const) {
  for (const path of paths) {
    test(`${path || 'home'} in ${theme} is accessible and fits the screen`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('response', (response) => { if (response.status() >= 400 && !path.startsWith('404')) errors.push(`${response.status()} ${response.url()}`); });
      await page.emulateMedia({ colorScheme: theme === 'night' ? 'dark' : 'light', reducedMotion: 'reduce' });
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      await expect(page.locator('h1')).toHaveCount(1);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(violations.map((item) => `${item.id}: ${item.nodes[0].html} ${item.nodes[0].failureSummary}`)).toEqual([]);
      const wide = await page.evaluate(() => {
        window.scrollTo(500, 0);
        return window.scrollX || [...document.querySelectorAll('main *, header *, footer *')].filter((el) => !el.closest('.sky, pre, .menu') && el.getBoundingClientRect().right > innerWidth + 1).length;
      });
      expect(wide).toBe(0);
      expect(errors).toEqual([]);
    });
  }
}

test('Home shows who and how to explore without scrolling', async ({ page }) => {
  await page.goto('');
  for (const item of [page.locator('h1'), page.getByText('I test this site.'), page.getByText('Web · AI · Games'), page.getByRole('link', { name: 'See my projects' })]) {
    await expect(item).toBeInViewport({ ratio: 1 });
  }
});

test('the name on Home never breaks in the middle of a word', async ({ page }) => {
  for (const width of [320, 375, 760, 820, 1000, 1040, 1280, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('');
    const broken = await page.locator('h1').evaluate((title) => {
      const words = title.firstChild as Text;
      return [...words.data.matchAll(/\S+/g)].filter((word) => {
        const range = document.createRange();
        range.setStart(words, word.index);
        range.setEnd(words, word.index + word[0].length);
        return range.getClientRects().length > 1;
      }).map((word) => word[0]);
    });
    expect(broken, `${width}px`).toEqual([]);
  }
});

test('the tiles on Home lead to the newest project, post and moment', async ({ page }) => {
  await page.goto('');
  await expect(page.locator('.tile-name')).toHaveText(['About me', 'Latest project', 'Latest writing', 'Latest moment']);
  // Project 3 is special and listed first, but project 0 is newer.
  for (const [name, title, address] of [['Latest project', 'Project 0', 'projects/project-0'], ['Latest writing', 'Post 0', 'writing/post-0'], ['Latest moment', 'Moment 0', 'journey/moment-0']]) {
    const tile = page.locator('a.tile', { hasText: name });
    await expect(tile.locator('strong')).toHaveText(title);
    await expect(tile).toHaveAttribute('href', `/phatlavar-portfolio/${address}/`);
  }
});

test('boxes have square corners, and pictures in neighbouring tiles line up', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }); // measure where the tiles end up, not while they slide in
  for (const path of ['', 'projects/', 'journey/', 'journey/moment-0/', 'writing/post-0/']) {
    await page.goto(path);
    const round = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((el) => getComputedStyle(el).borderRadius !== '0px').map((el) => el.className));
    expect(round, path || 'home').toEqual([]);
  }
  if (isPhone(page)) return;
  await page.goto('');
  await page.locator('.tile strong').last().evaluate((title) => { title.textContent = 'A longer title that needs two lines here'; });
  const ends = await page.locator('.tile-picture').evaluateAll((pictures) => pictures.slice(-2).map((picture) => Math.round(picture.getBoundingClientRect().bottom)));
  expect(ends[0]).toBe(ends[1]);
});

test('the resume and contact links on the photo appear with a mouse, the keyboard or touch', async ({ page }) => {
  await page.goto('');
  const links = page.locator('.tile-links');
  await expect(links.getByRole('link')).toHaveText(['Resume', 'GitHub', 'LinkedIn']);
  await expect(page.getByAltText('Test Person smiling')).toBeVisible();
  const shown = () => links.evaluate((bar) => bar.getBoundingClientRect().bottom <= bar.parentElement!.getBoundingClientRect().bottom + 1);
  if (await page.evaluate(() => matchMedia('(hover: hover)').matches)) {
    expect(await shown()).toBe(false);
    await page.locator('.me').hover();
    await expect.poll(shown).toBe(true);
    await page.mouse.move(0, 0);
    await expect.poll(shown).toBe(false);
    await links.getByRole('link').first().focus();
  }
  await expect.poll(shown).toBe(true);
});

test('day turns to night smoothly: the sky, page and moon move together', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  await page.waitForTimeout(2200);
  const result = await page.evaluate(() => new Promise<{ skies: number; hidden: number }>((resolve) => {
    const skies = new Set<string>();
    const start = performance.now();
    const light = (colour: string) => {
      const [red, green, blue] = colour.match(/[\d.]+/g)!.map(Number).map((part) => (part / 255) ** 2.2);
      return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    };
    let hidden = 0; // how long the words are hard to see, in milliseconds
    let last = start;
    document.querySelector<HTMLElement>('.theme')!.click();
    const tick = (now: number) => {
      const page = light(getComputedStyle(document.body).backgroundColor);
      const words = light(getComputedStyle(document.querySelector('h1')!).color);
      if ((Math.max(page, words) + 0.05) / (Math.min(page, words) + 0.05) < 2) hidden += now - last;
      last = now;
      skies.add(getComputedStyle(document.querySelector('.hero')!).backgroundImage);
      if (now - start < 900) requestAnimationFrame(tick);
      else resolve({ skies: skies.size, hidden });
    };
    requestAnimationFrame(tick);
  }));
  expect(result.skies).toBeGreaterThan(15);
  expect(result.hidden).toBeLessThan(150);
});

test('night mode is remembered on the next page', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  await page.getByRole('button', { name: 'Switch to night' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  await expect(page.locator('.theme')).not.toBeFocused(); // no ring left after a click
  await page.goto('journey/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'night');
  await expect(page.getByRole('button', { name: 'Switch to day' })).toBeVisible();
});

test('the menu reaches every section and shows the current one', async ({ page }) => {
  await page.goto('projects/project-0/');
  if (isPhone(page)) {
    await page.locator('.menu summary').click();
    await page.keyboard.press('Escape');
    await expect(page.locator('.menu nav')).toBeHidden();
    await page.locator('.menu summary').click();
  }
  const menu = page.getByRole('navigation', { name: 'Main' });
  await expect(menu.getByRole('link')).toHaveText(['Projects', 'Journey', 'Writing', 'Resume']);
  await expect(menu.locator('[aria-current]')).toHaveText('Projects');
  await menu.getByRole('link', { name: 'Journey' }).click();
  await expect(page.locator('h1')).toHaveText('Journey');
});

test('projects: special first, then newest to oldest', async ({ page }) => {
  await page.goto('projects/');
  await expect(page.locator('main h2')).toHaveText(['Project 3', 'Project 0', 'Project 1', 'Project 2']);
  await page.goto('projects/project-3/');
  await expect(page.locator('main .row a')).toHaveText(['View the code']);
  await page.goto('projects/project-0/');
  await expect(page.locator('main .row a')).toHaveCount(0);
  await expect(page.locator('.prose h2')).toHaveText(['First part', 'Second part']);
  await expect(page.locator('.caption')).toHaveText('A caption');
});

test('journey filters show only matching moments, and All brings them back', async ({ page }) => {
  await page.goto('journey/');
  const shown = page.locator('.moment-card:visible');
  await expect(shown).toHaveCount(6);
  for (const [name, count] of [['Career', 2], ['Learning', 2], ['Milestone', 1], ['Collecting', 1]] as const) {
    await page.getByRole('button', { name }).click();
    await expect(shown).toHaveCount(count);
    for (const label of await page.locator('.moment-card:visible small').allTextContents()) expect(label).toBe(name);
  }
  await expect(page.locator('.year:visible')).toHaveCount(1);
  await page.getByRole('button', { name: 'All' }).click();
  await expect(shown).toHaveCount(6);
});

test('a moment shows every photo, square and not stretched', async ({ page }) => {
  await page.goto('journey/moment-0/');
  const photos = page.locator('.pile img, .more-photos img');
  await expect(photos).toHaveCount(3);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const [ratio, natural] = await photo.evaluate((img: HTMLImageElement) => [img.offsetWidth / img.offsetHeight, img.naturalWidth / img.naturalHeight]);
    expect(ratio).toBeCloseTo(1, 1);
    expect(natural).toBeCloseTo(1, 1);
  }
});

test('words at the top of a page stay clear of the sun, moon and hills', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  const { width, height } = page.viewportSize()!;
  const widths = { 375: [375, 480, 700], 820: [820, 880, 1000], 1280: [1040, 1100, 1280, 1920] }[width]!;
  for (const path of ['', 'projects/', 'projects/project-0/', 'journey/', 'journey/moment-1/', 'writing/post-0/']) for (const size of widths) {
    await page.setViewportSize({ width: size, height });
    await page.goto(path);
    const touching = await page.evaluate(() => {
      const hero = document.querySelector('.hero')!;
      const title = hero.querySelector('h1')!;
      if (hero.querySelector('.long, .moment')) title.append(' with quite a few more words to make it long');
      const moon = hero.querySelector('.moon')!.getBoundingClientRect();
      const hills = [...hero.querySelectorAll<SVGPathElement>('.hill, .flag')];
      const onHill = (line: DOMRect) => hills.some((hill) => {
        const toHill = hill.getScreenCTM()!.inverse();
        for (let x = line.left; x <= line.right; x += 8) if (hill.isPointInFill(new DOMPoint(x, line.bottom).matrixTransform(toHill))) return true;
        return false;
      });
      return [...hero.querySelectorAll('h1, p, strong, a')].filter((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return [...range.getClientRects()].some((line) => onHill(line) || (line.right > moon.left && line.left < moon.right && line.bottom > moon.top && line.top < moon.bottom));
      }).map((element) => element.textContent);
    });
    expect(touching, `${path || 'home'} at ${size}px`).toEqual([]);
  }
});

test('the first Tab press offers to skip the menu', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('nothing moves with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['', 'journey/', 'journey/moment-0/']) {
    await page.goto(path);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  }
  await page.locator('.theme').click(); // day and night change at once too
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('an unknown address leads back Home', async ({ page }) => {
  const response = await page.goto('nothing-here/');
  expect(response!.status()).toBe(404);
  await page.getByRole('link', { name: 'Back to Home' }).click();
  await expect(page.locator('h1')).toHaveText('Test Person');
});

test('content is readable without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('journey/');
  await expect(page.locator('.moment-card')).toHaveCount(6);
  await expect(page.locator('.filters')).toBeHidden();
  await context.close();
});

test('the page appears quickly and does not jump', async ({ page }) => {
  for (const path of ['', 'projects/', 'journey/', 'projects/project-3/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const { paint, shift } = await page.evaluate(() => new Promise<{ paint: number; shift: number }>((resolve) => {
      let paint = 0, shift = 0;
      new PerformanceObserver((list) => { for (const entry of list.getEntries()) paint = entry.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => { for (const entry of list.getEntries() as any[]) if (!entry.hadRecentInput) shift += entry.value; }).observe({ type: 'layout-shift', buffered: true });
      setTimeout(() => resolve({ paint, shift }), 800);
    }));
    expect(shift, `${path} layout shift`).toBeLessThan(0.1);
    expect(paint, `${path} main content`).toBeLessThan(2500);
  }
});
