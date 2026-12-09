import Link from "next/link";
import { strip } from "@/content/site";

export function AiLabelStrip() {
  return (
    <section className="ai-label-strip" aria-label={strip.text}>
      <div className="container">
        <p>
          {strip.text}{" "}
          <Link href={strip.href}>{strip.link}</Link>
        </p>
      </div>
    </section>
  );
}
