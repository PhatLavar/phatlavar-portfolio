import { defineConfig } from '@playwright/test';

// Uses a browser that is already installed: Edge on Windows, Chrome on GitHub.
const channel = process.platform === 'win32' ? 'msedge' : 'chrome';

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  workers: 4,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4329/phatlavar-portfolio/', channel },
  projects: [
    { name: 'phone', use: { viewport: { width: 375, height: 812 }, hasTouch: true } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 } } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: 'node node_modules/astro/bin/astro.mjs preview --port 4329',
    env: { SITE_ROOT: 'tests/.sites/full', SITE_OUT: 'tests/.sites/full-dist' },
    url: 'http://localhost:4329/phatlavar-portfolio/',
  },
});
