"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { reactions } from "@/data/content";

type QState = "idle" | "thinking" | "revealed";

export interface QuestionSceneProps {
  id: string;
  sectionLabel: string;
  question: string;
  subtext?: string;
  optionA: string;
  optionB: string;
  myAnswer?: "A" | "B";    // omitted for "her turn" questions
  myCommentary?: string;
  savedAnswer?: "A" | "B";
  onAnswer: (id: string, val: "A" | "B") => void;
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

// Pick a random reaction once per mount
function pickReaction() {
  return reactions[Math.floor(Math.random() * reactions.length)];
}

export default function QuestionScene({
  id,
  sectionLabel,
  question,
  subtext,
  optionA,
  optionB,
  myAnswer,
  myCommentary,
  savedAnswer,
  onAnswer,
  onComplete,
}: QuestionSceneProps) {
  const [selected, setSelected] = useState<"A" | "B" | null>(savedAnswer ?? null);
  const [qState, setQState] = useState<QState>(savedAnswer ? "revealed" : "idle");
  const [reaction] = useState(pickReaction);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const selectionLockRef = useRef(savedAnswer !== undefined);

  useEffect(() => {
    return () => {
      if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    };
  }, []);

  const handleSelect = (option: "A" | "B") => {
    if (selectionLockRef.current || selected) return;
    selectionLockRef.current = true;

    if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
    setSelected(option);
    onAnswer(id, option);
    setQState("thinking");
    revealTimerRef.current = setTimeout(() => {
      setQState("revealed");
      revealTimerRef.current = null;
    }, 900);
  };

  return (
    <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="max-w-2xl w-full">

        {/* Section label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            {sectionLabel}
          </span>
          <div className="divider" />
        </motion.div>

        {/* Question — always visible, always prominent */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
          className="font-serif text-[clamp(1.65rem,4.8vw,3.2rem)] text-ivory leading-[1.1] tracking-tight mb-3"
        >
          {question}
        </motion.h2>

        {/* Subtext */}
        {subtext && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-sans text-[13px] text-ivory/30 mb-10 font-light tracking-wide italic"
          >
            {subtext}
          </motion.p>
        )}
        {!subtext && <div className="mb-10" />}

        {/* Options */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35, ease }}
        >
          {(["A", "B"] as const).map((opt) => {
            const label = opt === "A" ? optionA : optionB;
            const isSelected = selected === opt;
            const isDimmed = selected !== null && !isSelected;

            return (
              <motion.div
                key={opt}
                animate={{ opacity: isDimmed ? 0.18 : 1 }}
                transition={{ duration: 0.4 }}
                onClick={() => handleSelect(opt)}
                className={cn("option-row", isSelected && "selected", !selected && "cursor-pointer")}
                role="button"
                tabIndex={selected ? -1 : 0}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && !selected) handleSelect(opt);
                }}
              >
                <p
                  className={cn(
                    "font-sans text-[15px] md:text-[16px] leading-relaxed font-light transition-colors duration-300",
                    isSelected ? "text-ivory" : "text-ivory/50"
                  )}
                >
                  {label}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Thinking → Reveal */}
        <AnimatePresence mode="wait">
          {qState === "thinking" && (
            <motion.div
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-9"
            >
              <motion.p
                animate={{ opacity: [0.35, 0.8, 0.35] }}
                transition={{ duration: 1.2, repeat: Infinity }}
                className="font-sans text-[13px] text-ivory/35 italic font-light tracking-wide"
              >
                {reaction}
              </motion.p>
            </motion.div>
          )}

          {qState === "revealed" && (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
              className="mt-9"
            >
              {/* My answer reveal — only for mutual questions */}
              {myAnswer && myCommentary ? (
                <div className="pl-5 border-l border-burgundy/35 py-1">
                  <p className="font-sans text-[10px] tracking-[0.35em] text-ivory/20 uppercase mb-3">
                    My answer
                  </p>
                  <p className="font-sans text-[14px] text-ivory/55 font-light mb-2.5">
                    {myAnswer === "A" ? optionA : optionB}
                  </p>
                  <p className="font-sans text-[13px] text-ivory/35 italic leading-relaxed font-light">
                    {myCommentary}
                  </p>
                </div>
              ) : (
                // Her turn — just a short acknowledgement
                <p className="font-sans text-[13px] text-ivory/28 italic font-light tracking-wide">
                  {selected === "A"
                    ? "That one I didn't expect. Interesting."
                    : "Noted. I'm putting this somewhere."}
                </p>
              )}

              {/* Continue button — appears after reveal */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35, ease }}
                className="mt-10"
              >
                <motion.button
                  onClick={onComplete}
                  whileHover={{ boxShadow: "0 0 45px rgba(123,30,46,0.55)" }}
                  whileTap={{ scale: 0.97 }}
                  className="px-10 py-[14px] bg-burgundy text-ivory font-sans font-medium text-[11px] tracking-[0.22em] uppercase"
                  style={{ boxShadow: "0 0 22px rgba(123,30,46,0.3)" }}
                >
                  Continue
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
