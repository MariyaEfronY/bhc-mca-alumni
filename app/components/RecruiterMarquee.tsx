import { recruiters } from "../data/college";

export default function RecruiterMarquee() {
  const row = [...recruiters, ...recruiters];
  return (
    <section className="marquee-section" aria-label="Recruiters">
      <h2>Organisations that recruit from the campus</h2>
      <div className="marquee">
        <div className="marquee-track">
          {row.map((r, i) => <span key={`${r}-${i}`} aria-hidden={i >= recruiters.length}>{r}</span>)}
        </div>
      </div>
    </section>
  );
}
