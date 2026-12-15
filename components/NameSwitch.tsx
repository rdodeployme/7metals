"use client";
import { useEffect, useState } from "react";

// Pre-launch preview: lets a visitor flip the logo and name between the two candidates.
// The choice is kept in localStorage and applied before paint by the script in app/layout.tsx.
// Remove this (and the bar in Header.tsx) once the name is decided.
const names = ["7metals", "sevenmetals"] as const;
type Name = (typeof names)[number];

export function setName(n: Name) {
  document.documentElement.dataset.name = n;
  try { localStorage.setItem("brand-name", n); } catch {}
  window.dispatchEvent(new Event("brand-name"));
}

export function NameSwitch({ label = "Compare the name" }: { label?: string }) {
  const [name, set] = useState<Name | null>(null);
  useEffect(() => {
    const read = () => set((document.documentElement.dataset.name as Name) || "7metals");
    read();
    window.addEventListener("brand-name", read);
    return () => window.removeEventListener("brand-name", read);
  }, []);
  return (
    <div className="name-switch" role="group" aria-label="Preview the brand name">
      {label && <span className="label">{label}</span>}
      <span className="seg">
        {names.map((n) => (
          <button key={n} type="button" aria-pressed={name === n} onClick={() => setName(n)}>{n}</button>
        ))}
      </span>
    </div>
  );
}
