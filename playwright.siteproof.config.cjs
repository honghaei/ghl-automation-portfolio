const { defineConfig } = require('@playwright/test')
const path = require('node:path')
module.exports = defineConfig({
  testDir: 'tests',
  testMatch: 'siteproof.spec.cjs',
  workers: 1,
  retries: 0,
  timeout: 150000,
  expect: { timeout: 12000 },
  reporter: [
    ['list'],
    [
      'json',
      { outputFile: path.resolve('docs/siteproof/browser-results.json') },
    ],
  ],
  outputDir: '.local/siteproof-test-results',
  use: {
    headless: true,
    actionTimeout: 15000,
    viewport: { width: 1440, height: 1000 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: ['chromium', 'firefox', 'webkit'].map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
})
