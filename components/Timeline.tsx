"use client";
import { useEffect, useRef } from "react";

/** A line that fills as you scroll, and marks the step you are on. Children should be `.phase` articles. */
export default function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".phase"));
    let raf = 0;
    const tick = () => {
      const r = el.getBoundingClientRect(); const vh = window.innerHeight;
      el.style.setProperty("--fill", String(Math.min(1, Math.max(0, (vh * 0.55 - r.top) / r.height))));
      items.forEach((it) => { const b = it.getBoundingClientRect(); it.classList.toggle("active", b.top < vh * 0.55 && b.bottom > vh * 0.3); it.classList.toggle("passed", b.bottom <= vh * 0.3 + 1 || b.top < vh * 0.3); });
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    tick(); window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return <div className="timeline" ref={ref}>{children}</div>;
}
