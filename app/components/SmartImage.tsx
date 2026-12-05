"use client";
import { useEffect, useRef, useState } from "react";

const initialsOf = (name: string) =>
  name.replace(/^(Dr\.|Thiru\.|Padma Shri|Kirti Chakra|Hon'ble Justice|Namakkal Kavignar)\s*/i, "")
    .split(" ").map((w) => w[0]).slice(0, 2).join("");

export default function SmartImage({ src, alt }: { src: string; alt: string }) {
  const [state, setState] = useState<"loading" | "ok" | "error">("loading");
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el?.complete) setState(el.naturalWidth > 0 ? "ok" : "error");
  }, []);

  return (
    <span className="smart-img">
      {state === "loading" && <span className="skeleton" aria-hidden />}
      {state === "error" ? (
        <span className="photo-fallback" role="img" aria-label={alt}>{initialsOf(alt)}</span>
      ) : (
        <img ref={ref} src={src} alt={alt} loading="lazy" className={state === "ok" ? "ready" : ""} onLoad={() => setState("ok")} onError={() => setState("error")} />
      )}
    </span>
  );
}
