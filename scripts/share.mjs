import { chromium } from 'playwright';
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH, args: ['--no-sandbox'] });
try {
  const page = await browser.newPage({viewport:{width:1200,height:630}});
  await page.setContent(`<html lang="en"><title>Yili</title><style>
  *{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 25% 30%,#4369ff,#193cdb 75%);color:white;font-family:Arial,sans-serif}
  main{height:630px;padding:84px;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(90deg,#ffffff21 1px,transparent 1px),linear-gradient(#ffffff21 1px,transparent 1px);background-size:40px 40px}
  h1{font-size:186px;line-height:.9;letter-spacing:-10px;margin:0 0 24px}span{color:#c5d1ff}p{font-size:42px;font-weight:bold;letter-spacing:-1.3px;margin:0 0 15px}small{font-size:23px;color:#f0f3ff}
  </style><main><h1>Yili<span>.</span></h1><p>AI Product Builder</p><small>Computer Science Student · Portfolio</small></main></html>`);
  await page.screenshot({ path:'public/images/share.png' });
} finally {
  await browser.close();
}
