"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { college, dept, nav } from "@/data/site";
import { SafeImg } from "./Bits";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hov, setHov] = useState<string | null>(null);
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
      <motion.nav initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 90, damping: 16 }}
        className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full py-2 pl-3 pr-2" aria-label="Main">
        <a href="#home" className="flex items-center gap-2">
          <SafeImg src={college.logo} alt="Bishop Heber College logo" className="h-9 w-9 rounded-full bg-white object-contain p-0.5" />
          <span className="font-display text-sm font-bold sm:text-base">{dept.short} Alumni</span>
        </a>
        <ul className="hidden items-center md:flex" onMouseLeave={() => setHov(null)}>
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} onMouseEnter={() => setHov(n.href)} className="relative isolate block rounded-full px-4 py-2 text-sm font-medium">
                {hov === n.href && <motion.span layoutId="navpill" className="absolute inset-0 -z-10 rounded-full bg-primary/15" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full bg-primary text-bg md:hidden">{open ? "✕" : "☰"}</button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12, scale: 0.97 }}
            className="glass mx-auto mt-2 max-w-5xl rounded-3xl p-3 md:hidden">
            {nav.map((n, i) => (
              <motion.li key={n.href} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                <a href={n.href} onClick={() => setOpen(false)} className="block rounded-full px-5 py-3 font-medium hover:bg-primary/15">{n.label}</a>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
