import { defineConfig } from 'astro/config';

// Local preview uses '/'. For GitHub Pages set BASE_PATH, e.g. BASE_PATH=/PSA/AI-Cookbook-v2/
// Assets go to site-assets/ (not _astro/) because GitHub Pages' Jekyll step skips folders starting with _.
export default defineConfig({
  site: 'https://docusign.github.io',
  base: process.env.BASE_PATH || '/',
  output: 'static',
  trailingSlash: 'always',
  build: { assets: 'site-assets' },
});
