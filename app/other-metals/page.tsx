import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Exclusions, BigItems, CtaBand, Pending } from "@/components/Bits";

export const metadata: Metadata = { title: "Other metals", description: "Beyond the seven core metals: other metals and metal items we're often asked about." };

const groups = [
  { title: "Other metals", items: ["Zinc", "Tin", "Nickel and nickel alloys", "Bronze and gunmetal", "Cast iron", "Tungsten carbide tips"] },
  { title: "Mixed items", items: ["Electric motors", "Radiators", "Insulated cable", "Hot water units", "Whitegoods", "Compressors"] },
  { title: "Farm and workshop", items: ["Farm equipment and implements", "Tanks and troughs", "Fencing wire and star pickets", "Irrigation pipe", "Trailers and ute trays", "Roofing iron"] },
];

export default function Page() {
  return (
    <>
      <PageHead photo="car" label="Other metals" title="Not one of the seven? Ask us." lead="The seven core metals are what we buy every time. These are the other things people ask about most." />
      <section className="section">
        <div className="wrap">
          <p><Pending>List being finalised</Pending> This is a guide to what we're commonly asked about, not a final acceptance list. Check with us before you load it.</p>
          <div className="three-col lists" data-stagger>
            {groups.map((g) => (
              <div key={g.title} className="panel">
                <h2 className="panel-title">{g.title}</h2>
                <ul className="plain">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="metals-foot">
            <div><BigItems /><p>Most mixed items are made of the seven anyway. See <Link href="/metals/">the 7 metals</Link>.</p></div>
            <Exclusions />
          </div>
        </div>
      </section>
      <CtaBand title="Got a pile of something odd?" body="Tell us what it is when you apply and we'll tell you if we take it." />
    </>
  );
}
