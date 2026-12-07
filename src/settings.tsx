import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Theme = { id: string; name: string; bg: string; surface: string; ink: string; accent: string; accent2: string; line: string };
export const themes: Theme[] = [
  { id: "classic", name: "Classic", bg: "#eeefe9", surface: "#fdfdf8", ink: "#151515", accent: "#f54e00", accent2: "#1d4aff", line: "#d0d1c9" },
  { id: "sunny", name: "Sunny", bg: "#ffeeb0", surface: "#fffbe8", ink: "#1d1a0f", accent: "#f9bd2b", accent2: "#e5484d", line: "#e7d99a" },
  { id: "bubblegum", name: "Bubblegum", bg: "#ffd6ea", surface: "#fff7fb", ink: "#2a1020", accent: "#ff4fa3", accent2: "#6d5dfc", line: "#f0bcd6" },
  { id: "mint", name: "Mint", bg: "#cdf3df", surface: "#f4fffa", ink: "#0b2a1c", accent: "#12b76a", accent2: "#0ea5e9", line: "#b5e3c8" },
  { id: "ocean", name: "Ocean", bg: "#cfe0fc", surface: "#f5f9ff", ink: "#0b1b3a", accent: "#2563eb", accent2: "#f59e0b", line: "#b6cdf3" },
  { id: "midnight", name: "Midnight", bg: "#0e1016", surface: "#181b23", ink: "#f2f3f5", accent: "#f9bd2b", accent2: "#ff6b4a", line: "#2c303b" },
  { id: "terminal", name: "Terminal", bg: "#040704", surface: "#0a110a", ink: "#b7ffb7", accent: "#39ff14", accent2: "#00e5ff", line: "#1c3a1c" },
];

export const fonts = {
  grotesk: { name: "Grotesk", display: "'Bricolage Grotesque'", body: "Inter", weight: 800 },
  serif: { name: "Serif", display: "'Instrument Serif'", body: "Inter", weight: 400 },
  mono: { name: "Mono", display: "'JetBrains Mono'", body: "'JetBrains Mono'", weight: 700 },
  round: { name: "Round", display: "'Fredoka'", body: "'Fredoka'", weight: 600 },
} as const;
export type FontKey = keyof typeof fonts;

export type Settings = {
  theme: string; accent: string | null; font: FontKey; radius: number;
  shadow: "hard" | "soft" | "none"; bg: "dots" | "grid" | "stripes" | "plain";
  confetti: boolean; spotlight: boolean; wobble: boolean;
};
export const defaults: Settings = { theme: "classic", accent: null, font: "grotesk", radius: 14, shadow: "hard", bg: "dots", confetti: true, spotlight: false, wobble: true };

const onColor = (hex: string) => {
  const n = parseInt(hex.replace("#", ""), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6 ? "#111111" : "#ffffff";
};

type Ctx = { s: Settings; set: (p: Partial<Settings>) => void; reset: () => void; randomize: () => void };
const C = createContext<Ctx>(null as unknown as Ctx);
export const useSettings = () => useContext(C);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [s, setS] = useState<Settings>(() => { try { return { ...defaults, ...JSON.parse(localStorage.getItem("ma-settings") || "{}") }; } catch { return defaults; } });
  useEffect(() => {
    const t = themes.find((x) => x.id === s.theme) ?? themes[0];
    const accent = s.accent ?? t.accent; const f = fonts[s.font]; const r = document.documentElement; const v = r.style;
    v.setProperty("--bg", t.bg); v.setProperty("--surface", t.surface); v.setProperty("--ink", t.ink);
    v.setProperty("--accent", accent); v.setProperty("--accent2", t.accent2); v.setProperty("--line", t.line);
    v.setProperty("--on-accent", onColor(accent)); v.setProperty("--on-accent2", onColor(t.accent2));
    v.setProperty("--radius", `${s.radius}px`);
    v.setProperty("--shadow", s.shadow === "hard" ? "6px 6px 0 var(--ink)" : s.shadow === "soft" ? "0 24px 50px -20px color-mix(in srgb, var(--ink) 45%, transparent)" : "none");
    v.setProperty("--font-display", f.display); v.setProperty("--font-body", f.body); v.setProperty("--display-weight", String(f.weight));
    r.dataset.bg = s.bg;
    localStorage.setItem("ma-settings", JSON.stringify(s));
  }, [s]);
  const pick = <T,>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)];
  const value: Ctx = {
    s, set: (p) => setS((o) => ({ ...o, ...p })), reset: () => setS(defaults),
    randomize: () => setS((o) => ({ ...o, theme: pick(themes).id, accent: null, font: pick(Object.keys(fonts) as FontKey[]), radius: pick([0, 6, 14, 22, 30]), shadow: pick(["hard", "soft", "none"] as const), bg: pick(["dots", "grid", "stripes", "plain"] as const) })),
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}
