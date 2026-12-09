import Link from "next/link";
import { Arrow } from "./brand";

type Cta = { label: string; href: string };

export function ClosingCta({ title, primary, secondary }: { title: string; primary: Cta; secondary?: Cta }) {
  if (!title) return null;
  return (
    <section className="cta-band">
      <div className="container">
        <h2>{title}</h2>
        <div className="hero-actions">
          <Link className="button" href={primary.href}>{primary.label} <Arrow /></Link>
          {secondary ? <Link className="text-link" href={secondary.href}>{secondary.label} <Arrow diagonal /></Link> : null}
        </div>
      </div>
    </section>
  );
}
