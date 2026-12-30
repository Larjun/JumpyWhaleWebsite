import { defineConfig, type Plugin } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import { pageMeta } from "./page-meta.ts";

/** Counts visits. Only in the build, so working on the site locally isn't counted. */
const cloudflareAnalytics: Plugin = {
  name: "cloudflare-analytics",
  apply: "build",
  transformIndexHtml: () => [
    {
      tag: "script",
      attrs: {
        type: "module",
        src: "https://static.cloudflareinsights.com/beacon.min.js",
        "data-cf-beacon": '{"token": "5d74108e22cd483288d48296c36707be"}',
      },
      injectTo: "body",
    },
  ],
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    cloudflareAnalytics,
    pageMeta(),
  ],
  base: "/",
});
