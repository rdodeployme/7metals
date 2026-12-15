"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const nav = [
  { href: "/how-it-works/", label: "How it works" },
  { href: "/metals/", label: "The 7 metals" },
  { href: "/map/", label: "Map" },
  { href: "/sell-scrap/", label: "Sell scrap" },
  { href: "/faq/", label: "FAQ" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link href="/" className="logo-link" aria-label="Home"><Logo height={40} /></Link>
        <nav className={`main-nav${open ? " open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path?.startsWith(n.href.slice(0, -1)) ? "active" : ""}>{n.label}</Link>
          ))}
          <Link href="/apply/" className="btn btn-primary nav-cta">Become a collector partner</Link>
        </nav>
        <button className="menu-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
