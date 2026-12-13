# Portfolio maintenance

## Update the content

Use `src/data.ts` for public profile facts, project case studies, achievements, source links, and résumé content. Each bilingual field stores English followed by Traditional Chinese. Update both translations in one change. For local page copy, edit the affected template under `src/pages`.

Verify the status of each project and competition against the original source. Distinguish individual contributions from team results, and treat an open pull request as a submission. Publish only approved public facts. Keep private evidence, personal records, credentials, and raw correspondence outside the repository.

Place approved public screenshots in `public/images`. Check readability, accidental account details, and bilingual alt text. The blue WelfareBridge hero is a conceptual workflow illustration. Run `node scripts/share.mjs` after editing the social preview artwork.

## Generate and verify a release

Use the README commands and verify the English and Traditional Chinese PDFs visually and by extracting their text. Check keyboard navigation, clipboard sharing, localized route alternates, QR destinations, and the project and achievement listings. Use `SCREENSHOTS=1 npm test` to capture browser screenshots in the ignored `qa` directory.

The GitHub Actions workflow runs checks on pull requests. The existing Pages source publishes static files from the root of `main`. Run `npm run stage:pages` after the build, résumé generation, and tests. Commit the resulting static files together with their source and wait for the pull request checks before merging. Root paths such as `en/`, `zh-tw/`, `images/`, and `resume/` are generated output. Make edits under `src/`, `public/`, or `scripts/`. If a repository administrator changes Pages to the GitHub Actions source, set the repository Actions variable `PAGES_BUILD_SOURCE` to `workflow` and run the workflow to deploy `dist` directly. After deployment, verify the public URL in an unauthenticated browser and run `PREVIEW_URL=https://yili-code.github.io npm test`.

For performance measurement, use the installed Lighthouse CLI with Chromium. Audit English and Traditional Chinese pages on mobile and desktop, and record the browser and throttling preset with the scores.

## Hosting and rollback

The site uses public-repository GitHub Pages and standard public-repository GitHub-hosted Actions runners. It has no backend, paid API, custom domain, or analytics dependency. Check [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) and [Actions billing](https://docs.github.com/en/billing/concepts/product-billing/github-actions) if platform terms change.

Revert a regression on `main` with a new commit and verify the following Pages build. The preceding site is on `backup/pre-portfolio-v1`. To restore it, restore that tree through a new commit and use the Pages branch source at the root of `main`. This preserves Git history.

For a free static-host migration, set `SITE_URL` to the new HTTPS origin before building and generating the PDFs. The build updates canonical links, SEO, robots, vCard, and QR codes. Run the public smoke test against the new origin before distributing links.
