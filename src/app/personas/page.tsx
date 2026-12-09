import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/brand";
import { FullPersonaCard } from "@/components/persona-card";
import { meta, personas, personasPage } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.personas.title, meta.personas.description, "/personas");

export default function PersonasPage() {
  return (
    <>
      <section className="interior-hero container">
        <h1>{personasPage.title}</h1>
        <p className="interior-description">{personasPage.intro}</p>
        <p className="status-line">{personasPage.status}</p>
      </section>
      <section className="section-pad paper" aria-label={personasPage.title}>
        <div className="container">
          <div className="persona-grid persona-grid-page">
            {personas.items.map(persona => (
              <div key={persona.id} id={persona.id}>
                <FullPersonaCard persona={persona} />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad" aria-labelledby="rules-title">
        <div className="container">
          <h2 id="rules-title">{personasPage.rules.title}</h2>
          <ol className="rules-list">
            {personasPage.rules.items.map((rule, i) => (
              <li key={rule}><span className="mono">0{i + 1}</span> {rule}</li>
            ))}
          </ol>
          <div className="hero-actions">
            <Link className="button button-silver" href={personasPage.rules.waitlistHref}>{personasPage.rules.waitlist} <Arrow /></Link>
            <Link className="text-link" href={personasPage.rules.disclosureHref}>{personasPage.rules.disclosure} <Arrow diagonal /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
