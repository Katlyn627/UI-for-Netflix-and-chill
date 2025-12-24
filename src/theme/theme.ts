export const theme = {
  space: { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 7: 32 },
  radius: { 1: 10, 2: 14, 3: 20, 4: 28, pill: 999 },
  type: {
    size: { xs: 12, sm: 14, md: 16, lg: 18, xl: 22, xxl: 28 },
  },
  colors: {
    bg: "#0B0B10",
    surface: "#12121A",
    surface2: "#1A1A24",
    text: "#F5F3EF",
    muted: "#B8B3AA",
    stroke: "rgba(245,243,239,0.12)",

    red: "#E50914",
    gold: "#D4AF37",
    beige: "#E7DDC8",

    success: "#2EE59D",
    warning: "#FFC857",
    danger: "#FF4D4D",
  },
  shadow: {
    e1: {
      shadowColor: "#000",
      shadowOpacity: 0.28,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 6 },
      elevation: 6,
    },
    e2: {
      shadowColor: "#000",
      shadowOpacity: 0.36,
      shadowRadius: 30,
      shadowOffset: { width: 0, height: 10 },
      elevation: 10,
    },
  },
  motion: { dur1: 120, dur2: 180, dur3: 260 },
} as const;

export type Theme = typeof theme;
