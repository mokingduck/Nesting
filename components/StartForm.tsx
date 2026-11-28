"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitRequest } from "@/app/start/actions";
import type { FormState } from "@/app/auth/actions";

const initial: FormState = {};
export const TOPICS = ["Website", "Member app and sign-in", "Events and volunteer tools", "Not sure yet"];
const BUDGETS = ["Under $2,000", "$2,000 to $5,000", "$5,000 to $10,000", "Over $10,000"];
const TIMELINES = ["Within a month", "In 1 to 3 months", "In 3 to 6 months"];
const GROUPS = ["Club or league", "Nonprofit", "Faith community", "School group", "Cultural association", "Local business", "Something else"];

function Submit() {
  const { pending } = useFormStatus();
  return <button className="btn btn-block" type="submit" disabled={pending}>{pending ? "Sending…" : "Send request"}</button>;
}

export default function StartForm({ topic, name, email }: { topic: string; name?: string; email?: string }) {
  const [state, action] = useActionState(submitRequest, initial);
  if (state.message) {
    return (
      <div className="notice ok big" role="status">
        <h2>Request sent</h2>
        <p>{state.message}</p>
        <ol className="next-list">
          <li><span><b>We read it.</b> Someone on the founding team reads every request.</span></li>
          <li><span><b>We write back.</b> Expect a reply with a few questions and times for a short call.</span></li>
          <li><span><b>You get a price.</b> After we talk, one fixed price in writing, before any work.</span></li>
        </ol>
      </div>
    );
  }
  return (
    <form action={action} className="form">
      <div className="field">
        <label htmlFor="s-name">Your name</label>
        <input id="s-name" name="name" type="text" autoComplete="name" defaultValue={name} required />
      </div>
      <div className="field">
        <label htmlFor="s-email">Email</label>
        <input id="s-email" name="email" type="email" autoComplete="email" defaultValue={email} required />
      </div>
      <div className="two">
        <div className="field">
          <label htmlFor="s-group">Your group</label>
          <select id="s-group" name="group" defaultValue="">
            <option value="" disabled>Choose one</option>
            {GROUPS.map((g) => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="s-topic">What do you need?</label>
          <select id="s-topic" name="topic" defaultValue={TOPICS.includes(topic) ? topic : "Not sure yet"}>
            {TOPICS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className="two">
        <div className="field">
          <label htmlFor="s-budget">Budget (optional)</label>
          <select id="s-budget" name="budget" defaultValue="">
            <option value="">Not sure yet</option>
            {BUDGETS.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="s-when">When do you need it? (optional)</label>
          <select id="s-when" name="timeline" defaultValue="">
            <option value="">Flexible</option>
            {TIMELINES.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
      </div>
      <div className="field">
        <label htmlFor="s-msg">What does your team need to get done?</label>
        <textarea id="s-msg" name="message" rows={5} required maxLength={4000} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="s-co">Company</label>
        <input id="s-co" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {state.error && <p className="notice error" role="alert">{state.error}</p>}
      <Submit />
    </form>
  );
}
