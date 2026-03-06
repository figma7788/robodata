import { createContext, useContext } from "react";

/* ═══════════════════════════════════════════════
   Design Tokens — CSS-var backed for theme switching
   ═══════════════════════════════════════════════ */
export const darkTheme: Record<string, string> = {
  "--t-bg": "#0b0b0b",
  "--t-surface": "#111111",
  "--t-surfaceHover": "#161616",
  "--t-border": "#1e1e1e",
  "--t-borderLight": "#2a2a2a",
  "--t-text": "#ffffff",
  "--t-textMuted": "#707070",
  "--t-textDim": "#5a5a5a",
  "--t-accent": "#c4d82e",
  "--t-accentDim": "rgba(196,216,46,0.10)",
  "--t-rust": "#e07a3a",
  "--t-slate": "#6b7d94",
  "--t-moss": "#6a9b5c",
  "--t-amber": "#d49e2a",
};

export const lightTheme: Record<string, string> = {
  "--t-bg": "#f0efe8",
  "--t-surface": "#e4e3dc",
  "--t-surfaceHover": "#d8d7d0",
  "--t-border": "#c5c4bd",
  "--t-borderLight": "#b0afaa",
  "--t-text": "#0b0b0b",
  "--t-textMuted": "#555555",
  "--t-textDim": "#888888",
  "--t-accent": "#8fa600",
  "--t-accentDim": "rgba(143,166,0,0.12)",
  "--t-rust": "#c4612a",
  "--t-slate": "#4e6378",
  "--t-moss": "#4e7d42",
  "--t-amber": "#b58316",
};

export const T = {
  bg: "var(--t-bg)",
  surface: "var(--t-surface)",
  surfaceHover: "var(--t-surfaceHover)",
  border: "var(--t-border)",
  borderLight: "var(--t-borderLight)",
  text: "var(--t-text)",
  textMuted: "var(--t-textMuted)",
  textDim: "var(--t-textDim)",
  accent: "var(--t-accent)",
  accentDim: "var(--t-accentDim)",
  rust: "var(--t-rust)",
  slate: "var(--t-slate)",
  moss: "var(--t-moss)",
  amber: "var(--t-amber)",
};

/* ─── Theme Context ─── */
export type ThemeMode = "dark" | "light";
export const ThemeContext = createContext<{ mode: ThemeMode; toggle: () => void }>({
  mode: "dark",
  toggle: () => {},
});
export const useTheme = () => useContext(ThemeContext);

/* ─── Pixel font class ─── */
export const PX = "font-['Press_Start_2P',sans-serif]";

/* ─── Font-size scale ─── */
export const FS = {
  xxs: "text-[7px]",
  xs: "text-[8px]",
  sm: "text-[9px]",
  base: "text-[10px]",
  md: "text-[11px]",
  lg: "text-[12px]",
  xl: "text-[13px]",
  "2xl": "text-[14px]",
} as const;

/* ─── Pixel shadow on hover ─── */
export const pixelShadowHover = (color: string = T.accent) => ({
  boxShadow: `4px 4px 0px ${color}`,
});
