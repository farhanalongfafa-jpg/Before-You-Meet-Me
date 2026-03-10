// ─── Disclaimer ────────────────────────────────────────────────
export const disclaimerStatements = [
  { text: "I don't do ordinary very well.", delay: 0 },
  { text: "I take ideas too seriously.", delay: 0.12 },
  { text: "I turn feelings into systems.", delay: 0.24 },
  { text: "I find most small talk physically exhausting.", delay: 0.36 },
  { text: "I will probably overthink your first message.", delay: 0.48 },
  { text: "This website is already proof of all of that.", delay: 0.6 },
];

// ─── Brain statements ───────────────────────────────────────────
export const brainStatements = [
  "Small talk loses me. Real conversations don't.",
  "I like people with depth, not performance.",
  "I'd rather be understood correctly than liked incorrectly.",
  "I make things — ideas, plans, experiences, problems.",
  "Intensity isn't a flaw. It's just how I'm wired.",
  "I find most things either fascinating or irrelevant.",
];

// ─── Red flag scanner ───────────────────────────────────────────
export const redFlagResults = [
  { label: "Workaholic tendencies",        status: "detected",          level: 87               },
  { label: "Overthinks everything",         status: "heavily detected",  level: 94               },
  { label: "Emotionally flat",              status: "false",             level: 8,  inverted: true },
  { label: "Builds weird systems for fun",  status: "confirmed",         level: 100              },
  { label: "Interesting to talk to",        status: "confirmed",         level: 91              },
  { label: "Boring",                        status: "not found",         level: 3,  inverted: true },
  { label: "Has strong opinions about coffee", status: "critical",       level: 96              },
];

// ─── Mutual questions ──────────────────────────────────────────
export const mutualQuestions = [
  {
    id: "q1",
    sectionLabel: "Mutual · 01",
    question: "Which sounds more dangerous to you?",
    subtext: "Pick the one that actually unsettles you.",
    optionA: "A life too safe",
    optionB: "A life too chaotic",
    myAnswer: "A" as "A" | "B",
    myCommentary: "Safe is just slow disappearance with better lighting.",
  },
  {
    id: "q2",
    sectionLabel: "Mutual · 02",
    question: "What do you respect more?",
    subtext: "No right answer. Just an honest one.",
    optionA: "Being honest, even when it's uncomfortable",
    optionB: "Being kind, even when it means softening the truth",
    myAnswer: "A" as "A" | "B",
    myCommentary: "Kindness built on dishonesty is just a delayed explosion.",
  },
  {
    id: "q3",
    sectionLabel: "Mutual · 03",
    question: "What kind of connection do you actually value?",
    subtext: "Be specific with yourself here.",
    optionA: "Deep and intense, even if complicated",
    optionB: "Easy and calm, even if surface-level",
    myAnswer: "A" as "A" | "B",
    myCommentary: "I've tried easy. It left me understimulated and slightly sad.",
  },
];

// ─── Her turn prompts ──────────────────────────────────────────
export const herTurnPrompts = [
  {
    id: "h1",
    sectionLabel: "Your turn · 01",
    question: "Which one sounds more like you?",
    subtext: "Don't overthink it.",
    optionA: "I figure things out by talking them through",
    optionB: "I figure things out by disappearing quietly for a bit",
  },
  {
    id: "h2",
    sectionLabel: "Your turn · 02",
    question: "In a new place, you're more likely to...",
    subtext: "First instinct.",
    optionA: "Start a conversation with a stranger",
    optionB: "Observe everything from a corner with a drink",
  },
  {
    id: "h3",
    sectionLabel: "Your turn · 03",
    question: "When someone cancels plans, you secretly feel...",
    subtext: "Be honest.",
    optionA: "Genuinely relieved",
    optionB: "Mildly offended even if you smile",
  },
];

// ─── Micro copy ────────────────────────────────────────────────
export const reactions = [
  "Noted.",
  "Interesting.",
  "That tracks.",
  "Fair enough.",
  "Makes sense.",
  "Hmm. Okay.",
  "Filed away.",
];

// ─── Analysis lines ────────────────────────────────────────────
// These are computed dynamically in AnalysisScene based on answers
export const staticAnalysisLines = [
  { label: "Curiosity levels",         value: "elevated",         color: "warm"    },
  { label: "Boredom threshold",        value: "low",              color: "good"    },
  { label: "Compatibility warning",    value: "possible",         color: "warning" },
  { label: "Interesting to talk to",   value: "very likely",      color: "good"    },
];
