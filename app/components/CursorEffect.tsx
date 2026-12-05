"use client";
import { useEffect, useRef } from "react";

export default function CursorEffect() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const d = dot.current!, r = ring.current!;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    document.documentElement.classList.add("has-cursor");

    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      d.style.opacity = "1"; r.style.opacity = "1";
      const hit = (e.target as Element).closest?.("a,button,input,select,textarea,label,[role=tab],.alumni-card,.dist-card");
      r.classList.toggle("hover", !!hit);
    };
    const down = () => r.classList.add("down");
    const up = () => r.classList.remove("down");
    const leave = () => { d.style.opacity = "0"; r.style.opacity = "0"; };
    const tick = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
      d.style.transform = `translate(${x}px,${y}px)`;
      r.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (<><div ref={ring} className="cursor-ring" aria-hidden /><div ref={dot} className="cursor-dot" aria-hidden /></>);
}
