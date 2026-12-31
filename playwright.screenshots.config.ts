import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

/**
 * 画面仕様書に貼るスクリーンショットを撮るための設定
 * 実行：npm run screenshots
 * 画像は docs/screens/images/ に保存される（すでにある画像は上書きする）
 */
export default defineConfig({
  ...baseConfig,
  testDir: './screenshots',
  outputDir: './test-results/screenshots',
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: 'list',
  use: {
    ...baseConfig.use,
    // 仕様書で縮小して表示するため、2倍の解像度で撮る
    deviceScaleFactor: 2,
  },
  projects: [{ name: 'screenshots' }],
});
