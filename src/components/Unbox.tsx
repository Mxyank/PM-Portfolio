import { motion } from "motion/react";
import { useState } from "react";
import { fireConfetti } from "./Confetti";

const S = 200, H = 130;
const items = [
  { t: "Loopers", x: -250, y: -230, r: -12, bg: "var(--accent)", fg: "var(--on-accent)" },
  { t: "10K+ clones", x: -120, y: -300, r: 6, bg: "var(--surface)", fg: "var(--ink)" },
  { t: "Product Manager", x: 0, y: -350, r: -3, bg: "var(--ink)", fg: "var(--bg)" },
  { t: "Prometix", x: 130, y: -300, r: 9, bg: "var(--accent2)", fg: "var(--on-accent2)" },
  { t: "App Lead", x: 250, y: -230, r: -8, bg: "var(--surface)", fg: "var(--ink)" },
];
const face: React.CSSProperties = { position: "absolute", border: "2px solid var(--ink)", backfaceVisibility: "visible" };

export function Unbox({ onReveal, onDone }: { onReveal: () => void; onDone: () => void }) {
  const [phase, setPhase] = useState<"closed" | "open" | "leaving">("closed");
  const leave = () => { setPhase("leaving"); onReveal(); setTimeout(onDone, 900); };
  const open = () => {
    if (phase !== "closed") return;
    setPhase("open");
    setTimeout(() => fireConfetti(window.innerWidth / 2, window.innerHeight / 2 - 60), 450);
    setTimeout(leave, 3200);
  };
  const isOpen = phase !== "closed";
  return (
    <motion.div className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden" style={{ background: "var(--bg)" }}
      initial={{ clipPath: "circle(150% at 50% 50%)" }} animate={{ clipPath: phase === "leaving" ? "circle(0% at 50% 50%)" : "circle(150% at 50% 50%)" }} transition={{ duration: 0.85, ease: [0.7, 0, 0.3, 1] }}>
      <button onClick={leave} className="mono absolute right-5 top-5 border-2 border-[var(--ink)] bg-[var(--surface)] px-3 py-1.5" style={{ borderRadius: 8 }}>Skip →</button>
      <motion.p initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mono absolute top-6 left-6 muted">MA-001 · SHIPPING NOW</motion.p>

      {/* light burst */}
      <motion.div className="absolute h-56 w-56 rounded-full" style={{ background: "radial-gradient(circle, var(--accent) 0%, transparent 70%)" }}
        initial={{ scale: 0, opacity: 0 }} animate={isOpen ? { scale: [0, 5], opacity: [0.9, 0] } : {}} transition={{ duration: 1.2, delay: 0.3 }} />

      <div className="relative" style={{ height: 300, width: 400 }}>
        {/* items popping out */}
        {items.map((it, i) => (
          <motion.div key={it.t} className="mono absolute left-1/2 top-1/2 z-10 whitespace-nowrap border-2 border-[var(--ink)] px-4 py-2 font-bold"
            style={{ background: it.bg, color: it.fg, borderRadius: 10, boxShadow: "4px 4px 0 var(--ink)", marginLeft: -50, marginTop: 10 }}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 }}
            animate={isOpen ? { opacity: phase === "leaving" ? 0 : 1, x: it.x * 0.9, y: it.y * 0.55, scale: 1, rotate: it.r } : {}}
            transition={{ type: "spring", stiffness: 140, damping: 11, delay: 0.5 + i * 0.09 }}>{it.t}</motion.div>
        ))}

        {/* the box */}
        <div className="absolute left-1/2 top-1/2" style={{ perspective: 1100, marginLeft: -S / 2, marginTop: -H / 2 + 50 }}>
          <motion.div onClick={open} role="button" aria-label="Open the box" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && open()}
            className="relative cursor-pointer" style={{ width: S, height: H, transformStyle: "preserve-3d" }}
            animate={isOpen ? { rotateX: -32, rotateY: -22, y: 40 } : { rotateX: -26, rotateY: [-32, -22, -32], y: [0, -8, 0] }}
            transition={isOpen ? { type: "spring", stiffness: 80, damping: 12 } : { repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
            whileHover={isOpen ? undefined : { scale: 1.07 }} whileTap={isOpen ? undefined : { scale: 0.96 }}>
            <div style={{ ...face, width: S, height: H, background: "var(--accent)", transform: `translateZ(${S / 2}px)` }} className="display grid place-items-center text-5xl" ><span style={{ color: "var(--on-accent)" }}>MA</span></div>
            <div style={{ ...face, width: S, height: H, background: "var(--accent)", filter: "brightness(.8)", transform: `rotateY(180deg) translateZ(${S / 2}px)` }} />
            <div style={{ ...face, width: S, height: H, background: "var(--accent)", filter: "brightness(.9)", transform: `rotateY(90deg) translateZ(${S / 2}px)` }} />
            <div style={{ ...face, width: S, height: H, background: "var(--accent)", filter: "brightness(.9)", transform: `rotateY(-90deg) translateZ(${S / 2}px)` }} />
            <div style={{ ...face, width: S, height: S, top: (H - S) / 2, background: "var(--ink)", transform: `rotateX(-90deg) translateZ(${H / 2}px)` }} />
            {/* lid hinged at the back edge */}
            <motion.div style={{ position: "absolute", left: 0, top: 0, width: S, height: 0, z: -S / 2, transformOrigin: "50% 0%", transformStyle: "preserve-3d" }}
              animate={{ rotateX: isOpen ? 120 : 0 }} transition={{ type: "spring", stiffness: 90, damping: 8, delay: 0.1 }}>
              <div style={{ ...face, width: S, height: S, top: 0, left: 0, background: "var(--accent2)", transformOrigin: "50% 0%", transform: "rotateX(90deg)" }} className="grid place-items-center">
                <div className="mono text-center" style={{ color: "var(--on-accent2)" }}>THIS SIDE UP<br />↑ ↑ ↑</div>
                <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2" style={{ background: "var(--surface)", borderInline: "2px solid var(--ink)" }} />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div className="mt-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
        <h1 className="display text-4xl md:text-6xl">{isOpen ? "Unboxing…" : "Mayank Agrawal"}</h1>
        <p className="mono mt-3 muted">{isOpen ? "Product Manager · Founder · Builder" : "Product Manager™ — click the box to open"}</p>
      </motion.div>
    </motion.div>
  );
}
