# Jumpy Whale

Arjun's portfolio at [www.jumpywhale.com](https://www.jumpywhale.com): liveries, sim racing and software. Built with React, TypeScript, Vite and Mantine.

## Run it

```sh
npm install
npm run dev
```

| Command           | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run build`   | Type-checks and builds the site into `dist/`   |
| `npm run preview` | Serves the built site locally                  |
| `npm run lint`    | Runs ESLint                                    |
| `npm run format`  | Formats the code with Prettier                 |
| `npm run deploy`  | Publishes `dist/` to GitHub Pages; build first |

## Where things are

| To change                               | Edit                                       |
| --------------------------------------- | ------------------------------------------ |
| Home page text, photos and links        | `src/data/panels.ts`                       |
| Projects                                | `src/data/projects.ts`                     |
| About page text                         | `src/data/about.ts`                        |
| Page titles, descriptions, share images | `src/data/pages.ts`, images in `public/og` |
| Links used in more than one place       | `src/data/links.ts`                        |
| Colours, header, footer, buttons        | `src/index.css`, `src/theme.ts`            |

### Changing a home page photo

On wide screens the text sits on an empty part of each photo. If you swap a photo, or make the text longer, set that panel's crop and text position again in `src/styles/home.css` so the text stays off the car. The comments there explain each value.

### Adding a page

Add the route in `src/App.tsx` and an entry in `src/data/pages.ts`. The build writes an HTML file for each entry, because GitHub Pages would otherwise answer that address with a 404.

## Photos

Livery photos, team logos and the About portrait load from ImageKit, the same storage that [design.jumpywhale.com](https://design.jumpywhale.com) uses. `src/lib/imagekit.ts` builds the addresses. Set `VITE_IMAGEKIT_API_ENDPOINT` to use a different ImageKit account.

The logo typeface is Tele Marines. Its licence note is in `src/assets/font/tele_marines/`.
