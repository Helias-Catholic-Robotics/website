// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.heliasrobotics.org',

  // Pages are served at /about, not /about/, matching the old Wix addresses.
  trailingSlash: 'never',

  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404') })],
});