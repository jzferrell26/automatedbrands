import { creators, type Creator } from "@/content/site";

export function CreatorCard({ creator }: { creator: Creator }) {
  return (
    <article
      className="creator-card"
      data-creator-card
      data-persona-card
      data-creator={creator.id}
      data-persona={creator.id}
      data-status={creator.status}
      aria-labelledby={`${creator.id}-name`}
    >
      <div className="creator-meta">
        <span className="ai-badge" data-ai-badge>{creators.aiBadge}</span>
        <span className="creator-status">{creator.statusLabel}</span>
      </div>
      <h3 id={`${creator.id}-name`}>{creator.name}</h3>
      <p className="creator-topic">{creator.topic}</p>
      <p>{creator.line}</p>
      {creator.note ? <p>{creator.note}</p> : null}
    </article>
  );
}
