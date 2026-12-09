import type { Metadata } from "next";
import { ClosingCta } from "@/components/closing-cta";
import { WorkCard } from "@/components/work-card";
import { meta, visibleWork, workPage } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.work.title, meta.work.description, "/work");

export default function WorkPage() {
  return (
    <>
      <section className="interior-hero container">
        <h1>{workPage.title}</h1>
        <p className="interior-description">{workPage.intro}</p>
      </section>
      <section className="section" aria-label={workPage.title}>
        <div className="container">
          <div className="work-grid">
            {visibleWork.map(item => <WorkCard key={item.id} item={item} />)}
          </div>
        </div>
      </section>
      <ClosingCta title={workPage.closing.title} primary={workPage.closing.primary} />
    </>
  );
}
