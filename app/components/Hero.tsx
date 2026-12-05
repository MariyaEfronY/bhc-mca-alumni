"use client";
import type { MouseEvent } from "react";
import { college } from "../data/college";

export default function Hero({ onRegister }: { onRegister: () => void }) {
  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <section className="hero" id="home" onMouseMove={onMove}>
      <span className="orb orb1" aria-hidden /><span className="orb orb2" aria-hidden />
      <div className="hero-content">
        <span className="hero-tag">{college.name} · {college.city}</span>
        <h1>
          Once a Heberite,<br />
          <span>always a Heberite.</span>
        </h1>
        <p>
          Since {college.established}, {college.name} has sent graduates into every field.
          Find your batchmates, follow their careers and stay close to the campus that shaped you.
        </p>
        <div className="hero-buttons">
          <a href="#alumni" className="btn-gold">Find alumni</a>
          <button className="btn-outline" onClick={onRegister}>Register as alumni</button>
        </div>
      </div>
      <div className="hero-image">
        <div className="hero-circle">
          <strong>{college.naac.grade}</strong>
          <h3>NAAC accredited</h3>
          <p>CGPA {college.naac.cgpa}</p>
        </div>
        <div className="floating-card">Formerly {college.formerly} · {college.autonomousSince} autonomous</div>
      </div>
      <a href="#about" className="scroll-hint" aria-label="Scroll down"><span /></a>
    </section>
  );
}
