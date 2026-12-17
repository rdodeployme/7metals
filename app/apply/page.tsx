import type { Metadata } from "next";
import { PageHead } from "@/components/Bits";
import { ApplyForm } from "@/components/ApplyForm";

export const metadata: Metadata = { title: "Become a collector partner", description: "Apply to be the scrap metal collector partner for your town. Takes two minutes." };

export default function Page() {
  return (
    <>
      <PageHead photo="ute" cta={false} label="Apply" title="Become a collector partner." lead="Two minutes. Tell us where you are and what you've got, and we'll come back to you about your area." />
      <section className="section">
        <div className="wrap form-grid">
          <ApplyForm kind="partner" />
          <aside className="panel aside panel-us">
            <p className="label">The deal</p>
            <h2 className="panel-title">Half the steel price. We do the rest.</h2>
            <ul className="ticks">
              <li>50% of the yard price on steel.</li>
              <li>Other metals at rates agreed with you.</li>
              <li>We supply the bins.</li>
              <li>We send the truck.</li>
              <li>You sell only to us.</li>
              <li>Open 7 days.</li>
            </ul>
            <p className="label accent">What happens next</p>
            <ol className="next">
              <li>We look at your town and your set-up. The pilot is within 100&nbsp;km of Geelong; further out, we keep your details for the next stage.</li>
              <li>We call you to talk it through.</li>
              <li>If it fits, we agree the terms and drop the bins.</li>
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
