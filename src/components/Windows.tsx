import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Award, GraduationCap, Mail, Phone } from "lucide-react";
import { OSWindow } from "./OSWindow";
import { Counter } from "./Counter";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { fireConfetti } from "./Confetti";
import { achievements, experience, profile, skills, stats, ventures } from "../data";

function Peeper() {
  const ref = useRef<HTMLButtonElement>(null);
  const [o, setO] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const m = (e: PointerEvent) => { const r = ref.current?.getBoundingClientRect(); if (!r) return; const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2); const d = Math.hypot(dx, dy) || 1; const k = (Math.min(d, 250) / 250) * 10; setO({ x: (dx / d) * k, y: (dy / d) * k }); };
    window.addEventListener("pointermove", m); return () => window.removeEventListener("pointermove", m);
  }, []);
  return (
    <motion.button ref={ref} aria-label="Poke the mascot" onClick={(e) => fireConfetti(e.clientX, e.clientY)} whileTap={{ scale: 0.85, rotate: -8 }} whileHover={{ scale: 1.06 }} animate={{ y: [0, -6, 0] }} transition={{ y: { repeat: Infinity, duration: 2.4 } }}
      className="relative mx-auto grid h-36 w-36 shrink-0 place-items-center border-2 border-[var(--ink)] bg-[var(--accent)]" style={{ borderRadius: "48% 52% 45% 55% / 55% 45% 55% 45%" }}>
      <div className="flex gap-3">{[0, 1].map((i) => <div key={i} className="grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--ink)] bg-white"><div className="h-5 w-5 rounded-full bg-[var(--ink)]" style={{ transform: `translate(${o.x}px, ${o.y}px)` }} /></div>)}</div>
      <span className="mono absolute -bottom-3 rounded-full border-2 border-[var(--ink)] bg-[var(--surface)] px-2 text-[var(--ink)]">poke me</span>
    </motion.button>
  );
}

export function About({ onReplay }: { onReplay: () => void }) {
  return (
    <OSWindow id="about" className="lg:col-span-7" tilt={-0.6}>
      <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="mono mb-3 flex items-center gap-2"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />PRODUCT MANAGER · OPEN TO ROLES</p>
          <h1 className="display text-5xl leading-[0.95] md:text-7xl">Hey, I'm Mayank. I ship products people use.</h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed muted">Application Lead at LTIMindtree, co-founder of Loopers and founder of Prometix. I go from customer discovery to MVP to adoption, and I can read the code too.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="btn btn-accent" href={`mailto:${profile.email}`}><Mail size={16} />Email me</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="h-4 w-4" />LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="h-4 w-4" />GitHub</a>
            <button className="btn" onClick={onReplay}>Replay unbox</button>
          </div>
        </div>
        <Peeper />
      </div>
    </OSWindow>
  );
}

export function Metrics() {
  return (
    <OSWindow id="metrics" className="lg:col-span-5" tilt={0.8}>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((st, i) => (
          <motion.div key={st.label} whileHover={{ y: -4, rotate: i % 2 ? 2 : -2 }} className="rounded-xl border-2 border-[var(--ink)] p-4" style={{ background: i % 3 === 0 ? "var(--accent)" : i % 3 === 1 ? "var(--surface)" : "var(--accent2)", color: i % 3 === 0 ? "var(--on-accent)" : i % 3 === 2 ? "var(--on-accent2)" : "var(--ink)" }}>
            <p className="display text-4xl md:text-5xl"><Counter to={st.value} suffix={st.suffix} /></p><p className="mono mt-1 opacity-80">{st.label}</p>
          </motion.div>))}
      </div>
    </OSWindow>
  );
}

export function Products() {
  const [i, setI] = useState(0);
  const v = ventures[i];
  return (
    <OSWindow id="products" className="lg:col-span-12" tilt={0.3}>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist">
        {ventures.map((x, n) => (
          <button key={x.name} role="tab" aria-selected={i === n} onClick={() => setI(n)} className="relative border-2 border-[var(--ink)] px-5 py-2 display text-2xl" style={{ borderRadius: "calc(var(--radius) * .7)", color: i === n ? "var(--on-accent)" : "var(--ink)" }}>
            {i === n && <motion.span layoutId="tab" className="absolute inset-0 -z-0" style={{ background: "var(--accent)", borderRadius: "calc(var(--radius) * .6)" }} transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
            <span className="relative">{x.name}</span></button>))}
      </div>
      <motion.div key={v.name} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="grid gap-8 md:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="mono muted">{v.period}</p><h2 className="display mt-1 text-4xl md:text-5xl">{v.tag}</h2>
          <p className="mono mt-3 leading-relaxed muted">{v.focus}</p>
          <div className="mt-5 flex flex-wrap gap-2">{v.chips.map((c, n) => <span key={c} className="chip" style={n % 2 ? { background: "var(--accent2)", color: "var(--on-accent2)" } : undefined}>{c}</span>)}</div>
          <a href={v.url} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-6">Visit {v.name}<ArrowUpRight size={16} /></a>
        </div>
        <ul className="space-y-4">{v.points.map((p, n) => (
          <motion.li key={p} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + n * 0.1 }} className="flex gap-4 rounded-xl border-2 border-[var(--ink)] p-4 text-[15px] leading-snug" style={{ background: "color-mix(in srgb, var(--accent) 10%, var(--surface))" }}>
            <span className="display text-2xl" style={{ color: "var(--accent)" }}>0{n + 1}</span>{p}</motion.li>))}</ul>
      </motion.div>
    </OSWindow>
  );
}

