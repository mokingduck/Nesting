import type { Metadata } from "next";
import Link from "next/link";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = { title: "Guides", description: "Practical guides for people who organize." };

export default function Resources() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Guides</p>
          <h1>Practical advice for <em>people who organize.</em></h1>
          <p className="lede">Short, plain guides on volunteers, sign-in and hiring a builder. Useful whether or not you ever work with us.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap articles">
          {ARTICLES.map((a, i) => (
            <Link key={a.slug} href={`/resources/${a.slug}`} className="article-card glass" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
              <p className="article-meta"><span className="tagp">{a.tag}</span> {a.read}</p>
              <h2 style={{ fontSize: 22, letterSpacing: "-0.03em" }}>{a.title}</h2>
              <p>{a.description}</p>
              <span className="textlink">Read the guide →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
