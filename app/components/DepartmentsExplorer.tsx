"use client";
import { useState } from "react";
import { departmentGroups } from "../data/college";
import Reveal from "./Reveal";

export default function DepartmentsExplorer() {
  const [group, setGroup] = useState(departmentGroups[0].id);
  const current = departmentGroups.find((g) => g.id === group)!;

  return (
    <section className="section dept-section" id="departments">
      <Reveal>
        <div className="section-tag">Academics</div>
        <h2>Where you studied</h2>
        <p className="section-description">Browse the departments of {departmentGroups.length} faculties at the college.</p>
      </Reveal>
      <div className="pillar-tabs" role="tablist">
        {departmentGroups.map((g) => (
          <button key={g.id} role="tab" aria-selected={g.id === group} className={g.id === group ? "on" : ""} onClick={() => setGroup(g.id)}>
            {g.label} <em>{g.items.length}</em>
          </button>
        ))}
      </div>
      <div className="chip-grid" key={group}>
        {current.items.map((d, i) => (
          <a key={d} className="chip" style={{ animationDelay: `${i * 35}ms` }} href={`https://www.bhc.edu.in/academics/departments/${encodeURIComponent(d)}`} target="_blank" rel="noreferrer">
            {d}
          </a>
        ))}
      </div>
    </section>
  );
}
