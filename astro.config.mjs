// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://munawarkp.github.io/garshat-website', integrations: [sitemap()] });
