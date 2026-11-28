"use client";
import { useState } from "react";

export default function PasswordField({ id, name = "password", label, autoComplete, minLength, hint }: {
  id: string; name?: string; label: string; autoComplete: string; minLength?: number; hint?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="pw">
        <input id={id} name={name} type={show ? "text" : "password"} autoComplete={autoComplete} minLength={minLength} required />
        <button type="button" onClick={() => setShow((s) => !s)} aria-pressed={show}>{show ? "Hide" : "Show"}</button>
      </div>
      {hint && <span className="hint">{hint}</span>}
    </div>
  );
}
