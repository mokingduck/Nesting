"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icons";

type Job = { id: string; name: string; when: string; left: number; mine: boolean };
const START: Job[] = [
  { id: "setup", name: "Set-up crew", when: "Sat 3 PM · Hall", left: 2, mine: false },
  { id: "food", name: "Food service", when: "Sat 5:30 PM · Kitchen", left: 4, mine: false },
  { id: "reg", name: "Registration desk", when: "Sun 9 AM · Lobby", left: 0, mine: false },
];
type Rsvp = "going" | "maybe" | "no";

/** A small interactive sample of the kind of app we build. All data is made up. */
export default function HeroDemo() {
  const [jobs, setJobs] = useState(START);
  const [rsvp, setRsvp] = useState<Rsvp>("going");
  const [toast, setToast] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dev = useRef<HTMLDivElement>(null);

  const touched = useRef(false);
  const say = (m: string) => { setToast(m); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(null), 2200); };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    const msgs = ["New RSVP: Priya is going", "Spot filled: Food service", "Reminder sent to 12 volunteers", "New member waiting for approval"];
    let i = 0;
    const id = setInterval(() => {
      if (touched.current || document.hidden || document.documentElement.dataset.motion === "reduced") return;
      setToast(msgs[i++ % msgs.length]); clearTimeout(timer.current); timer.current = setTimeout(() => setToast(null), 2400);
    }, 4200);
    return () => clearInterval(id);
  }, []);

  const tap = (id: string) => {
    touched.current = true;
    const j = jobs.find((x) => x.id === id)!;
    if (!j.mine && j.left === 0) return;
    setJobs(jobs.map((x) => x.id === id ? { ...x, mine: !x.mine, left: x.mine ? x.left + 1 : x.left - 1 } : x));
    if (!j.mine) { if (rsvp !== "going") setRsvp("going"); say(`You’re in: ${j.name}`); } else say(`Spot released: ${j.name}`);
  };
  const pick = (r: Rsvp) => {
    touched.current = true; setRsvp(r); say(r === "going" ? "RSVP: going" : r === "maybe" ? "RSVP: maybe" : "RSVP: can’t make it"); };

  const open = jobs.reduce((n, j) => n + j.left, 0);
  const going = 41 + (rsvp === "going" ? 1 : 0);
  const mine = jobs.filter((j) => j.mine).length;

  const tilt = (e: React.PointerEvent) => {
    const el = dev.current; if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) / r.width;
    const y = (e.clientY - (r.top + r.height / 2)) / r.height;
    el.style.setProperty("--ry", `${Math.max(-1, Math.min(1, x)) * 9}deg`);
    el.style.setProperty("--rx", `${Math.max(-1, Math.min(1, y)) * -7}deg`);
  };
  const level = () => { dev.current?.style.setProperty("--ry", "0deg"); dev.current?.style.setProperty("--rx", "0deg"); };

  return (
    <div className="stage" onPointerMove={tilt} onPointerLeave={level}>
      <div className="chip-float a glass" aria-hidden="true"><Icon name="users" /> <span><b>{going}</b> going</span></div>
      <div className="chip-float b glass" aria-hidden="true"><Icon name="heart" /> <span><b>{open}</b> spots open</span></div>
      <div className="device" ref={dev}>
        <div className="screen">
          <div className="island" />
          <div className="s-status"><span>9:41</span><span aria-hidden="true">●●●</span></div>
          <div className="s-body">
            <div>
              <div className="s-title">Spring Gathering</div>
              <div className="s-sub">Sat–Sun · Community hall</div>
            </div>
            <div className="s-rsvp" role="group" aria-label="Your RSVP (sample)">
              {(["going", "maybe", "no"] as Rsvp[]).map((r) => (
                <button key={r} type="button" aria-pressed={rsvp === r} onClick={() => pick(r)}>{r === "going" ? "Going" : r === "maybe" ? "Maybe" : "Can’t"}</button>
              ))}
            </div>
            <div className="s-label">Volunteer board{mine ? ` · you have ${mine}` : ""}</div>
            {jobs.map((j) => (
              <div className="job" key={j.id}>
                <div><b>{j.name}</b><small>{j.when} · {j.left === 0 && !j.mine ? "Full" : `${j.left} left`}</small></div>
                <button type="button" aria-pressed={j.mine} disabled={!j.mine && j.left === 0} onClick={() => tap(j.id)}>
                  {j.mine ? "You’re in" : j.left === 0 ? "Full" : "Sign up"}
                </button>
              </div>
            ))}
            <div className="s-foot">Sample data · tap a job</div>
          </div>
          <div className={`toast glass${toast ? " on" : ""}`} role="status" aria-live="polite"><Icon name="check" />{toast ?? ""}</div>
        </div>
      </div>
    </div>
  );
}
