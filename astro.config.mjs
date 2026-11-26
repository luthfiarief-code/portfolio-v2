// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luthfiarief-code.github.io',
  base: '/portfolio-v2',
  output: 'static',
  trailingSlash: 'ignore',
  prefetch: true,
});
