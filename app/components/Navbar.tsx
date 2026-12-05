"use client";
import { useEffect, useState } from "react";
import { navLinks } from "../data/content";

export default function Navbar({ onJoin }: { onJoin: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    navLinks.forEach((l) => { const el = document.querySelector(l.href); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="logo">
        <span className="logo-icon">🎓</span>
        <span className="logo-text">Bishop Heber College<small>Alumni Association</small></span>
      </a>
      <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={open ? "open" : ""}>
        {navLinks.map((l) => (
          <a key={l.href} href={l.href} className={active === l.href ? "active" : ""} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </nav>
      <button className="nav-button" onClick={onJoin}>Join alumni</button>
    </header>
  );
}
