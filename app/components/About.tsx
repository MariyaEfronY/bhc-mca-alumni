import Reveal from "./Reveal";
import { aboutCards } from "../data/content";
import { college, programmes } from "../data/college";

export default function About() {
  return (
    <section className="about section" id="about">
      <Reveal>
        <div className="section-tag">About the college</div>
        <h2>Founded in {college.established}, still growing</h2>
        <p>
          {college.name} began as {college.formerly}, founded by the {college.founder}.
          It is affiliated with {college.university}, has been autonomous since {college.autonomousSince},
          and holds NAAC {college.naac.grade} accreditation.
        </p>
      </Reveal>

      <div className="programme-row">
        {programmes.map((p, i) => (
          <Reveal key={p.label} delay={i * 80} className="programme">
            <strong>{p.value}</strong>
            <span>{p.label}</span>
          </Reveal>
        ))}
      </div>

      <div className="about-cards">
        {aboutCards.map((c, i) => (
          <Reveal key={c.title} delay={i * 120} className="about-card">
            <span>{c.icon}</span>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
