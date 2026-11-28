"use client";
import { useEffect, useRef } from "react";

/** Words light up as you scroll past, one at a time. */
export default function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>("span"));
    let raf = 0;
    const tick = () => {
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.5)));
      const n = prog * spans.length;
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return <p className="statement" ref={ref}>{words.map((w, i) => <span key={i}>{w} </span>)}</p>;
}
