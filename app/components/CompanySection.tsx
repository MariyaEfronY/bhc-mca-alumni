import type { Alumni } from "../types/alumni";
import Reveal from "./Reveal";

export default function CompanySection({ alumni }: { alumni: Alumni[] }) {
  const counts = alumni.reduce<Record<string, number>>((acc, a) => {
    if (a.company.trim()) acc[a.company] = (acc[a.company] || 0) + 1;
    return acc;
  }, {});

  return (
    <section className="section company-section" id="companies">
      <Reveal>
        <div className="section-tag">Careers</div>
        <h2>Where our members work</h2>
        <p className="section-description">Companies of the members in the directory.</p>
      </Reveal>
      <div className="company-grid">
        {Object.entries(counts).map(([company, count], i) => (
          <Reveal key={company} delay={(i % 4) * 90}>
            <div className="company-card">
              <div className="company-icon">🏢</div>
              <h3>{company}</h3>
              <p>{count} Alumni</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
