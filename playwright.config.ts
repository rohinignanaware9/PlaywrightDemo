import { defineConfig, devices } from '@playwright/test';
import { environment } from './config/environment';

// Choose environment: set ENV (or PW_ENV) to one of: qa, staging, production, local
const ENV_NAME = process.env.ENV || process.env.PW_ENV || 'local';
let selectedBaseURL = 'http://localhost:3000';
let webServerConfig: any = undefined;

if (ENV_NAME === 'local' || ENV_NAME === 'dev') {
  selectedBaseURL = 'http://localhost:3000';
  webServerConfig = {
    command: 'node ./scripts/test-server.js',
    url: selectedBaseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  };
} else if ((environment as any)[ENV_NAME]) {
  selectedBaseURL = (environment as any)[ENV_NAME].baseURL;
}

export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  expect: { timeout: 5000 },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  use: {
    baseURL: selectedBaseURL,
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },
  ...(webServerConfig ? { webServer: webServerConfig } : {}),
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['html'], ['list']],

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});
