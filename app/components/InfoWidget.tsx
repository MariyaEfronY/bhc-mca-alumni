"use client";
import { useEffect, useState } from "react";
import { tips } from "../data/tips";

const TZ = "Asia/Kolkata";
const greet = (h: number) => (h < 5 ? "Good night" : h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : h < 21 ? "Good evening" : "Good night");

export default function InfoWidget() {
  const [now, setNow] = useState<Date | null>(null);
  const [open, setOpen] = useState(true);
  const [i, setI] = useState(0);

  useEffect(() => {
    setNow(new Date());
    if (window.innerWidth < 640) setOpen(false);
    const clock = setInterval(() => setNow(new Date()), 1000);
    const tip = setInterval(() => setI((p) => (p + 1) % tips.length), 8000);
    return () => { clearInterval(clock); clearInterval(tip); };
  }, []);

  if (!now) return null;
  const time = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true, timeZone: TZ }).format(now);
  const date = new Intl.DateTimeFormat("en-IN", { weekday: "long", day: "numeric", month: "long", timeZone: TZ }).format(now);
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: TZ }).format(now));

  return (
    <aside className={`info-widget ${open ? "open" : ""}`} aria-label="Time and tips">
      <button className="iw-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="iw-dot" />
        <span className="iw-time">{time}</span>
        <span className="iw-chev">{open ? "–" : "+"}</span>
      </button>
      {open && (
        <div className="iw-body">
          <strong>{greet(hour)}, Heberite!</strong>
          <small>{date} · Tiruchirappalli</small>
          <p key={i} className="iw-tip">💡 {tips[i]}</p>
          <div className="iw-dots">
            {tips.map((_, n) => <button key={n} aria-label={`Tip ${n + 1}`} className={n === i ? "on" : ""} onClick={() => setI(n)} />)}
          </div>
        </div>
      )}
    </aside>
  );
}
