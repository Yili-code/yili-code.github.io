import { access, cp, rm, writeFile } from 'node:fs/promises';

const outputs = [
  '_astro','en','zh-tw','images','resume','resume.pdf','404.html','index.html',
  'favicon.svg','robots.txt','sitemap.xml','sitemap-index.xml','sitemap-0.xml','yili.vcf',
];
for (const path of outputs) await access('dist/'+path);
for (const path of outputs) {
  const options = { force: true, recursive: true };
  await rm(path, options);
  await cp('dist/'+path,path,options);
}
await writeFile('.nojekyll','\n');
console.log('Staged verified static output for the existing Pages branch source.');
