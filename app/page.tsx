import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Steps, MetalsGrid, Exclusions, BigItems, CtaBand } from "@/components/Bits";
import { ShareCalculator } from "@/components/ShareCalculator";
import { img } from "@/lib/content";
import { brand } from "@/site.config";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Home() {
  return (
    <>
      <section className="band-forge hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="label accent">Collector partners wanted · Regional Victoria</p>
            <h1 className="display hero-title"><span>We drop the bin.</span> <span>You fill it.</span> <span className="accent">We pay you.</span></h1>
            <p className="lead"><strong>You just get the metal together. We do all the hard work.</strong> Our bins, our truck, our loading, our haul. You get half the yard price on steel, and a rate we agree with you on everything else.</p>
            <div className="btn-row">
              <Link href="/apply/" className="btn btn-primary btn-lg">Become a collector partner</Link>
              <Link href="/how-it-works/" className="btn btn-ghost btn-lg">See how it works</Link>
            </div>
          </div>
          <div className="hero-photo">
            <Photo name={img.hero} alt="A truck collecting a full scrap bin beside a farm shed" ratio="16 / 10" priority sizes="(min-width: 900px) 55vw, 100vw" />
          </div>
        </div>
        <div className="wrap">
          <div className="parts">
            <div className="part">
              <p className="label">Your part</p>
              <p className="part-title">Get it together.</p>
              <p>Gather the scrap in one place, or have a load ready. That's it.</p>
            </div>
            <div className="part part-us">
              <p className="label">Our part</p>
              <p className="part-title">Everything else.</p>
              <ul>
                <li>Bins dropped at your place</li>
                <li>Truck sent, and we load it</li>
                <li>Haul back to Geelong</li>
                <li>Weighed, docketed and paid</li>
              </ul>
            </div>
          </div>
          <dl className="hero-facts">
            <div><dt className="price">50%</dt><dd>of the yard price on steel, paid to you</dd></div>
            <div><dt className="price">7</dt><dd>core metals we buy every time</dd></div>
            <div><dt className="price">7</dt><dd>days a week we're open</dd></div>
            <div><dt className="price">$0</dt><dd>for the bins. We supply them</dd></div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="label accent">How it works</p>
          <h2 className="h1">Four steps. Only one of them is yours.</h2>
          <Steps />
          <Link href="/how-it-works/" className="text-link">More on how it works</Link>
        </div>
      </section>

      <section className="section band-raised">
        <div className="wrap split">
          <div>
            <p className="label accent">What you earn</p>
            <h2 className="h1">Half the steel price. All of the pick-up handled.</h2>
            <p className="lead">Steel is most of every load, and you get {brand.share}% of the yard price for it. Copper, brass, aluminium and the other metals are worth more, so we agree those rates with you.</p>
            <ul className="ticks">
              <li>We supply the bins.</li>
              <li>We send the truck, do the loading and cover the haul.</li>
              <li>Each metal is weighed and paid on its own rate.</li>
              <li>You sell your scrap only to us. That's the deal that makes the truck worth sending.</li>
            </ul>
          </div>
          <ShareCalculator />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="label accent">Seven metals</p>
          <h2 className="h1">The seven we buy every time.</h2>
          <MetalsGrid />
          <div className="metals-foot">
            <div><BigItems /><p>Got something else? <Link href="/other-metals/">See other metals</Link>.</p></div>
            <Exclusions />
          </div>
        </div>
      </section>

      <section className="band-forge section">
        <div className="wrap">
          <p className="label accent">Seven days</p>
          <h2 className="h1">Open every day of the week.</h2>
          <ul className="days">
            {days.map((d) => (
              <li key={d}><span className="hept"><span className="label">{d}</span></span><span className="data">Open</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo name={img.ute} alt="A collector partner unloading copper from a ute" />
          <div>
            <p className="label accent">Who it suits</p>
            <h2 className="h1">Got space, a ute and people who know you?</h2>
            <p className="lead">You don't need to run a scrap yard. You need room for a bin and a reason for locals to drop by.</p>
            <ul className="who">
              <li><strong>Farmers</strong><span>A corner of the yard and a district full of old fencing and machinery.</span></li>
              <li><strong>Tradies</strong><span>Offcuts, strip-outs and hot water units, every week.</span></li>
              <li><strong>Small operators</strong><span>Already doing tip runs, clean-ups or deliveries around town.</span></li>
              <li><strong>Yard owners</strong><span>Hardstand, a gate and a truck that can get in and out.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section band-raised">
        <div className="wrap split reverse">
          <div>
            <p className="label accent">Where</p>
            <h2 className="h1">Starting within 100&nbsp;km of Geelong.</h2>
            <p className="lead">The pilot is recruiting collector partners within 100&nbsp;km of Geelong now. Next we go out to 200&nbsp;km, then 300&nbsp;km. Find your town on the map and put your hand up for it.</p>
            <Link href="/map/" className="btn btn-outline btn-lg">Open the map</Link>
          </div>
          <Photo name={img.truck} alt="A white truck on a long straight road through the Wimmera" ratio="16 / 10" />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo name={img.tubs} alt="Sorted scrap metals in separate tubs" />
          <div>
            <p className="label accent">Just got scrap to sell?</p>
            <h2 className="h1">Sell it close to&nbsp;home.</h2>
            <p className="lead">You don't have to be a partner to clear out the shed. We're signing up collector partners now. Tell us what you've got and we'll point you to the nearest one as they come on.</p>
            <Link href="/sell-scrap/" className="btn btn-outline btn-lg">Sell your scrap</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
