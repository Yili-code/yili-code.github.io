import { mkdir, copyFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage();
  await mkdir('dist/resume', { recursive: true });
  for (const lang of ['en', 'zh-tw']) {
    const response = await page.goto(new URL('/'+lang+'/resume/print/',base).href);
    if (!response?.ok()) throw new Error('Résumé print route failed for '+lang);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.pdf({ path: 'dist/resume/yili-'+lang+'.pdf', preferCSSPageSize: true, tagged: true, printBackground: true });
  }
  await copyFile('dist/resume/yili-en.pdf','dist/resume.pdf');
} finally {
  await browser.close();
}
