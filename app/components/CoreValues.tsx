"use client";
import { useState } from "react";
import { coreValues } from "../data/college";
import Reveal from "./Reveal";

export default function CoreValues() {
  const [active, setActive] = useState(0);
  const v = coreValues[active];

  return (
    <section className="section values-section" id="values">
      <Reveal>
        <h2>Five values we share</h2>
        <p className="section-description">The principles every Heberite carries beyond graduation.</p>
      </Reveal>
      <div className="pillar-tabs" role="tablist">
        {coreValues.map((c, i) => (
          <button key={c.name} role="tab" aria-selected={i === active} className={i === active ? "on" : ""} onClick={() => setActive(i)}>
            {c.name}
          </button>
        ))}
      </div>
      <div className="pillar-panel" key={v.name} role="tabpanel">
        <h3>{v.name}</h3>
        {v.tagline && <p className="tagline">{v.tagline}</p>}
        {v.attributes.length > 0 ? (
          <ul>{v.attributes.map((a, i) => <li key={a} style={{ animationDelay: `${i * 60}ms` }}>{a}</li>)}</ul>
        ) : (
          <a className="link-btn" href="https://www.bhc.edu.in/about/core-values" target="_blank" rel="noreferrer">Read more on bhc.edu.in</a>
        )}
      </div>
    </section>
  );
}
