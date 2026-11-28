import Link from "next/link";
import { LogoMark } from "./Logo";
import { ThemeSegment } from "./Personalize";
import { SITE } from "@/lib/site";
import { SERVICES } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot glass">
        <div>
          <Link href="/" className="brand"><LogoMark size={26} /> nesting</Link>
          <p className="foot-note">{SITE.tagline}.</p>
          <div className="foot-theme"><ThemeSegment label="Appearance" /></div>
        </div>
        <div>
          <h2>Studio</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/process">Process</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/resources">Guides</Link></li>
          </ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul>
            {SERVICES.slice(0, 5).map((s) => <li key={s.id}><Link href={`/services#${s.id}`}>{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2>Trust</h2>
          <ul>
            <li><Link href="/security">Security</Link></li>
            <li><Link href="/accessibility">Accessibility</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/terms">Terms of use</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><Link href="/start">Start a project</Link></li>
            <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Link href="/login">Sign in</Link></li>
            <li><Link href="/signup">Create an account</Link></li>
          </ul>
        </div>
      </div>
      <div className="legal">
        <span>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</span>
        <span>App screens shown on this site use test data.</span>
      </div>
    </footer>
  );
}
