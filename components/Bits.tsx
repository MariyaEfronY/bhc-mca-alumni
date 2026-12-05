"use client";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";

export function SafeImg({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [bad, setBad] = useState(false);
  const initials = alt.replace(/(Dr|Mr|Thiru|Padma Shri|Kirti Chakra|Hon'ble|Justice)\.?\s/g, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("");
  if (bad) return <div className={`${className} grid place-items-center bg-gradient-to-br from-navy to-primary font-display text-4xl text-ice`}>{initials}</div>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={className} />;
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, { duration: 1.8, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Head({ title, sub }: { title: string; sub?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-2xl text-center">
      <h2 className="font-display text-3xl font-bold sm:text-5xl">{title}</h2>
      {sub && <p className="mt-4 text-muted">{sub}</p>}
    </Reveal>
  );
}
