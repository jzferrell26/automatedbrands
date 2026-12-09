import Link from "next/link";
import { Arrow } from "./brand";
import { personas, personasPage, type Persona } from "@/content/site";

export function HomePersonaCard({ persona }: { persona: Persona }) {
  return (
    <article
      className="persona-card"
      data-persona-card
      data-persona={persona.id}
      data-status={persona.status}
      aria-labelledby={`${persona.id}-name`}
    >
      <div className="persona-card-meta">
        <span className="ai-badge" data-ai-badge>{personas.aiBadge}</span>
        <span className="mono persona-status">{persona.statusLabel}</span>
      </div>
      <h3 id={`${persona.id}-name`}>{persona.name}</h3>
      <p className="persona-focus">{persona.topic}</p>
      <p className="persona-summary">{persona.homeLine}</p>
      <Link href={`/personas#${persona.id}`} className="text-link">{persona.homeLink} <Arrow /></Link>
    </article>
  );
}

export function FullPersonaCard({ persona }: { persona: Persona }) {
  const extraLabel = persona.id === "maren"
    ? personasPage.whyHoldLabel
    : persona.id === "leila"
      ? personasPage.statusNoteLabel
      : personasPage.knowThisLabel;
  const extraNoteLabel = persona.id === "maren"
    ? personasPage.paidLinksLabel
    : persona.id === "leila"
      ? ""
      : personasPage.pilotNoteLabel;

  return (
    <article
      className="persona-card persona-card-full"
      data-persona-card
      data-persona={persona.id}
      data-status={persona.status}
      aria-labelledby={`${persona.id}-name`}
    >
      <div className="persona-card-meta">
        <span className="ai-badge" data-ai-badge>{personas.aiBadge}</span>
        <span className="mono persona-status">{persona.statusLabel}</span>
      </div>
      <h2 id={`${persona.id}-name`}>{persona.name}</h2>
      <p className="persona-focus">{persona.topic}</p>
      <dl className="persona-details">
        <div>
          <dt>{personasPage.audienceLabel}</dt>
          <dd>{persona.audience}</dd>
        </div>
        <div>
          <dt>{persona.doesLabel}</dt>
          <dd>{persona.does}</dd>
        </div>
        <div>
          <dt>{persona.neverLabel}</dt>
          <dd>{persona.never}</dd>
        </div>
        <div>
          <dt>{extraLabel}</dt>
          <dd>{persona.knowThis}</dd>
        </div>
        {persona.note ? (
          <div>
            <dt>{extraNoteLabel}</dt>
            <dd>{persona.note}</dd>
          </div>
        ) : null}
      </dl>
    </article>
  );
}
