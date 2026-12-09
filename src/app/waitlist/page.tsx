import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { meta, waitlistPage } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.waitlist.title, meta.waitlist.description, "/waitlist");

export default function WaitlistPage() {
  return (
    <>
      <section className="interior-hero container">
        <h1>{waitlistPage.title}</h1>
        <p className="interior-description">{waitlistPage.subhead}</p>
        <p className="status-line">{waitlistPage.status}</p>
      </section>
      <section className="inquiry-section paper section-pad" aria-label={waitlistPage.title}>
        <div className="container inquiry-layout">
          <aside className="inquiry-aside">
            <h2>{waitlistPage.joiningTitle}</h2>
            <p>{waitlistPage.joining}</p>
            <h2>{waitlistPage.plannedTitle}</h2>
            <p>{waitlistPage.planned}</p>
            <h2>{waitlistPage.skipTitle}</h2>
            <ul>{waitlistPage.skip.map(item => <li key={item}>{item}</li>)}</ul>
          </aside>
          <LeadForm kind="waitlist" />
        </div>
      </section>
      <section className="section-pad" aria-labelledby="waitlist-next">
        <div className="container">
          <h2 id="waitlist-next">{waitlistPage.nextTitle}</h2>
          <p className="interior-description">{waitlistPage.next}</p>
          <p className="status-line">{waitlistPage.smallPrint}</p>
        </div>
      </section>
    </>
  );
}
