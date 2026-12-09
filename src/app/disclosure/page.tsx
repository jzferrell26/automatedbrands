import type { Metadata } from "next";
import { disclosurePage, meta } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.disclosure.title, meta.disclosure.description, "/disclosure");

export default function DisclosurePage() {
  return (
    <>
      <section className="interior-hero container">
        <h1>{disclosurePage.title}</h1>
        <p className="interior-description">{disclosurePage.intro}</p>
        <p className="status-line">{disclosurePage.updated}</p>
      </section>
      <section className="section-pad" aria-label={disclosurePage.title}>
        <div className="container disclosure-page-grid">
          {disclosurePage.sections.map(section => (
            <article key={section.title} className="disclosure-block">
              <h2>{section.title}</h2>
              {"text" in section && section.text ? <p>{section.text}</p> : null}
              {"list" in section && section.list ? (
                <ul>{section.list.map(item => <li key={item}>{item}</li>)}</ul>
              ) : null}
              {"paidLine" in section && section.paidLine ? <p>{section.paidLine}</p> : null}
              {"after" in section && section.after ? <p>{section.after}</p> : null}
              {"line" in section && section.line ? <p>{section.line}</p> : null}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
