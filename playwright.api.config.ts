import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './api-tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : 4,
  outputDir: './test-results/api',
  reporter: [
    ['dot'],
    ['html', { outputFolder: './playwright-report/api', open: 'never' }],
  ],
  use: {
    baseURL: 'https://jsonplaceholder.typicode.com',
  },
});
