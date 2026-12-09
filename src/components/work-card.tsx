import { workPage, type visibleWork } from "@/content/site";

type WorkItem = (typeof visibleWork)[number];

export function WorkCard({ item }: { item: WorkItem }) {
  return (
    <article className="work-card" data-work-card>
      <p className="eyebrow">{item.category}</p>
      <h3>{item.name}</h3>
      <ul>
        {item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}
      </ul>
      {item.href ? (
        <a className="text-link" href={item.href} rel="noreferrer" target="_blank">
          {item.linkLabel || workPage.liveLabel}
        </a>
      ) : null}
    </article>
  );
}
