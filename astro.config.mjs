// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.heliasrobotics.org',
  // Pages are served at /about, not /about/, matching the old Wix addresses.
  trailingSlash: 'never',
  build: { format: 'file' },
});
