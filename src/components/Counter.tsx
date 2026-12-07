import { animate, useInView, useMotionValue, useTransform, motion } from "motion/react";
import { useEffect, useRef } from "react";
export function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef(null); const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0); const text = useTransform(mv, (v) => Math.round(v).toString());
  useEffect(() => { if (inView) animate(mv, to, { duration: 2, ease: "easeOut" }); }, [inView, to, mv]);
  return <span ref={ref}><motion.span>{text}</motion.span>{suffix}</span>;
}
