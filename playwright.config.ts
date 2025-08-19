import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  use: {
    baseURL: 'http://localhost:3000',
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10000,
    navigationTimeout: 30000,
  },
  testDir: '__tests__/e2e',
  retries: 2,
  reporter: [['html', { outputFolder: 'test-results', open: 'never' }]],
};

export default config;