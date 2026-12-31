import type { Page } from '@playwright/test';
import path from 'node:path';

/** 画面仕様書の画像フォルダ（docs/screens/images/{画面ID}-{英語名}/） */
export function imageDir(screen: string): string {
  return path.join(__dirname, '..', 'docs', 'screens', 'images', screen);
}

/** ページ全体を撮る。マウスを左上に逃がして、ホバーの表示が写らないようにする */
export async function capture(page: Page, screen: string, name: string): Promise<void> {
  await page.mouse.move(0, 0);
  await page.screenshot({ path: path.join(imageDir(screen), `${name}.png`), fullPage: true });
}

export const PC = { width: 1280, height: 800 };
export const SP = { width: 375, height: 740 };
