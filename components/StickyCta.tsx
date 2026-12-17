"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Phone-only bar that keeps the main action in reach once the hero has scrolled away.
export function StickyCta() {
  const path = usePathname() || "/";
  const [show, setShow] = useState(false);
  const off = path.startsWith("/apply") || path.startsWith("/richard") || path.startsWith("/sell-scrap");
  useEffect(() => {
    const on = () => setShow(window.scrollY > 520 && window.innerHeight + window.scrollY < document.body.scrollHeight - 420);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [path]);
  if (off) return null;
  return (
    <div className={`sticky-cta${show ? " show" : ""}`} aria-hidden={!show}>
      <Link href="/apply/" className="btn btn-primary" tabIndex={show ? 0 : -1}>Become a collector partner</Link>
    </div>
  );
}
