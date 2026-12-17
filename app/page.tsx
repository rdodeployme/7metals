import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Exclusions, BigItems, CtaBand } from "@/components/Bits";
import { ShareCalculator } from "@/components/ShareCalculator";
import { Ticker, MetalWall, Stages } from "@/components/Home";
import { JobsStory } from "@/components/JobsStory";
import { ScrollWords } from "@/components/ScrollWords";
import { img } from "@/lib/content";
import { asset, brand } from "@/site.config";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Home() {
  const hero = asset(`/brand/images/${img.hero}`);
  return (
    <>
      <section className="band-forge hero hero-full">
        <img className="hero-bg" src={`${hero}-1600.jpg`} srcSet={`${hero}-800.jpg 800w, ${hero}-1600.jpg 1600w`} sizes="100vw" alt="" fetchPriority="high" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="label accent hero-label"><span>Collector partners wanted</span> <span>Regional Victoria</span></p>
            <h1 className="display hero-title"><span>We drop the bin.</span> <span>You fill it.</span> <span className="accent">We pay you.</span></h1>
            <p className="lead"><strong>You just get the metal together. We do all the hard work.</strong> Our bins, our truck, our loading, our haul. You get half the yard price on steel, and a rate we agree with you on everything else.</p>
            <div className="btn-row">
              <Link href="/apply/" className="btn btn-primary btn-lg btn-arrow">Become a collector partner</Link>
              <Link href="/how-it-works/" className="btn btn-ghost btn-lg">See how it works</Link>
            </div>
          </div>
          <dl className="docket" aria-label="The deal at a glance">
            <div className="docket-head"><dt>The deal</dt><dd>No. 0007</dd></div>
            <div><dt>Bins</dt><dd>We supply</dd></div>
            <div><dt>Truck</dt><dd>We send</dd></div>
            <div><dt>Loading</dt><dd>We do it</dd></div>
            <div className="docket-total"><dt>Steel</dt><dd>50% to you</dd></div>
          </dl>
        </div>
        <Ticker />
      </section>

      <section className="band-forge facts-band">
        <div className="wrap">
          <dl className="hero-facts">
            <div><dt className="price" data-count="50" data-suf="%">50%</dt><dd>of the yard price on steel, paid to you</dd></div>
            <div><dt className="price" data-count="7">7</dt><dd>core metals we buy every time</dd></div>
            <div><dt className="price" data-count="7">7</dt><dd>days a week we're open</dd></div>
            <div><dt className="price">$0</dt><dd>for the bins. We supply them</dd></div>
          </dl>
        </div>
      </section>

      <section className="section statement-section">
        <div className="wrap" data-norv>
          <ScrollWords lines={[{ text: "You just get the metal together." }, { text: "We do all the hard work.", accent: true }]} />
        </div>
      </section>

      <section className="section band-raised jobs-section">
        <div className="wrap">
          <JobsStory />
          <Link href="/how-it-works/" className="text-link">More on how it works</Link>
        </div>
      </section>

      <section className="section band-forge earn">
        <div className="wrap earn-grid">
          <div>
            <p className="label accent">What you earn</p>
            <p className="earn-num" aria-hidden="true"><span data-count="50" data-suf="%">50%</span></p>
            <div className="splitbar" aria-hidden="true"><span className="split-you"><b>You</b> half the steel price</span><span className="split-us"><b>Us</b> bins, truck, loading, haul</span></div>
            <h2 className="h1">Half the steel price. All of the pick-up handled.</h2>
            <p className="lead">Steel is most of every load, and you get {brand.share}% of the yard price for it. Copper, brass, aluminium and the other metals are worth more, so we agree those rates with you.</p>
            <ul className="ticks ticks-dark">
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
          <h2 className="mega">The seven we buy <span className="accent">every time.</span></h2>
          <p className="label swipe-hint" aria-hidden="true">Swipe to see all seven</p>
          <MetalWall />
          <div className="metals-foot">
            <div><BigItems /><p>Got something else? <Link href="/other-metals/">See other metals</Link>.</p></div>
            <Exclusions />
          </div>
        </div>
      </section>

      <section className="band-forge section days-section">
        <img className="break-bg" src={asset(`/brand/images/${img.truck}-1600.jpg`)} alt="" loading="lazy" />
        <div className="wrap">
          <p className="label accent">Seven days</p>
          <h2 className="mega">Open every day <span className="accent">of the week.</span></h2>
          <ul className="days" data-stagger>
            {days.map((d) => (
              <li key={d}><span className="hept"><span className="label">{d}</span></span><span className="data">Open</span></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <p className="label accent">Who it suits</p>
          <h2 className="mega">Got space, a ute and <span className="accent">people who know you?</span></h2>
          <p className="lead">You don't need to run a scrap yard. You need room for a bin and a reason for locals to drop by.</p>
          <div className="suits">
            <Photo name={img.ute} alt="A collector partner unloading copper from a ute" ratio="4 / 3" />
            <ul className="suit-cards" data-stagger>
              <li><span className="job-num">01</span><strong>Farmers</strong><span>A corner of the yard and a district full of old fencing and machinery.</span></li>
              <li><span className="job-num">02</span><strong>Tradies</strong><span>Offcuts, strip-outs and hot water units, every week.</span></li>
              <li><span className="job-num">03</span><strong>Small operators</strong><span>Already doing tip runs, clean-ups or deliveries around town.</span></li>
              <li><span className="job-num">04</span><strong>Yard owners</strong><span>Hardstand, a gate and a truck that can get in and out.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section band-forge where">
        <div className="wrap">
          <p className="label accent">Where</p>
          <h2 className="mega">Starting within <span className="accent">100&nbsp;km of&nbsp;Geelong.</span></h2>
          <p className="lead">The pilot is recruiting collector partners within 100&nbsp;km of Geelong now. Next we go out to 200&nbsp;km, then 300&nbsp;km. Pick your town and put your hand up for it.</p>
          <Stages />
          <Link href="/map/" className="btn btn-primary btn-lg btn-arrow">Find your town on the map</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <Photo name={img.tubs} alt="Sorted scrap metals in separate tubs" />
          <div>
            <p className="label accent">Just got scrap to sell?</p>
            <h2 className="h1">Sell it close to&nbsp;home.</h2>
            <p className="lead">You don't have to be a partner to clear out the shed. We're signing up collector partners now. Tell us what you've got and we'll point you to the nearest one as they come on.</p>
            <Link href="/sell-scrap/" className="btn btn-outline btn-lg btn-arrow">Sell your scrap</Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
