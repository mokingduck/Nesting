"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Scroll reveals, pointer light on glass, and the header shadow. Renders nothing. */
export default function Effects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)"));
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { const t = en.target; t.classList.add("in"); setTimeout(() => t.classList.add("done"), 1200); io.unobserve(t); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const move = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".glass");
      if (!t) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--mx", `${e.clientX - r.left}px`);
        t.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const calm = () => document.documentElement.dataset.motion === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cur: HTMLElement | null = null;
    const mag = (e: PointerEvent) => {
      if (!fine || calm()) return;
      const t = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".btn:not(.btn-block), .card");
      if (cur && cur !== t) { cur.style.removeProperty("--tx"); cur.style.removeProperty("--ty"); cur.style.removeProperty("--rx"); cur.style.removeProperty("--ry"); cur = null; }
      if (!t) return;
      const r = t.getBoundingClientRect(); cur = t;
      const nx = (e.clientX - r.left) / r.width - 0.5; const ny = (e.clientY - r.top) / r.height - 0.5;
      if (t.classList.contains("btn")) { t.style.setProperty("--tx", `${nx * 10}px`); t.style.setProperty("--ty", `${ny * 8}px`); }
      else { t.style.setProperty("--ry", `${nx * 5}deg`); t.style.setProperty("--rx", `${ny * -5}deg`); }
    };
    const reset = () => { if (cur) { cur.style.removeProperty("--tx"); cur.style.removeProperty("--ty"); cur.style.removeProperty("--rx"); cur.style.removeProperty("--ry"); cur = null; } };
    let sraf = 0;
    const para = () => { cancelAnimationFrame(sraf); sraf = requestAnimationFrame(() => { document.documentElement.style.setProperty("--sy", String(calm() ? 0 : window.scrollY)); }); };
    document.addEventListener("pointermove", mag, { passive: true });
    document.addEventListener("pointerleave", reset);
    window.addEventListener("scroll", para, { passive: true });
    const scroll = () => document.querySelector(".nav-shell")?.classList.toggle("scrolled", window.scrollY > 8);
    document.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    scroll();
    return () => { document.removeEventListener("pointermove", mag); document.removeEventListener("pointerleave", reset); window.removeEventListener("scroll", para); cancelAnimationFrame(sraf); document.removeEventListener("pointermove", move); window.removeEventListener("scroll", scroll); cancelAnimationFrame(raf); };
  }, []);

  return null;
}
