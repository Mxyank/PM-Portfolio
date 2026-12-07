/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"], display: ["'Space Grotesk'", "Inter", "sans-serif"] },
      colors: { border: "hsl(var(--border))", background: "hsl(var(--background))", foreground: "hsl(var(--foreground))", muted: "hsl(var(--muted))", "muted-foreground": "hsl(var(--muted-foreground))", primary: "hsl(var(--primary))", card: "hsl(var(--card))" },
      keyframes: {
        spotlight: { "0%": { opacity: 0, transform: "translate(-72%,-62%) scale(0.5)" }, "100%": { opacity: 1, transform: "translate(-50%,-40%) scale(1)" } },
        marquee: { to: { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        shimmer: { to: { backgroundPosition: "-200% 0" } },
        spin360: { to: { transform: "rotate(360deg)" } },
      },
      animation: { spotlight: "spotlight 2s ease .75s 1 forwards", marquee: "marquee 40s linear infinite", float: "float 6s ease-in-out infinite", shimmer: "shimmer 4s linear infinite", spin360: "spin360 6s linear infinite" },
    },
  },
  plugins: [],
};
