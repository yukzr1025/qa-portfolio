import type { Page } from '@playwright/test';
import path from 'node:path';
import zlib from 'node:zlib';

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

/** ログイン画面からログインし、マイページが開くまで待つ */
export async function login(page: Page, email: string, password: string): Promise<void> {
  await page.goto('login.html');
  await page.locator('#email').fill(email);
  await page.locator('#password').fill(password);
  await page.locator('#login-button').click();
  await page.waitForURL('**/mypage.html');
}

/** 単色の小さな PNG 画像を作る（アイコン設定用。ファイルを用意しなくて済むように） */
export function solidPng(width: number, height: number, [r, g, b]: [number, number, number]): Buffer {
  const row = Buffer.concat([Buffer.from([0]), Buffer.alloc(width * 3, Buffer.from([r, g, b]))]);
  const raw = Buffer.concat(Array.from({ length: height }, () => row));
  const chunk = (type: string, data: Buffer) => {
    const body = Buffer.concat([Buffer.from(type), data]);
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body));
    return Buffer.concat([len, body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/** PNG のチェックサム（CRC-32）。古い Node.js でも動くように自前で計算する */
function crc32(data: Buffer): number {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let k = 0; k < 8; k++) crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
