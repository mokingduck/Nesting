import type { Metadata } from "next";
import Link from "next/link";
import Icon from "@/components/Icons";
import CtaPanel from "@/components/CtaPanel";
import { SERVICES } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Websites, member accounts, volunteer and event tools, drafting helpers, a second language, and handoff. What each includes and who it is for.",
};
const ICONS: Record<string, string> = { websites: "globe", members: "key", events: "calendar", ai: "sparkles", language: "language", handoff: "repeat" };

export default function ServicesPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Services</p>
          <h1>Everything a group needs, <em>nothing it does not.</em></h1>
          <p className="lede">Six things we build. Most projects use two or three. Tell us what is slowing your team down and we will say which ones you need.</p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <nav className="toc glass" aria-label="Jump to a service">
            {SERVICES.map((s) => <a key={s.id} href={`#${s.id}`}>{s.name}</a>)}
          </nav>
          {SERVICES.map((s) => (
            <article key={s.id} id={s.id} className="svc glass" data-reveal>
              <div>
                <span className="glyph"><Icon name={ICONS[s.id]} /></span>
                <h2>{s.name}</h2>
                <p className="lead">{s.lead}</p>
                <div className="cta-row" style={{ marginTop: 20 }}>
                  <Link className="btn btn-sm" href={`/start?topic=${encodeURIComponent(s.topic)}`}>Ask about this</Link>
                  {s.example && <Link className="btn btn-sm btn-glass" href={s.example.href}>{s.example.label}</Link>}
                </div>
              </div>
              <div>
                <div className="col">
                  <h3>What you get</h3>
                  <ul className="ticks">{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
                </div>
                <div className="col">
                  <h3>Good for</h3>
                  <ul className="tags" style={{ marginTop: 8 }}>{s.goodFor.map((g) => <li key={g}>{g}</li>)}</ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaPanel title={<>Not sure which ones <em>you need?</em></>} text="That is the most common starting point. Tell us how your team handles this today." />
    </main>
  );
}
