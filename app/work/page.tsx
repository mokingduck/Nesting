import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaPanel from "@/components/CtaPanel";

export const metadata: Metadata = { title: "Work", description: "Projects built by Nesting." };

export default function WorkPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-reveal>
          <p className="kicker">Work</p>
          <h1>What we have <em>built so far.</em></h1>
          <p className="lede">We are a new studio, so this list is short and honest. Each project gets a full write-up: the problem, what we learned, and what is still left to do.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap">
          <Link href="/work/gatsapp" className="showcase glass" data-reveal style={{ textDecoration: "none" }}>
            <div>
              <p className="kicker">Volunteer and RSVP app</p>
              <h2>GATSapp</h2>
              <p className="sec-lede">For the Greater Atlanta Tamil Sangam. Members sign up for open volunteer jobs in one tap, and organizers see who is coming.</p>
              <ul className="tags" style={{ marginTop: 18 }}>
                <li>Member accounts</li><li>Events and volunteers</li><li>English and தமிழ்</li><li>AI drafting</li>
              </ul>
              <p style={{ marginTop: 22 }}><span className="textlink">Read the case study →</span></p>
            </div>
            <div className="shots">
              <figure><Image src="/gats/people.webp" width={400} height={841} alt="GATSapp people approval screen" /></figure>
              <figure><Image src="/gats/home.webp" width={400} height={841} alt="GATSapp home screen" /></figure>
              <figure><Image src="/gats/tamil.webp" width={400} height={841} alt="GATSapp in Tamil" /></figure>
            </div>
          </Link>
        </div>
      </section>
      <CtaPanel title={<>Your group could be <em>next.</em></>} text="Tell us what you are trying to get done, and we will say how we would approach it." />
    </main>
  );
}
