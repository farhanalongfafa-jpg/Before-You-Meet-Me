"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { brainStatements } from "@/data/content";

interface HowMyBrainWorksProps {
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function HowMyBrainWorks({ onComplete }: HowMyBrainWorksProps) {
  const [showContinue, setShowContinue] = useState(false);
  const lastIndex = brainStatements.length - 1;
  const revealScheduledRef = useRef(false);
  const continueTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (continueTimerRef.current) clearTimeout(continueTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="max-w-4xl w-full">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            How my brain works
          </span>
          <div className="divider" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="font-serif text-[clamp(1.9rem,5vw,3.8rem)] text-ivory leading-[1.1] mb-20 tracking-tight"
        >
          A few things I&apos;ve figured out
          <br />
          <span className="text-ivory/25">about myself.</span>
        </motion.h2>

        {/* Statements */}
        <div>
          {brainStatements.map((statement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 + index * 0.1, ease }}
              onAnimationComplete={() => {
                if (index === lastIndex && !revealScheduledRef.current) {
                  revealScheduledRef.current = true;
                  continueTimerRef.current = setTimeout(() => {
                    setShowContinue(true);
                    continueTimerRef.current = null;
                  }, 400);
                }
              }}
              className="group relative flex items-start gap-8 py-7 border-b border-white/[0.05]"
              style={{ borderTop: index === 0 ? "1px solid rgba(255,255,255,0.05)" : undefined }}
            >
              <span
                className="font-sans text-[10px] tracking-[0.2em] flex-shrink-0 mt-1.5"
                style={{ color: "rgba(240,235,225,0.1)", fontVariantNumeric: "tabular-nums" }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <p className="font-serif text-[clamp(1.1rem,3vw,1.85rem)] text-ivory/58 leading-snug group-hover:text-ivory/85 transition-colors duration-500 flex-1">
                {statement}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Continue */}
        <AnimatePresence>
          {showContinue && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
              className="mt-14"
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
