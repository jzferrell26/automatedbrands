import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, BurstMark } from "@/components/brand";
import { ClosingCta } from "@/components/closing-cta";
import { WorkCard } from "@/components/work-card";
import { home, meta, visibleWork } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.home.title, meta.home.description, "/");

export default function Home() {
  return (
    <>
      <section className="page-hero" id="top" aria-labelledby="hero-title">
        <div className="container page-hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">{home.hero.title}</h1>
            <p className="lead">{home.hero.subhead}</p>
            <div className="hero-actions">
              <Link className="button" href={home.hero.primary.href}>{home.hero.primary.label} <Arrow /></Link>
              <Link className="text-link" href={home.hero.secondary.href}>{home.hero.secondary.label} <Arrow diagonal /></Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <BurstMark className="burst" />
          </div>
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-title">
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="services-title">{home.services.title}</h2>
          </div>
          <ul className="service-list">
            {home.services.rows.map(row => (
              <li key={row.name} data-reveal>
                <h3>{row.name}</h3>
                <p>{row.line}</p>
                <Link className="text-link" href={row.href}>{row.linkLabel} <Arrow /></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="selected-work" aria-labelledby="work-title">
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="work-title">{home.selectedWork.title}</h2>
          </div>
          <div className="work-grid">
            {visibleWork.map(item => <WorkCard key={item.id} item={item} />)}
          </div>
          <p className="section-follow">
            <Link className="text-link" href={home.selectedWork.moreHref}>{home.selectedWork.moreLabel} <Arrow /></Link>
          </p>
        </div>
      </section>

      <section className="section" id="how-it-works" aria-labelledby="how-title">
        <div className="container">
          <div className="section-heading" data-reveal>
            <h2 id="how-title">{home.howItWorks.title}</h2>
          </div>
          <ol className="steps">
            {home.howItWorks.steps.map((step, i) => (
              <li key={step.label} data-reveal>
                <span className="step-num">{i + 1}</span>
                <h3>{step.label}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
          <p className="section-follow">
            <Link className="text-link" href={home.howItWorks.moreHref}>{home.howItWorks.moreLabel} <Arrow /></Link>
          </p>
        </div>
      </section>

      <ClosingCta title={home.closing.title} primary={home.closing.primary} />
    </>
  );
}
