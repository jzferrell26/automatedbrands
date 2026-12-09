import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, BurstMark } from "@/components/brand";
import { ClosingCta } from "@/components/closing-cta";
import { CreatorCard } from "@/components/creator-card";
import { creators, meta, ugcPage } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.ugcContent.title, meta.ugcContent.description, "/ugc-content");

export default function UgcContentPage() {
  return (
    <>
      <section className="page-hero" aria-labelledby="ugc-title">
        <div className="container page-hero-grid">
          <div className="hero-copy">
            <h1 id="ugc-title">{ugcPage.hero.title}</h1>
            <p className="lead">{ugcPage.hero.subhead}</p>
            <div className="hero-actions">
              <Link className="button" href={ugcPage.hero.primary.href}>{ugcPage.hero.primary.label} <Arrow /></Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <BurstMark className="burst" />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="make-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="make-title">{ugcPage.whatWeMake.title}</h2>
          </div>
          <ul className="make-list">
            {ugcPage.whatWeMake.items.map(item => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.line}</p>
              </li>
            ))}
          </ul>
          <p className="care-line">{ugcPage.whatWeMake.under}</p>
        </div>
      </section>

      <section className="section" id="ai-creators" aria-labelledby="creators-title">
        <div className="container">
          <div className="section-heading">
            <h2 id="creators-title">{ugcPage.creators.title}</h2>
            <p className="lead">{ugcPage.creators.intro}</p>
          </div>
          <div className="creator-grid">
            {creators.items.map(creator => (
              <div key={creator.id} id={creator.id}>
                <CreatorCard creator={creator} />
              </div>
            ))}
          </div>
          <p className="labeling-note">{ugcPage.creators.labeling}</p>
          <Link className="text-link" href={ugcPage.creators.disclosureHref}>{ugcPage.creators.disclosureLabel} <Arrow /></Link>
        </div>
      </section>

      <ClosingCta title={ugcPage.closing.title} primary={ugcPage.closing.primary} secondary={ugcPage.closing.secondary} />
    </>
  );
}
