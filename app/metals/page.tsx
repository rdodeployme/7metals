import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, MetalRows, Exclusions, BigItems, CtaBand } from "@/components/Bits";
import { ShareCalculator } from "@/components/ShareCalculator";
import { Photo } from "@/components/Photo";
import { METALS, img } from "@/lib/content";

export const metadata: Metadata = { title: "The 7 metals", description: "Steel, copper, brass, aluminium, stainless, lead and batteries. The seven metals we buy every time, plus old vehicles, boats, shipping containers, farm equipment, wire and gas canisters." };

export default function Page() {
  return (
    <>
      <PageHead photo="tubs" label="The 7 metals" title="Seven metals we buy every time." lead="Steel, copper, brass, aluminium, stainless, lead and batteries. Keep them apart and each one is paid on its own price." />
      <section className="section">
        <div className="wrap">
          <MetalRows />
          <div className="metals-foot">
            <p>Not sure what you've got? <Link href="/other-metals/">See other metals</Link> or tell us about it when you apply.</p>
            <Exclusions />
          </div>
        </div>
      </section>

      <section className="section band-raised">
        <div className="wrap">
          <p className="label accent">Rates</p>
          <h2 className="mega">Steel pays 50%. <span className="accent">The rest we agree with you.</span></h2>
          <p className="lead narrow">Scrap prices move with the market. On steel, partners get 50% of the yard price at the time. On copper, brass, aluminium and the other metals, we agree the rate with you.</p>
          <div className="table-wrap">
            <table className="rates">
              <thead><tr><th>Metal</th><th>What you get</th></tr></thead>
              <tbody>
                {METALS.map((m) => (
                  <tr key={m}><td><span className="metal-dot" style={{ background: `var(--metal-${m})` }} />{m[0].toUpperCase() + m.slice(1)}</td><td className={`data${m === "steel" ? " strong" : ""}`}>{m === "steel" ? "50% of the yard price" : "Rate agreed with you"}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted">Indicative only. No dollar prices are shown here because yard prices change with the market. Ask us for the current steel price when you apply.</p>
          <div className="calc-wrap"><ShareCalculator /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo name={img.car} alt="An old car body and a stack of batteries in a paddock" />
          <div>
            <p className="label accent">The big stuff</p>
            <h2 className="h1 h1-tight">Old vehicles, boats, containers.&nbsp;Yes.</h2>
            <p className="lead">If it's mostly metal and too big for the ute, we still want it. Paddock bombs, old boats, shipping containers, farm equipment, wire and empty gas canisters.</p>
            <BigItems />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
