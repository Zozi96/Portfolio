interface SectionHeadProps {
  title: string;
  intro?: string;
}

export function SectionHead({ title, intro }: SectionHeadProps) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </div>
  );
}
