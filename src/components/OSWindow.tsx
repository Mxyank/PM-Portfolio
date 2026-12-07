import { AnimatePresence, motion, useDragControls } from "motion/react";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { Minus, X } from "lucide-react";
import { useSettings } from "../settings";

type OS = { closed: string[]; close: (id: string) => void; openWin: (id: string) => void; bump: () => number };
const Ctx = createContext<OS>(null as unknown as OS);
export const useOS = () => useContext(Ctx);
export const winMeta: Record<string, string> = { about: "about_me.md", metrics: "metrics.exe", products: "products/", experience: "terminal", stack: "stack.app", awards: "awards.txt", contact: "contact.sh" };

export function OSProvider({ children }: { children: ReactNode }) {
  const [closed, setClosed] = useState<string[]>([]);
  const [z, setZ] = useState(10);
  const v: OS = { closed, close: (id) => setClosed((c) => [...c, id]), openWin: (id) => setClosed((c) => c.filter((x) => x !== id)), bump: () => { setZ((n) => n + 1); return z + 1; } };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}

function useMedia(q: string) {
  const [m, setM] = useState(() => matchMedia(q).matches);
  useEffect(() => { const l = matchMedia(q); const f = () => setM(l.matches); l.addEventListener("change", f); return () => l.removeEventListener("change", f); }, [q]);
  return m;
}

export function OSWindow({ id, className = "", children, tilt = 0, dark = false }: { id: string; className?: string; children: ReactNode; tilt?: number; dark?: boolean }) {
  const { closed, close, bump } = useOS();
  const { s } = useSettings();
  const controls = useDragControls();
  const desktop = useMedia("(min-width: 1024px)");
  const [min, setMin] = useState(false);
  const [z, setZ] = useState(1);
  return (
    <AnimatePresence>
      {!closed.includes(id) && (
        <motion.section id={id} className={`win relative scroll-mt-24 ${className}`} style={{ zIndex: z, ...(dark ? { background: "var(--ink)", color: "var(--bg)" } : {}) }}
          initial={{ opacity: 0, y: 60, scale: 0.92, rotate: s.wobble ? tilt * 2 : 0 }} whileInView={{ opacity: 1, y: 0, scale: 1, rotate: s.wobble ? tilt : 0 }} viewport={{ once: true, margin: "-40px" }}
          exit={{ opacity: 0, scale: 0.6, y: 40 }} transition={{ type: "spring", stiffness: 160, damping: 18 }}
          drag={desktop} dragControls={controls} dragListener={false} dragMomentum={false} dragElastic={0.1} onPointerDown={() => setZ(bump())}
          whileDrag={{ scale: 1.02, rotate: 0 }}>
          <div className="titlebar" onPointerDown={(e) => desktop && controls.start(e)} style={dark ? { background: "var(--accent)", color: "var(--on-accent)", borderColor: "var(--bg)" } : undefined}>
            <button aria-label="Close window" onPointerDown={(e) => e.stopPropagation()} onClick={() => close(id)} className="grid h-5 w-5 place-items-center rounded-full border-2 border-[var(--ink)] bg-[#ff5f57] text-[var(--ink)] opacity-90 hover:opacity-100"><X size={11} strokeWidth={3} /></button>
            <button aria-label="Minimize window" onPointerDown={(e) => e.stopPropagation()} onClick={() => setMin(!min)} className="grid h-5 w-5 place-items-center rounded-full border-2 border-[var(--ink)] bg-[#febc2e] text-[var(--ink)] opacity-90 hover:opacity-100"><Minus size={11} strokeWidth={3} /></button>
            <span className="mono ml-2 font-bold">{winMeta[id]}</span>
            <span className="mono ml-auto hidden opacity-60 lg:block">drag me</span>
          </div>
          <AnimatePresence initial={false}>
            {!min && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden"><div className="p-5 md:p-7">{children}</div></motion.div>}
          </AnimatePresence>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
