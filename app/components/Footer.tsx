import { college } from "../data/college";

export default function Footer() {
  return (
    <footer id="footer">
      <div className="logo">🎓 <span className="logo-text">{college.name}<small>Alumni Association</small></span></div>
      <p>{college.type} · {college.city} · Affiliated with {college.university}</p>
      <p className="foot-links">
        <a href={college.website} target="_blank" rel="noreferrer">bhc.edu.in</a>
        <a href={college.admission} target="_blank" rel="noreferrer">Admissions</a>
        <a href={college.alumniPortal} target="_blank" rel="noreferrer">Alumni portal</a>
      </p>
      <small>© {new Date().getFullYear()} Alumni Association. College details are from bhc.edu.in; member profiles are samples.</small>
    </footer>
  );
}
