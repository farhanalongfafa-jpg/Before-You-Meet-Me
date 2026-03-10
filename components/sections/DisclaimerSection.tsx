"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { disclaimerStatements } from "@/data/content";

interface DisclaimerSectionProps {
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function DisclaimerSection({ onComplete }: DisclaimerSectionProps) {
  const [showContinue, setShowContinue] = useState(false);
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

        {/* Label row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            Fair warning
          </span>
          <div className="divider" />
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease }}
          className="font-serif text-[clamp(2rem,5.5vw,4rem)] text-ivory leading-[1.08] mb-20 tracking-tight"
        >
          A few things worth
          <br />
          <span className="text-ivory/28">knowing upfront.</span>
        </motion.h2>

        {/* Statements */}
        <div>
          {disclaimerStatements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 + item.delay, ease }}
              onAnimationComplete={() => {
                // After the last statement animates in, show continue button
                if (index === disclaimerStatements.length - 1 && !revealScheduledRef.current) {
                  revealScheduledRef.current = true;
                  continueTimerRef.current = setTimeout(() => {
                    setShowContinue(true);
                    continueTimerRef.current = null;
                  }, 500);
                }
              }}
              className="group relative flex items-start gap-8 py-5 border-b border-white/[0.055]"
              style={{ borderTop: index === 0 ? "1px solid rgba(255,255,255,0.055)" : undefined }}
            >
              {/* Number */}
              <span
                className="font-sans text-[10px] tracking-[0.2em] text-ivory/12 mt-1.5 flex-shrink-0 w-6 text-right"
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Statement */}
              <p className="font-serif text-[clamp(1.05rem,2.8vw,1.65rem)] text-ivory/62 leading-snug group-hover:text-ivory/88 transition-colors duration-500 flex-1">
                {item.text}
              </p>

              {/* Left accent on hover */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-burgundy/0 group-hover:bg-burgundy/50 transition-colors duration-400" />
            </motion.div>
          ))}
        </div>

        {/* Footnote + Continue */}
        <AnimatePresence>
          {showContinue && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease }}
              className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <p className="font-sans text-[12px] text-ivory/20 italic tracking-wide font-light">
                Still reading? Good.
              </p>
              <motion.button
                onClick={onComplete}
                whileHover={{ boxShadow: "0 0 45px rgba(123,30,46,0.55)" }}
                whileTap={{ scale: 0.97 }}
                className="px-10 py-[14px] bg-burgundy text-ivory font-sans font-medium text-[11px] tracking-[0.22em] uppercase flex-shrink-0"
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
