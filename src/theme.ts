import { createTheme, type MantineColorsTuple } from "@mantine/core";

/** Brand accent ramp. Index 5 is the main shade. */
const TEAL_RAMP: MantineColorsTuple = [
  "#e0fff5",
  "#b3ffe4",
  "#80ffd1",
  "#4dffbd",
  "#1affaa",
  "#00ffa1",
  "#00cc81",
  "#009960",
  "#006640",
  "#003320",
];

export const theme = createTheme({
  primaryColor: "teal",
  primaryShade: 5,
  // Dark text on the bright accent; white on it is unreadable.
  autoContrast: true,
  black: "#07130e",
  colors: { teal: TEAL_RAMP },
  defaultRadius: 4,
  fontFamily: "'Blinker', system-ui, sans-serif",
});
