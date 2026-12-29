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
  },
  {
    id: "language-two-together",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Two words",
    title: "Big + something",
    body: "Add one small word to a word he already has. It gives him the next step without a lesson.",
    phrases: ["Big dog.", "Big splash.", "Bye-bye, big bus."]
  },
  {
    id: "language-my-turn",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Useful phrase",
    title: "My turn, your turn",
    body: "A phrase for balls, blocks, songs and waiting.",
    phrases: ["My turn.", "Teddy's turn.", "Your turn now."]
  },
  {
    id: "language-feelings",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Feeling words",
    title: "Cross, sad, happy",
    body: "Naming a feeling as it happens helps the word find its meaning.",
    phrases: ["You are cross.", "That was a sad bump.", "You look so happy."]
  },
  {
    id: "language-where-18m",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Everyday question",
    title: "Where is it?",
    body: "A question he can answer with a point, a look or a walk across the room.",
    phrases: ["Where are your shoes?", "Is it under the chair?", "There it is!"]
  },
  {
    id: "language-action-words",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Action words",
    title: "Push, pull, jump",
    body: "Toddlers need doing words as well as names for things.",
    phrases: ["Push the door.", "Pull it hard.", "Jump, jump, jump."]
  },
  {
    id: "language-choice",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Offering choices",
    title: "This one or that one?",
    body: "Hold up both things and name them. Reaching counts as an answer.",
    phrases: ["Apple or banana?", "Red cup or blue cup?", "You chose the blue one."]
  },
  {
    id: "language-in-out-18m",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Position words",
    title: "In, out, under",
    body: "Little words that are easiest to learn while moving.",
    phrases: ["In the box.", "Out it comes.", "Under the table!"]
  },
  {
    id: "language-two-languages",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Two languages",
    title: "Same thing, two names",
    body: "If your family uses more than one language, both count. Name one thing today in each.",
    phrases: ["What does Mummy call it?", "What does Daddy call it?", "Teddy knows two words."]
  },
  {
    id: "language-wait-for-it",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Pausing",
    title: "Ready, steady...",
    body: "Stop before the last word and wait. The gap is an invitation.",
    phrases: ["Ready, steady...", "One, two...", "Up, up and..."]
  },
  {
    id: "language-describe",
    minAgeMonths: 18,
    maxAgeMonths: 24,
    category: "Describing",
    title: "Wet, soft, cold",
    body: "Describe what his hands are feeling while they feel it.",
    phrases: ["The grass is wet.", "So soft.", "Brr, cold water."]
  },
  {
    id: "language-because",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Joining ideas",
    title: "Because",
    body: "A small word that starts to explain the world.",
    phrases: ["We need boots because it is wet.", "He is sad because it broke.", "We are quiet because the baby is asleep."]
  },
  {
    id: "language-yesterday",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Talking about time",
    title: "Remember when?",
    body: "Talking about something that already happened stretches memory and language together.",
    phrases: ["Remember the big train?", "We saw a dog.", "What did the dog do?"]
  },
  {
    id: "language-what-if",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Imagining",
    title: "What if?",
    body: "Silly possibilities invite longer answers than quiz questions.",
    phrases: ["What if the cat drove the bus?", "What if your hat was a boat?", "What would happen next?"]
  },
  {
    id: "language-expand",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Growing a sentence",
    title: "Say it back, a little longer",
    body: "When Teddy says 'car go', offer the fuller version without correcting him.",
    phrases: ["Yes, the car is going fast.", "The red car is going home.", "Where is it going?"]
  },
  {
    id: "language-who",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Question words",
    title: "Who?",
    body: "People are an easy place to begin with questions.",
    phrases: ["Who is at the door?", "Who made this?", "Who wants a cuddle?"]
  },
  {
    id: "language-first-then",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Everyday order",
    title: "First, then",
    body: "Two words that make a plan easier to accept.",
    phrases: ["First shoes, then park.", "First teeth, then story.", "What comes first?"]
  },
  {
    id: "language-describe-size",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Comparing",
    title: "Bigger, smaller, the same",
    body: "Comparing words turn up naturally with socks, spoons and stones.",
    phrases: ["This one is bigger.", "Yours is the same.", "Which is the smallest?"]
  },
  {
    id: "language-help-words",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Useful phrase",
    title: "Can you help me?",
    body: "A phrase that can take the place of a shout, once it has been heard often enough.",
    phrases: ["Can you help me?", "It is stuck.", "Let us try together."]
  },
  {
    id: "language-polite-no",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Useful phrase",
    title: "No, thank you",
    body: "Giving him the words for no makes room for his opinion.",
    phrases: ["No, thank you.", "Not now.", "Stop, please."]
  },
  {
    id: "language-rhyme",
    minAgeMonths: 24,
    maxAgeMonths: 36,
    category: "Sound play",
    title: "Cat, hat, bat",
    body: "Rhymes help children hear the sounds inside words, long before reading.",
    phrases: ["The cat has a hat.", "Bear on a chair.", "Can you find a silly one?"]
  }
];
