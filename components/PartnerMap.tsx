"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import "leaflet/dist/leaflet.css";
import type { Map as LMap, Marker } from "leaflet";
import towns from "@/data/towns.json";
import runs from "@/data/runs.json";
import { basePath } from "@/site.config";

type Tier = "launch" | "phase2" | "later" | "interest";
const tiers: Record<Tier, { label: string; short: string }> = {
  launch: { label: "Recruiting now", short: "Pilot" },
  phase2: { label: "Next", short: "Next" },
  later: { label: "Later", short: "Later" },
  interest: { label: "Register interest", short: "Interest" },
};
const GEELONG: [number, number] = [-38.105, 144.36];
const HEPT = "50,0 89.1,18.8 98.8,61.1 71.7,95.1 28.3,95.1 1.3,61.1 10.9,18.8";

export function PartnerMap() {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<LMap | null>(null);
  const markers = useRef<Record<string, Marker>>({});
  const [filter, setFilter] = useState<Tier | "all">("all");
  const [q, setQ] = useState("");

  const list = useMemo(
    () => towns
      .filter((t) => (filter === "all" || t.tier === filter) && t.name.toLowerCase().includes(q.trim().toLowerCase()))
      .sort((a, b) => a.name.localeCompare(b.name)),
    [filter, q]
  );

  useEffect(() => {
    let dead = false;
    (async () => {
      const L = (await import("leaflet")).default;
      if (dead || !el.current || map.current) return;
      const m = L.map(el.current, { scrollWheelZoom: false, zoomControl: true }).setView([-37.3, 143.9], 7);
      map.current = m;
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 13, minZoom: 6,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(m);
      // Stages are by road distance (100 / 200 / 300 km). Roads wind, so the guide rings are drawn at the
      // straight-line distance that separates the stages in the data, to keep rings and town labels consistent.
      [[94, "#FF5A1F", 2.5], [175, "#14171A", 1.5], [250, "#6F7983", 1]].forEach(([km, color, weight]) => {
        L.circle(GEELONG, { radius: (km as number) * 1000, color: color as string, weight: weight as number, dashArray: km === 94 ? undefined : "6 6", fill: false, interactive: false }).addTo(m);
      });
      runs.forEach((r) => L.polyline(r.path as [number, number][], { color: r.launch_stops > 0 ? "#FF5A1F" : "#6F7983", weight: r.launch_stops > 0 ? 3 : 1.5, opacity: r.launch_stops > 0 ? 0.9 : 0.6, interactive: false }).addTo(m));
      L.marker(GEELONG, { icon: L.divIcon({ className: "", html: '<div class="pin-home">GEELONG</div>', iconSize: [0, 0] }), interactive: false }).addTo(m);
      towns.forEach((t) => {
        const size = t.tier === "launch" ? 30 : t.tier === "phase2" ? 22 : t.tier === "later" ? 16 : 13;
        const icon = L.divIcon({
          className: "",
          html: `<svg class="pin pin-${t.tier}" viewBox="-4 -4 108 104" width="${size}" height="${size}"><polygon points="${HEPT}"/></svg>`,
          iconSize: [size, size], iconAnchor: [size / 2, size / 2],
        });
        const mk = L.marker([t.lat, t.lon], { icon, title: t.name, zIndexOffset: t.tier === "launch" ? 500 : t.tier === "phase2" ? 200 : 0 }).addTo(m);
        mk.bindPopup(
          `<p class="pop-status pop-${t.tier}">${tiers[t.tier as Tier].label}</p><p class="pop-name">${t.name}</p><p class="pop-meta">${t.lga} · about ${t.road_km} km from Geelong</p><a class="pop-link" href="${basePath}/apply/?town=${encodeURIComponent(t.name)}">${t.tier === "launch" ? "Apply for" : "Register interest in"} ${t.name}</a>`
        );
        markers.current[t.name] = mk;
      });
      m.fitBounds(L.latLngBounds(towns.filter((t) => t.road_km <= 200).map((t) => [t.lat, t.lon] as [number, number])).pad(0.08));
    })();
    return () => { dead = true; map.current?.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    Object.entries(markers.current).forEach(([name, mk]) => {
      const t = towns.find((x) => x.name === name)!;
      mk.setOpacity(filter === "all" || t.tier === filter ? 1 : 0.15);
    });
  }, [filter]);

  function go(name: string) {
    const mk = markers.current[name];
    if (!mk || !map.current) return;
    map.current.setView(mk.getLatLng(), 9, { animate: true });
    mk.openPopup();
    el.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  return (
    <div className="map-shell">
      <div className="map-side">
        <div className="chips" role="group" aria-label="Filter towns">
          {(["all", "launch", "phase2", "later", "interest"] as const).map((f) => (
            <button key={f} className={`chip${filter === f ? " on" : ""}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f !== "all" && <svg className={`pin pin-${f}`} viewBox="-4 -4 108 104" width="14" height="14"><polygon points={HEPT} /></svg>}
              {f === "all" ? `All ${towns.length}` : `${tiers[f].label} (${towns.filter((t) => t.tier === f).length})`}
            </button>
          ))}
        </div>
        <input className="map-search" type="search" placeholder="Find your town" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Find your town" />
        <ul className="town-list">
          {list.map((t) => (
            <li key={t.name}>
              <button onClick={() => go(t.name)}>
                <svg className={`pin pin-${t.tier}`} viewBox="-4 -4 108 104" width="16" height="16"><polygon points={HEPT} /></svg>
                <span className="town-name">{t.name}</span>
                <span className="data">{t.road_km} km</span>
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="town-empty">Not on the list yet. You can still <a href={`${basePath}/apply/?town=${encodeURIComponent(q)}`}>register your interest</a>.</li>}
        </ul>
      </div>
      <div className="map-canvas" ref={el} aria-label="Map of proposed collector partner towns" />
    </div>
  );
}
