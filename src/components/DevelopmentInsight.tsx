import type { DevelopmentInsight as DevelopmentInsightItem } from "../types/content";
import { SectionLabel } from "./SectionLabel";

interface DevelopmentInsightProps {
  insight: DevelopmentInsightItem;
}

export function DevelopmentInsight({ insight }: DevelopmentInsightProps) {
  return (
    <section className="story-section insight-section" aria-labelledby="insight-heading">
      <SectionLabel eyebrow={insight.category} title={insight.title} titleId="insight-heading" />
      <p className="large-body">
        {insight.body}
      </p>
      <p className="observation">{insight.observation}</p>
    </section>
  );
}
