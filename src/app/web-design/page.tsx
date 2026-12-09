import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, BurstMark } from "@/components/brand";
import { ClosingCta } from "@/components/closing-cta";
import { WorkCard } from "@/components/work-card";
import { meta, visibleWork, webPage } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.webDesign.title, meta.webDesign.description, "/web-design");

export default function WebDesignPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="web-title">
        <div className="container page-hero-grid">
          <div className="hero-copy">
            <h1 id="web-title">{webPage.hero.title}</h1>
            <p className="lead">{webPage.hero.subhead}</p>
            <div className="hero-actions">
              <Link className="button" href={webPage.hero.primary.href}>{webPage.hero.primary.label} <Arrow /></Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <BurstMark className="burst" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="build-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="build-title">{webPage.whatWeBuild.title}</h2>
          </div>
          <ul className="make-list">
            {webPage.whatWeBuild.items.map(item => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.line}</p>
              </li>
            ))}
          </ul>
          <p className="care-line">{webPage.whatWeBuild.care}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="web-work-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="web-work-title">{webPage.work.title}</h2>
          </div>
          <div className="work-grid">
            {visibleWork.map(item => <WorkCard key={item.id} item={item} />)}
          </div>
          <p className="section-follow">
            <Link className="text-link" href={webPage.work.moreHref}>{webPage.work.moreLabel} <Arrow /></Link>
          </p>
        </div>
      </section>

      <ClosingCta title={webPage.closing.title} primary={webPage.closing.primary} secondary={webPage.closing.secondary} />
    </>
  );
}
