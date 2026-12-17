import type { Metadata } from "next";
import Link from "next/link";
import { PageHead, Exclusions, BigItems, Pending } from "@/components/Bits";
import { ApplyForm } from "@/components/ApplyForm";
import { MetalWall } from "@/components/Home";

export const metadata: Metadata = { title: "Sell your scrap", description: "Got scrap metal in the shed or paddock? Tell us what you've got and where, and we'll point you to the nearest collector partner as they come on." };

export default function Page() {
  return (
    <>
      <PageHead photo="car" cta={false} label="Sell your scrap" title="Scrap in the shed? Sell it locally." lead="You don't need to be a partner. We're signing up collector partners now, so tell us what you've got and where." />
      <section className="section">
        <div className="wrap">
          <p className="label accent">Three steps</p><h2 className="mega">Shed to sold, <span className="accent">close to home.</span></h2>
          <ol className="steps three" data-stagger>
            <li className="step"><span className="step-num">01</span><h3 className="h3">Sort what you can</h3><p>Keep copper, brass and aluminium apart from steel. Sorted metal is worth more than a mixed pile.</p></li>
            <li className="step"><span className="step-num">02</span><h3 className="h3">Tell us where you are</h3><p>Use the form below. We'll point you to the nearest collector partner as they come on.</p></li>
            <li className="step"><span className="step-num">03</span><h3 className="h3">Drop it off or get it picked up</h3><p>Your partner takes it from there. Big load, an old vehicle or a container? Tell us and we'll work out the truck.</p></li>
          </ol>
          <p><Pending>Partner network opening</Pending> We're signing up collector partners now, so your town may not have one yet. Send the form and we'll point you to the nearest one as they come on.</p>
        </div>
      </section>
      <section className="section band-raised">
        <div className="wrap">
          <p className="label accent">What we take</p>
          <h2 className="mega">The seven, <span className="accent">plus the big stuff.</span></h2>
          <p className="label swipe-hint" aria-hidden="true">Swipe to see all seven</p>
          <MetalWall />
          <div className="metals-foot">
            <div><BigItems /><p>Something else? <Link href="/other-metals/">See other metals</Link>.</p></div>
            <Exclusions />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap form-grid">
          <div>
            <p className="label accent">Tell us what you've got</p>
            <h2 className="h1">We'll point you the right way.</h2>
            <ApplyForm kind="seller" />
          </div>
          <aside className="panel aside panel-us">
            <p className="label accent">Thinking bigger?</p>
            <h3 className="h3">Be the collector partner for your town.</h3>
            <p>If you've got space and a ute, you could be the one locals bring their scrap to.</p>
            <Link href="/apply/" className="btn btn-primary">Become a collector partner</Link>
          </aside>
        </div>
      </section>
    </>
  );
}
