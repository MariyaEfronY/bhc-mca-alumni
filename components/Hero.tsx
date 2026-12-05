"use client";
import { motion } from "motion/react";
import { badges, college, dept, stats } from "@/data/site";
import { Counter, SafeImg } from "./Bits";

const words = dept.headline.split(" ");

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-32">
      <motion.div animate={{ x: [0, 40, 0], y: [0, 30, 0] }} transition={{ duration: 14, repeat: Infinity }} className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
      <motion.div animate={{ x: [0, -50, 0], y: [0, -30, 0] }} transition={{ duration: 17, repeat: Infinity }} className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass mb-6 inline-block rounded-full px-4 py-1.5 text-sm font-medium">
            {dept.name} · {college.name}
          </motion.p>
          <h1 className="font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl" aria-label={dept.headline}>
            {words.map((w, i) => (
              <motion.span key={i} aria-hidden className="mr-[0.25em] inline-block" initial={{ opacity: 0, y: 40, rotate: 4 }} animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.15 + i * 0.09, type: "spring", stiffness: 90, damping: 14 }}>{w}</motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-6 max-w-xl text-lg text-muted">{dept.sub}</motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-8 flex flex-wrap gap-3">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#alumni" className="rounded-full bg-primary px-7 py-3 font-semibold text-bg shadow-lg shadow-primary/30">Meet our alumni</motion.a>
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#connect" className="glass rounded-full px-7 py-3 font-semibold">Join the network</motion.a>
          </motion.div>
          <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-bold text-primary"><Counter to={s.value} suffix={s.suffix} /></div>
                <div className="text-sm text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, type: "spring" }} className="relative mx-auto w-full max-w-sm">
          <div className="float card glass grid aspect-square place-items-center rounded-[3rem] p-10">
            <SafeImg src={college.logo} alt="Bishop Heber College logo" className="h-full w-full object-contain drop-shadow-xl" />
          </div>
          {badges.map((b, i) => (
            <motion.span key={b} animate={{ y: [0, -8, 0] }} transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.4 }}
              className="glass absolute rounded-full px-4 py-1.5 text-sm font-semibold"
              style={{ top: ["4%", "30%", "68%", "90%"][i], [i % 2 ? "right" : "left"]: "-6%" }}>{b}</motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
