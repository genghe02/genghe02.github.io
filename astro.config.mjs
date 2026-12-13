import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hegeng.me',
  output: 'static',
  build: {
    format: 'directory',
  },
});
