/**
 * Oryxen Studios Design Tokens
 * 
 * Visual Identity:
 * - Background: near-black, approximately #03060B
 * - Secondary surfaces: deep navy, approximately #080F1A
 * - Primary accent: electric blue, approximately #168CFF
 * - Secondary accent: cyan, used sparingly (#00D2FF)
 * - Main text: cool white (#F0F4F8)
 * - Secondary text: muted blue-gray (#7E8B9B)
 * - Borders: thin, subtle blue-gray (rgba(22, 140, 255, 0.12))
 */

export const tokens = {
  colors: {
    background: "#03060B",
    foreground: "#F0F4F8",
    surface: {
      base: "#080F1A",
      hover: "#0D1726",
      elevated: "#111F33",
      card: "rgba(8, 15, 26, 0.7)",
    },
    primary: {
      base: "#168CFF",
      hover: "#339CFF",
      active: "#0B74DB",
      dim: "rgba(22, 140, 255, 0.12)",
      glow: "rgba(22, 140, 255, 0.3)",
    },
    accent: {
      base: "#00D2FF",
      hover: "#38DEFF",
      dim: "rgba(0, 210, 255, 0.12)",
      glow: "rgba(0, 210, 255, 0.25)",
    },
    border: {
      base: "rgba(22, 140, 255, 0.12)",
      subtle: "rgba(126, 139, 155, 0.15)",
      hover: "rgba(22, 140, 255, 0.35)",
      active: "rgba(22, 140, 255, 0.6)",
    },
    text: {
      primary: "#F0F4F8",
      secondary: "#7E8B9B",
      muted: "#546274",
    },
  },
  typography: {
    fontSans: "var(--font-manrope), sans-serif",
    fontDisplay: "var(--font-space-grotesk), sans-serif",
  },
  radii: {
    sm: "6px",
    md: "10px",
    lg: "16px",
    xl: "24px",
    full: "9999px",
  },
  spacing: {
    containerMax: "1320px",
    sectionPy: "py-20 lg:py-28",
  },
} as const;
