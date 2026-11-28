import Image from "next/image";
import Link from "next/link";
import HeroDemo from "@/components/HeroDemo";
import Icon from "@/components/Icons";
import FaqList from "@/components/FaqList";
import CtaPanel from "@/components/CtaPanel";
import Quotes from "@/components/Quotes";
import Carousel from "@/components/Carousel";
import Marquee from "@/components/Marquee";
import ScrollStatement from "@/components/ScrollStatement";
import { SERVICES } from "@/lib/services";
import { PHASES } from "@/lib/process";
import { PLANS, FAQ, money } from "@/lib/pricing";
import { ARTICLES } from "@/lib/articles";
import { SITE } from "@/lib/site";

const ICONS: Record<string, string> = { websites: "globe", members: "key", events: "calendar", ai: "sparkles", language: "language", handoff: "repeat" };
const d = (i: number) => ({ ["--d" as string]: `${i * 70}ms` });

export default function Home() {
  return (
    <main id="main">
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <Link href="/work/gatsapp" className="pill glass"><i /> New case study: GATSapp <Icon name="arrow" className="icon" /></Link>
            <h1 className="words" aria-label="Built for the way your team actually works.">
              {["Built", "for", "the", "way", "your"].map((w, i) => <span key={w} className="w" aria-hidden="true" style={{ ["--i" as string]: i }}>{w} </span>)}
              <span className="w" aria-hidden="true" style={{ ["--i" as string]: 5 }}><em>team</em> </span>
              {["actually", "works."].map((w, i) => <span key={w} className="w" aria-hidden="true" style={{ ["--i" as string]: 6 + i }}>{w} </span>)}
            </h1>
            <p className="lede">Nesting designs and builds phone-first websites, member accounts and volunteer tools for clubs, nonprofits and local businesses. You own everything we make.</p>
            <div className="cta-row">
              <Link className="btn btn-lg" href="/start">Start a project</Link>
              <Link className="btn btn-lg btn-glass" href="/work">See our work</Link>
            </div>
            <ul className="proof">
              <li><Icon name="check" /> Fixed price, in writing</li>
              <li><Icon name="check" /> Code and accounts in your name</li>
              <li><Icon name="check" /> Designed phone-first</li>
            </ul>
          </div>
          <HeroDemo />
        </div>
      </section>

      <Marquee items={["Volunteer sign-ups", "Event RSVPs", "Member directories", "Admin approval", "Rosters", "Announcements", "Class sign-ups", "Fundraisers", "Newsletters", "Bilingual apps", "Booking requests"]} />

      <section className="section" aria-label="Why we exist">
        <div className="wrap narrow" style={{ maxWidth: 900 }}>
          <ScrollStatement text="Most groups run on a spreadsheet, a group chat and one tired organizer. We replace the scroll-back with one place where people can see what is open and answer in a tap." />
        </div>
      </section>

      <section className="section" aria-labelledby="svc-h">
        <div className="wrap">
          <header className="sec-head" data-reveal>
            <p className="kicker">What we build</p>
            <h2 id="svc-h">Six ways we help a group <em>run smoother.</em></h2>
            <p className="sec-lede">Start with one and add the rest later. Every piece is built to work with the others.</p>
          </header>
          <Carousel label="Services">
            {SERVICES.map((s) => (
              <Link key={s.id} href={`/services#${s.id}`} className="card glass slide">
                <span className="glyph"><Icon name={ICONS[s.id]} /></span>
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <ul className="tags">{s.goodFor.slice(0, 2).map((g) => <li key={g}>{g}</li>)}</ul>
                <span className="more">Learn more →</span>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section" aria-labelledby="work-h">
        <div className="wrap">
          <div className="showcase glass" data-reveal>
            <div>
              <p className="kicker">Case study</p>
              <h2 id="work-h">GATSapp: one tap to sign up for a job.</h2>
              <p className="sec-lede">A volunteer and RSVP app for the Greater Atlanta Tamil Sangam. Members see which jobs are open and sign up in one tap, and organizers see who is coming.</p>
              <ul className="ticks small" style={{ marginTop: 16 }}>
                <li>Email sign-in with admin approval</li>
                <li>Volunteer board, RSVPs and rosters</li>
                <li>English and தமிழ் in one app</li>
              </ul>
              <div className="cta-row" style={{ marginTop: 24 }}>
                <Link className="btn" href="/work/gatsapp">Read the case study</Link>
                <a className="btn btn-glass" href={SITE.gatsLiveUrl} target="_blank" rel="noopener noreferrer">Open the live app</a>
              </div>
            </div>
            <div className="shots" aria-hidden="false">
              <figure><Image src="/gats/board.webp" width={400} height={841} alt="GATSapp volunteer board" /></figure>
              <figure><Image src="/gats/home.webp" width={400} height={841} alt="GATSapp home screen with the next event" priority={false} /></figure>
              <figure><Image src="/gats/signedup.webp" width={400} height={841} alt="GATSapp after signing up for a job" /></figure>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="how-h">
        <div className="wrap">
          <header className="sec-head" data-reveal>
            <p className="kicker">How it works</p>
            <h2 id="how-h">From first call to <em>keys in your hand.</em></h2>
          </header>
          <ol className="steps">
            {PHASES.map((p, i) => (
              <li key={p.id} className="step glass" data-reveal style={d(i)}>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
              </li>
            ))}
          </ol>
          <p style={{ marginTop: 24 }}><Link className="textlink" href="/process">See the whole process →</Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="val-h">
        <div className="wrap">
          <header className="sec-head" data-reveal>
            <p className="kicker">How we work</p>
            <h2 id="val-h">Three habits you can <em>hold us to.</em></h2>
          </header>
          <div className="values">
            {[
              { i: "eye", h: "Watch before we build", p: "The best idea in the room is usually how someone already works around the problem. We start there, with your spreadsheets and group chats." },
              { i: "check", h: "Small and finished", p: "A tool that does three things well beats a plan for thirty. We ship the small version first, and you try it on your phone." },
              { i: "lock", h: "You own it", p: "Code, accounts and data live with you. We write the guide so your team can run it without us." },
            ].map((v, i) => (
              <article key={v.h} className="card glass" data-reveal style={d(i)}>
                <span className="glyph"><Icon name={v.i} /></span>
                <h3>{v.h}</h3>
                <p>{v.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Quotes />

      <section className="section" aria-labelledby="pr-h">
        <div className="wrap">
          <header className="sec-head" data-reveal>
            <p className="kicker">Pricing</p>
            <h2 id="pr-h">Starting prices, <em>no surprises.</em></h2>
            <p className="sec-lede">After we talk, you get one fixed price in writing before any work begins.</p>
          </header>
          <div className="plans">
            {PLANS.map((p, i) => (
              <article key={p.id} className={`plan glass${p.featured ? " featured" : ""}`} data-reveal style={d(i)}>
                {p.featured && <span className="badge">Most chosen starting point</span>}
                <h3>{p.name}</h3>
                <p className="plan-blurb">{p.blurb}</p>
                <p className="price"><small>from </small>{money(p.from)}</p>
                <Link className={`btn ${p.featured ? "" : "btn-glass"} btn-block`} href={`/start?topic=${encodeURIComponent(p.topic)}`}>Ask about this</Link>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 24 }}><Link className="textlink" href="/pricing">See what is included, plus the care plan →</Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="g-h">
        <div className="wrap">
          <header className="sec-head" data-reveal>
            <p className="kicker">Guides</p>
            <h2 id="g-h">Plain advice for <em>people who organize.</em></h2>
          </header>
          <div className="articles">
            {ARTICLES.map((a, i) => (
              <Link key={a.slug} href={`/resources/${a.slug}`} className="article-card glass" data-reveal style={d(i)}>
                <p className="article-meta"><span className="tagp">{a.tag}</span> {a.read}</p>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="wrap split">
          <header data-reveal>
            <p className="kicker">Questions</p>
            <h2 id="faq-h">Before you <em>ask.</em></h2>
            <p className="sec-lede">The short answers. The rest we are happy to cover on a call.</p>
            <p style={{ marginTop: 18 }}><Link className="textlink" href="/pricing#faq">All questions →</Link></p>
          </header>
          <FaqList items={FAQ.slice(0, 5)} />
        </div>
      </section>

      <CtaPanel title={<>Tell us what your team needs <em>to get done.</em></>} text="A short message is enough. We read every request and write back." />
    </main>
  );
}
