"use client";
import { useMemo, useState } from "react";
import type { Alumni } from "../types/alumni";
import { departments } from "../data/content";
import AlumniCard from "./AlumniCard";
import Reveal from "./Reveal";

export default function AlumniDirectory({ alumni, onView }: { alumni: Alumni[]; onView: (a: Alumni) => void }) {
  const [search, setSearch] = useState("");
  const [year, setYear] = useState("All Years");
  const [dept, setDept] = useState("All Departments");

  const years = useMemo(() => Array.from(new Set(alumni.map((a) => a.year))).sort((a, b) => b - a), [alumni]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return alumni.filter((p) =>
      (!q || [p.name, p.company, p.role].some((f) => f.toLowerCase().includes(q))) &&
      (year === "All Years" || String(p.year) === year) &&
      (dept === "All Departments" || p.department === dept)
    );
  }, [alumni, search, year, dept]);

  const hasFilters = search || year !== "All Years" || dept !== "All Departments";
  const reset = () => { setSearch(""); setYear("All Years"); setDept("All Departments"); };

  return (
    <section className="section alumni-section" id="alumni">
      <Reveal>
        <div className="section-tag">Members</div>
        <h2>Alumni directory</h2>
        <p className="section-description">Search member profiles by name, company or job. Profiles shown are samples, and new registrations appear here.</p>
      </Reveal>

      <div className="filters">
        <input type="search" aria-label="Search alumni" placeholder="Search alumni, company or job..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by year" value={year} onChange={(e) => setYear(e.target.value)}>
          <option>All Years</option>
          {years.map((y) => <option key={y}>{y}</option>)}
        </select>
        <select aria-label="Filter by department" value={dept} onChange={(e) => setDept(e.target.value)}>
          {departments.map((d) => <option key={d}>{d}</option>)}
        </select>
      </div>

      <p className="result-count" aria-live="polite">
        Showing {filtered.length} of {alumni.length} alumni
        {hasFilters && <button className="link-btn" onClick={reset}>Clear filters</button>}
      </p>

      <div className="alumni-grid">
        {filtered.map((p, i) => <AlumniCard key={p.id} person={p} index={i} onView={onView} />)}
      </div>

      {filtered.length === 0 && (
        <p className="empty-message">No alumni match your search. Clear the filters or try a different name or company.</p>
      )}
    </section>
  );
}
