import type { Plugin } from "vite";
import { PAGES, SITE_URL, pageFor, type PageMeta } from "./src/data/pages.ts";

const PLACEHOLDER = "<!-- page-meta -->";

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function metaTags(page: PageMeta) {
  const url = SITE_URL + page.path;
  const properties = {
    "og:type": "website",
    "og:site_name": "Jumpy Whale",
    "og:url": url,
    "og:title": page.title,
    "og:description": page.description,
    "og:image": SITE_URL + page.image,
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:alt": page.imageAlt,
  };
  return [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...Object.entries(properties).map(
      ([name, value]) =>
        `<meta property="${name}" content="${escape(value)}" />`,
    ),
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
}

/**
 * Fills in the page details in index.html, and writes one HTML file per page
 * so /projects and /about are real pages instead of 404s on GitHub Pages.
 * 404.html is a copy of the home page; the router sends unknown paths home.
 */
export function pageMeta(): Plugin {
  return {
    name: "page-meta",
    enforce: "post",
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      const { pathname } = new URL(ctx.originalUrl ?? "/", SITE_URL);
      return html.replace(PLACEHOLDER, () => metaTags(pageFor(pathname)));
    },
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (
        index?.type !== "asset" ||
        !String(index.source).includes(PLACEHOLDER)
      )
        this.error(`index.html must contain ${PLACEHOLDER}`);

      const template = String(index.source);
      const render = (page: PageMeta) =>
        template.replace(PLACEHOLDER, () => metaTags(page));

      for (const page of PAGES) {
        if (page.file === "index.html") index.source = render(page);
        else
          this.emitFile({
            type: "asset",
            fileName: page.file,
            source: render(page),
          });
      }
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: render(PAGES[0]),
      });
    },
  };
}
