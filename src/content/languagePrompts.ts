import type { LanguagePrompt } from "../types/content";

export const languagePrompts: LanguagePrompt[] = [
  {
    id: "language-up",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Today's word",
    title: "Up",
    body: "A small word that belongs to lifts, stairs, shelves, arms and standing.",
    phrases: ["Up you go.", "Pick it up.", "Daddy is up."],
    skills: ["single words", "position language"],
    safeForNeighbouringAgeBand: true
  },
  {
    id: "language-more",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Useful word",
    title: "More",
    body: "A word that can be spoken, signed, pointed or simply waited for.",
    phrases: ["More pear?", "More blocks.", "You want more."],
    skills: ["requesting", "turn taking"]
  },
  {
    id: "language-all-gone",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Everyday phrase",
    title: "All gone",
    body: "A phrase for finished snacks, empty cups, disappeared toys and closed books.",
    phrases: ["All gone.", "The water is all gone.", "Where did it go?"],
    skills: ["routine language"]
  },
  {
    id: "language-animal-sound",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Sound play",
    title: "Moo",
    body: "Animal sounds are often easier to try than full words.",
    phrases: ["Cow says moo.", "Big moo.", "Teddy heard moo."],
    skills: ["sound play", "imitation"],
    safeForNeighbouringAgeBand: true
  },
  {
    id: "language-where",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Question",
    title: "Where?",
    body: "A gentle question that invites looking, pointing or searching.",
    phrases: ["Where is Teddy's cup?", "Where did the ball go?", "Where is Daddy?"],
    skills: ["questions", "shared attention"]
  },
  {
    id: "language-open",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Action word",
    title: "Open",
    body: "A word for doors, books, boxes, hands and little surprises.",
    phrases: ["Open the book.", "Open hand.", "Shall we open it?"],
    skills: ["action words"]
  },
  {
    id: "language-bye-bye",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Gesture",
    title: "Bye-bye",
    body: "A word and gesture that can turn small endings into a shared ritual.",
    phrases: ["Bye-bye spoon.", "Bye-bye shoes.", "Wave bye-bye."],
    skills: ["gesture", "social language"]
  },
  {
    id: "language-ready-steady",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Anticipation",
    title: "Ready, steady...",
    body: "A pause before 'go' can make Teddy part of the phrase.",
    phrases: ["Ready, steady, go.", "Ready, steady, roll.", "Ready, steady, splash."],
    skills: ["anticipation", "turn taking"]
  },
  {
    id: "language-in-out",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Position words",
    title: "In and out",
    body: "Simple position words are easier to understand when Teddy can move the object himself.",
    phrases: ["In the box.", "Out it comes.", "Teddy put it in."],
    skills: ["position language"]
  },
  {
    id: "language-softly-softly",
    minAgeMonths: 12,
    maxAgeMonths: 18,
    category: "Rhyme",
    title: "Softly, softly",
    body: "A quiet repeated phrase for stroking fabric, a blanket or a teddy.",
    phrases: ["Softly, softly.", "Gentle hands.", "Soft on your cheek."],
    skills: ["sensory language"]
  }
];
