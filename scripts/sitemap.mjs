import { copyFile } from 'node:fs/promises';
await copyFile('dist/sitemap-index.xml','dist/sitemap.xml');
