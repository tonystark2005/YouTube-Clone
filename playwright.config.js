const { defineConfig, devices } = require("@playwright/test");
const baseURL = "http://127.0.0.1:3000/YouTube-Clone/";

module.exports = defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "html",
  use: {
    baseURL,
    headless: false,
    trace: "on-first-retry",
  },
  webServer: {
    command: "BROWSER=none npm start",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
