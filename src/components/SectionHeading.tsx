import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  id,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: ReactNode;
  light?: boolean;
  id?: string;
  className?: string;
}) {
  return (
    <div className={`section-heading ${className}`.trim()}>
      {eyebrow && (
        <p className={`eyebrow${light ? " eyebrow--light" : ""}`}>{eyebrow}</p>
      )}
      <h2 id={id}>{title}</h2>
      {text && <p className="section-heading__text">{text}</p>}
    </div>
  );
}
