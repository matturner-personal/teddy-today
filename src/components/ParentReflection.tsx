import type { ParentNote } from "../types/content";

interface ParentReflectionProps {
  note: ParentNote;
}

export function ParentReflection({ note }: ParentReflectionProps) {
  return (
    <section className="story-section parent-note" aria-labelledby="parent-note-heading">
      <p className="micro-label">{note.category}</p>
      <h2 id="parent-note-heading">{note.title}</h2>
      <p>{note.body}</p>
    </section>
  );
}
