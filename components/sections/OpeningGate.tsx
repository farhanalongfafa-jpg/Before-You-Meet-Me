"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface OpeningGateProps {
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function OpeningGate({ onComplete }: OpeningGateProps) {
  // Easter egg 2: long-press the divider hairline for 700ms
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideSecretTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    return () => {
      if (pressTimer.current) clearTimeout(pressTimer.current);
      if (hideSecretTimer.current) clearTimeout(hideSecretTimer.current);
    };
  }, []);

  const startPress = () => {
    if (pressTimer.current) clearTimeout(pressTimer.current);
    if (hideSecretTimer.current) clearTimeout(hideSecretTimer.current);

    pressTimer.current = setTimeout(() => {
      setShowSecret(true);
      hideSecretTimer.current = setTimeout(() => {
        setShowSecret(false);
        hideSecretTimer.current = null;
      }, 3500);
    }, 700);
  };

  const endPress = () => {
    if (pressTimer.current) clearTimeout(pressTimer.current);
  };

  return (
    <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 overflow-hidden">

      {/* Top identifier */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="absolute top-8 sm:top-9 left-6 sm:left-8 md:left-16 lg:left-28 flex items-center gap-4"
      >
        <span className="font-sans text-[10px] tracking-[0.4em] text-ivory/18 uppercase">
          Private · 001
        </span>
        <div className="w-6 h-px bg-burgundy/25" />
      </motion.div>

      <div className="mt-[-2vh] sm:mt-[-5vh] max-w-5xl">

        {/* Pre-headline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="font-sans text-[10px] tracking-[0.45em] text-burgundy/65 uppercase mb-7"
        >
          Before you meet me
        </motion.p>

        {/* Hero headline */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease }}
          className="font-serif text-[clamp(2.6rem,8.5vw,6.8rem)] leading-[1.02] text-ivory tracking-tight"
        >
          You should probably
          <br />
          <span style={{ color: "#C8AD90" }}>
            know what you&apos;re
          </span>
          <br />
          walking into.
        </motion.h1>

        {/* Divider — EASTER EGG: long press this for 700ms */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0, ease }}
          onMouseDown={startPress}
          onMouseUp={endPress}
          onMouseLeave={endPress}
          onTouchStart={startPress}
          onTouchEnd={endPress}
          className="mt-10 mb-8 divider origin-left cursor-default select-none relative"
          title=""
        >
          <AnimatePresence>
            {showSecret && (
              <motion.span
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="absolute left-12 top-1/2 -translate-y-1/2 font-sans text-[11px] italic text-ivory/30 whitespace-nowrap"
              >
                This was never meant to be normal.
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1, ease }}
          className="font-sans text-[15px] text-ivory/40 leading-relaxed max-w-sm font-light mb-12"
        >
          Faster than a hundred texts.
          <br />
          More honest than most conversations.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.25, ease }}
          className="flex flex-wrap items-center gap-4"
        >
          <motion.button
            onClick={onComplete}
            whileHover={{ boxShadow: "0 0 55px rgba(123,30,46,0.55), 0 0 100px rgba(123,30,46,0.2)" }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-[14px] bg-burgundy text-ivory font-sans font-medium text-[11px] tracking-[0.22em] uppercase"
            style={{ boxShadow: "0 0 30px rgba(123,30,46,0.35)" }}
          >
            Enter
          </motion.button>

          <motion.button
            onClick={onComplete}
            whileHover={{ borderColor: "rgba(240,235,225,0.22)", color: "rgba(240,235,225,0.6)" }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-[14px] border border-white/10 text-ivory/28 font-sans font-light text-[11px] tracking-[0.22em] uppercase"
            style={{ transition: "border-color 0.25s ease, color 0.25s ease" }}
          >
            I&apos;m scared
          </motion.button>
        </motion.div>

        {/* Duration note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.6 }}
          className="mt-8 font-sans text-[11px] tracking-wider"
          style={{ color: "rgba(240,235,225,0.15)" }}
        >
          4 minutes. No account. No nonsense.
        </motion.p>
      </div>

      {/* Scroll cue (decorative — actual nav is via button) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.9 }}
        className="absolute bottom-8 sm:bottom-10 left-6 sm:left-8 md:left-16 lg:left-28 hidden sm:flex items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-burgundy/45 to-transparent"
        />
      </motion.div>
    </div>
  );
}
