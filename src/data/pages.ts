/**
 * Title, description and share image for each page. The browser uses the title
 * when you move between pages, and the build (see vite.config.ts) writes all
 * three into a real HTML file per page for search engines and link previews.
 */
export type PageMeta = {
  path: string;
  /** File the build writes. GitHub Pages serves about.html at /about. */
  file: string;
  title: string;
  description: string;
  /** 1200x630, in public/. */
  image: string;
  imageAlt: string;
};

export const SITE_URL = "https://www.jumpywhale.com";

export const PAGES: PageMeta[] = [
  {
    path: "/",
    file: "index.html",
    title: "Jumpy Whale: Liveries, Sim Racing and Motorsport",
    description:
      "Arjun makes sim racing liveries, helps run teams and leagues, and builds racing software.",
    image: "/og/home.jpg",
    imageAlt: "Teal and white Jumpy Whale Design Genesis cornering on track",
  },
  {
    path: "/projects",
    file: "projects.html",
    title: "Projects | Jumpy Whale",
    description: "Racing teams, liveries, software and content by Arjun.",
    image: "/og/projects.jpg",
    imageAlt: "Soar-N Racing Team McLaren GT3 in red, yellow, black and chrome",
  },
  {
    path: "/about",
    file: "about.html",
    title: "About Arjun | Jumpy Whale",
    description: "Livery designer, commentator and software developer.",
    image: "/og/home.jpg",
    imageAlt: "Teal and white Jumpy Whale Design Genesis cornering on track",
  },
  {
    path: "/privacy",
    file: "privacy.html",
    title: "Privacy | Jumpy Whale",
    description: "What this site counts when you visit, and what it doesn't.",
    image: "/og/home.jpg",
    imageAlt: "Teal and white Jumpy Whale Design Genesis cornering on track",
  },
];

/** The page for a URL path. Unknown paths get the home page, as the router does. */
export function pageFor(pathname: string): PageMeta {
  const path = pathname.replace(/\/+$/, "") || "/";
  return PAGES.find((page) => page.path === path) ?? PAGES[0];
}
