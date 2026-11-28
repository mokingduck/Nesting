import type { Metadata } from "next";
import Link from "next/link";
import CtaPanel from "@/components/CtaPanel";
import FaqList from "@/components/FaqList";
import Timeline from "@/components/Timeline";
import { PHASES } from "@/lib/process";
import { FAQ } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "Process",
  description: "How a Nesting project runs, from the first call to handing over the keys: what we do, what we need from you, and what you have at the end of each step.",
};

export default function ProcessPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Process</p>
          <h1>Four steps, and you know <em>where you are</em> in each.</h1>
          <p className="lede">No mystery in the middle. You see a working version early, you hear the price before work starts, and you leave with the keys.</p>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <Timeline>
          {PHASES.map((p, i) => (
            <article key={p.id} className="phase glass" data-reveal>
              <div>
                <p className="when">Step {i + 1}</p>
                <h2 style={{ fontSize: "clamp(30px,4vw,44px)" }}>{p.name}</h2>
                <p className="sec-lede" style={{ fontSize: 17 }}>{p.summary}</p>
              </div>
              <div>
                <div className="two">
                  <div><h4>What we do</h4><ul className="ticks small">{p.we.map((w) => <li key={w}>{w}</li>)}</ul></div>
                  <div><h4>What we need from you</h4><ul className="ticks small">{p.you.map((w) => <li key={w}>{w}</li>)}</ul></div>
                </div>
                <p className="outcome">At the end: {p.outcome}</p>
              </div>
            </article>
          ))}
          </Timeline>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap split">
          <header data-reveal>
            <p className="kicker">Questions</p>
            <h2 id="faq-h">About working <em>together.</em></h2>
            <p className="sec-lede">More answers on <Link className="textlink" href="/pricing#faq">the pricing page</Link>.</p>
          </header>
          <FaqList items={FAQ.filter((f) => /long|payments|handoff|own/i.test(f.q))} />
        </div>
      </section>

      <CtaPanel title={<>Ready for step <em>one?</em></>} text="It is a conversation, not a sales call. Bring your spreadsheets." />
    </main>
  );
}
