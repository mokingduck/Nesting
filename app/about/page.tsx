import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaPanel from "@/components/CtaPanel";
import Icon from "@/components/Icons";
import { FOUNDERS } from "@/lib/founders";

export const metadata: Metadata = { title: "About", description: "Meet the four founders behind Nesting and how we work." };
const d = (i: number) => ({ ["--d" as string]: `${i * 70}ms` });

export default function AboutPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">About</p>
          <h1>A small studio for the people who <em>keep groups going.</em></h1>
          <p className="lede">Nesting is four founders building simple tools for community groups. You talk to the people who build your tool.</p>
        </div>
      </section>

      <section className="section tight" id="team" aria-label="Founders">
        <div className="wrap founders">
          {FOUNDERS.map((f, i) => (
            <article key={f.name} className="founder glass" data-reveal style={d(i)}>
              <div className="pic">{f.photo ? <Image src={f.photo} alt={f.name} width={104} height={104} /> : <span aria-hidden="true">{f.initials}</span>}</div>
              <h2 style={{ fontSize: 20, letterSpacing: "-0.03em" }}>{f.name}</h2>
              <p className="role">{f.role}</p>
              <p className="bio">{f.bio}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="story-h">
        <div className="wrap split">
          <header data-reveal>
            <p className="kicker">Our story</p>
            <h2 id="story-h">Nesting started with <em>one app.</em></h2>
          </header>
          <div className="prose" data-reveal>
            <p>We built GATSapp for the Greater Atlanta Tamil Sangam: a phone app where members find a volunteer job and sign up in one tap, and organizers see who is coming.</p>
            <p>Reviewers told us to make it more volunteer-oriented. An event planner told us to focus on navigability and reliability. We rebuilt it as a phone-first app with simple tabs.</p>
            <p>Nesting is the studio we are building to make tools like it for other groups. We are new, and we would rather tell you that than pretend otherwise. <Link href="/work">See the first project</Link>.</p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="bel-h">
        <div className="wrap">
          <header className="sec-head" data-reveal>
            <p className="kicker">What we hold to</p>
            <h2 id="bel-h">Principles, <em>in plain words.</em></h2>
          </header>
          <div className="values">
            {[
              { i: "eye", h: "Watch before we build", p: "We start with how people already work around the problem, not with a feature list." },
              { i: "check", h: "Small and finished", p: "Three things done well beat thirty half-done. We ship the small version first." },
              { i: "lock", h: "You own it", p: "Code, accounts and data live with you, with a guide so your team can run it without us." },
              { i: "heart", h: "People stay in charge", p: "AI drafts, a person decides. Anything AI wrote is labeled." },
              { i: "phone", h: "Phone first", p: "Most of your members will open it on a phone in a hurry. We design for that moment." },
              { i: "doc", h: "Say it plainly", p: "Prices, schedules and limits in writing, in words your board can read." },
            ].map((v, i) => (
              <article key={v.h} className="card glass" data-reveal style={d(i % 3)}>
                <span className="glyph"><Icon name={v.i} /></span>
                <h3>{v.h}</h3><p>{v.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel title={<>Want to build something <em>with us?</em></>} />
    </main>
  );
}