export function Terminal() {
  const e = experience;
  return (
    <OSWindow id="experience" className="lg:col-span-7" dark tilt={-0.4}>
      <div className="mono space-y-2 text-[13px] leading-relaxed" style={{ fontSize: "0.85rem" }}>
        <p><span style={{ color: "var(--accent)" }}>mayank@ltimindtree</span>:~$ whoami</p>
        <p>{e.title} · {e.place}</p>
        <p className="opacity-60">{e.period} · {e.scope}</p>
        <p className="pt-2"><span style={{ color: "var(--accent)" }}>mayank@ltimindtree</span>:~$ cat impact.log</p>
        {e.points.map((p, i) => (
          <motion.p key={p} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} className="flex gap-2"><span style={{ color: "var(--accent2)" }}>[{String(i + 1).padStart(2, "0")}]</span>{p}</motion.p>))}
        <p><span style={{ color: "var(--accent)" }}>mayank@ltimindtree</span>:~$ <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 1 }}>▍</motion.span></p>
      </div>
    </OSWindow>
  );
}

export function Stack() {
  const box = useRef<HTMLDivElement>(null);
  const all = skills.flatMap((s) => s.items);
  return (
    <OSWindow id="stack" className="lg:col-span-5" tilt={0.7}>
      <p className="mono mb-3 muted">PLAY WITH ME. DRAG THE CHIPS ↓</p>
      <div ref={box} className="flex min-h-[300px] flex-wrap content-start gap-2 rounded-xl border-2 border-dashed border-[var(--ink)] p-3">
        {all.map((t, i) => (
          <motion.span key={t} drag dragConstraints={box} dragElastic={0.3} dragMomentum whileDrag={{ scale: 1.15, zIndex: 20, rotate: 0 }} whileHover={{ scale: 1.08 }}
            className="chip cursor-grab active:cursor-grabbing" style={{ rotate: ((i * 7) % 9) - 4, background: i % 3 === 0 ? "var(--accent)" : i % 3 === 1 ? "var(--surface)" : "var(--accent2)", color: i % 3 === 0 ? "var(--on-accent)" : i % 3 === 2 ? "var(--on-accent2)" : "var(--ink)" }}>{t}</motion.span>))}
      </div>
    </OSWindow>
  );
}

export function Awards() {
  return (
    <OSWindow id="awards" className="lg:col-span-5" tilt={-0.5}>
      <ul className="space-y-2">{achievements.map((a, i) => (
        <motion.li key={a} whileHover={{ x: 8 }} className="flex items-center gap-3 rounded-lg border-2 border-[var(--ink)] px-3 py-2 text-sm font-medium" style={i % 2 ? { background: "color-mix(in srgb, var(--accent2) 14%, var(--surface))" } : { background: "color-mix(in srgb, var(--accent) 14%, var(--surface))" }}><Award size={16} style={{ color: "var(--accent)" }} />{a}</motion.li>))}</ul>
      <div className="mt-5 flex items-start gap-3 rounded-lg border-2 border-[var(--ink)] p-3"><GraduationCap className="mt-0.5 shrink-0" size={20} />
        <div><p className="font-semibold">Vellore Institute of Technology</p><p className="text-sm muted">B.Tech. Computer Science & Engineering · CGPA 7.85/10 · 2020–2024</p></div></div>
    </OSWindow>
  );
}

export function Contact() {
  return (
    <OSWindow id="contact" className="lg:col-span-7" tilt={0.4}>
      <p className="mono muted">$ ./contact.sh --now</p>
      <h2 className="display mt-2 text-5xl leading-[0.95] md:text-6xl">Let's build something people want.</h2>
      <motion.a href={`mailto:${profile.email}`} whileHover={{ x: 8 }} className="display mt-6 inline-flex items-center gap-2 break-all text-xl underline decoration-[var(--accent)] decoration-4 underline-offset-4 md:text-3xl">{profile.email}<ArrowUpRight className="shrink-0" /></motion.a>
      <div className="mt-6 flex flex-wrap gap-3">
        <a className="btn btn-accent" href={`tel:${profile.phone.replace(/-/g, "")}`}><Phone size={16} />{profile.phone}</a>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="h-4 w-4" />LinkedIn</a>
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="h-4 w-4" />GitHub</a>
      </div>
      <p className="mono mt-8 muted">Psst — hit <b>Customize</b> in the dock and make this site yours.</p>
    </OSWindow>
  );
}
