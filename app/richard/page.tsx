import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { NameSwitch } from "@/components/NameSwitch";
import { Pending } from "@/components/Bits";
import towns from "@/data/towns.json";
import runs from "@/data/runs.json";

export const metadata: Metadata = { title: "Brief for Richard", description: "The proposal on one page: the decisions, the model, the pilot, the brand, the risks and the next steps.", robots: { index: false, follow: false } };

// ---- Pilot map (schematic, drawn from the same data as the public map) ----
const HOME = { lat: -38.105, lon: 144.36 };
const V = { x: -110, y: -74, w: 180, h: 122 }; // km window around Geelong
const km = (lat: number, lon: number) => ({ x: (lon - HOME.lon) * Math.cos((HOME.lat * Math.PI) / 180) * 111.32, y: (HOME.lat - lat) * 110.57 });
const pct = (lat: number, lon: number) => { const p = km(lat, lon); return { left: `${(((p.x - V.x) / V.w) * 100).toFixed(2)}%`, top: `${(((p.y - V.y) / V.h) * 100).toFixed(2)}%` }; };
const labelSide: Record<string, string> = { Lismore: "bl", Rokewood: "t", Colac: "b", Winchelsea: "b", Meredith: "r", Ballan: "r" };
const pending = new Set(["Colac"]); // scrap dealer in town; in or out rests on one phone call
const people: Record<string, string> = { Winchelsea: "2,032", Meredith: "412", Rokewood: "208", Ballan: "2,613", Lismore: "321", Colac: "12,348" }; // ABS 2021 Census
const pilot = towns.filter((t) => t.tier === "launch").sort((a, b) => Number(pending.has(a.name)) - Number(pending.has(b.name)) || a.road_km - b.road_km);
const pilotRuns = runs.filter((r) => r.id.startsWith("P"));
const runName = (id: string | null) => pilotRuns.find((r) => r.id === id)?.name ?? "";

const decisions = [
  { t: "Approve the pilot.", b: <>Twelve weeks, within 100&nbsp;km of Geelong, opening with a two-week offer test before a single bin goes&nbsp;out.</>, r: "Yes" },
  { t: "Pick the name.", b: <>7metals or sevenmetals. Flip the switch on this page to see both across the whole&nbsp;site.</>, r: "7metals" },
  { t: "Leave Melbourne metro out of launch.", b: <>Yards there pay sellers the full price, so a half-price offer has no&nbsp;pull.</>, r: "Yes" },
  { t: "Send the compliance questions.", b: <>Four emails are drafted for the lawyer, Consumer Affairs Victoria, EPA Victoria and the accountant. Nothing has been&nbsp;sent.</>, r: "Yes, this week" },
  { t: "Name the truck and bins.", b: <>Which truck, how many bins and which days the pilot can have. Collections cannot be booked without&nbsp;this.</>, r: "Your call" },
];

const risks = [
  { r: "Half price is a hard sell where a full-price yard is close.", m: <>Pilot towns have no scrap dealer in town. The offer is tested on 15 calls before any bin&nbsp;moves.</> },
  { r: "Small loads do not pay for the truck.", m: <>The truck goes out for a full bin or a ready load, on loops that take in two towns per&nbsp;run.</> },
  { r: "Copper goes elsewhere and only steel arrives.", m: <>Partners sell only to us. Copper and brass rates are agreed with each partner, and what arrives is counted every&nbsp;load.</> },
  { r: "The clean towns are small.", m: <>Surrounding farms are the source. Colac is the volume town, and one phone call settles&nbsp;it.</> },
  { r: "Partners may need second-hand dealer registration, and sites storing scrap from others may need EPA registration.", m: <>Questions are drafted for the lawyer and both regulators. No partner signs before the answers are&nbsp;in.</>, tag: "Needs confirmation" },
  { r: "Stolen metal.", m: <>Every pick-up has a slip, a weigh docket and a record of who the scrap came from. No&nbsp;cash.</> },
];

const pages = [
  { href: "/", label: "Home" }, { href: "/how-it-works/", label: "How it works" }, { href: "/metals/", label: "The 7 metals" }, { href: "/map/", label: "Full map" },
  { href: "/apply/", label: "Partner application" }, { href: "/sell-scrap/", label: "Sell scrap" }, { href: "/faq/", label: "FAQ" },
];

