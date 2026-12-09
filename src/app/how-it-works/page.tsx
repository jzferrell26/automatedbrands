import type { Metadata } from "next";
import { ClosingCta } from "@/components/closing-cta";
import { howPage, meta } from "@/content/site";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(meta.howItWorks.title, meta.howItWorks.description, "/how-it-works");

export default function HowItWorksPage() {
  return (
    <>
      <section className="interior-hero container">
        <h1>{howPage.title}</h1>
        <p className="interior-description">{howPage.intro}</p>
      </section>
      <section className="section" aria-labelledby="steps-title">
        <div className="container">
          <h2 id="steps-title" className="visually-hidden">{howPage.title}</h2>
          <ol className="steps">
            {howPage.steps.map((step, i) => (
              <li key={step.label}>
                <span className="step-num">{i + 1}</span>
                <h3>{step.label}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
          <div className="after-block">
            <h2>{howPage.after.title}</h2>
            {howPage.after.lines.map(line => <p key={line}>{line}</p>)}
          </div>
        </div>
      </section>
      <ClosingCta title={howPage.closing.title} primary={howPage.closing.primary} />
    </>
  );
}
