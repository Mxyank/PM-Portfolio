import { useEffect, useState } from "react";
import { AnimatePresence } from "motion/react";
import { SettingsProvider, useSettings } from "./settings";
import { OSProvider } from "./components/OSWindow";
import { Confetti, fireConfetti } from "./components/Confetti";
import { Unbox } from "./components/Unbox";
import { Customizer } from "./components/Customizer";
import { Dock, MenuBar, Spotlight } from "./components/Desktop";
import { About, Awards, Contact, Metrics, Products, Stack, Terminal } from "./components/Windows";

function Site() {
  const { s } = useSettings();
  const [intro, setIntro] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [revealed, setRevealed] = useState(!intro);
  const [panel, setPanel] = useState(false);
  useEffect(() => {
    if (!s.confetti) return;
    const h = (e: MouseEvent) => { if ((e.target as HTMLElement).closest("button,a")) fireConfetti(e.clientX, e.clientY); };
    window.addEventListener("click", h); return () => window.removeEventListener("click", h);
  }, [s.confetti]);
  useEffect(() => { document.body.style.overflow = intro ? "hidden" : ""; }, [intro]);
  const replay = () => { window.scrollTo({ top: 0 }); setRevealed(false); setIntro(true); };
  return (
    <>
      <AnimatePresence>{intro && <Unbox key="unbox" onReveal={() => setRevealed(true)} onDone={() => setIntro(false)} />}</AnimatePresence>
      {revealed && (
        <OSProvider>
          <MenuBar />
          <main id="top" className="mx-auto grid max-w-7xl items-start gap-6 px-5 pb-32 pt-8 lg:grid-cols-12">
            <About onReplay={replay} /><Metrics /><Products /><Terminal /><Stack /><Awards /><Contact />
          </main>
          <Dock onCustomize={() => setPanel(!panel)} />
        </OSProvider>
      )}
      <Customizer open={panel} onClose={() => setPanel(false)} onReplay={replay} />
      <Spotlight /><Confetti />
    </>
  );
}
export default function App() { return <SettingsProvider><Site /></SettingsProvider>; }
