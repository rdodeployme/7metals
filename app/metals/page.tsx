import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, MetalsGrid, Exclusions, CtaBand, Pending } from "@/components/Bits";
import { ShareCalculator } from "@/components/ShareCalculator";
import { Photo } from "@/components/Photo";
import { METALS, img } from "@/lib/content";

export const metadata: Metadata = { title: "The 7 metals", description: "Steel, copper, brass, aluminium, stainless, lead and batteries. The seven metals we buy every time, plus car bodies." };

export default function Page() {
  return (
    <>
      <PageHead label="The 7 metals" title="Seven metals we buy every time." lead="Steel, copper, brass, aluminium, stainless, lead and batteries. Keep them apart and each one is paid on its own price." />
      <section className="section">
        <div className="wrap">
          <MetalsGrid detail />
          <div className="metals-foot">
            <p>Not sure what you've got? <Link href="/other-metals/">See other metals</Link> or send us a photo when you apply.</p>
            <Exclusions />
          </div>
        </div>
      </section>

      <section className="section band-raised">
        <div className="wrap">
          <p className="label accent">Rates</p>
          <h2 className="h1">Published price in. Half to you.</h2>
          <p className="lead narrow">Scrap prices move with the market, so we publish the yard price for each metal and pay partners 50% of it. <Pending>Prices not yet published</Pending></p>
          <div className="table-wrap">
            <table className="rates">
              <thead><tr><th>Metal</th><th>Published yard price</th><th>Partner share</th></tr></thead>
              <tbody>
                {METALS.map((m) => (
                  <tr key={m}><td><span className="metal-dot" style={{ background: `var(--metal-${m})` }} />{m[0].toUpperCase() + m.slice(1)}</td><td className="data">To be published</td><td className="data strong">50%</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="small muted">Indicative layout only. No prices are shown until the first rates are published. Prices are per tonne or per kilogram by metal and change with the market.</p>
          <div className="calc-wrap"><ShareCalculator /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo name={img.car} alt="An old car body and a stack of batteries in a paddock" />
          <div>
            <p className="label accent">Car bodies</p>
            <h2 className="h1">Yes, we take car bodies.</h2>
            <p className="lead">Paddock bombs, wrecks and shells all count as steel on the docket.</p>
            <p><Pending /> How car bodies need to be prepared (fluids, tyres and LPG tanks) is being confirmed and will be listed here.</p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
