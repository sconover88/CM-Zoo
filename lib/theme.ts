/**
 * Brand color tokens, pillar accent mapping, and pillar icon mapping
 * for the CMZoo Strategic One-Pager.
 */

export const brandColors = {
  sage: {
    50: "#f6f7f4",
    100: "#e8ebe3",
    200: "#d1d7c7",
    300: "#adb89e",
    400: "#8a9a74",
    500: "#6b7d56",
    600: "#546443",
    700: "#434f36",
    800: "#38412e",
    900: "#2f3628",
  },
  cream: {
    50: "#fefdfb",
    100: "#fdf9f3",
    200: "#faf3e6",
    300: "#f5e9d4",
  },
  brown: {
    700: "#4a3728",
    800: "#3d2e21",
    900: "#2c2118",
  },
  orange: {
    400: "#e8863a",
    500: "#d4722a",
    600: "#b85e1f",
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
