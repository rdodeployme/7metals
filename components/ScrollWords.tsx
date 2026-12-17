"use client";
import { useEffect, useRef } from "react";

// A statement whose words light up as it moves up the screen. Fully visible without scripts or with reduced motion.
export function ScrollWords({ lines }: { lines: { text: string; accent?: boolean }[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("i"));
    el.classList.add("live");
    let raf = 0;
    const run = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const k = Math.max(0, Math.min(1, (vh * 0.88 - r.top) / (vh * 0.5 + r.height * 0.6)));
      const n = Math.round(k * words.length);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); el.classList.remove("live"); };
  }, []);
  return (
    <p className="statement" ref={ref}>
      {lines.map((l) => (
        <span key={l.text} className={l.accent ? "accent" : ""}>
          {l.text.split(" ").map((w, i) => (<i key={i}>{w} </i>))}
        </span>
      ))}
    </p>
  );
}
