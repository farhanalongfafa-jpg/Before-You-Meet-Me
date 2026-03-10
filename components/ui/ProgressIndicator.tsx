"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ProgressIndicatorProps {
  current: number; // 1-based: first scene = 1
  total: number;
}

// Easter egg: tap the indicator 5 times
export default function ProgressIndicator({ current, total }: ProgressIndicatorProps) {
  const [tapCount, setTapCount] = useState(0);
  const [showEgg, setShowEgg] = useState(false);
  const hideEggTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hideEggTimerRef.current) clearTimeout(hideEggTimerRef.current);
    };
  }, []);

  const handleTap = () => {
    if (hideEggTimerRef.current) {
      clearTimeout(hideEggTimerRef.current);
      hideEggTimerRef.current = null;
    }

    const next = tapCount + 1;
    if (next >= 5) {
      setTapCount(0);
      setShowEgg(true);
      hideEggTimerRef.current = setTimeout(() => {
        setShowEgg(false);
        hideEggTimerRef.current = null;
      }, 4000);
    } else {
      setTapCount(next);
    }
  };

  return (
    <div
      className="fixed top-4 right-4 sm:top-7 sm:right-7 z-50 select-none pointer-events-none"
      role="status"
      aria-label={`Step ${current} of ${total}`}
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingRight: "env(safe-area-inset-right)",
      }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-col items-end gap-2 cursor-pointer pointer-events-auto"
        onClick={handleTap}
      >
        {/* Step counter */}
        <div className="flex items-center gap-2">
          <span className="font-sans text-[10px] tracking-[0.25em] text-ivory/22">
            {String(current).padStart(2, "0")}
          </span>
          <span className="font-sans text-[10px] text-ivory/12">/</span>
          <span className="font-sans text-[10px] tracking-[0.25em] text-ivory/12">
            {String(total).padStart(2, "0")}
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-16 h-px bg-white/8 overflow-hidden">
          <motion.div
            className="h-full bg-burgundy/60"
            initial={{ width: "0%" }}
            animate={{ width: `${(current / total) * 100}%` }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </motion.div>

      {/* Easter egg tooltip */}
      <AnimatePresence>
        {showEgg && (
          <motion.div
            initial={{ opacity: 0, y: 6, x: 10 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.4 }}
            className="absolute top-0 right-20 bg-[rgba(12,8,10,0.95)] border border-white/[0.07] px-4 py-3 w-56"
          >
            <p className="font-sans text-[12px] text-ivory/55 italic font-light leading-snug">
              You inspect things too closely.
              <br />
              <span className="not-italic text-ivory/30">I respect that.</span>
            </p>
            {/* Small arrow */}
            <div className="absolute top-3 -right-[5px] w-2 h-2 border-t border-r border-white/[0.07] bg-[rgba(12,8,10,0.95)] rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
