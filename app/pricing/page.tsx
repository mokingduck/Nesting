import type { Metadata } from "next";
import Link from "next/link";
import CtaPanel from "@/components/CtaPanel";
import FaqList from "@/components/FaqList";
import { ADDONS, CARE, FAQ, PLANS, money } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Starting prices for Nesting websites, events and volunteer tools, and member apps.",
};
const d = (i: number) => ({ ["--d" as string]: `${i * 70}ms` });

export default function PricingPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Pricing</p>
          <h1>Fixed prices, <em>no surprises.</em></h1>
          <p className="lede">Start from one of these. After we talk, you get one price in writing before any work begins.</p>
        </div>
      </section>

      <section className="section tight" aria-label="Plans">
        <div className="wrap plans">
          {PLANS.map((p, i) => (
            <article key={p.id} className={`plan glass${p.featured ? " featured" : ""}`} data-reveal style={d(i)}>
              {p.featured && <span className="badge">Most chosen starting point</span>}
              <h2 style={{ fontSize: 24, letterSpacing: "-0.03em" }}>{p.name}</h2>
              <p className="plan-blurb">{p.blurb}</p>
              <p className="price"><small>from </small>{money(p.from)}</p>
              <ul className="ticks">{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <Link className={`btn ${p.featured ? "" : "btn-glass"} btn-block`} href={`/start?topic=${encodeURIComponent(p.topic)}`}>Ask about this</Link>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="care-h">
        <div className="wrap split">
          <div data-reveal>
            <p className="kicker">After the handoff</p>
            <h2 id="care-h">The {CARE.name}, <em>if you want it.</em></h2>
            <p className="sec-lede">{CARE.blurb}</p>
          </div>
          <div className="glass panel" data-reveal>
            <p className="price"><small>from </small>{money(CARE.perMonth)}<small> / month</small></p>
            <ul className="ticks">{CARE.includes.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="small" style={{ marginTop: 24, fontWeight: 600 }}>Add-ons, quoted with your project</p>
            <ul className="tags" style={{ marginTop: 10 }}>{ADDONS.map((a) => <li key={a}>{a}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section" id="faq" aria-labelledby="faq-h">
        <div className="wrap split">
          <header data-reveal>
            <p className="kicker">Questions</p>
            <h2 id="faq-h">Before you <em>ask.</em></h2>
            <p className="sec-lede">Something missing? Ask on a call and we will add it here.</p>
          </header>
          <FaqList items={FAQ} />
        </div>
      </section>

      <CtaPanel title={<>Not sure which one <em>fits?</em></>} />
    </main>
  );
}
