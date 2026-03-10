"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

// UI
import AmbientBackground   from "@/components/ui/AmbientBackground";
import ProgressIndicator   from "@/components/ui/ProgressIndicator";
import SceneWrapper        from "@/components/scenes/SceneWrapper";

// Scenes (sections repurposed as controlled scenes)
import OpeningGate         from "@/components/sections/OpeningGate";
import DisclaimerSection   from "@/components/sections/DisclaimerSection";
import RunningButtonSection from "@/components/sections/RunningButtonSection";
import RedFlagScanner      from "@/components/sections/RedFlagScanner";
import HowMyBrainWorks     from "@/components/sections/HowMyBrainWorks";
import SoftHonesty         from "@/components/sections/SoftHonesty";
import FinalCTA            from "@/components/sections/FinalCTA";

// New scenes
import QuestionScene       from "@/components/scenes/QuestionScene";
import AnalysisScene       from "@/components/scenes/AnalysisScene";

// Data
import { mutualQuestions, herTurnPrompts } from "@/data/content";

// ─── Scene map ─────────────────────────────────────────────────
// 0  → OpeningGate         (no progress shown)
// 1  → DisclaimerSection
// 2  → MutualQuestion q1
// 3  → MutualQuestion q2
// 4  → MutualQuestion q3
// 5  → RunningButton
// 6  → RedFlagScanner
// 7  → HowMyBrainWorks
// 8  → HerQuestion h1
// 9  → HerQuestion h2
// 10 → HerQuestion h3
// 11 → SoftHonesty
// 12 → AnalysisScene
// 13 → FinalCTA            (no continue, it IS the end)
// ───────────────────────────────────────────────────────────────

const TOTAL_FLOW = 13; // scenes 1–13

type Answers = Record<string, "A" | "B">;

export default function Home() {
  const [step, setStep]       = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const advanceLockRef = useRef(false);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goNext = useCallback(() => {
    if (advanceLockRef.current) return;
    advanceLockRef.current = true;
    setStep((s) => Math.min(s + 1, TOTAL_FLOW));

    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = setTimeout(() => {
      advanceLockRef.current = false;
      unlockTimerRef.current = null;
    }, 520);
  }, []);

  const restartFlow = useCallback(() => {
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = null;
    advanceLockRef.current = false;
    setAnswers({});
    setStep(0);
  }, []);

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    };
  }, []);

  const setAnswer = useCallback((id: string, val: "A" | "B") => {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  }, []);

  // Renders the active scene — only one ever exists in the DOM
  const renderScene = () => {
    switch (step) {
      case 0:
        return <OpeningGate onComplete={goNext} />;

      case 1:
        return <DisclaimerSection onComplete={goNext} />;

      case 2:
        return (
          <QuestionScene
            {...mutualQuestions[0]}
            savedAnswer={answers[mutualQuestions[0].id]}
            onAnswer={setAnswer}
            onComplete={goNext}
          />
        );
      case 3:
        return (
          <QuestionScene
            {...mutualQuestions[1]}
            savedAnswer={answers[mutualQuestions[1].id]}
            onAnswer={setAnswer}
            onComplete={goNext}
          />
        );
      case 4:
        return (
          <QuestionScene
            {...mutualQuestions[2]}
            savedAnswer={answers[mutualQuestions[2].id]}
            onAnswer={setAnswer}
            onComplete={goNext}
          />
        );

      case 5:
        return <RunningButtonSection onComplete={goNext} />;

      case 6:
        return <RedFlagScanner onComplete={goNext} />;

      case 7:
        return <HowMyBrainWorks onComplete={goNext} />;

      case 8:
        return (
          <QuestionScene
            {...herTurnPrompts[0]}
            savedAnswer={answers[herTurnPrompts[0].id]}
            onAnswer={setAnswer}
            onComplete={goNext}
          />
        );
      case 9:
        return (
          <QuestionScene
            {...herTurnPrompts[1]}
            savedAnswer={answers[herTurnPrompts[1].id]}
            onAnswer={setAnswer}
            onComplete={goNext}
          />
        );
      case 10:
        return (
          <QuestionScene
            {...herTurnPrompts[2]}
            savedAnswer={answers[herTurnPrompts[2].id]}
            onAnswer={setAnswer}
            onComplete={goNext}
          />
        );

      case 11:
        return <SoftHonesty onComplete={goNext} />;

      case 12:
        return <AnalysisScene answers={answers} onComplete={goNext} />;

      case 13:
        return <FinalCTA answers={answers} onRestart={restartFlow} />;

      default:
        return null;
    }
  };

  return (
    // fixed + overflow-hidden = no body scroll, no access to other scenes
    <main className="fixed inset-0 overflow-hidden isolate">
      <AmbientBackground />

      {/* Progress indicator: only visible during flow (steps 1–13) */}
      {step >= 1 && step <= TOTAL_FLOW && (
        <ProgressIndicator current={step} total={TOTAL_FLOW} />
      )}

      {/* AnimatePresence mode="wait" ensures exit completes before enter starts */}
      <AnimatePresence mode="wait">
        <SceneWrapper key={step}>
          {renderScene()}
        </SceneWrapper>
      </AnimatePresence>
    </main>
  );
}
