import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import compress from 'astro-compress';
import paraglide from '@inlang/paraglide-astro';
import alpinejs from "@astrojs/alpinejs";

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind(),
    compress(),
    alpinejs(),
    paraglide({
      project: "./project.inlang",
      outdir: "./src/paraglide",
    }),
  ],
  i18n: {
    defaultLocale: "en",
    locales: ["es", "de", "en", "fr", "it"],
    routing: {
      prefixDefaultLocale: false,
    },
    fallbackLocale: "en"
  }
});
