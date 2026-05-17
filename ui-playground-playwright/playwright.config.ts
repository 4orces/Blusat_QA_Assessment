import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    baseURL: 'http://www.uitestingplayground.com',
    headless: process.env.HEADLESS !== 'false',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure'
  },
  reporter: [['html', { outputFolder: 'playwright-report' }]],
  timeout: 60000
});
