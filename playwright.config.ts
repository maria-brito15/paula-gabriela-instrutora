import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  use: { baseURL: 'http://localhost:4321' },
  webServer: {
    command: 'npm run build && node tests/serve.mjs',
    env: { SITE_URL: 'https://paulagabrielainstrutora.netlify.app' },
    url: 'http://localhost:4321',
    reuseExistingServer: true,
    timeout: 180_000,
  },
});
