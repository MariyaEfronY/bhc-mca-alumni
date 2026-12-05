"use client";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import toast from "react-hot-toast";

export default function ThemeToggle() {
  const [t, setT] = useState("light");
  useEffect(() => setT(document.documentElement.dataset.theme || "light"), []);
  const flip = () => {
    const n = t === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = n;
    try { localStorage.setItem("theme", n); } catch {}
    setT(n);
    toast(n === "dark" ? "Dark theme on" : "Light theme on", { icon: n === "dark" ? "🌙" : "☀️" });
  };
  return (
    <motion.button onClick={flip} whileTap={{ scale: 0.8, rotate: 25 }} whileHover={{ scale: 1.08 }} aria-label="Switch theme"
      className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-lg text-fg">
      {t === "dark" ? "☀️" : "🌙"}
    </motion.button>
  );
}
