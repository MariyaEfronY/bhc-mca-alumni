import Reveal from "./Reveal";
import { mission, vision } from "../data/college";

export default function VisionMission() {
  return (
    <section className="vm">
      <Reveal className="vm-card"><h2>Our vision</h2><p>{vision}</p></Reveal>
      <Reveal className="vm-card" delay={140}><h2>Our mission</h2><p>{mission}</p></Reveal>
    </section>
  );
}
