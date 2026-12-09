import type { Metadata } from "next";
import { disclosurePage, meta } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.disclosure.title, meta.disclosure.description, "/disclosure");

export default function DisclosurePage() {
  return (
    <>
      <section className="interior-hero container">
        <h1>{disclosurePage.title}</h1>
        {disclosurePage.updated ? <p className="status-line">{disclosurePage.updated}</p> : null}
      </section>
      <section className="section" aria-label={disclosurePage.title}>
        <div className="container disclosure-page-grid">
          {disclosurePage.sections.map(section => (
            <article key={section.title} className="disclosure-block">
              <h2>{section.title}</h2>
              {section.text ? <p>{section.text}</p> : null}
              {"paidLine" in section && section.paidLine ? <p>{section.paidLine}</p> : null}
              {"after" in section && section.after ? <p>{section.after}</p> : null}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
