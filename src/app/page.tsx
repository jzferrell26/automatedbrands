import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/brand";
import { FaqJsonLd } from "@/components/faq-json-ld";
import { LeadForm } from "@/components/lead-form";
import { HomePersonaCard } from "@/components/persona-card";
import { home, meta, personas } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.home.title, meta.home.description, "/");

export default function Home() {
  return (
    <>
      <FaqJsonLd />
      <section className="company-hero" id="top" aria-labelledby="hero-title">
        <div className="hero-lines" aria-hidden="true"><span /><span /><span /></div>
        <div className="container">
          <div className="hero-overline">
            <p className="eyebrow">{home.hero.eyebrow}</p>
          </div>
          <div className="company-hero-grid">
            <h1 id="hero-title">{home.hero.title}</h1>
          </div>
          <div className="hero-lower">
            <p>{home.hero.subhead}</p>
            <div className="hero-actions">
              <Link className="button button-silver" href={home.hero.primary.href}>{home.hero.primary.label} <Arrow /></Link>
              <Link className="text-link" href={home.hero.secondary.href}>{home.hero.secondary.label} <Arrow diagonal /></Link>
            </div>
          </div>
          <p className="status-line">{home.hero.status}</p>
        </div>
      </section>

      <section className="section-pad paper" id="what-we-make" aria-labelledby="make-title">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <h2 id="make-title">{home.whatWeMake.title}</h2>
            </div>
            <p>{home.whatWeMake.intro}</p>
          </div>
          <ul className="make-grid make-grid-four">
            {home.whatWeMake.items.map(item => (
              <li key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
          <div className="never-block" data-reveal>
            <h3>{home.whatWeMake.neverTitle}</h3>
            <ul>{home.whatWeMake.never.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section-pad paper persona-section" id="personas" aria-labelledby="personas-title">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <h2 id="personas-title">{home.personaSection.title}</h2>
            </div>
            <p>{home.personaSection.intro}</p>
          </div>
          <div className="persona-grid">
            {personas.items.map(persona => (
              <div key={persona.id} id={persona.id}>
                <HomePersonaCard persona={persona} />
              </div>
            ))}
          </div>
          <div className="brand-endnote">
            <Link href={home.personaSection.href} className="button button-dark">{home.personaSection.button} <Arrow /></Link>
          </div>
        </div>
      </section>

      <section className="approach-section section-pad" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <div className="section-heading" data-reveal>
            <div>
              <h2 id="how-title">{home.howItWorks.title}</h2>
            </div>
            <p>{home.howItWorks.intro}</p>
          </div>
          <ol className="approach-grid how-grid">
            {home.howItWorks.steps.map((step, i) => (
              <li key={step.title} data-reveal>
                <div className="approach-number"><span className="mono">0{i + 1}</span><Arrow /></div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
          <div className="approach-bottom" data-reveal>
            <p>{home.howItWorks.closing}</p>
          </div>
        </div>
      </section>

      <section className="section-pad waitlist-cta-section" id="waitlist-cta" aria-labelledby="waitlist-cta-title">
        <div className="container">
          <div className="waitlist-band" data-reveal>
            <div>
              <h2 id="waitlist-cta-title">{home.waitlistCta.title}</h2>
              <p>{home.waitlistCta.intro}</p>
              <p>{home.waitlistCta.body}</p>
              <p>{home.waitlistCta.pushAway}</p>
            </div>
            <Link className="button button-silver" href={home.waitlistCta.href}>{home.waitlistCta.button} <Arrow diagonal /></Link>
          </div>
        </div>
      </section>

      <section className="section-pad paper" id="business" aria-labelledby="teams-title">
        <div className="container inquiry-layout">
          <aside className="inquiry-aside" data-reveal>
            <h2 id="teams-title">{home.personaTeams.title}</h2>
            <p>{home.personaTeams.intro}</p>
            <p>{home.personaTeams.line2}</p>
            <p>{home.personaTeams.line3}</p>
            <a className="button button-outline" href={home.personaTeams.href}>{home.personaTeams.button} <Arrow /></a>
            <p>{home.personaTeams.microcopy}</p>
          </aside>
          <LeadForm kind="inquiry" />
        </div>
      </section>

      <section className="section-pad" id="disclosure" aria-labelledby="disclosure-title">
        <div className="container">
          <h2 id="disclosure-title">{home.disclosure.title}</h2>
          <div className="disclosure-items">
            {home.disclosure.items.map(item => (
              <article key={item.title} className="disclosure-block" data-reveal>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {"paidLine" in item && item.paidLine ? <p>{item.paidLine}</p> : null}
                {"small" in item && item.small ? <p className="disclosure-small">{item.small}</p> : null}
              </article>
            ))}
          </div>
          <Link href={home.disclosure.href} className="text-link">{home.disclosure.more} <Arrow /></Link>
        </div>
      </section>

      <section className="faq-section section-pad" id="faq" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div>
            <h2 id="faq-title">{home.faq.title}</h2>
          </div>
          <div className="faq-list">
            {home.faq.items.map(item => (
              <details key={item.question}>
                <summary>{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
