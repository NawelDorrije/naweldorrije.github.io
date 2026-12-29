/* global document */
// Renders the public documents from their HTML sources with a local Chromium:
//   scripts/documents/cv-public.html → public/cv/Nawel-Dorrije-CV.pdf
//   scripts/documents/og-image.html  → public/og-image.png (1200×630)
// Browser: $CHROME_PATH, else the Playwright Chromium, else Edge / Chrome.
// Usage: npm run render            (both)   ·   npm run render -- cv | og
import { chromium } from 'playwright-core';
import { existsSync, readdirSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = (f) => pathToFileURL(join(root, 'scripts', 'documents', f)).href;

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const pw = join(process.env.LOCALAPPDATA ?? join(homedir(), '.cache'), 'ms-playwright');
  if (existsSync(pw)) {
    for (const d of readdirSync(pw).filter((n) => n.startsWith('chromium-')).sort().reverse()) {
      for (const exe of ['chrome-win64/chrome.exe', 'chrome-win/chrome.exe', 'chrome-linux/chrome', 'chrome-linux64/chrome']) {
        if (existsSync(join(pw, d, exe))) return join(pw, d, exe);
      }
    }
  }
  return [
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ].find(existsSync);
}

const executablePath = findBrowser();
if (!executablePath) throw new Error('No Chromium-based browser found — set CHROME_PATH.');

const only = process.argv[2];
const browser = await chromium.launch({ executablePath });
try {
  if (!only || only === 'cv') {
    const page = await browser.newPage();
    await page.goto(src('cv-public.html'), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    mkdirSync(join(root, 'public', 'cv'), { recursive: true });
    const out = join(root, 'public', 'cv', 'Nawel-Dorrije-CV.pdf');
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    const pages = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight / (297 * 96 / 25.4)));
    console.log(`✔ CV → ${out} (~${pages} page${pages > 1 ? 's' : ''})`);
  }
  if (!only || only === 'og') {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.goto(src('og-image.html'), { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const out = join(root, 'public', 'og-image.png');
    await page.screenshot({ path: out, type: 'png' });
    console.log(`✔ OG image → ${out}`);
  }
} finally {
  await browser.close();
}
