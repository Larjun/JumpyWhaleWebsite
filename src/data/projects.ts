import type { Action } from "../components/Actions";
import { ikSrcSet, ikUrl } from "../lib/imagekit";
import { MAIN_CAR, MORE_CARS } from "./cars";
import { LINKS } from "./links";

export type ProjectImage = {
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
};

export type Project = {
  name: string;
  role?: string;
  period: string;
  description: string;
  /** Leave out for a text-only row. */
  image?: ProjectImage;
  action?: Action;
};

/** A livery photo, from its ImageKit link. */
function carPhoto(link: string, alt: string): ProjectImage {
  return {
    src: ikUrl(link, { width: 1280, quality: 72 }),
    srcSet: ikSrcSet(link, 72, true),
    width: 1920,
    height: 1080,
    alt,
  };
}

/** A team logo from ImageKit. It is fitted inside a 200x128 box. */
function logo(fileName: string, alt: string): ProjectImage {
  return {
    src: ikUrl(`jumpy_whale_assets/${fileName}`, { width: 400, quality: 85 }),
    width: 200,
    height: 128,
    alt,
  };
}

/** Shown first, with a large livery photo. */
export const LEAD_PROJECT: Project = {
  name: "Jumpy Whale Design",
  role: "Freelance livery creator",
  period: "2021 to present",
  description:
    "My livery design studio, and the reason for most of my late nights. I've made over 60 liveries for drivers, teams and leagues since 2024, and many more before that. I pride myself on creating the best-looking liveries and seeing my work on track.",
  image: carPhoto(MAIN_CAR.photo, MAIN_CAR.alt),
  action: { label: "View liveries", href: LINKS.liveries },
};

/** Small photos under the lead photo. Swap them in cars.ts. */
export const MORE_CAR_PHOTOS = MORE_CARS.map(({ photo, alt, link }) => ({
  href: link,
  image: carPhoto(photo, alt),
}));

export const TEAMS: Project[] = [
  {
    name: "Soar-N Racing Team",
    role: "Creative Design Officer",
    period: "2021 to present",
    description:
      "Soar-N is my home. I joined when I got back into sim racing in 2021, designing liveries for our endurance races. Now I look after the team's visual identity and manage the livery design team. I make sure we look the best, whether we win races or finish at the back.",
    image: logo("soarnLogo.png", "Soar-N Racing Team logo"),
    action: { label: "Visit Soar-N", href: "https://soarn.co" },
  },
  {
    name: "DTS Academy Esports",
    role: "Livery creator and manager",
    period: "2026 to present",
    description:
      "I joined in 2026 as a livery maker. I now make sure sponsors and partners are happy with how the team represents them, and manage line-ups for the endurance races in Le Mans Ultimate.",
    image: logo("dtsLogo.png", "DTS Academy logo"),
    action: {
      label: "Visit DTS Academy",
      href: "https://dts-academy.vercel.app",
    },
  },
  {
    name: "Sim Racing Alliance",
    role: "Commentator",
    period: "2023 to present",
    description:
      "A community of 650+ racers. I started racing here in 2023 and became a commentator in 2024. On race day I'm on the mic, sometimes keeping track of up to fifty drivers a division.",
    image: logo("sraLogo.png", "Sim Racing Alliance logo"),
    action: { label: "Visit SRA", href: LINKS.sra },
  },
];

export const SOFTWARE: Project[] = [
  {
    name: "Sim Racing Alliance website",
    role: "Website support",
    period: "Ongoing",
    description:
      "The website for our community of 650+ racers. I help keep it running, from sign-ups to results.",
    action: { label: "Visit the website", href: LINKS.sra },
  },
  {
    name: "Sim Racing Enduro Planner",
    role: "Creator",
    period: "2025",
    description:
      "Fuel, stints, driver swaps and pit windows for long races, worked out properly. I built it for our team after I decided there's only so much a spreadsheet can do. It's free, so try it for yours!",
    action: { label: "Open the planner", href: LINKS.planner },
  },
  {
    name: "ACC Livery Cleaner",
    role: "Creator",
    period: "2024",
    description:
      "I built this simple tool to clean up liveries in Assetto Corsa Competizione.",
    action: {
      label: "View on GitHub",
      href: "https://github.com/Larjun/acc_liveries_clean_up",
    },
  },
];

export const COMMUNITY: Project[] = [
  {
    name: "Content Creation",
    role: "YouTube creator",
    period: "Ongoing",
    description:
      "I have a YouTube channel where I post my sim racing shenanigans. I've been slowly pivoting to more real-life content, in addition to making content for Soar-N Racing Team.",
    image: {
      src: "/favicon.svg",
      width: 200,
      height: 128,
      alt: "Jumpy Whale logo",
    },
    action: { label: "Watch on YouTube", href: LINKS.youtube },
  },
  {
    name: "University of Colorado Gaming & Esports",
    role: "Community and events manager",
    period: "2020 to 2024",
    description:
      "I ran a community of over 3,000 gamers and put on convention-style events once or twice a semester. I also ran game nights and pitched in with esports when we were short staffed.",
    image: logo("cug.png", "University of Colorado Gaming logo"),
  },
];
