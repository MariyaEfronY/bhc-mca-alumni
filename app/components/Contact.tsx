import Reveal from "./Reveal";
import { college } from "../data/college";

export default function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <Reveal>
        <div className="section-tag">Get in touch</div>
        <h2>Visit or call the college</h2>
        <p>{college.address}</p>
        <div className="contact-actions">
          <a href={college.phoneHref}>📞 {college.phone}</a>
          <a href={college.alumniPortal} target="_blank" rel="noreferrer">Official alumni portal</a>
        </div>
      </Reveal>
    </section>
  );
}
