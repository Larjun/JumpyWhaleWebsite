import type { Action } from "../components/Actions";
import { ikSrcSet, ikUrl, liveryPath } from "../lib/imagekit";
import { LINKS } from "./links";

export type PanelDef = {
  /** Also picks the photo crop and text position in styles/home.css. */
  id: "hero" | "liveries" | "esports" | "code" | "contact";
  headline: string;
  /** Keep this short: it has to fit on the empty part of the photo. */
  body: string[];
  photo: { src: string; srcSet: string; alt: string };
  /** Text colour that reads on the photo: light on dark track, or dark on pale. */
  tone: "light" | "dark";
  /** Start with one primary action (the button). Any others are text links. */
  actions: Action[];
};

/** A livery photo from the design site's ImageKit bucket. */
function liveryPhoto(photoName: string, photoIndex: number, alt: string) {
  const path = liveryPath(photoName, photoIndex);
  return {
    src: ikUrl(path, { width: 1600, quality: 72 }),
    srcSet: ikSrcSet(path, 72, true),
    alt,
  };
}

export const HOME_PANELS: PanelDef[] = [
  {
    id: "hero",
    headline: "I love sim racing and motorsports",
    body: [
      "Hi, I'm Arjun. I make liveries and do stuff for leagues and teams.",
    ],
    photo: liveryPhoto(
      "jwd_genesis_3",
      2,
      "Jumpy Whale Design Genesis GMR-01 hypercar in teal, white and black, cornering in Le Mans Ultimate",
    ),
    tone: "light",
    actions: [
      { label: "See projects", href: "/projects", primary: true },
      { label: "My resume", href: LINKS.resume },
    ],
  },
  {
    id: "liveries",
    headline: "I make cars look cooler",
    body: [
      "I'd say I've made sixty sim racing liveries, but it's more than that and I've lost count.",
    ],
    photo: liveryPhoto(
      "mhr_acc_honda_raiden",
      4,
      "Raiden Shogun from Genshin Impact making a heart with her hands, on the bonnet of Madhaus Racing's purple Honda NSX GT3 in Assetto Corsa Competizione",
    ),
    tone: "light",
    actions: [{ label: "View liveries", href: LINKS.liveries, primary: true }],
  },
  {
    id: "esports",
    headline: "Racing at the sharp end",
    body: [
      "I help run racing teams and esports communities, commentate races and run events.",
    ],
    photo: liveryPhoto(
      "srt_ir_ferrari_296_gt3_1",
      3,
      "Soar-N Racing Team's Ferrari 296 GT3 in white, red and gold, cornering in iRacing",
    ),
    tone: "light",
    actions: [{ label: "See projects", href: "/projects", primary: true }],
  },
  {
    id: "code",
    headline: "I also write the code",
    body: [
      "Out of the sim, I'm a software developer. I have a degree in computer science and I've worked in Big Tech.",
      "I like to build and maintain cool software, like my Sim Racing Enduro Planner and the Sim Racing Alliance website.",
    ],
    photo: liveryPhoto(
      "mhr_acc_550Fezza",
      5,
      "Madhaus Racing Ferrari in a retro yellow and red livery against a low sun, in Assetto Corsa Competizione",
    ),
    tone: "dark",
    actions: [
      { label: "Open the planner", href: LINKS.planner, primary: true },
      { label: "Visit SRA", href: LINKS.sra },
    ],
  },
  {
    id: "contact",
    headline: "Come say hello",
    body: [
      "A livery, a race, a project or just something you want to talk about: my inbox is open!",
    ],
    photo: liveryPhoto(
      "srt_irg_porsche_1",
      3,
      "Soar-N Racing Team's Porsche 911 GT3 R in dazzle camo, seen from above in iRacing",
    ),
    tone: "light",
    actions: [{ label: "Email me", href: LINKS.email, primary: true }],
  },
];
