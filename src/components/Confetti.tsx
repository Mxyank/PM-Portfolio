import { motion } from "motion/react";
import { useEffect, useState } from "react";
type P = { id: number; x: number; y: number; dx: number; dy: number; r: number; c: string; s: number };
let uid = 0;
export const fireConfetti = (x: number, y: number) => window.dispatchEvent(new CustomEvent("confetti", { detail: { x, y } }));
export function Confetti() {
  const [ps, setPs] = useState<P[]>([]);
  useEffect(() => {
    const h = (e: Event) => {
      const { x, y } = (e as CustomEvent).detail; const cols = ["var(--accent)", "var(--accent2)", "var(--ink)", "#ffffff"];
      const n: P[] = Array.from({ length: 40 }, () => ({ id: uid++, x, y, dx: (Math.random() - 0.5) * 700, dy: -(180 + Math.random() * 380), r: Math.random() * 720 - 360, c: cols[Math.floor(Math.random() * cols.length)], s: 6 + Math.random() * 9 }));
      setPs((p) => [...p, ...n]); setTimeout(() => setPs((p) => p.filter((q) => !n.includes(q))), 1900);
    };
    window.addEventListener("confetti", h); return () => window.removeEventListener("confetti", h);
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-[150] overflow-hidden" aria-hidden>
      {ps.map((p) => (
        <motion.div key={p.id} initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }} animate={{ x: p.dx, y: [0, p.dy, p.dy + 600], opacity: [1, 1, 0], rotate: p.r }}
          transition={{ duration: 1.7, ease: "easeOut", y: { times: [0, 0.4, 1], ease: ["easeOut", "easeIn"] } }}
          style={{ position: "absolute", left: p.x, top: p.y, width: p.s, height: p.s * 0.6, background: p.c, border: "1px solid var(--ink)" }} />
      ))}
    </div>
  );
}
