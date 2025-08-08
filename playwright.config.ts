import { PlaywrightTestConfig } from '@playwright/test';

const config: PlaywrightTestConfig = {
  use: {
    baseURL: 'http://localhost:3000',
    headless: true,
  },
  testDir: '__tests__/e2e',
  retries: 2,
};

export default config;