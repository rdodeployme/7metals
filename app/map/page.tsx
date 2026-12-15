import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, CtaBand } from "@/components/Bits";
import { PartnerMap } from "@/components/PartnerMap";

export const metadata: Metadata = { title: "Map", description: "Where we're recruiting collector partners: a pilot within 100 km of Geelong, then 200 km, then 300 km." };

export default function Page() {
  return (
    <>
      <PageHead label="The map" title="Find your town. Put your hand up for it." lead="We're recruiting now within 100 km of Geelong. Next comes 200 km, then 300 km. Tap a town to apply or register interest." />
      <section className="section map-section">
        <div className="wrap">
          <PartnerMap />
          <p className="small muted map-note">Proposed areas only. Towns, order and truck runs are a working plan and will change. Distances are road estimates. The solid orange ring is 100&nbsp;km from Geelong in a straight line, and the dashed rings are 200&nbsp;km and 300&nbsp;km. Towns are grouped by road distance.</p>
          <p className="map-note">Outside the pilot area or not listed? <Link href="/apply/">Register your interest</Link> and we'll contact you when we reach your town.</p>
        </div>
      </section>
      <CtaBand title="One partner per patch." body="We're looking for the right person in each town, not a crowd. Get in early for yours." />
    </>
  );
}
