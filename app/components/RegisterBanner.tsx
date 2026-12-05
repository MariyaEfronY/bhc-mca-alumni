import Reveal from "./Reveal";

export default function RegisterBanner({ onRegister }: { onRegister: () => void }) {
  return (
    <section className="register-banner">
      <Reveal>
        <span>JOIN OUR ALUMNI FAMILY</span>
        <h2>Your College. Your Memories. Your Community.</h2>
        <p>Register and become a part of our growing alumni network.</p>
      </Reveal>
      <button onClick={onRegister}>Register as Alumni →</button>
    </section>
  );
}
