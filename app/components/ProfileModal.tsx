import type { Alumni } from "../types/alumni";
import Modal from "./Modal";
import SmartImage from "./SmartImage";

export default function ProfileModal({ person, onClose }: { person: Alumni; onClose: () => void }) {
  const rows = [
    ["Company", person.company || "Not shared"],
    ["Designation", person.role || "Not shared"],
    ["Location", person.location || "Not shared"],
    ["Graduation Year", String(person.year)],
  ];
  return (
    <Modal onClose={onClose} label={`${person.name} profile`}>
      <div className="popup">
        <div className="profile-photo"><SmartImage src={person.image} alt={person.name} /></div>
        <span className="profile-year">{person.year} PASSING OUT</span>
        <h2>{person.name}</h2>
        <p>{person.department}</p>
        <div className="profile-info">
          {rows.map(([k, v]) => (
            <div key={k}><small>{k}</small><strong>{v}</strong></div>
          ))}
        </div>
        <button className="nav-button" onClick={onClose}>Close Profile</button>
      </div>
    </Modal>
  );
}
