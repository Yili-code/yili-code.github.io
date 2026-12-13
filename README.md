# Yili’s portfolio

A bilingual static portfolio for AI products, software engineering, and project case studies. Production is hosted on [GitHub Pages](https://yili-code.github.io/).

## Develop

Use Node.js 24 and npm. Install Chromium through Playwright and install Noto Sans CJK on the host for Traditional Chinese résumé output.

```bash
npm ci
npx playwright install chromium
npm run dev
```

For a full release check, run these commands:

```bash
npm run validate
npm run check
npm run lint
npm run build
```

Serve `dist` with `python3 -m http.server 3000 --directory dist`. In a separate terminal, run `npm run resume` and `npm test`. The résumé command prints the same content used on the website. The CI workflow regenerates and tests both PDFs on every release. Production currently publishes the checked static output from the root of `main`. Use `npm run stage:pages` after generating and checking `dist`, and commit the staged site files with the source changes.

Use `CHROME_PATH` to choose an installed Chromium and `PREVIEW_URL` to test a different server. See [MAINTENANCE.md](MAINTENANCE.md) for updates, QA, and rollback.
