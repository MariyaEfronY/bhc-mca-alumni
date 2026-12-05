"use client";
import { useEffect, useState } from "react";

export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    let minDone = false;
    let loaded = document.readyState === "complete";
    const finish = () => {
      if (!(minDone && loaded)) return;
      setLeaving(true);
      document.documentElement.classList.add("loaded");
      document.body.style.overflow = "";
      setTimeout(() => setGone(true), 800);
    };
    const min = setTimeout(() => { minDone = true; finish(); }, 1500);
    const onLoad = () => { loaded = true; finish(); };
    if (!loaded) window.addEventListener("load", onLoad);
    const safety = setTimeout(() => { minDone = true; loaded = true; finish(); }, 6000);
    return () => {
      clearTimeout(min);
      clearTimeout(safety);
      window.removeEventListener("load", onLoad);
      document.body.style.overflow = "";
    };
  }, []);

  if (gone) return null;
  return (
    <div className={`preloader ${leaving ? "leaving" : ""}`} role="status" aria-live="polite">
      <div className="pl-mark">🎓</div>
      <h1 className="pl-title">Bishop Heber College</h1>
      <p>Alumni Association</p>
      <div className="pl-bar"><i /></div>
      <small>Loading your alumni community…</small>
    </div>
  );
}
