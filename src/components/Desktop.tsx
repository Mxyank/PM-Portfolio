import { motion, useMotionValue, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { Palette } from "lucide-react";
import { useOS, winMeta } from "./OSWindow";
import { useSettings } from "../settings";
import { profile } from "../data";

export function MenuBar() {
  const { scrollYProgress } = useScroll();
  const w = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [time, setTime] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 30000); return () => clearInterval(t); }, []);
  const links = [["About", "#about"], ["Work", "#products"], ["Stack", "#stack"], ["Contact", "#contact"]];
  return (
    <header className="sticky top-0 z-[80] border-b-2 border-[var(--ink)] bg-[var(--surface)]/90 backdrop-blur">
      <div className="mx-auto flex h-12 max-w-7xl items-center gap-5 px-5">
        <a href="#top" className="display flex items-center gap-2 text-lg"><span className="grid h-7 w-7 place-items-center rounded-md border-2 border-[var(--ink)] bg-[var(--accent)] text-sm text-[var(--on-accent)]">M</span>Mayank<span className="hidden sm:inline">&nbsp;OS</span></a>
        <nav aria-label="Primary" className="ml-2 hidden gap-4 sm:flex">{links.map(([l, h]) => <a key={h} href={h} className="mono font-bold hover:text-[var(--accent)]">{l}</a>)}</nav>
        <span className="mono ml-auto muted hidden md:block">{time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
        <a href={`mailto:${profile.email}`} className="btn btn-accent !py-1.5 !text-xs">Hire me</a>
      </div>
      <motion.div style={{ scaleX: w }} className="absolute -bottom-0.5 left-0 right-0 h-[3px] origin-left bg-[var(--accent2)]" />
    </header>
  );
}

export function Dock({ onCustomize }: { onCustomize: () => void }) {
  const { closed, openWin } = useOS();
  return (
    <nav aria-label="Dock" className="fixed bottom-4 left-1/2 z-[85] flex -translate-x-1/2 items-center gap-2 rounded-2xl border-2 border-[var(--ink)] bg-[var(--surface)] p-2" style={{ boxShadow: "var(--shadow)" }}>
      {closed.map((id) => (
        <motion.button key={id} initial={{ scale: 0 }} animate={{ scale: 1 }} whileHover={{ y: -6 }} onClick={() => openWin(id)} className="mono rounded-lg border-2 border-[var(--ink)] px-3 py-2 font-bold" title="Reopen">{winMeta[id]}</motion.button>))}
      <motion.button whileHover={{ y: -4, rotate: -6 }} whileTap={{ scale: 0.9 }} onClick={onCustomize} className="btn btn-accent !px-4" aria-label="Open customizer"><Palette size={18} />Customize</motion.button>
    </nav>
  );
}

export function Spotlight() {
  const { s } = useSettings();
  const x = useMotionValue(-300), y = useMotionValue(-300);
  const sx = useSpring(x, { stiffness: 140, damping: 20 }), sy = useSpring(y, { stiffness: 140, damping: 20 });
  useEffect(() => { const m = (e: PointerEvent) => { x.set(e.clientX - 200); y.set(e.clientY - 200); }; window.addEventListener("pointermove", m); return () => window.removeEventListener("pointermove", m); }, [x, y]);
  if (!s.spotlight) return null;
  return <motion.div aria-hidden style={{ x: sx, y: sy, background: "radial-gradient(circle, color-mix(in srgb, var(--accent) 45%, transparent), transparent 65%)" }} className="pointer-events-none fixed left-0 top-0 z-[70] h-[400px] w-[400px] rounded-full mix-blend-multiply" />;
}
