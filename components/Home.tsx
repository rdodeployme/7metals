import Link from "next/link";
import towns from "@/data/towns.json";
import { METALS, metalInfo } from "@/lib/content";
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

// The seven metals as a wall of colour. On wide screens the tile under the pointer opens up.
export function MetalWall() {
  return (
    <ul className="wall" data-stagger>
      {METALS.map((m, i) => (
        <li key={m} className={`wall-tile wall-${m}`} style={{ background: `var(--metal-${m})` }} tabIndex={0}>
          <span className="wall-num">0{i + 1}</span>
          <MetalIcon metal={m} size={44} />
          <strong>{m}</strong>
          <span className="wall-blurb">{metalInfo[m].blurb}</span>
        </li>
      ))}
    </ul>
  );
}

// The three stages as a distance ruler out of Geelong. No map: the real one is on /map/.
export function Stages() {
  const by = (t: string) => towns.filter((x) => x.tier === t).map((x) => x.name).sort();
  const stages = [
    { km: 100, tag: "Recruiting now", cls: "now", towns: by("launch"), link: true },
    { km: 200, tag: "Next", cls: "next", towns: by("phase2"), link: false },
    { km: 300, tag: "Later", cls: "later", towns: by("later"), link: false },
  ];
  return (
    <ol className="stages" data-stagger>
      {stages.map((s) => (
        <li key={s.km} className={`stage stage-${s.cls}`}>
          <span className="stage-bar" aria-hidden="true" />
          <p className="stage-tag">{s.tag}</p>
          <p className="stage-km"><span data-count={s.km}>{s.km}</span><small>km</small></p>
          <ul className="stage-towns">
            {s.towns.map((t) => (<li key={t}>{s.link ? <Link href={`/apply/?town=${encodeURIComponent(t)}`}>{t}</Link> : <span>{t}</span>}</li>))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
