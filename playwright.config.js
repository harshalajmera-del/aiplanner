const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  use: {
    baseURL: 'http://127.0.0.1:8000',
    screenshot: 'only-on-failure'
  },
  webServer: {
    command: 'python3 -m http.server 8000',
    url: 'http://127.0.0.1:8000/enhanced-travel-assistant.html',
    reuseExistingServer: !process.env.CI,
    timeout: 10_000
  }
});
