import Link from "next/link";
import type { ReactNode } from "react";
import { METALS, metalInfo, steps, exclusions, bigItems, img } from "@/lib/content";
import { asset } from "@/site.config";
import { MetalIcon } from "./MetalIcon";
import { Hept, Ticker } from "./Home";

export function Pending({ children = "Pending confirmation" }: { children?: ReactNode }) {
  return <span className="pending">{children}</span>;
}

export function PageHead({ label, title, lead, photo = "truck", cta = true }: { label: string; title: string; lead?: ReactNode; photo?: keyof typeof img; cta?: boolean }) {
  const parts = title.split(/(?<=[.?!])\s+/);
  const base = asset(`/brand/images/${img[photo]}`);
  return (
    <section className="band-forge page-head has-photo">
      <img className="head-bg" src={`${base}-1600.jpg`} srcSet={`${base}-800.jpg 800w, ${base}-1600.jpg 1600w`} sizes="100vw" alt="" fetchPriority="high" />
      <div className="wrap">
        <p className="label accent">{label}</p>
        <h1 className="h1">{parts.map((t, i) => (<span key={t} className={parts.length > 1 && i === parts.length - 1 ? "accent" : ""}>{t}{i < parts.length - 1 ? " " : ""}</span>))}</h1>
        {lead && <p className="lead head-lead">{lead}</p>}
        {cta && <div className="btn-row"><Link href="/apply/" className="btn btn-primary btn-lg btn-arrow">Become a collector partner</Link></div>}
      </div>
      <Ticker />
    </section>
  );
}

export function Steps() {
  return (
    <ol className="steps" data-stagger>
      {steps.map((s, i) => (
        <li key={s.title} className="step">
          <span className="step-num">0{i + 1}</span>
          <h3 className="h3">{s.title}</h3>
          <p>{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function MetalsGrid({ detail = false }: { detail?: boolean }) {
  return (
    <ul className={`metals-grid${detail ? " detail" : ""}`}>
      {METALS.map((m, i) => (
        <li key={m} className="metal-card">
          <span className="metal-chip" style={{ background: `var(--metal-${m})` }} />
          <MetalIcon metal={m} size={detail ? 56 : 44} />
          <p className="label">0{i + 1} / {m}</p>
          {detail && (
            <>
              <p className="metal-blurb">{metalInfo[m].blurb}</p>
              <p className="small muted">{metalInfo[m].examples}</p>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export function BigItems() {
  return (
    <div className="big-items">
      <p className="label">And the big stuff</p>
      <ul>{bigItems.map((b) => (<li key={b}>{b}</li>))}</ul>
      <p className="small muted"><strong>Gas canisters must be empty.</strong></p>
    </div>
  );
}

export function Exclusions() {
  return (
    <div className="exclusions">
      <p className="label">We don't take</p>
      <ul>
        {exclusions.map((e) => (<li key={e}><span className="x" aria-hidden="true">×</span>{e}</li>))}
      </ul>
    </div>
  );
}

export function CtaBand({ title = "Want the bin in your town?", body = "Tell us where you are and what space you've got. We'll come back to you about your area." }: { title?: string; body?: string }) {
  return (
    <section className="band-accent">
      <Hept className="cta-form" />
      <div className="wrap cta-row">
        <div>
          <h2 className="h1">{title}</h2>
          <p className="lead">{body}</p>
        </div>
        <Link href="/apply/" className="btn btn-ink btn-lg btn-arrow">Become a collector partner</Link>
      </div>
    </section>
  );
}

// The seven metals as full-width colour rows, with what to look for in each.
export function MetalRows() {
  return (
    <ol className="mrows" data-stagger>
      {METALS.map((m, i) => (
        <li key={m} className={`mrow wall-${m}`}>
          <div className="mrow-tile" style={{ background: `var(--metal-${m})` }}>
            <span className="wall-num">0{i + 1}</span>
            <MetalIcon metal={m} size={56} />
            <strong>{m}</strong>
          </div>
          <div className="mrow-body">
            <p className="mrow-blurb">{metalInfo[m].blurb}</p>
            <p className="label">Look for</p>
            <p className="mrow-ex">{metalInfo[m].examples}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
