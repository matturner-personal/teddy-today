import type { ReflectionPrompt } from "../types/content";

export const reflectionPrompts: ReflectionPrompt[] = [
  {
    id: "reflection-laugh",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "What made Teddy laugh today?",
    body: "A small record of what felt funny in this exact season.",
    inputLabel: "What made Teddy laugh today?",
    safeForNeighbouringAgeBand: true
  },
  {
    id: "reflection-independent",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "What did he try to do independently?",
    body: "It can be tiny: a reach, a sound, a step, a choice.",
    inputLabel: "What did Teddy try by himself?"
  },
  {
    id: "reflection-object",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "Which object interested him most?",
    body: "Toddlers often tell us what they are studying by returning to it again and again.",
    inputLabel: "Which object had Teddy's attention?"
  },
  {
    id: "reflection-new-sound",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "What new sound did he make?",
    body: "A sound does not have to be a clear word to be worth remembering.",
    inputLabel: "What sound did you notice?"
  },
  {
    id: "reflection-calmest",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "What was the calmest moment today?",
    body: "A quiet detail can say as much as a big milestone.",
    inputLabel: "What was calm today?",
    safeForNeighbouringAgeBand: true
  },
  {
    id: "reflection-look-back",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "When did Teddy look back for you?",
    body: "Those little check-ins can be a tender part of toddler confidence.",
    inputLabel: "When did Teddy check in?"
  },
  {
    id: "reflection-favourite-word",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "Which word or phrase did he seem to understand?",
    body: "Understanding often appears before speaking.",
    inputLabel: "Which word seemed familiar?"
  },
  {
    id: "reflection-small-help",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "How did Teddy help in his own way?",
    body: "A toddler version of helping might be passing, carrying, copying or simply joining in.",
    inputLabel: "How did Teddy join in?"
  },
  {
    id: "reflection-texture",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "Which texture did he explore?",
    body: "Water, toast, fabric, grass, paper and socks can all become serious research.",
    inputLabel: "Which texture stood out?"
  },
  {
    id: "reflection-tiny-preference",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Notice",
    title: "What preference did Teddy show?",
    body: "A choice, even a fleeting one, is a small glimpse of personality.",
    inputLabel: "What did Teddy choose?"
  }
];
