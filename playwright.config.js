const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

use: {
  baseURL: 'http://localhost:3000', // غير الرقم ده للرقم اللي طالعلك في الترمنال
  trace: 'on-first-retry',
},

  projects: [
    {
      name: 'iPhone 14 Pro Mobile',
      use: { 
        ...devices['iPhone 14 Pro'],
        // محاكاة كثافة شاشة الآيفون لفحص جودة اللوجو والصور
        deviceScaleFactor: 3, 
      },
    },
  ],
});