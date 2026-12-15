import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PageHead, CtaBand, Pending } from "@/components/Bits";

export const metadata: Metadata = { title: "FAQ and compliance", description: "Straight answers on the collector partner deal, pay, bins, what we take and the rules." };

const deal: [string, ReactNode][] = [
  ["What is a collector partner?", "The local person or business that gathers scrap metal for their town and district. We drop you bins, or send a truck for what you've stored. You're not running a yard for us and you're not buying a franchise."],
  ["How much do I get paid?", "50% of the published yard price for each metal, on every load. Steel is paid on the steel price, copper on the copper price, and so on."],
  ["What does it cost me to start?", "We supply the bins and send the truck. You bring the space, your time and your local contacts."],
  ["Can I sell to other scrap buyers as well?", "No. Collector partners sell their scrap only to us. That's what makes it worth us supplying bins and sending a truck to your town."],
  ["How do I collect the metal?", "However suits you. Locals can drop it at your place, or you can do your own runs around the district, or both."],
  ["What do I need?", "Room for a bin or a stockpile, a spot a truck can get in and out of, and ideally a ute or trailer."],
  ["Where are you recruiting?", "Within about 300\u00a0km of Geelong, town by town. The map shows the working plan, and you can apply from anywhere in that range."],
  ["When are you open?", "Seven days a week."],
];
const metals: [string, ReactNode][] = [
  ["Which metals do you take?", "Seven every time: steel, copper, brass, aluminium, stainless, lead and batteries. Other metals are on the other metals page."],
  ["Do you take car bodies and old vehicles?", "Yes."],
  ["What about bigger items?", "Yes. We take old vehicles, boats, shipping containers, farm equipment, and wire and cable."],
  ["Do you take gas canisters?", "Yes, we take gas canisters. The conditions they need to meet before we collect them are listed under compliance and terms below."],
  ["What don't you take?", "Asbestos and hazardous waste. Keep them out of the bin."],
  ["Do I have to sort it?", "Keep the seven metals apart as you go. Each one is weighed and paid on its own price, so sorted metal pays better than a mixed pile."],
];
const pending: [string, ReactNode][] = [
  ["When and how am I paid?", "Payment timing and method are being finalised and will be written into the partner agreement before you start."],
  ["Is there a minimum load?", "Minimum load sizes and pick-up turnaround are being worked out by distance and metal. Steel, vehicles and other bulky items need to go as full loads to be worth the haul. Details will be confirmed with you for your town."],
  ["Do I need a licence or registration?", "Dealing in scrap metal is regulated in Victoria, and a collector partner may need to register as a second-hand dealer. We're getting this confirmed and will tell you exactly what applies before you take any metal."],
  ["Can I pay or be paid in cash?", "Victoria restricts cash for scrap metal. We're confirming how the rules apply to partners and to the people selling to them. Assume no cash until we confirm."],
  ["Are there rules about storing scrap at my place?", "Storing waste metal from other properties can need permission or registration from EPA Victoria, depending on how much you hold. We're confirming what applies to partner sites."],
  ["How do vehicles and boats need to be prepared?", "The conditions for fluids, tyres, fuel and LPG tanks are being confirmed."],
  ["What condition do gas canisters need to be in?", "We take gas canisters, but the conditions are still being confirmed, for example whether they must be empty or have valves removed. Check with us before you load any."],
  ["Which batteries do you take?", "Lead-acid vehicle batteries are the core. Other battery types are being confirmed."],
];

function Group({ items, tag }: { items: [string, ReactNode][]; tag?: boolean }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details key={q}>
          <summary><span>{q}</span></summary>
          <div className="faq-a">{tag && <Pending />}<p>{a}</p></div>
        </details>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHead label="FAQ and compliance" title={"Straight\u00a0answers."} lead="What's settled, and what we're still confirming. Nothing here is dressed up." />
      <section className="section">
        <div className="wrap faq-wrap">
          <h2 className="h2">The deal</h2>
          <Group items={deal} />
          <h2 className="h2">Metals</h2>
          <Group items={metals} />
          <h2 className="h2" id="compliance">Compliance and terms</h2>
          <p className="notice"><Pending /> Everything in this section is still being confirmed with regulators and advisers. It is not legal advice, and nothing here is final until it's in your partner agreement.</p>
          <Group items={pending} tag />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
