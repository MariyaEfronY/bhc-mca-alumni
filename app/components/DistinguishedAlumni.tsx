"use client";
import { useRef } from "react";
import { distinguished } from "../data/college";
import Reveal from "./Reveal";
import SmartImage from "./SmartImage";

export default function DistinguishedAlumni() {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => rail.current?.scrollBy({ left: dir * 300, behavior: "smooth" });

  return (
    <section className="section dist-section" id="distinguished">
      <Reveal>
        <div className="section-tag">Distinguished alumni</div>
        <h2>Graduates who lead the way</h2>
        <p className="section-description">A few of the Heberites featured on the college website.</p>
      </Reveal>
      <div className="rail-controls">
        <button aria-label="Previous" onClick={() => scroll(-1)}>←</button>
        <button aria-label="Next" onClick={() => scroll(1)}>→</button>
      </div>
      <div className="rail" ref={rail}>
        {distinguished.map((p) => (
          <article className="dist-card" key={p.name}>
            <div className="dist-photo"><SmartImage src={p.image} alt={p.name} /></div>
            <h3>{p.name}</h3>
            <p>{p.title}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
