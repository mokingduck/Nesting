import type { Metadata } from "next";
import Icon from "@/components/Icons";
import CtaPanel from "@/components/CtaPanel";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Security", description: "How Nesting protects accounts and data, and what we do not claim." };

const ITEMS = [
  { i: "lock", h: "Passwords we never see", p: "Sign-in is handled by Supabase Auth. Passwords are stored in scrambled form and your team, and ours, cannot read them." },
  { i: "shield", h: "Rules in the database", p: "Who can read or change each record is enforced by row-level security in the database, not only by buttons in the app. We test the rules for every role." },
  { i: "key", h: "Approval and roles", p: "New accounts can wait for an admin to approve them. Only an owner can make someone an admin. Admin access on this site is limited to confirmed founder emails." },
  { i: "globe", h: "Encrypted in transit", p: "Pages and sign-in are served over HTTPS by Vercel." },
  { i: "user", h: "Your data stays yours", p: "Projects we build run in your own Supabase and Vercel accounts, so you decide who has access and can remove ours at any time." },
  { i: "eye", h: "No ad tracking", p: "We use privacy-friendly visit statistics. We do not sell data or run advertising trackers." },
];

export default function SecurityPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Security</p>
          <h1>Careful with <em>your members’ data.</em></h1>
          <p className="lede">The groups we work with hold names, emails and sometimes children’s information. Here is how we handle that, and where the limits are.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap bento">
          {ITEMS.map((x, i) => (
            <article key={x.h} className="card glass" data-reveal style={{ ["--d" as string]: `${(i % 3) * 70}ms` }}>
              <span className="glyph"><Icon name={x.i} /></span>
              <h3>{x.h}</h3><p>{x.p}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <header data-reveal><p className="kicker">Honest limits</p><h2>What we <em>do not</em> claim.</h2></header>
          <div className="prose" data-reveal style={{ marginTop: 0 }}>
            <p>We are a new studio. We do not hold security certifications such as SOC 2, and we do not claim our work has been through an independent audit. We rely on well-established services and test our permission rules, and we will tell you plainly if a project needs more than that, such as medical or payment data.</p>
            <p><b>Found a problem?</b> Write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with what you saw. We will read it, fix real issues, and thank you.</p>
          </div>
        </div>
      </section>
      <CtaPanel title={<>Questions about your <em>group’s data?</em></>} text="Bring them to the first call. We would rather you ask." />
    </main>
  );
}
