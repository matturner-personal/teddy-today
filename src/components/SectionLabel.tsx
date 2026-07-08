interface SectionLabelProps {
  eyebrow: string;
  title?: string;
  titleId?: string;
}

export function SectionLabel({ eyebrow, title, titleId }: SectionLabelProps) {
  return (
    <div className="section-label">
      <p>{eyebrow}</p>
      {title ? <h2 id={titleId}>{title}</h2> : null}
    </div>
  );
}
