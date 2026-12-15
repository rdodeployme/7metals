"use client";
import { useState } from "react";

const fmt = (n: number) => n.toLocaleString("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });

export function ShareCalculator() {
  const [price, setPrice] = useState(NaN);
  const [tonnes, setTonnes] = useState(5);
  const p = Number.isFinite(price) ? Math.max(0, price) : 0;
  const t = Number.isFinite(tonnes) ? Math.max(0, tonnes) : 0;
  return (
    <div className="calc">
      <p className="label accent">Work out a steel load</p>
      <div className="calc-fields">
        <label>
          <span className="small">Steel yard price, per tonne</span>
          <span className="calc-input"><span className="data">$</span><input type="number" inputMode="decimal" min={0} step={10} placeholder="Enter a price" value={Number.isNaN(price) ? "" : price} onChange={(e) => setPrice(parseFloat(e.target.value))} /></span>
        </label>
        <label>
          <span className="small">Tonnes of steel on the truck</span>
          <span className="calc-input"><input type="number" inputMode="decimal" min={0} step={0.5} value={Number.isNaN(tonnes) ? "" : tonnes} onChange={(e) => setTonnes(parseFloat(e.target.value))} /><span className="data">t</span></span>
        </label>
      </div>
      <div className="calc-out" aria-live="polite">
        <div><p className="label">Your 50%, per tonne</p><p className="price">{p ? fmt(p / 2) : "$ –"}</p></div>
        <div><p className="label">Paid to you for the load</p><p className="price big">{p ? fmt((p / 2) * t) : "$ –"}</p></div>
      </div>
      <p className="small calc-note">Example only, not a quote. Put in any steel price and weight. Copper, brass and the other metals are worth many times more per tonne, and we agree those rates with you.</p>
    </div>
  );
}
