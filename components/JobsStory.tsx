"use client";
import { useEffect, useRef, useState } from "react";

const jobs = [
  { who: "You", title: "Get the metal\u00a0together", body: "Locals drop it to you, or you do your own runs. Pile it or bin it." },
  { who: "Us", title: "Supply the bins", body: "Dropped at your place. No cost to you." },
  { who: "Us", title: "Send the truck", body: "Tell us there's a load and we come to you." },
  { who: "Us", title: "Do the loading", body: "Our gear, our driver. You stand back." },
  { who: "Us", title: "Haul it to Geelong", body: "Every kilometre is on us." },
  { who: "Us", title: "Weigh it", body: "On our weighbridge, metal by metal, with a docket." },
  { who: "Us", title: "Pay you", body: "50% of the yard price on steel. Agreed rates on the rest." },
];

// Seven jobs as a scroll story: the big number on the left follows the job you are reading.
export function JobsStory() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const rows = Array.from(list.current?.children || []) as HTMLElement[];
    let raf = 0;
    const run = () => {
      raf = 0;
      const mid = window.innerHeight * 0.5;
      let best = 0, d = Infinity;
      rows.forEach((r, i) => { const b = r.getBoundingClientRect(); const k = Math.abs((b.top + b.bottom) / 2 - mid); if (k < d) { d = k; best = i; } });
      setActive(best);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  const you = jobs[active].who === "You";
  return (
    <div className="story" data-norv>
      <div className="story-side">
        <p className="label accent">How it works</p>
        <h2 className="mega">Seven jobs. <span className="accent">You do one.</span></h2>
        <div className={`story-count${you ? " is-you" : ""}`} aria-hidden="true">
          <span className="story-num">0{active + 1}</span>
          <span className="story-meta"><b>{you ? "Your job" : "Our job"}</b><i>of 07</i></span>
        </div>
        <div className="story-dots" aria-hidden="true">
          {jobs.map((j, i) => (<span key={j.title} className={i === active ? "on" : i < active ? "past" : ""} />))}
        </div>
      </div>
      <ol className="story-list" ref={list}>
        {jobs.map((j, i) => (
          <li key={j.title} className={`story-row${i === active ? " on" : ""}${j.who === "You" ? " you" : ""}`} style={{ "--i": i } as React.CSSProperties}>
            <div className="story-top"><span className="job-num">0{i + 1}</span><span className="job-who">{j.who === "You" ? "You" : "Us"}</span></div>
            <h3>{j.title}</h3>
            <p>{j.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
