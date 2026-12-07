import { AnimatePresence, motion } from "motion/react";
import { Dices, RotateCcw, X } from "lucide-react";
import { fonts, themes, useSettings, type FontKey, type Settings } from "../settings";

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="mb-4"><p className="mono mb-2 muted">{label.toUpperCase()}</p>{children}</div>
);
const Seg = <T extends string>({ value, options, onChange }: { value: T; options: readonly T[]; onChange: (v: T) => void }) => (
  <div className="flex flex-wrap gap-1.5">{options.map((o) => (
    <button key={o} onClick={() => onChange(o)} aria-pressed={value === o} className="mono relative rounded-md border-2 border-[var(--ink)] px-2.5 py-1 capitalize" style={value === o ? { background: "var(--accent)", color: "var(--on-accent)" } : undefined}>{o}</button>))}</div>
);
const Toggle = ({ label, on, onChange }: { label: string; on: boolean; onChange: (v: boolean) => void }) => (
  <button role="switch" aria-checked={on} onClick={() => onChange(!on)} className="mb-2 flex w-full items-center justify-between text-sm font-medium">{label}
    <span className="flex h-6 w-11 items-center rounded-full border-2 border-[var(--ink)] p-0.5" style={{ background: on ? "var(--accent)" : "var(--line)", justifyContent: on ? "flex-end" : "flex-start" }}>
      <motion.span layout transition={{ type: "spring", stiffness: 500, damping: 30 }} className="h-4 w-4 rounded-full border-2 border-[var(--ink)] bg-[var(--surface)]" /></span></button>
);

export function Customizer({ open, onClose, onReplay }: { open: boolean; onClose: () => void; onReplay: () => void }) {
  const { s, set, reset, randomize } = useSettings();
  const t = themes.find((x) => x.id === s.theme) ?? themes[0];
  return (
    <AnimatePresence>
      {open && (
        <motion.aside role="dialog" aria-label="Customize this website" initial={{ x: 380, opacity: 0, rotate: 6 }} animate={{ x: 0, opacity: 1, rotate: 0 }} exit={{ x: 380, opacity: 0 }} transition={{ type: "spring", stiffness: 200, damping: 22 }}
          className="win fixed bottom-24 right-4 z-[90] max-h-[78vh] w-[min(340px,calc(100vw-2rem))] overflow-auto">
          <div className="titlebar" style={{ cursor: "default" }}><span className="mono font-bold">customize.config</span>
            <button aria-label="Close customizer" onClick={onClose} className="ml-auto"><X size={16} /></button></div>
          <div className="p-5">
            <p className="mb-4 text-sm muted">Make it yours. Everything updates live and is saved in your browser.</p>
            <Row label="Theme"><div className="grid grid-cols-4 gap-2">{themes.map((th) => (
              <button key={th.id} aria-label={th.name} title={th.name} onClick={() => set({ theme: th.id, accent: null })} className="relative h-11 overflow-hidden rounded-lg border-2 border-[var(--ink)]" style={{ background: th.bg, outline: s.theme === th.id ? "3px solid var(--accent)" : "none", outlineOffset: 2 }}>
                <span className="absolute bottom-0 left-0 h-1/2 w-1/2" style={{ background: th.accent }} /><span className="absolute bottom-0 right-0 h-1/2 w-1/2" style={{ background: th.accent2 }} /></button>))}</div></Row>
            <Row label="Accent colour"><div className="flex items-center gap-3"><input type="color" aria-label="Accent colour" value={s.accent ?? t.accent} onChange={(e) => set({ accent: e.target.value })} className="h-10 w-14 cursor-pointer rounded-md border-2 border-[var(--ink)] bg-transparent" />
              <span className="mono muted">{(s.accent ?? t.accent).toUpperCase()}</span>{s.accent && <button onClick={() => set({ accent: null })} className="mono underline">reset</button>}</div></Row>
            <Row label="Font"><Seg value={s.font} options={Object.keys(fonts) as FontKey[]} onChange={(v) => set({ font: v })} /></Row>
            <Row label={`Roundness · ${s.radius}px`}><input type="range" min={0} max={32} value={s.radius} onChange={(e) => set({ radius: +e.target.value })} aria-label="Corner roundness" /></Row>
            <Row label="Shadow"><Seg value={s.shadow} options={["hard", "soft", "none"] as const} onChange={(v) => set({ shadow: v } as Partial<Settings>)} /></Row>
            <Row label="Background"><Seg value={s.bg} options={["dots", "grid", "stripes", "plain"] as const} onChange={(v) => set({ bg: v })} /></Row>
            <Row label="Fun stuff">
              <Toggle label="Confetti on click" on={s.confetti} onChange={(v) => set({ confetti: v })} />
              <Toggle label="Cursor spotlight" on={s.spotlight} onChange={(v) => set({ spotlight: v })} />
              <Toggle label="Wobbly windows" on={s.wobble} onChange={(v) => set({ wobble: v })} /></Row>
            <div className="flex flex-wrap gap-2">
              <button className="btn btn-accent" onClick={randomize}><Dices size={16} />Surprise me</button>
              <button className="btn" onClick={reset}><RotateCcw size={16} />Reset</button>
              <button className="btn" onClick={() => { onClose(); onReplay(); }}>Replay unbox</button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
