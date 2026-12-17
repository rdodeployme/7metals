"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Scroll reveals and count-ups. Only elements that start below the fold are hidden, so nothing
// flashes on load and everything stays visible if scripts are off or motion is reduced.
export function Motion() {
  const path = usePathname();
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const run = () => { raf = 0; const h = document.documentElement.scrollHeight - window.innerHeight; if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, window.scrollY / h) : 0})`; };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const vh = window.innerHeight;
    const els = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>("main .section > .wrap > *, main [data-reveal]").forEach((el) => els.add(el));
    document.querySelectorAll<HTMLElement>("main [data-stagger]").forEach((g) => {
      els.delete(g);
      Array.from(g.children).forEach((c, i) => { (c as HTMLElement).style.setProperty("--i", String(i)); els.add(c as HTMLElement); });
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach((el) => {
      if (el.closest(".map-shell") || el.closest("[data-norv]") || el.classList.contains("rv")) return;
      if (el.getBoundingClientRect().top > vh * 0.92) { el.classList.add("rv"); io.observe(el); }
    });

    const counts = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        cio.unobserve(e.target);
        const el = e.target as HTMLElement, to = Number(el.dataset.count), pre = el.dataset.pre || "", suf = el.dataset.suf || "";
        const t0 = performance.now(), dur = 900;
        const tick = (t: number) => {
          const k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          el.textContent = pre + v + suf;
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counts.forEach((c) => cio.observe(c));
    return () => { io.disconnect(); cio.disconnect(); };
  }, [path]);
  return <div className="progress" ref={bar} aria-hidden="true" />;
}
