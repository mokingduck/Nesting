"use client";
import { useSyncExternalStore } from "react";

export type Prefs = {
  theme: "system" | "light" | "dark";
  accent: "red" | "orange" | "green" | "blue" | "violet" | "graphite";
  bg: "aurora" | "mesh" | "plain";
  motion: "full" | "reduced";
};
export const DEFAULTS: Prefs = { theme: "system", accent: "red", bg: "aurora", motion: "full" };
export const ACCENTS: { id: Prefs["accent"]; label: string; hue: number; chroma: number }[] = [
  { id: "red", label: "Red", hue: 25, chroma: 0.215 },
  { id: "orange", label: "Orange", hue: 55, chroma: 0.19 },
  { id: "green", label: "Green", hue: 152, chroma: 0.16 },
  { id: "blue", label: "Blue", hue: 258, chroma: 0.19 },
  { id: "violet", label: "Violet", hue: 300, chroma: 0.19 },
  { id: "graphite", label: "Graphite", hue: 260, chroma: 0.015 },
];
export const KEY = "nesting-prefs";
const EVT = "nesting-prefs-change";

let raw: string | null = null;
let snap: Prefs = DEFAULTS;

function read(): Prefs {
  let s: string | null = null;
  try { s = localStorage.getItem(KEY); } catch {}
  if (s === raw) return snap;
  raw = s;
  try { snap = { ...DEFAULTS, ...(s ? JSON.parse(s) : {}) }; } catch { snap = DEFAULTS; }
  return snap;
}

export function applyPrefs(p: Prefs) {
  const d = document.documentElement;
  if (p.theme === "system") d.removeAttribute("data-theme"); else d.setAttribute("data-theme", p.theme);
  d.setAttribute("data-accent", p.accent);
  d.setAttribute("data-bg", p.bg);
  d.setAttribute("data-motion", p.motion);
}

export function setPrefs(patch: Partial<Prefs>) {
  const next = { ...read(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  raw = null; // force re-read
  applyPrefs(next);
  window.dispatchEvent(new Event(EVT));
}
export function resetPrefs() {
  try { localStorage.removeItem(KEY); } catch {}
  raw = null;
  applyPrefs(DEFAULTS);
  window.dispatchEvent(new Event(EVT));
}

function subscribe(cb: () => void) {
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", cb);
  return () => { window.removeEventListener(EVT, cb); window.removeEventListener("storage", cb); };
}
export function usePrefs(): Prefs {
  return useSyncExternalStore(subscribe, read, () => DEFAULTS);
}
