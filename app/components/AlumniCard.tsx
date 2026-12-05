"use client";
import type { Alumni } from "../types/alumni";
import { useTilt } from "../hooks/useTilt";
import Reveal from "./Reveal";
import SmartImage from "./SmartImage";

export default function AlumniCard({ person, index, onView }: { person: Alumni; index: number; onView: (a: Alumni) => void }) {
  const tilt = useTilt<HTMLElement>(6);
  return (
    <Reveal delay={(index % 3) * 100}>
      <article className="alumni-card" ref={tilt.ref} onMouseMove={tilt.onMouseMove} onMouseLeave={tilt.onMouseLeave}>
        <div className="alumni-photo">
          <SmartImage src={person.image} alt={person.name} />
          <span className="batch">{person.year} batch</span>
        </div>
        <div className="alumni-details">
          <small>{person.department}</small>
          <h3>{person.name}</h3>
          <p>{person.role || "Alumni member"}</p>
          {person.company && <div className="company">🏢 {person.company}</div>}
          {person.location && <div className="location">📍 {person.location}</div>}
          <button className="profile-btn" onClick={() => onView(person)}>View profile</button>
        </div>
      </article>
    </Reveal>
  );
}
