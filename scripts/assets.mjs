import { mkdir, writeFile } from 'node:fs/promises';
import QRCode from 'qrcode';
import { profile } from '../src/data.ts';
const site = new URL(process.env.SITE_URL || 'https://yili-code.github.io');
await mkdir('public/images', { recursive: true });
for (const lang of ['en', 'zh-tw']) {
  const url = new URL('/'+lang+'/connect/', site);
  await QRCode.toFile('public/images/qr-'+lang+'.png', url.href, { errorCorrectionLevel: 'M', width: 400, margin: 4 });
}
await writeFile('public/robots.txt', 'User-agent: *\nAllow: /\nSitemap: '+new URL('/sitemap.xml',site).href+'\n');
await writeFile('public/yili.vcf', [
  'BEGIN:VCARD', 'VERSION:3.0', 'N:'+profile.name+';;;;',
  'FN:'+profile.name, 'TITLE:AI Product Builder',
  'EMAIL;TYPE=INTERNET:'+profile.email, 'URL:'+site.href, 'END:VCARD', '',
].join('\r\n'));
