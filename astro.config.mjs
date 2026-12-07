import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://www.saadiconstructiongroup.com',
  integrations: [
    react(),
    tailwind(),
  ],
  // One URL per page, no trailing slash: vercel.json trailingSlash:false
  // 308-redirects /path/ -> /path at the edge.
  trailingSlash: 'ignore',
  output: 'server',
  adapter: vercel(),
});
