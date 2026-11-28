"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "./Icons";

/** Drag, swipe, or use the arrows. Snaps to cards. */
export default function Carousel({ children, label }: { children: React.ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const drag = useRef({ down: false, x: 0, left: 0, moved: false });

  const update = useCallback(() => {
    const t = track.current; if (!t) return;
    const max = t.scrollWidth - t.clientWidth;
    setP(max > 0 ? t.scrollLeft / max : 0);
    setEdge({ start: t.scrollLeft < 4, end: t.scrollLeft > max - 4 });
  }, []);
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, [update]);

  const go = (dir: 1 | -1) => {
    const t = track.current; if (!t) return;
    const card = t.querySelector<HTMLElement>(":scope > *");
    t.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: "smooth" });
  };
  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const t = track.current!; drag.current = { down: true, x: e.clientX, left: t.scrollLeft, moved: false };
    t.classList.add("grabbing");
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current; if (!d.down) return;
    const dx = e.clientX - d.x; if (Math.abs(dx) > 4) d.moved = true;
    track.current!.scrollLeft = d.left - dx;
  };
  const up = () => { drag.current.down = false; track.current?.classList.remove("grabbing"); };
  const clickCap = (e: React.MouseEvent) => { if (drag.current.moved) { e.preventDefault(); e.stopPropagation(); drag.current.moved = false; } };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="car-track" ref={track} onScroll={update} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onClickCapture={clickCap} tabIndex={0}>
        {children}
      </div>
      <div className="car-bar">
        <div className="car-prog" aria-hidden="true"><i style={{ transform: `scaleX(${0.15 + p * 0.85})` }} /></div>
        <div className="car-btns">
          <button type="button" className="iconbtn glass" aria-label="Previous" disabled={edge.start} onClick={() => go(-1)} style={{ transform: "scaleX(-1)" }}><Icon name="arrow" /></button>
          <button type="button" className="iconbtn glass" aria-label="Next" disabled={edge.end} onClick={() => go(1)}><Icon name="arrow" /></button>
        </div>
      </div>
    </div>
  );
}
