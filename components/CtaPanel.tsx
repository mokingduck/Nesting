import Link from "next/link";
import BookCall from "./BookCall";

export default function CtaPanel({ title, text, secondary = "call" }: { title: React.ReactNode; text?: string; secondary?: "call" | "none" }) {
  return (
    <section className="section" aria-labelledby="cta-h">
      <div className="wrap">
        <div className="cta-panel glass" data-reveal>
          <h2 id="cta-h">{title}</h2>
          {text && <p className="lede">{text}</p>}
          <div className="cta-row">
            <Link className="btn btn-lg" href="/start">Start a project</Link>
            {secondary === "call" && <BookCall className="btn btn-lg btn-glass" />}
          </div>
        </div>
      </div>
    </section>
  );
}
