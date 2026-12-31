import { defineConfig, devices } from '@playwright/test';

/**
 * テスト対象のURL。末尾は必ず「/」で終える（テスト内では 'login.html' のように相対パスで書く）
 * - 指定しないとき：本番の HOTEL PLANISPHERE
 * - ローカルで動かすとき：BASE_URL=http://localhost:8080/ja/
 */
const baseURL = process.env.BASE_URL ?? 'https://hotel-example-site.takeyaqa.dev/ja/';

/**
 * HOTEL_SITE_DIR に hotel-example-site を clone したフォルダを指定すると、
 * テストの前にそのフォルダでサイトを起動し、終わったら止める（オフラインでも動かせる）
 */
const siteDir = process.env.HOTEL_SITE_DIR;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: siteDir ? 'http://localhost:8080/ja/' : baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: siteDir
    ? {
        command: `node scripts/server.js`,
        cwd: siteDir,
        url: 'http://localhost:8080/ja/',
        reuseExistingServer: !process.env.CI,
      }
    : undefined,
});
