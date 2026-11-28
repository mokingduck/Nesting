"use client";
import { ACCENTS, resetPrefs, setPrefs, usePrefs, type Prefs } from "@/lib/prefs";
import Icon from "./Icons";

export function ThemeSegment({ label = "Appearance" }: { label?: string }) {
  const p = usePrefs();
  const opts: { id: Prefs["theme"]; name: string }[] = [{ id: "system", name: "Auto" }, { id: "light", name: "Light" }, { id: "dark", name: "Dark" }];
  return (
    <div role="group" aria-label={label} className="seg">
      {opts.map((o) => (
        <button key={o.id} type="button" aria-pressed={p.theme === o.id} onClick={() => setPrefs({ theme: o.id })}>{o.name}</button>
      ))}
    </div>
  );
}

export default function Personalize({ onClose }: { onClose?: () => void }) {
  const p = usePrefs();
  const bgs: { id: Prefs["bg"]; name: string }[] = [{ id: "aurora", name: "Aurora" }, { id: "mesh", name: "Mesh" }, { id: "plain", name: "Plain" }];
  return (
    <div>
      <h2 id="pz-h">Make it yours</h2>
      <div className="pop-row" style={{ marginTop: 0 }}><span>Appearance</span><ThemeSegment /></div>
      <div className="pop-row">
        <span>Accent color</span>
        <div className="swatches" role="group" aria-label="Accent color">
          {ACCENTS.map((a) => (
            <button key={a.id} type="button" className="swatch" aria-label={a.label} aria-pressed={p.accent === a.id}
              style={{ background: `linear-gradient(145deg, oklch(0.66 ${a.chroma} ${a.hue}), oklch(0.74 ${a.chroma} ${a.hue + 32}))` }}
              onClick={() => setPrefs({ accent: a.id })} />
          ))}
        </div>
      </div>
      <div className="pop-row">
        <span>Background</span>
        <div role="group" aria-label="Background" className="seg">
          {bgs.map((o) => <button key={o.id} type="button" aria-pressed={p.bg === o.id} onClick={() => setPrefs({ bg: o.id })}>{o.name}</button>)}
        </div>
      </div>
      <div className="pop-row toggle-row">
        <span id="rm" style={{ margin: 0, fontSize: 15, fontWeight: 500, color: "var(--text)" }}>Reduce motion</span>
        <button type="button" role="switch" aria-checked={p.motion === "reduced"} aria-labelledby="rm" className="switch"
          onClick={() => setPrefs({ motion: p.motion === "reduced" ? "full" : "reduced" })} />
      </div>
      <button type="button" className="link-reset" onClick={() => { resetPrefs(); onClose?.(); }}>Reset to default</button>
    </div>
  );
}

export function PersonalizeIcon() { return <Icon name="sliders" />; }
