import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, CtaBand } from "@/components/Bits";
import { PartnerMap } from "@/components/PartnerMap";

export const metadata: Metadata = { title: "Map", description: "Where we're recruiting collector partners across regional Victoria, within about 300 km of Geelong." };

export default function Page() {
  return (
    <>
      <PageHead label="The map" title="Find your town. Put your hand up for it." lead="We're recruiting collector partners town by town within about 300 km of Geelong. Tap a town to apply for it." />
      <section className="section map-section">
        <div className="wrap">
          <PartnerMap />
          <p className="small muted map-note">Proposed areas only. Towns, order and truck runs are a working plan and will change. Distances are road estimates. The dashed line is about 300&nbsp;km from Geelong, and orange lines are the first truck runs we're planning.</p>
          <p className="map-note">Town not listed? <Link href="/apply/">Apply anyway</Link>. A good partner can move a town up the list.</p>
        </div>
      </section>
      <CtaBand title="One partner per patch." body="We're looking for the right person in each town, not a crowd. Get in early for yours." />
    </>
  );
}
