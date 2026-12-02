// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE_URL is the single source of truth for canonical URLs, sitemap and OG tags.
// Swap this when the production domain is confirmed.
const SITE_URL = 'https://talonsec.xyz';

export default defineConfig({
  site: SITE_URL,
  integrations: [
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en', vi: 'vi' },
      },
    }),
  ],
  i18n: {
    locales: ['en', 'vi'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  // Test hosts for the dev server (production is served by Caddy/Pages).
  server: {
    allowedHosts: ['talonsec.test'],
  },
  vite: {
    plugins: [tailwindcss()],
    // Preview server host allowlist (Astro routes this to Vite's preview config).
    preview: {
      allowedHosts: ['talonsec.test'],
    },
  },
  markdown: {
    shikiConfig: {
      // Dark, low-chroma theme that sits well inside the editorial palette.
      theme: 'vesper',
      // Keep horizontal scroll on wide lines instead of wrapping.
      wrap: false,
    },
  },
});
