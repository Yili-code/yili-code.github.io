import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://yili-code.github.io',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => new URL(page).pathname !== '/' && !/\/(404|achievements|resume\/print)\/?$/.test(page),
    i18n: { defaultLocale: 'en', locales: { en: 'en', 'zh-tw': 'zh-TW' } },
  })],
  vite: { plugins: [tailwind()] },
});
