import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility", description: "How we build for everyone, and how to tell us when we miss." };

export default function AccessibilityPage() {
  return (
    <main id="main" className="legal-page">
      <div className="wrap narrow prose">
        <p className="kicker">Accessibility</p>
        <h1>Built for <em>everyone</em> to use.</h1>
        <p className="updated">Last updated {SITE.legalUpdated}</p>
        <p>Our goal is for this site, and the apps we build, to meet the Web Content Accessibility Guidelines (WCAG) 2.2 level AA. We have not had an external audit, so we describe what we do rather than claim conformance.</p>
        <h2>What we do</h2>
        <ul>
          <li>Every page works with a keyboard, with a visible focus ring and a skip link.</li>
          <li>Text and controls are designed for strong contrast in both light and dark appearance.</li>
          <li>Text resizes with your device settings. Form fields use 16 px text so phones do not zoom.</li>
          <li>Motion is optional. We respect your system’s “reduce motion” setting, and you can switch it on from the sliders menu in the header.</li>
          <li>Images have descriptions, and forms have labels and clear error messages.</li>
          <li>You can choose light, dark or automatic appearance, and an accent color, from the sliders menu.</li>
        </ul>
        <h2>Known limits</h2>
        <ul>
          <li>The sample app on the home page is a demonstration, and some of its small text is decorative.</li>
          <li>Screens in the case study are images of a phone app, with descriptions rather than live controls.</li>
        </ul>
        <h2>Tell us when we miss</h2>
        <p>If something on this site is hard to use, write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a> with the page and what happened. We will reply and fix it.</p>
      </div>
    </main>
  );
}