export default function Page() {
  return (
    <div className="brief">
      <section className="band-forge brief-head">
        <div className="wrap brief-wrap">
          <p className="label accent">Brief for Richard · 16&nbsp;Dec&nbsp;2026</p>
          <h1 className="h1">Approve a 12‑week pilot within 100&nbsp;km of&nbsp;Geelong.</h1>
          <p className="lead">Regional collector partners fill our bins with scrap metal. We send the truck, weigh it in Geelong and pay them. Five decisions get it&nbsp;moving.</p>
          <ol className="decisions">
            {decisions.map((d, i) => (
              <li key={d.t}>
                <span className="d-num">{i + 1}</span>
                <div>
                  <h2 className="h3">{d.t}</h2>
                  <p>{d.b}</p>
                  <p className="d-rec"><span className="label">Recommended</span> {d.r}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="reply">Reply by number. <span className="nw">Example: 1&nbsp;yes, 2&nbsp;7metals, 3&nbsp;yes, 4&nbsp;yes, 5&nbsp;details&nbsp;to&nbsp;follow.</span></p>
          <div className="brief-switch"><NameSwitch label="Decision 2: try both" /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap brief-wrap">
          <p className="label accent">What it is</p>
          <h2 className="h1">We drop the bin. They fill it. We pay&nbsp;them.</h2>
          <ul className="ticks deal">
            <li><strong>Collector partners, not depots.</strong> A farmer, tradie or small operator in a country town gathers scrap from locals or their own&nbsp;runs.</li>
            <li><strong>We do the hard work.</strong> Our bins, our truck, our loading, our haul, our&nbsp;weighbridge.</li>
            <li><strong>Steel pays the partner 50% of the yard price.</strong> Rates on the other metals are agreed with each partner at&nbsp;signing.</li>
            <li><strong>Partners sell only to us.</strong> That is what makes the truck worth&nbsp;sending.</li>
            <li><strong>Seven metals:</strong> steel, copper, brass, aluminium, stainless, lead and batteries. Plus car bodies, old vehicles, boats, shipping containers, farm equipment, wire and empty gas canisters. No asbestos, no hazardous&nbsp;waste.</li>
          </ul>
        </div>
      </section>

      <section className="section band-raised">
        <div className="wrap brief-wrap">
          <p className="label accent">Why it works</p>
          <h2 className="h1">The yard is built. This fills&nbsp;it.</h2>
          <ul className="why">
            <li><strong>No new site.</strong><span>It runs on the Geelong yard, weighbridge and trucks, with buyers in place for every&nbsp;metal.</span></li>
            <li><strong>Nothing for a partner to buy.</strong><span>No money down, no equipment. Their one job is getting the metal&nbsp;together.</span></li>
            <li><strong>Towns nobody serves.</strong><span>Pilot towns are picked because there is no scrap dealer in town and selling means a long&nbsp;drive.</span></li>
            <li><strong>It grows in rings.</strong><span>100&nbsp;km first. 200&nbsp;km only if the pilot passes. 300&nbsp;km is the stretch&nbsp;goal.</span></li>
          </ul>
          <p className="notice"><strong>The numbers.</strong> Sell prices, haul costs and margin per load are kept off this page because the site is public. They are ready and come to you&nbsp;directly.</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap brief-wrap">
          <p className="label accent">The pilot</p>
          <h2 className="h1">Five towns checked. One call to&nbsp;make.</h2>
          <div className="pilot-grid">
            <figure className="pmap">
              <div className="pmap-box" style={{ aspectRatio: `${V.w} / ${V.h}` }}>
                <svg viewBox={`${V.x} ${V.y} ${V.w} ${V.h}`} preserveAspectRatio="none" aria-hidden="true">
                  <circle cx="0" cy="0" r="94" className="pmap-ring" />
                  {pilotRuns.map((r) => (<polyline key={r.id} className="pmap-run" points={r.path.map(([la, lo]) => { const p = km(la, lo); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(" ")} />))}
                </svg>
                <span className="pmap-ringlabel label">100&nbsp;km pilot ring</span>
                <span className="pmap-city" style={pct(-37.814, 144.963)}><i />Melbourne</span>
                <span className="pmap-home" style={pct(HOME.lat, HOME.lon)}>GEELONG&nbsp;YARD</span>
                {pilot.map((t) => (
                  <span key={t.name} className={`pmap-town side-${labelSide[t.name] ?? "r"}${pending.has(t.name) ? " is-pending" : ""}`} style={pct(t.lat, t.lon)}><i /><b>{t.name}</b></span>
                ))}
              </div>
              <figcaption className="small muted">Three truck loops from Geelong, two towns each. Dashed pin: call pending. <Link href="/map/">Open the full&nbsp;map</Link>.</figcaption>
            </figure>
            <div>
              <ul className="towns">
                {pilot.map((t) => (
                  <li key={t.name} className={pending.has(t.name) ? "is-pending" : ""}>
                    <strong>{t.name}</strong>
                    <span className="data">{t.road_km}&nbsp;km · {people[t.name]}&nbsp;people</span>
                    <span className="small muted">{pending.has(t.name) ? <><Pending>Call pending</Pending>Has a scrap dealer. Colac stays in only if that dealer does not buy from the&nbsp;public.</> : <>{runName(t.run)} · no scrap dealer in&nbsp;town</>}</span>
                  </li>
                ))}
              </ul>
              <p className="small muted towns-note">Road distance from Geelong. Town populations from the 2021 Census. Dealer checks made 15&nbsp;Dec&nbsp;2026.</p>
            </div>
          </div>

          <div className="timeline-head"><h3 className="h2">Twelve weeks, four&nbsp;gates</h3><Pending>Proposed</Pending></div>
          <ol className="timeline">
            <li><span className="data">Weeks 1 to 2</span><strong>Offer test.</strong><span>15 calls with the real offer. Pass mark: 3 of 15 would&nbsp;sign.</span></li>
            <li><span className="data">By week 4</span><strong>Three partners signed.</strong><span>Bins dropped at each&nbsp;site.</span></li>
            <li><span className="data">Weeks 5 to 11</span><strong>Collections.</strong><span>Every load weighed, docketed and&nbsp;paid.</span></li>
            <li><span className="data">Week 12</span><strong>Go or no-go on 200&nbsp;km.</strong><span>Decided on the pass marks&nbsp;below.</span></li>
          </ol>
          <p className="small muted">Proposed start: Monday 11&nbsp;January&nbsp;2027. Pass marks: each run keeps at least twice the truck cost, copper and brass arrive with the steel, compliance is clean and partners&nbsp;stay.</p>
        </div>
      </section>

      <section className="section band-raised">
        <div className="wrap brief-wrap">
          <p className="label accent">The brand</p>
          <h2 className="h1">Seven metals. Seven&nbsp;days.</h2>
          <div className="brand-grid">
            <div className="brand-logo on-dark"><Logo height={56} /></div>
            <div className="brand-logo on-light"><Logo tone="colour" height={56} /></div>
          </div>
          <div className="brand-row">
            <NameSwitch label="Switch the name" />
            <p className="small muted">The switch changes the logo and name on every page and is remembered on your&nbsp;device.</p>
          </div>
          <ul className="swatches">
            <li><i style={{ background: "#14171A" }} /><span className="data">Forge #14171A</span></li>
            <li><i style={{ background: "#FF5A1F" }} /><span className="data">Molten #FF5A1F</span></li>
            <li><i style={{ background: "#6F7983" }} /><span className="data">Steel #6F7983</span></li>
            <li><i style={{ background: "#EEF0F2", border: "1px solid var(--line)" }} /><span className="data">Zinc #EEF0F2</span></li>
          </ul>
          <ul className="plain brand-notes">
            <li>The name stands for seven core metals and a yard open seven&nbsp;days.</li>
            <li>Its own brand, kept separate from everything else in the&nbsp;group.</li>
            <li><Pending>Not yet verified</Pending>7metals.com.au and sevenmetals.com.au both look unregistered. Neither has been&nbsp;bought.</li>
            <li>Photos on the site are placeholders until real ones are&nbsp;shot.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap brief-wrap">
          <p className="label accent">Risks</p>
          <h2 className="h1">Six risks, each with an&nbsp;answer.</h2>
          <ul className="risks">
            {risks.map((x) => (
              <li key={x.r}>
                <p className="risk">{x.tag && <Pending>{x.tag}</Pending>}{x.r}</p>
                <p className="fix"><span className="label">Answer</span>{x.m}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section band-forge">
        <div className="wrap brief-wrap">
          <p className="label accent">Next steps</p>
          <h2 className="h1">On your yes, this&nbsp;happens.</h2>
          <ol className="next brief-next">
            <li><strong>This week.</strong> Compliance questions go to the lawyer, Consumer Affairs Victoria, EPA Victoria and the&nbsp;accountant.</li>
            <li><strong>This week.</strong> One call to the Colac dealer settles whether Colac is in or&nbsp;out.</li>
            <li><strong>From 11&nbsp;January.</strong> The 15-call offer test runs across the pilot&nbsp;towns.</li>
            <li><strong>By week 4.</strong> Three partners signed, bins out, first collections&nbsp;booked.</li>
          </ol>
          <p className="reply">What we need from you: answers 1 to 5 at the top of this&nbsp;page.</p>
          <a href="#main" className="btn btn-primary btn-lg">Back to the five decisions</a>
        </div>
      </section>

      <section className="section">
        <div className="wrap brief-wrap">
          <p className="label accent">See the site</p>
          <h2 className="h2">What a partner sees</h2>
          <ul className="page-links">
            {pages.map((p) => (<li key={p.href}><Link href={p.href}>{p.label}</Link></li>))}
          </ul>
        </div>
      </section>
    </div>
  );
}
