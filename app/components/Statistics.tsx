import Counter from "./Counter";
import Reveal from "./Reveal";
import { stats } from "../data/content";

export default function Statistics() {
  return (
    <section className="statistics">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 100} className="stat">
          <span>{s.icon}</span>
          <Counter value={s.value} suffix={s.suffix} />
          <p>{s.label}</p>
        </Reveal>
      ))}
    </section>
  );
}
