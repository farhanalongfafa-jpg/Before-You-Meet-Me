type Answers = Record<string, "A" | "B">;

export interface EndingData {
  headline: string;
  subline: string;
  cta1: string;
  cta2: string;
}

export function computeEnding(answers: Answers): EndingData {
  // Score based on her three answers: h1, h2, h3
  const herAnswers = (["h1", "h2", "h3"] as const).map((id) => answers[id]).filter(Boolean);
  const aCount = herAnswers.filter((a) => a === "A").length;
  const bCount = herAnswers.filter((a) => a === "B").length;

  // A = more outward / process-through-talking / start conversations / relieved
  // B = more internal / disappear to think / observe quietly / mildly offended
  if (aCount >= 2) {
    return {
      headline: "You seem to value depth more than comfort.",
      subline: "That's either a strength or a warning sign. Probably both.",
      cta1: "Let's test that theory",
      cta2: "I'm curious about you too",
    };
  }
  if (bCount >= 2) {
    return {
      headline: "You're more observant than you let on.",
      subline: "The quiet ones always notice the most.",
      cta1: "Let's get coffee",
      cta2: "Maybe I'm curious",
    };
  }
  // Mixed / undecided
  return {
    headline: "You're harder to predict than most.",
    subline: "I respect that more than you might think.",
    cta1: "Maybe coffee is the next logical step",
    cta2: "I'm still deciding",
  };
}

export function computeAnalysisLines(answers: Answers) {
  return [
    {
      label: "Curiosity levels",
      value: "elevated",
      color: "warm",
    },
    {
      label: "Risk tolerance",
      value: answers.q1 === "A" ? "high" : "calculated",
      color: "neutral",
    },
    {
      label: "Honesty preference",
      value: answers.q2 === "A" ? "high" : "diplomatic",
      color: answers.q2 === "A" ? "good" : "neutral",
    },
    {
      label: "Processing style",
      value: answers.h1 === "A" ? "verbal / external" : "internal / private",
      color: "neutral",
    },
    {
      label: "Social default",
      value: answers.h2 === "A" ? "initiates" : "observes",
      color: "neutral",
    },
    {
      label: "Cancelled plans reaction",
      value: answers.h3 === "A" ? "secretly relieved" : "mildly offended",
      color: "warm",
    },
    {
      label: "Compatibility warning",
      value: "possible",
      color: "warning",
    },
    {
      label: "Boring",
      value: "not detected",
      color: "good",
    },
  ];
}
