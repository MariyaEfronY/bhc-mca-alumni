"use client";
import { motion } from "motion/react";
import toast from "react-hot-toast";
import { alumni } from "@/data/site";
import { Head, SafeImg } from "./Bits";

type A = (typeof alumni)[number];
const half = Math.ceil(alumni.length / 2);
const rows = [alumni.slice(0, half), alumni.slice(half)];

function Card({ a }: { a: A }) {
  return (
    <motion.button whileHover={{ y: -10, scale: 1.03 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 300, damping: 18 }}
      onClick={() => toast.success(`${a.name}: ${a.role}`)}
      className="card group w-56 shrink-0 overflow-hidden text-left shadow-lg shadow-navy/10 sm:w-64">
      <div className="overflow-hidden">
        <SafeImg src={a.img} alt={a.name} className="h-56 w-full object-cover object-top transition-transform duration-700 group-hover:scale-110 sm:h-64" />
      </div>
      <div className="p-4">
        <h3 className="font-display font-bold leading-snug">{a.name}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{a.role}</p>
      </div>
    </motion.button>
  );
}

export default function AlumniStrip() {
  return (
    <section id="alumni" className="py-24">
      <Head title="Our alumni, on the move" sub="Hover to pause, tap a card for details. Every face here once sat in a BHC classroom." />
      <div className="space-y-6">
        {rows.map((r, i) => (
          <div key={i} className="strip py-3">
            <div className={`track ${i ? "rev" : ""}`} style={{ ["--dur" as string]: `${r.length * 5}s` }}>
              {[...r, ...r].map((a, k) => <Card key={a.name + k} a={a} />)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
