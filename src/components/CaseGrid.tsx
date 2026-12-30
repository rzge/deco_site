import { portfolioCases } from "@/data/home";

export function CaseGrid({
  limit,
}: {
  limit?: number;
}) {
  const items = limit ? portfolioCases.slice(0, limit) : portfolioCases;

  return (
    <div className="cases-grid">
      {items.map((item) => (
        <article className="case-card" key={`${item.client}-${item.project}`}>
          <p className="case-card__client">{item.client}</p>
          <p className="case-card__project">{item.project}</p>
          <p className="case-card__value">
            {item.value}
            <span>{item.unit}</span>
          </p>
          <p className="case-card__text">{item.text}</p>
        </article>
      ))}
    </div>
  );
}
