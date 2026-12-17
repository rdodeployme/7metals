"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { basePath } from "@/site.config";
import { NameSwitch } from "./NameSwitch";

const nav = [
  { href: "/how-it-works/", label: "How it works" },
  { href: "/metals/", label: "The 7 metals" },
  { href: "/map/", label: "Map" },
  { href: "/sell-scrap/", label: "Sell scrap" },
  { href: "/faq/", label: "FAQ" },
];

// Internal project menu. Remove it at launch.
// Pages on this site open for anyone with the link.
const onSite = [
  { href: "/richard/", label: "Brief for Richard" },
  { href: "/materials-map/", label: "Materials map" },
];
// Private documents: they only open for the signed-in owner.
// Never add the plan, stress test, full review, verification log or tracker here.
const project = [
  { href: "https://claude.ai/artifact/1NPbJwpejW4ZLdPRWHFKk2", label: "Brand guide" },
  { href: "https://claude.ai/artifact/VqSCbY2aSA1je8EeYe7Duk", label: "Launch map" },
  { href: "https://claude.ai/artifact/E1jGnftC5zWBuE8DtfuZXN", label: "Detailed map" },
  { href: "https://claude.ai/artifact/LH3hypUUSJKGP7w3VKnKJ1", label: "Prospects" },
  { href: "https://claude.ai/artifact/9vWrfcukMQ8PopDbJ5eY19", label: "Pilot pack" },
  { href: "https://claude.ai/artifact/U1BhbfEKiwx7aYu9xCZeQt", label: "Recruitment marketing" },
  { href: "https://claude.ai/artifact/N5oTXtyeCZ9X4h7PQnWsGm", label: "Paperwork" },
  { href: "https://claude.ai/artifact/Pn9cgif9DFxqoxghW9q6D4", label: "Compliance emails" },
];

export function Header() {
  const [proj, setProj] = useState(false);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const brief = !!path?.startsWith("/richard"); // the brief for Richard never shows the internal Project menu
  useEffect(() => { setOpen(false); setProj(false); }, [path]);
  useEffect(() => {
    if (!proj) return;
    const close = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !(e.target as HTMLElement).closest(".proj")) setProj(false); };
    document.addEventListener("click", close); document.addEventListener("keydown", close);
    return () => { document.removeEventListener("click", close); document.removeEventListener("keydown", close); };
  }, [proj]);
  return (
    <header className="site-header">
      <div className="name-bar"><div className="wrap"><NameSwitch /></div></div>
      <div className="wrap header-row">
        <Link href="/" className="logo-link" aria-label="Home"><Logo height={40} /></Link>
        <nav className={`main-nav${open ? " open" : ""}`} aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={path?.startsWith(n.href.slice(0, -1)) ? "active" : ""}>{n.label}</Link>
          ))}
          {!brief && <div className={`proj${proj ? " open" : ""}`}>
            <button type="button" className="proj-btn" aria-expanded={proj} aria-controls="proj-menu" onClick={() => setProj(!proj)}>Project <span aria-hidden="true">▾</span></button>
            <div className="proj-menu" id="proj-menu">
              <p className="label">Shareable pages</p>
              {onSite.map((p) => (<a key={p.href} href={`${basePath}${p.href}`}>{p.label}</a>))}
              <p className="label proj-sub">Private · you only</p>
              {project.map((p) => (<a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a>))}
            </div>
          </div>}
          <Link href="/apply/" className="btn btn-primary nav-cta">Become a collector partner</Link>
        </nav>
        <button className="menu-btn" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
