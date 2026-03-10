"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { computeEnding } from "@/lib/scoring";

interface FinalCTAProps {
  answers: Record<string, "A" | "B">;
  onRestart: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function FinalCTA({ answers, onRestart }: FinalCTAProps) {
  const router = useRouter();
  const { headline, subline, cta1, cta2 } = computeEnding(answers);

  // Easter egg 3: tap the "— F" signature 3 times
  const [sigTaps, setSigTaps]   = useState(0);
  const [showEgg3, setShowEgg3] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const eggTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSignatureTap = () => {
    if (eggTimerRef.current) {
      clearTimeout(eggTimerRef.current);
      eggTimerRef.current = null;
    }

    const next = sigTaps + 1;
    if (next >= 3) {
      setSigTaps(0);
      setShowEgg3(true);
      eggTimerRef.current = setTimeout(() => {
        setShowEgg3(false);
        eggTimerRef.current = null;
      }, 4000);
    } else {
      setSigTaps(next);
    }
  };

  useEffect(() => {
    return () => {
      if (eggTimerRef.current) clearTimeout(eggTimerRef.current);
    };
  }, []);

  const submitResponseAndContinue = (clickedCta: string) => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    const payload = {
      answers,
      primaryCta: cta1,
      secondaryCta: cta2,
      selectedCta: clickedCta,
      submittedAt: new Date().toISOString(),
      source: "final-cta",
    };

    const serialized = JSON.stringify(payload);

    let sentByBeacon = false;
    if (typeof navigator !== "undefined" && "sendBeacon" in navigator) {
      const blob = new Blob([serialized], { type: "application/json" });
      sentByBeacon = navigator.sendBeacon("/api/responses", blob);
    }

    if (!sentByBeacon) {
      void fetch("/api/responses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: serialized,
        keepalive: true,
      }).catch(() => {});
    }

    router.push("/congratulations");
  };

  return (
    <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-28 relative overflow-hidden">

      {/* Scene-specific ambient glow — bottom center */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 65% 45% at 50% 85%, rgba(80,14,24,0.22) 0%, transparent 65%)" }}
      />

      <div className="max-w-3xl w-full relative z-10">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-20"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            You made it
          </span>
          <div className="divider" />
        </motion.div>

        {/* Static line */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className="font-serif text-[clamp(1.1rem,2.5vw,1.6rem)] text-ivory/28 mb-3 tracking-tight"
        >
          If you made it this far,
        </motion.p>

        {/* Dynamic headline */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25, ease }}
          className="font-serif text-[clamp(2rem,6vw,5rem)] text-ivory leading-[1.05] tracking-tight mb-6"
        >
          {headline}
        </motion.h2>

        {/* Dynamic subline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.55, ease }}
          className="font-sans text-[15px] text-ivory/38 font-light leading-relaxed mb-12"
        >
          {subline}
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.8, ease: "easeOut" }}
          className="mb-10 divider origin-left"
        />

        {/* Closing statement */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="font-sans text-[13px] text-ivory/28 font-light tracking-wide mb-12"
        >
          That was intentional.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.15, ease }}
          className="flex flex-wrap items-center gap-4"
        >
          <motion.button
            onClick={() => submitResponseAndContinue(cta1)}
            whileHover={{ boxShadow: "0 0 55px rgba(123,30,46,0.6), 0 0 100px rgba(123,30,46,0.2)" }}
            whileTap={{ scale: 0.97 }}
            disabled={isSubmitting}
            className="px-10 py-[14px] bg-burgundy text-ivory font-sans font-medium text-[11px] tracking-[0.22em] uppercase"
            style={{ boxShadow: "0 0 30px rgba(123,30,46,0.38)" }}
          >
            {cta1}
          </motion.button>

          <motion.button
            onClick={() => submitResponseAndContinue(cta2)}
            whileHover={{ borderColor: "rgba(240,235,225,0.22)", color: "rgba(240,235,225,0.6)" }}
            whileTap={{ scale: 0.97 }}
            disabled={isSubmitting}
            className="px-8 py-[14px] border border-white/10 text-ivory/28 font-sans font-light text-[11px] tracking-[0.22em] uppercase"
            style={{ transition: "border-color 0.25s ease, color 0.25s ease" }}
          >
            {cta2}
          </motion.button>
        </motion.div>

        <motion.button
          onClick={onRestart}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.75 }}
          className="mt-8 font-sans text-[11px] tracking-[0.28em] uppercase text-ivory/22 hover:text-ivory/45 transition-colors"
        >
          Restart briefing
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.55 }}
          className="mt-10 font-sans text-[11px] tracking-wider"
          style={{ color: "rgba(240,235,225,0.13)" }}
        >
          No pressure. No algorithm. Just two people.
        </motion.p>
      </div>

      {/* Signature — Easter egg 3: tap 3 times */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 2.0 }}
        className="absolute bottom-7 sm:bottom-9 right-6 sm:right-8 md:right-16 lg:right-28 z-10 select-none"
      >
        <div
          onClick={handleSignatureTap}
          className="cursor-default relative"
          role="button"
          tabIndex={0}
          aria-label="Signature"
          onKeyDown={(e) => e.key === "Enter" && handleSignatureTap()}
        >
          <span className="font-sans text-[11px] tracking-[0.4em] uppercase" style={{ color: "rgba(240,235,225,0.12)" }}>
            — F
          </span>

          {/* Easter egg tooltip */}
          <AnimatePresence>
            {showEgg3 && (
              <motion.div
                initial={{ opacity: 0, y: 6, x: 0 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.4 }}
                className="absolute bottom-7 right-0 bg-[rgba(12,8,10,0.95)] border border-white/[0.07] px-4 py-3 w-52"
              >
                <p className="font-sans text-[12px] text-ivory/50 italic font-light leading-snug">
                  You found the part
                  <br />
                  <span className="not-italic text-ivory/25">most people won&apos;t.</span>
                </p>
                <div className="absolute -bottom-[5px] right-4 w-2 h-2 border-b border-r border-white/[0.07] bg-[rgba(12,8,10,0.95)] rotate-45" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
