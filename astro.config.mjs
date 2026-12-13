import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://genghe02.github.io',
  output: 'static',
  build: {
    format: 'directory',
  },
});
