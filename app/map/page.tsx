import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, CtaBand } from "@/components/Bits";
import { PartnerMap } from "@/components/PartnerMap";

export const metadata: Metadata = { title: "Map", description: "Where we're recruiting collector partners: a pilot within 100 km of Geelong, then 200 km, then 300 km." };

export default function Page() {
  return (
    <>
      <PageHead photo="bin" cta={false} label="The map" title="Find your town. Put your hand up for it." lead="We're recruiting now within 100 km of Geelong. Next comes 200 km, then 300 km. Tap a town to apply or register interest." />
      <section className="section map-section">
        <div className="wrap">
          <PartnerMap />
          <p className="small muted map-note">Proposed areas only. Towns, order and truck runs are a working plan and will change. Distances are road estimates. Stages are by road distance from Geelong: 100&nbsp;km, 200&nbsp;km and 300&nbsp;km. The rings are a guide to each stage, with the solid orange ring marking the pilot. Small grey towns are not in a stage yet. You can register interest there and we'll contact you if that changes.</p>
          <p className="map-note">Outside the pilot area or not listed? <Link href="/apply/">Register your interest</Link> and we'll contact you when we reach your town.</p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
