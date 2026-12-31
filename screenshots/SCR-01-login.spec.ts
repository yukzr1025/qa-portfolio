import { test, expect } from '@playwright/test';
import { capture, captureWithMarks, PC, SP, type Mark } from './helpers';

/**
 * SCR-01 ログイン画面のスクリーンショット
 * 画面仕様書：docs/screens/SCR-01-login.md
 */
const SCREEN = 'SCR-01-login';
const errorMessage = (id: 'email' | 'password') => `#${id}-message`;

/** 画面の構成の記号。画面仕様書「2. 画面イメージ」の対応表と合わせる */
const MARKS: Mark[] = [
  { label: 'A', selector: 'nav a[href="./index.html"]' },
  { label: 'B', selector: 'nav a[href="./plans.html"]' },
  { label: 'C', selector: 'nav a[href="./signup.html"]' },
  { label: 'D', selector: 'nav a[href="./login.html"]' },
  { label: 'E', selector: '#email' },
  { label: 'F', selector: '#password' },
  { label: 'G', selector: '#login-button' },
  { label: 'H', selector: 'footer a' },
];

test.describe('PC', () => {
  test.use({ viewport: PC });

  test.beforeEach(async ({ page }) => {
    await page.goto('login.html');
    await expect(page.getByRole('heading', { name: 'ログイン' })).toBeVisible();
  });

  test('00 画面の構成（記号つき）', async ({ page }) => {
    await captureWithMarks(page, SCREEN, '00-layout', MARKS);
  });

  test('01 初期表示（A-20）', async ({ page }) => {
    await capture(page, SCREEN, '01-initial');
  });

  test('02 未入力（V-01、V-02）', async ({ page }) => {
    await page.locator('#login-button').click();
    await expect(page.locator(errorMessage('email'))).toHaveText('このフィールドを入力してください。');
    await capture(page, SCREEN, '02-error-required');
  });

  test('03 メールアドレスの形式違い（V-03）', async ({ page }) => {
    await page.locator('#email').fill('ichiro');
    await page.locator('#password').fill('password');
    await page.locator('#login-button').click();
    await expect(page.locator(errorMessage('email'))).toHaveText('メールアドレスを入力してください。');
    await capture(page, SCREEN, '03-error-email-format');
  });

  test('04・05 登録と不一致（V-04）と、入力を直したあとの表示（SUS-002）', async ({ page }) => {
    await page.locator('#email').fill('ichiro@example.com');
    await page.locator('#password').fill('wrong');
    await page.locator('#login-button').click();
    await expect(page.locator(errorMessage('password'))).toHaveText('メールアドレスまたはパスワードが違います。');
    await capture(page, SCREEN, '04-error-mismatch');

    // 正しいパスワードに直す（送信はしない）
    await page.locator('#password').fill('password');
    await page.locator('#password').blur();
    await capture(page, SCREEN, '05-error-remains-after-fix');
  });

  test('07 未入力エラーのあと形式違いの値を入れたときの表示（SUS-008）', async ({ page }) => {
    await page.locator('#login-button').click();
    await expect(page.locator(errorMessage('email'))).toHaveText('このフィールドを入力してください。');
    await page.locator('#email').fill('ichiro');
    await page.locator('#email').blur();
    await capture(page, SCREEN, '07-error-message-stale');
  });
});

test.describe('スマートフォン', () => {
  test.use({ viewport: SP });

  test('06 初期表示', async ({ page }) => {
    await page.goto('login.html');
    await expect(page.getByRole('heading', { name: 'ログイン' })).toBeVisible();
    await capture(page, SCREEN, '06-initial-sp');
  });
});
