"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RunningButtonSectionProps {
  onComplete: () => void;
}

const stages = [
  { question: "Did any of that feel like you?",  yes: "Yes",            no: "No"        },
  { question: "Are you sure?",                   yes: "Yes",            no: "Uhh no"    },
  { question: "Be honest.",                      yes: "Okay fine, yes", no: "Still no"  },
  { question: "Okay rude.",                      yes: "Yes, obviously", no: "..."       },
  { question: "Both buttons say yes now.",       yes: "Yes",            no: "Also yes"  },
];

const footnotes: Record<number, string> = {
  1: "The button heard you.",
  2: "Still running.",
  3: "It won't stop.",
  4: "Okay. We've reached an agreement.",
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function RunningButtonSection({ onComplete }: RunningButtonSectionProps) {
  const [stage, setStage] = useState(0);
  const [done, setDone] = useState(false);
  const [noPos, setNoPos] = useState({ x: 56, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const yesButtonRef = useRef<HTMLButtonElement>(null);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const completeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isFinalStage = stage >= stages.length - 1;
  const current      = stages[Math.min(stage, stages.length - 1)];

  useEffect(() => {
    return () => {
      if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
    };
  }, []);

  const handleYes = () => {
    if (done) return;

    if (stage < stages.length - 1) {
      setStage((s) => s + 1);
    } else {
      setDone(true);
      // Short pause then complete the scene
      if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
      completeTimerRef.current = setTimeout(() => {
        onComplete();
        completeTimerRef.current = null;
      }, 1400);
    }
  };

  const handleNoEscape = useCallback(() => {
    if (isFinalStage) return;

    const container = containerRef.current;
    const yesBtn = yesButtonRef.current;
    const noBtn     = noButtonRef.current;
    if (!container || !noBtn) return;

    const cRect = container.getBoundingClientRect();
    const bRect = noBtn.getBoundingClientRect();
    const yRect = yesBtn?.getBoundingClientRect();

    // Keep button within container with a safety margin and avoid sitting on top of "Yes".
    const halfBtnW = bRect.width  / 2;
    const halfBtnH = bRect.height / 2;
    const maxX = Math.max(cRect.width / 2 - halfBtnW - 12, 0);
    const maxY = Math.max(cRect.height / 2 - halfBtnH - 12, 0);

    const yesBounds = yRect
      ? {
          left: yRect.left - cRect.left - cRect.width / 2,
          right: yRect.right - cRect.left - cRect.width / 2,
          top: yRect.top - cRect.top - cRect.height / 2,
          bottom: yRect.bottom - cRect.top - cRect.height / 2,
        }
      : null;

    let chosen = { x: 0, y: 0 };
    for (let tries = 0; tries < 18; tries += 1) {
      const candidate = {
        x: (Math.random() * 2 - 1) * maxX,
        y: (Math.random() * 2 - 1) * maxY,
      };

      if (!yesBounds) {
        chosen = candidate;
        break;
      }

      const padded = {
        left: candidate.x - halfBtnW - 16,
        right: candidate.x + halfBtnW + 16,
        top: candidate.y - halfBtnH - 10,
        bottom: candidate.y + halfBtnH + 10,
      };

      const overlapsYes = !(
        padded.right < yesBounds.left ||
        padded.left > yesBounds.right ||
        padded.bottom < yesBounds.top ||
        padded.top > yesBounds.bottom
      );

      if (!overlapsYes) {
        chosen = candidate;
        break;
      }
    }

    setNoPos(chosen);
    setStage((s) => Math.min(s + 1, stages.length - 1));
  }, [isFinalStage]);

  if (done) {
    return (
      <div className="min-h-[100svh] flex flex-col items-center justify-center px-6 sm:px-8 py-16 sm:py-20 md:py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease }}
          className="space-y-4"
        >
          <p className="font-serif text-[clamp(2.6rem,7vw,5.2rem)] text-ivory">Good.</p>
          <p className="font-sans text-[14px] text-ivory/30 font-light tracking-wide">
            That&apos;s all I needed to hear.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-[100svh] flex flex-col items-center justify-center px-6 sm:px-8 py-16 sm:py-20 md:py-24 text-center">
      <div className="w-full max-w-lg">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            Honest question
          </span>
          <div className="divider" />
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.h2
            key={`q-${stage}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.45, ease }}
            className="font-serif text-[clamp(1.9rem,5.5vw,3.8rem)] text-ivory leading-[1.1] mb-16 tracking-tight"
          >
            {current.question}
          </motion.h2>
        </AnimatePresence>

        {/* Buttons — inside a measured container for safe bounds */}
        <div
          ref={containerRef}
          className="relative flex items-center justify-center h-32 sm:h-24 mx-auto w-full max-w-md"
        >
          {/* Yes — stationary */}
          <motion.button
            ref={yesButtonRef}
            onClick={handleYes}
            whileHover={{ boxShadow: "0 0 50px rgba(123,30,46,0.6)" }}
            whileTap={{ scale: 0.96 }}
            className="px-9 py-[13px] bg-burgundy text-ivory font-sans font-medium text-[11px] tracking-[0.22em] uppercase z-30 flex-shrink-0"
            style={{ boxShadow: "0 0 26px rgba(123,30,46,0.35)" }}
          >
            {current.yes}
          </motion.button>

          {/* No — runs away, spring physics */}
          <motion.button
            ref={noButtonRef}
            onClick={isFinalStage ? handleYes : undefined}
            onPointerEnter={
              !isFinalStage
                ? (e) => {
                    if (e.pointerType === "mouse") handleNoEscape();
                  }
                : undefined
            }
            onPointerDown={
              !isFinalStage
                ? (e) => {
                    if (e.pointerType !== "mouse") handleNoEscape();
                  }
                : undefined
            }
            animate={isFinalStage ? { x: 56, y: 0 } : { x: noPos.x, y: noPos.y }}
            transition={{ type: "spring", stiffness: 240, damping: 22, mass: 0.8 }}
            whileTap={isFinalStage ? { scale: 0.97 } : {}}
            style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", touchAction: "manipulation" }}
            className="px-7 py-[13px] border border-white/10 text-ivory/30 font-sans font-light text-[11px] tracking-[0.22em] uppercase z-20 flex-shrink-0"
          >
            {current.no}
          </motion.button>
        </div>

        {/* Stage footnote */}
        <AnimatePresence mode="wait">
          {stage > 0 && footnotes[stage] && (
            <motion.p
              key={`note-${stage}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mt-10 font-sans text-[12px] text-ivory/20 italic tracking-wide font-light"
            >
              {footnotes[stage]}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
