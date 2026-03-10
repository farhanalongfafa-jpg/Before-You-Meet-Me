"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { computeAnalysisLines } from "@/lib/scoring";

interface AnalysisSceneProps {
  answers: Record<string, "A" | "B">;
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

function getValueColor(color: string) {
  if (color === "good")    return "rgba(134,200,150,0.75)";
  if (color === "warning") return "rgba(220,160,100,0.75)";
  if (color === "warm")    return "rgba(196,168,130,0.8)";
  return "rgba(240,235,225,0.4)";
}

type Phase = "intro" | "scanning" | "complete";

export default function AnalysisScene({ answers, onComplete }: AnalysisSceneProps) {
  const [phase, setPhase]             = useState<Phase>("intro");
  const [visibleLines, setVisibleLines] = useState(0);
  const [showContinue, setShowContinue] = useState(false);

  const lines = computeAnalysisLines(answers);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    let lineTimer: ReturnType<typeof setInterval> | null = null;

    const queue = (fn: () => void, delay: number) => {
      const timer = setTimeout(fn, delay);
      timers.push(timer);
    };

    // Phase 1: show "Analyzing..." for 1.6s
    queue(() => {
      setPhase("scanning");

      let count = 0;
      lineTimer = setInterval(() => {
        count += 1;
        setVisibleLines(count);

        if (count >= lines.length) {
          if (lineTimer) {
            clearInterval(lineTimer);
            lineTimer = null;
          }

          queue(() => setPhase("complete"), 500);
          queue(() => setShowContinue(true), 1200);
        }
      }, 360);
    }, 1600);

    return () => {
      timers.forEach(clearTimeout);
      if (lineTimer) clearInterval(lineTimer);
    };
  }, [lines.length]);

  return (
    <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="max-w-2xl w-full">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            System observing you
          </span>
          <div className="divider" />
        </motion.div>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="font-serif text-[clamp(1.9rem,5.5vw,4rem)] text-ivory leading-[1.08] tracking-tight mb-12"
        >
          Analyzing your
          <br />
          <span className="text-ivory/28">responses.</span>
        </motion.h2>

        {/* Intro pulse */}
        <AnimatePresence>
          {phase === "intro" && (
            <motion.p
              key="intro-pulse"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="font-sans text-[11px] tracking-[0.35em] text-ivory/25 uppercase"
            >
              Please wait...
            </motion.p>
          )}
        </AnimatePresence>

        {/* Scan lines */}
        {phase !== "intro" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-3.5"
          >
            {lines.slice(0, visibleLines).map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex items-center justify-between gap-6 pb-3 border-b border-white/[0.04]"
              >
                <span className="font-sans text-[13px] text-ivory/38 font-light">
                  {line.label}
                </span>
                <span
                  className="font-sans text-[11px] tracking-[0.18em] uppercase font-medium flex-shrink-0"
                  style={{ color: getValueColor(line.color) }}
                >
                  {line.value}
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Verdict + Continue */}
        <AnimatePresence>
          {phase === "complete" && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15, ease }}
              className="mt-10 pt-7 border-t border-white/[0.06]"
            >
              <p className="font-sans text-[10px] tracking-[0.35em] text-ivory/18 uppercase mb-4">
                Verdict
              </p>
              <p className="font-serif text-[clamp(1.1rem,2.8vw,1.65rem)] text-ivory/80 leading-snug mb-2">
                You might survive meeting me.
              </p>
              <p className="font-sans text-[13px] text-ivory/28 italic font-light">
                That&apos;s more than most people get.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showContinue && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="mt-12"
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
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
