import planner from "../assets/enduro-planner.jpg";
import type { Action } from "../components/Actions";
import { ikSrcSet, ikUrl, liveryPath } from "../lib/imagekit";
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
  image: ProjectImage;
  action?: Action;
};

/** A livery photo from the design site's ImageKit bucket. */
function liveryPhoto(
  photoName: string,
  photoIndex: number,
  alt: string,
  large = false,
): ProjectImage {
  const path = liveryPath(photoName, photoIndex);
  return {
    src: ikUrl(path, { width: large ? 1280 : 960, quality: 72 }),
    srcSet: ikSrcSet(path, 72, large),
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
    "My livery design studio, and the reason for most of my late nights. I've been making sim racing liveries for drivers, teams and leagues since 2021: over 60 since 2024, and many more over the years. I pride myself on creating the best-looking liveries for my clients and seeing my work on track.",
  image: liveryPhoto(
    "srt_lmu_macca_1",
    3,
    "Soar-N Racing Team McLaren GT3 in red, yellow, black and chrome, in Le Mans Ultimate",
    true,
  ),
  action: { label: "View liveries", href: LINKS.liveries, primary: true },
};

export const TEAMS: Project[] = [
  {
    name: "Soar-N Racing Team",
    role: "Creative Design Officer",
    period: "2021 to present",
    description:
      "Soar-N Racing Team is my home. I've been with this team since I got back into sim racing at the start of 2021, and we've had so many adventures in Assetto Corsa Competizione, iRacing and Le Mans Ultimate. I started out designing liveries for our virtual endurance races, and I now look after the team's visual identity. I manage the livery design team, among other branding and creative tasks. I make sure we look the best, whether we win races or finish at the back.",
    image: logo("soarnLogo.png", "Soar-N Racing Team logo"),
    action: { label: "Visit Soar-N", href: "https://soarn.co" },
  },
  {
    name: "DTS Academy Esports",
    role: "Livery creator and manager",
    period: "2026 to present",
    description:
      "I joined DTS Academy Esports in 2026 as a livery maker. I now manage how sponsors and partners are represented by the team, and make sure they're happy with it. I also manage team line-ups for the endurance races in Le Mans Ultimate.",
    image: logo("dtsLogo.png", "DTS Academy logo"),
    action: {
      label: "Visit DTS Academy",
      href: "https://dts-academy.vercel.app",
    },
  },
  {
    name: "Sim Racing Alliance",
    role: "Commentator and website support",
    period: "2023 to present",
    description:
      "A community of 650+ racers. I started racing here in 2023 and became a commentator in 2024. On race day I'm on the mic, sometimes keeping track of up to fifty drivers a division. I also help keep the website running, from sign-ups to results.",
    image: logo("sraLogo.png", "Sim Racing Alliance logo"),
    action: { label: "Visit SRA", href: LINKS.sra },
  },
];

export const SOFTWARE: Project[] = [
  {
    name: "Sim Racing Enduro Planner",
    period: "2025",
    description:
      "Fuel, stints, driver swaps and pit windows for long races, worked out properly. I built it for our own team after I decided there's only so much a spreadsheet can do. Feel free to try it out for your own team. It's free!",
    image: {
      src: planner,
      width: 1400,
      height: 1280,
      alt: "Fuel calculator in the Sim Racing Enduro Planner",
    },
    action: { label: "Open the planner", href: LINKS.planner, primary: true },
  },
  {
    name: "ACC Livery Cleaner",
    period: "2024",
    description:
      "I built this simple tool with the help of a buddy to clean up liveries in Assetto Corsa Competizione.",
    image: liveryPhoto(
      "mhr_acc_madhatter",
      1,
      "Two Madhaus Racing Mad Hatter BMWs in Assetto Corsa Competizione",
    ),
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
      "I was in charge of running a community of over 3,000 gamers, and put on convention-style events once or twice a semester. I also ran the occasional game night, helped set up other community events, and pitched in with esports when we were short staffed.",
    image: logo("cug.png", "University of Colorado Gaming logo"),
  },
];
