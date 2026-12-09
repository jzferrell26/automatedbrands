import type { Metadata } from "next";
import { LeadForm } from "@/components/lead-form";
import { contactPage, forms, meta, serviceOptions } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.contact.title, meta.contact.description, "/contact");

const serviceFromQuery: Record<string, string> = {
  content: "Content",
  web: "Website",
  both: "Both",
  audit: "Brand audit",
  unsure: "Not sure yet",
};

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const params = await searchParams;
  const raw = typeof params.service === "string" ? params.service : "";
  const presetService = serviceFromQuery[raw] || "";
  const known = serviceOptions.some(option => option.label === presetService);

  return (
    <>
      <section className="interior-hero container">
        <h1>{contactPage.title}</h1>
        <p className="interior-description">{contactPage.intro}</p>
      </section>
      <section className="section" aria-labelledby="brief-title">
        <div className="container">
          <h2 id="brief-title" className="visually-hidden">{forms.project.heading}</h2>
          <LeadForm presetService={known ? presetService : ""} />
          <p className="email-line">{contactPage.emailLine}</p>
        </div>
      </section>
    </>
  );
}
