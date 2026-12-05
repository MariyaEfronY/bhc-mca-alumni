"use client";
import { useState } from "react";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { college, dept, recruiters, timeline, values } from "@/data/site";
import { Head, Reveal, SafeImg } from "./Bits";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24">
      <Head title="About the department" />
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal className="space-y-4 text-lg text-muted">{dept.about.map((p) => <p key={p}>{p}</p>)}</Reveal>
        <Reveal delay={0.1} className="grid gap-4 sm:grid-cols-2">
          <div className="card p-6"><h3 className="font-display text-xl font-bold text-primary">Vision</h3><p className="mt-2 text-sm text-muted">{dept.vision}</p></div>
          <div className="card p-6"><h3 className="font-display text-xl font-bold text-primary">Mission</h3><p className="mt-2 text-sm text-muted">{dept.mission}</p></div>
        </Reveal>
      </div>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.08}>
            <motion.div whileHover={{ y: -6, rotate: -1 }} className="card h-full border-l-4 !border-l-accent p-6">
              <h3 className="font-display text-lg font-bold">{v.title}</h3>
              <p className="mt-2 text-sm text-muted">{v.text}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section id="journey" className="bg-navy px-4 py-24 text-ice">
      <div className="mx-auto max-w-3xl">
        <Reveal className="mb-12 text-center"><h2 className="font-display text-3xl font-bold sm:text-5xl">A college with a long memory</h2></Reveal>
        <div className="relative border-l-2 border-accent/50 pl-8">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.1} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[2.6rem] top-1 h-4 w-4 rounded-full bg-accent ring-4 ring-navy" />
              <div className="font-display text-2xl font-bold text-accent">{t.year}</div>
              <h3 className="mt-1 text-xl font-semibold">{t.title}</h3>
              <p className="mt-1 text-ice/80">{t.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Recruiters() {
  const list = [...recruiters, ...recruiters];
  return (
    <section id="recruiters" className="py-24">
      <Head title="Where our graduates work" sub="Organisations that regularly recruit from Bishop Heber College." />
      <div className="strip"><div className="track" style={{ ["--dur" as string]: "45s" }}>
        {list.map((r, i) => <span key={i} className="glass whitespace-nowrap rounded-full px-6 py-3 font-display text-lg font-semibold">{r}</span>)}
      </div></div>
    </section>
  );
}

export function Connect() {
  const [sent, setSent] = useState(false);
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Static site: no server. Swap this for an API / form service (Formspree, Google Forms) when ready.
    const name = String(new FormData(e.currentTarget).get("name") || "friend");
    toast.success(`Thanks, ${name}! The department will reach out soon.`);
    e.currentTarget.reset(); setSent(true); setTimeout(() => setSent(false), 2500);
  };
  const f = "w-full rounded-2xl border border-primary/20 bg-bg px-4 py-3 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/40";
  return (
    <section id="connect" className="mx-auto max-w-6xl px-4 py-24">
      <Head title="Stay in the circle" sub="Share where you are now so we can feature you and invite you back." />
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal><form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
          <input name="name" required placeholder="Full name" className={f} aria-label="Full name" />
          <input name="email" type="email" required placeholder="Email" className={f} aria-label="Email" />
          <input name="batch" placeholder="Batch (e.g. 2018–2021)" className={f} aria-label="Batch" />
          <textarea name="note" rows={4} placeholder="Where are you now?" className={f} aria-label="Message" />
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }} className="w-full rounded-full bg-primary py-3 font-semibold text-bg">{sent ? "Sent ✓" : "Send my details"}</motion.button>
        </form></Reveal>
        <Reveal delay={0.1} className="card flex flex-col justify-between gap-6 p-6 sm:p-8">
          <div className="flex items-center gap-4">
            <SafeImg src={college.logo} alt="BHC logo" className="h-16 w-16 rounded-2xl bg-white object-contain p-1" />
            <div><h3 className="font-display text-xl font-bold">{college.name}</h3><p className="text-sm text-muted">{college.tag}</p></div>
          </div>
          <p className="text-muted">{college.address}</p>
          <a href={`tel:${college.phone}`} className="font-display text-2xl font-bold text-primary">{college.phone}</a>
          <a href={college.alumniPortal} target="_blank" rel="noreferrer" className="glass w-fit rounded-full px-6 py-3 font-semibold">Official alumni portal</a>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-navy px-4 py-10 text-center text-sm text-ice/80">
      <div className="mb-4 flex flex-wrap justify-center gap-3">
        {college.socials.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-accent/40 px-4 py-1.5 transition hover:bg-accent hover:text-navy">{s.label}</a>)}
      </div>
      <p>{college.affiliation}</p>
      <p className="mt-1">© {new Date().getFullYear()} {college.name} (Autonomous). {dept.name}.</p>
    </footer>
  );
}
