"use client";
import { useEffect, useState } from "react";
import towns from "@/data/towns.json";
import { METALS } from "@/lib/content";
import { brand } from "@/site.config";
import { BrandName } from "./Logo";

type Status = "idle" | "sending" | "sent" | "preview" | "error";

export function ApplyForm({ kind }: { kind: "partner" | "seller" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [town, setTown] = useState("");
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("town");
    if (t) setTown(t);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("company")) return; // honeypot
    if (!brand.formEndpoint) { setStatus("preview"); return; }
    setStatus("sending");
    try {
      const res = await fetch(brand.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      setStatus(res.ok || res.type === "opaque" ? "sent" : "error");
    } catch { setStatus("error"); }
  }

  if (status === "sent") return (
    <div className="form-done" role="status">
      <p className="label accent">Got it</p>
      <h2 className="h2">Thanks. We have your details.</h2>
      <p>We'll be in touch about {town || "your area"}.</p>
    </div>
  );
  if (status === "preview") return (
    <div className="form-done" role="status">
      <p className="label accent">Preview site</p>
      <h2 className="h2">Nothing was sent.</h2>
      <p>This site is still a preview, so this form isn't connected yet and your details have not gone anywhere.</p>
      <button className="btn btn-outline" onClick={() => setStatus("idle")}>Back to the form</button>
    </div>
  );

  const partner = kind === "partner";
  return (
    <form className="form" onSubmit={onSubmit} name={partner ? "partner-application" : "scrap-enquiry"}>
      <input type="hidden" name="form" value={partner ? "partner-application" : "scrap-enquiry"} />
      <p className="hp" aria-hidden="true"><label>Company <input name="company" tabIndex={-1} autoComplete="off" /></label></p>
      <div className="field-row">
        <label className="field"><span>Your name</span><input name="name" required autoComplete="name" /></label>
        <label className="field"><span>Mobile</span><input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
      </div>
      <div className="field-row">
        <label className="field"><span>Email <em>(optional)</em></span><input name="email" type="email" autoComplete="email" /></label>
        <label className="field"><span>Town or nearest town</span>
          <input name="town" required list="town-list" value={town} onChange={(e) => setTown(e.target.value)} />
          <datalist id="town-list">{towns.map((t) => <option key={t.name} value={t.name} />)}</datalist>
        </label>
      </div>
      {partner ? (
        <>
          <fieldset className="field">
            <legend>What describes you best?</legend>
            <div className="choices">
              {["Farmer", "Tradie", "Small operator", "Yard owner", "Other"].map((o) => (
                <label key={o} className="choice"><input type="radio" name="type" value={o} required /><span>{o}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset className="field">
            <legend>What have you got? <em>(tick any)</em></legend>
            <div className="choices">
              {["Space for a bin", "A shed or yard to store metal", "A ute or truck", "A trailer", "Truck access to the property"].map((o) => (
                <label key={o} className="choice"><input type="checkbox" name="has" value={o} /><span>{o}</span></label>
              ))}
            </div>
          </fieldset>
          <fieldset className="field">
            <legend>How would you collect?</legend>
            <div className="choices">
              {["Locals drop off to me", "I'd do my own runs", "Both"].map((o) => (
                <label key={o} className="choice"><input type="radio" name="collect" value={o} /><span>{o}</span></label>
              ))}
            </div>
          </fieldset>
        </>
      ) : (
        <fieldset className="field">
          <legend>What metal have you got? <em>(tick any)</em></legend>
          <div className="choices">
            {[...METALS, "old vehicle", "boat", "shipping container", "farm equipment", "wire", "empty gas canisters", "something else"].map((o) => (
              <label key={o} className="choice"><input type="checkbox" name="metals" value={o} /><span>{o[0].toUpperCase() + o.slice(1)}</span></label>
            ))}
          </div>
        </fieldset>
      )}
      <label className="field"><span>{partner ? "Anything else we should know?" : "Roughly how much, and where is it?"} <em>(optional)</em></span><textarea name="message" rows={4} /></label>
      {status === "error" && <p className="form-error" role="alert">That didn't send. Check your connection and try again.</p>}
      <button className="btn btn-primary btn-lg" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : partner ? "Send my application" : "Send my enquiry"}
      </button>
      <p className="small muted">We only use your details to contact you about <BrandName />.</p>
    </form>
  );
}
