/**
 * The cars at the top of the Projects page. To swap one, change its lines here.
 *
 *   photo  the ImageKit link, copied straight from the browser
 *   alt    a short description, for people who can't see the photo
 *   link   where a click on the photo goes (the large car isn't clickable)
 */
import { LINKS } from "./links";

/** The large photo. */
export const MAIN_CAR = {
  photo:
    "https://ik.imagekit.io/b31f6e949c704b9ca534/liveries/srt_lmu_macca_1_3.jpg",
  alt: "Soar-N Racing Team McLaren GT3 in red, yellow, black and chrome, in Le Mans Ultimate",
};

/** The small photos under it, three to a row. */
export const MORE_CARS = [
  {
    photo:
      "https://ik.imagekit.io/b31f6e949c704b9ca534/liveries/srt_acc_tegridy_4.jpg",
    alt: "Soar-N Racing Team Tegridy Farms BMW M4 GT3 Doing a Jumpy in Nurburgring Nordschleife",
    link: LINKS.liveries,
  },
  {
    photo:
      "https://ik.imagekit.io/b31f6e949c704b9ca534/liveries/jwd_lmu_mercedes_1_3.jpg",
    alt: "Jumpy Whale Design Mercedes-AMG GT3 in teal, pink and black, seen from above in Le Mans Ultimate",
    link: LINKS.liveries,
  },
  {
    photo:
      "https://ik.imagekit.io/b31f6e949c704b9ca534/liveries/srt_acc_japanPorsche_2.jpg",
    alt: "Soar-N Racing Team Porsche 911 GT3 R in a Japanese-themed livery, cornering in Assetto Corsa Competizione",
    link: LINKS.liveries,
  },
];
