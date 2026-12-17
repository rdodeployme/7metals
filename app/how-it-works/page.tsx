import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Steps, CtaBand, Pending } from "@/components/Bits";
import { Photo } from "@/components/Photo";
import { img } from "@/lib/content";

export const metadata: Metadata = { title: "How it works", description: "Four steps: we drop the bin, you fill it, we send the truck, we pay you 50% of the yard price on steel, and agreed rates on other metals." };

export default function Page() {
  return (
    <>
      <PageHead photo="truck" label="How it works" title="We drop the bin. You fill it. We send the truck. We pay you." lead="You just get the metal together in one place, or have the load ready. We do all the hard work: the bins, the truck, the loading and the haul." />
      <section className="section">
        <div className="wrap"><p className="label accent">Four steps</p><h2 className="mega">Your part is <span className="accent">step two.</span></h2><Steps /></div>
      </section>

      <section className="section band-raised">
        <div className="wrap split">
          <Photo name={img.bin} alt="A graphite bin of sorted steel beside a shearing shed" ratio="16 / 10" />
          <div>
            <p className="label accent">Two ways to collect</p>
            <h2 className="h1">Fill a bin, or store it and call the truck.</h2>
            <ul className="who">
              <li><strong>Bin at your place</strong><span>We drop bins and swap them when they're full. Best when locals bring scrap to you through the week.</span></li>
              <li><strong>Stored and collected</strong><span>Stack it in your yard or shed. When there's a load, we send a truck to pick up what you've stored.</span></li>
            </ul>
            <p>Either way you can gather it how you like: locals dropping off, or your own runs around the district.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap two-col" data-stagger>
          <div className="panel panel-us">
            <p className="label">What we do</p>
            <h2 className="panel-title">The hard work.</h2>
            <ul className="ticks">
              <li>Supply the bins.</li>
              <li>Send the truck and do the loading.</li>
              <li>Cover the haul.</li>
              <li>Weigh each metal and give you the docket.</li>
              <li>Pay you 50% of the yard price on steel.</li>
              <li>Agree a rate with you on the other metals.</li>
              <li>Work 7 days.</li>
            </ul>
          </div>
          <div className="panel panel-you">
            <p className="label">What you do</p>
            <h2 className="panel-title">Get it together.</h2>
            <ul className="ticks">
              <li>Give us a spot a truck can reach.</li>
              <li>Collect scrap from your town and district.</li>
              <li>Keep the seven metals apart. Sorted metal pays better than mixed.</li>
              <li>Keep out what we don't take: asbestos and hazardous waste.</li>
              <li>Sell your scrap only to us.</li>
              <li>Tell us when there's a load.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section band-raised">
        <div className="wrap split reverse">
          <div>
            <p className="label accent">The docket</p>
            <h2 className="h1">Every load weighed. Every metal priced on its own.</h2>
            <p className="lead">Steel is weighed as steel and copper as copper. Your docket lists each metal, its weight and its rate, so you can check the sum yourself.</p>
            <p><Pending>Being finalised</Pending> Payment timing, minimum load sizes and pick-up turnaround are set out in the partner agreement before you start. See the <Link href="/faq/">FAQ</Link>.</p>
          </div>
          <Photo name={img.docket} alt="A driver and partner checking a weigh docket in a farm driveway" />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
