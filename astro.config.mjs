// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

import reactI18next from 'astro-react-i18next';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), reactI18next(
    {
      defaultLocale: "es",
      locales: ["es", "en"],
    }
  )],

  vite: {
    plugins: [tailwindcss()]
  }
});