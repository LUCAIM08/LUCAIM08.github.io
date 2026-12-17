// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://itslucaa.is-a.dev',
  output: 'static',
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
