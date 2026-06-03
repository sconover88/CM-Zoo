/**
 * Brand color tokens, pillar accent mapping, and pillar icon mapping
 * for the CMZoo Strategic One-Pager.
 */

export const brandColors = {
  sage: {
    50: "#f2f9e8",
    100: "#e1f3c9",
    200: "#cbea9f",
    300: "#b3de78",
    400: "#9acb6f",
    500: "#7fb355",
    600: "#659841",
    700: "#4e7c31",
    800: "#3c6024",
    900: "#2c461b",
  },
  cream: {
    50: "#fefefe",
    100: "#fafaf8",
    200: "#f3f3f0",
    300: "#e8e8e4",
  },
  brown: {
    700: "#016744",
    800: "#014d31",
    900: "#012b1c",
  },
  orange: {
    400: "#f9635e",
    500: "#f73630",
    600: "#d4302b",
  },
} as const;

export const pillarAccents = {
  people: "orange",
  planet: "sage",
  profit: "brown",
} as const;

export const pillarIcons = {
  people: "giraffe",
  planet: "otter",
  profit: "elephant",
} as const;

/** Type for pillar IDs */
export type PillarId = keyof typeof pillarAccents;

/** Type for accent color families */
export type AccentColor = (typeof pillarAccents)[PillarId];

/** Type for pillar icon animals */
export type PillarIcon = (typeof pillarIcons)[PillarId];
