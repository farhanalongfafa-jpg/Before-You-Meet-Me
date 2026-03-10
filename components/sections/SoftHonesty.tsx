"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SoftHonestyProps {
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const lines = [
  { text: "I'm not offering perfection.",                   dim: true,  size: "large"  },
  { text: "I'm offering honesty.",                          dim: false, size: "large"  },
  { text: "Intensity.",                                     dim: false, size: "large"  },
  { text: "Humor.",                                         dim: false, size: "large"  },
  { text: "And a mind that doesn't know how to be",        dim: true,  size: "medium" },
  { text: "casual about things that actually matter.",      dim: false, size: "medium" },
];

export default function SoftHonesty({ onComplete }: SoftHonestyProps) {
  const [showContinue, setShowContinue] = useState(false);
  const lastDelay = 0.2 + (lines.length - 1) * 0.13; // when last line starts
  const revealScheduledRef = useRef(false);
  const continueTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (continueTimerRef.current) clearTimeout(continueTimerRef.current);
    };
  }, []);

  return (
    <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="max-w-3xl w-full">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            Honest note
          </span>
          <div className="divider" />
        </motion.div>

        {/* Lines */}
        <div className="space-y-2">
          {lines.map((line, index) => (
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.2 + index * 0.13, ease }}
              onAnimationComplete={() => {
                if (index === lines.length - 1 && !revealScheduledRef.current) {
                  revealScheduledRef.current = true;
                  continueTimerRef.current = setTimeout(() => {
                    setShowContinue(true);
                    continueTimerRef.current = null;
                  }, 500);
                }
              }}
              className={[
                "font-serif tracking-tight leading-[1.1]",
                line.size === "large"
                  ? "text-[clamp(1.7rem,5vw,3.8rem)]"
                  : "text-[clamp(1.25rem,3.5vw,2.7rem)]",
                line.dim ? "text-ivory/25" : "text-ivory",
              ].join(" ")}
            >
              {line.text}
            </motion.p>
          ))}
        </div>

        {/* Horizontal rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: lastDelay + 0.6, ease: "easeOut" }}
          className="mt-14 mb-6 h-px origin-left"
          style={{ background: "linear-gradient(to right, rgba(123,30,46,0.45), rgba(123,30,46,0.08), transparent)" }}
        />

        {/* Footnote + Continue */}
        <AnimatePresence>
          {showContinue && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, ease }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              <p className="font-sans text-[12px] text-ivory/18 italic tracking-wide font-light">
                That felt important to say clearly.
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
