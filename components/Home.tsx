import towns from "@/data/towns.json";
import { METALS } from "@/lib/content";
import { MetalIcon } from "./MetalIcon";

const HEPT = "50,0 89.1,18.8 98.8,61.1 71.7,95.1 28.3,95.1 1.3,61.1 10.9,18.8";

export function Hept({ className = "" }: { className?: string }) {
  return (<svg className={className} viewBox="0 0 100 96" aria-hidden="true" preserveAspectRatio="xMidYMid meet"><polygon points={HEPT} /></svg>);
}

// Moving strip of the seven metals. Pure CSS; the list is doubled so the loop is seamless.
export function Ticker() {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden}>
      {METALS.map((m) => (<li key={m}><MetalIcon metal={m} size={28} /><span>{m}</span></li>))}
      <li className="tick-days"><span>Open 7 days</span></li>
    </ul>
  );
  return (<div className="ticker" aria-label="The seven metals: steel, copper, brass, aluminium, stainless, lead and batteries. Open 7 days.">{row(false)}{row(true)}</div>);
}

const jobs = [
  { who: "You", title: "Get the metal together", body: "Locals drop it to you, or you do your own runs. Pile it or bin it." },
  { who: "Us", title: "Supply the bins", body: "Dropped at your place. No cost to you." },
  { who: "Us", title: "Send the truck", body: "Tell us there's a load and we come to you." },
  { who: "Us", title: "Do the loading", body: "Our gear, our driver. You stand back." },
  { who: "Us", title: "Haul it to Geelong", body: "Every kilometre is on us." },
  { who: "Us", title: "Weigh it", body: "On our weighbridge, metal by metal, with a docket." },
  { who: "Us", title: "Pay you", body: "50% of the yard price on steel. Agreed rates on the rest." },
];

export function SevenJobs() {
  return (
    <ol className="jobs" data-stagger>
      {jobs.map((j, i) => (
        <li key={j.title} className={`job${j.who === "You" ? " job-you" : ""}`}>
          <div className="job-top"><span className="job-num">0{i + 1}</span><span className="job-who">{j.who}</span></div>
          <h3>{j.title}</h3>
          <p>{j.body}</p>
        </li>
      ))}
    </ol>
  );
}

// Schematic of the three stages around Geelong, drawn from the public town list (no map tiles).
export function Rings() {
  const G = { lat: -38.105, lon: 144.36 };
  const k = Math.cos((38 * Math.PI) / 180) * 111.3;
  const pts = towns.filter((t) => t.tier !== "interest").map((t) => ({ ...t, x: (t.lon - G.lon) * k, y: -(t.lat - G.lat) * 111.3 }));
  const rings = [{ r: 94, label: "Pilot · 100 km", cls: "r1" }, { r: 175, label: "Next · 200 km", cls: "r2" }, { r: 250, label: "Later · 300 km", cls: "r3" }];
  return (
    <svg className="rings" viewBox="-275 -275 550 550" role="img" aria-label="Three stages around Geelong: a pilot within 100 km, then 200 km, then 300 km">
      {rings.map((r) => (<circle key={r.r} className={r.cls} cx="0" cy="0" r={r.r} />))}
      <circle className="pulse" cx="0" cy="0" r="94" />
      {rings.map((r) => (<text key={r.label} className="ring-label" x="0" y={-r.r - 7} textAnchor="middle">{r.label}</text>))}
      {pts.map((t) => (
        <g key={t.name} className={`dot dot-${t.tier}`} transform={`translate(${t.x.toFixed(1)} ${t.y.toFixed(1)})`}>
          <polygon points="0,-7 5.5,-4.4 6.8,1.5 3,6.3 -3,6.3 -6.8,1.5 -5.5,-4.4" />
          {t.tier === "launch" && (t.name === "Rokewood"
            ? <text x="0" y="-12" textAnchor="middle">{t.name}</text>
            : <text x={t.x < -40 ? -11 : 11} y="4" textAnchor={t.x < -40 ? "end" : "start"}>{t.name}</text>)}
        </g>
      ))}
      <g className="home"><rect x="-34" y="-9" width="68" height="18" /><text x="0" y="4" textAnchor="middle">GEELONG</text></g>
    </svg>
  );
}
