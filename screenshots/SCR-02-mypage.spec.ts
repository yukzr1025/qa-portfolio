import { test, expect, type Page } from '@playwright/test';
import { capture, captureWithMarks, login, solidPng, PC, SP, type Mark } from './helpers';

/**
 * SCR-02 マイページのスクリーンショット
 * 画面仕様書：docs/screens/SCR-02-mypage.md
 */
const SCREEN = 'SCR-02-mypage';

/** 画面の構成の記号。画面仕様書「2. 画面イメージ」の対応表と合わせる */
const MARKS: Mark[] = [
  { label: 'A', selector: 'nav a[href="./index.html"]' },
  { label: 'B', selector: 'nav a[href="./plans.html"]' },
  { label: 'C', selector: 'nav a[href="./mypage.html"]' },
  { label: 'D', selector: '#logout-form button' },
  { label: 'E', selector: 'h2' },
  { label: 'F', selector: '#email' },
  { label: 'G', selector: '#username' },
  { label: 'H', selector: '#rank' },
  { label: 'I', selector: '#address' },
  { label: 'J', selector: '#tel' },
  { label: 'K', selector: '#gender' },
  { label: 'L', selector: '#birthday' },
  { label: 'M', selector: '#notification' },
  { label: 'N', selector: '#icon-link' },
  { label: 'O', selector: '#delete-form button' },
  { label: 'P', selector: 'footer a' },
];

/** 会員登録画面から、必須の項目と任意の項目をすべて入力して登録する（登録後はマイページが開く） */
async function signup(page: Page): Promise<void> {
  await page.goto('signup.html');
  await page.locator('#email').fill('new-member@example.com');
  await page.locator('#password').fill('password1');
  await page.locator('#password-confirmation').fill('password1');
  await page.locator('#username').fill('会員 花子');
  await page.locator('#rank-premium').check();
  await page.locator('#address').fill('北海道札幌市');
  await page.locator('#tel').fill('09012345678');
  await page.locator('#gender').selectOption('2');
  await page.locator('#birthday').fill('1990-01-15');
  await page.locator('#notification').check();
  await page.locator('#signup-form button[type=submit]').click();
  await page.waitForURL('**/mypage.html');
}

test.describe('PC', () => {
  test.use({ viewport: PC });

  test('01 あらかじめ用意された会員（A-01、A-05）', async ({ page }) => {
    await login(page, 'ichiro@example.com', 'password');
    await expect(page.locator('#username')).toHaveText('山田一郎');
    await capture(page, SCREEN, '01-preset-member');
  });

  test('02 会員登録した会員（アイコン設定済み）（A-01、A-04、A-06）', async ({ page }) => {
    await signup(page);
    await page.locator('#icon-link').click();
    await page.waitForURL('**/icon.html');
    await page.locator('#icon').setInputFiles({ name: 'icon.png', mimeType: 'image/png', buffer: solidPng(40, 40, [70, 130, 180]) });
    await page.locator('#icon-form button[type=submit]').click();
    await page.waitForURL('**/mypage.html');
    await expect(page.locator('#icon-holder img')).toBeVisible();
    await capture(page, SCREEN, '02-registered-member');
    await captureWithMarks(page, SCREEN, '00-layout', MARKS);
  });

  test('03 存在しない会員の Cookie で開く（A-09、SUS-006）', async ({ page, context, baseURL }) => {
    await context.addCookies([{ name: 'session', value: 'ghost@example.com', url: baseURL! }]);
    await page.goto('mypage.html');
    await expect(page.getByRole('heading', { name: 'マイページ' })).toBeVisible();
    await capture(page, SCREEN, '03-unknown-member');
  });
});

test.describe('スマートフォン', () => {
  test.use({ viewport: SP });

  test('04 あらかじめ用意された会員', async ({ page }) => {
    await login(page, 'ichiro@example.com', 'password');
    await expect(page.locator('#username')).toHaveText('山田一郎');
    await capture(page, SCREEN, '04-preset-member-sp');
  });
});
