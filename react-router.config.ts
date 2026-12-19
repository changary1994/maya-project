import type { Config } from "@react-router/dev/config";

export default {
  // GitHub Pages only serves static files, so there's no server rendering.
  // Instead every page is rendered to its own HTML file at build time.
  ssr: false,
  prerender: true,
} satisfies Config;
