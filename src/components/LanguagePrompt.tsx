import type { LanguagePrompt as LanguagePromptItem } from "../types/content";
import { SectionLabel } from "./SectionLabel";

interface LanguagePromptProps {
  prompt: LanguagePromptItem;
}

export function LanguagePrompt({ prompt }: LanguagePromptProps) {
  return (
    <section className="story-section language-section" aria-labelledby="language-heading">
      <SectionLabel eyebrow={prompt.category} title={prompt.title} titleId="language-heading" />
      <p className="language-body">
        {prompt.body}
      </p>
      <ul className="phrase-list" aria-label="Supporting phrases">
        {prompt.phrases.map((phrase) => (
          <li key={phrase}>{phrase}</li>
        ))}
      </ul>
    </section>
  );
}
