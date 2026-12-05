"use client";
import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";

export default function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const { ref, visible } = useReveal<HTMLHeadingElement>(0.5);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(value); return; }
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1400, 1);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value]);

  return <h2 ref={ref}>{n}{suffix}</h2>;
}
