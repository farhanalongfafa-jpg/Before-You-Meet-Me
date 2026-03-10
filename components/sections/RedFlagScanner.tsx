"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { redFlagResults } from "@/data/content";

interface RedFlagScannerProps {
  onComplete: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

function getStatusStyle(status: string, inverted?: boolean) {
  if (inverted || status === "not found" || status === "false") {
    return { color: "rgba(134,200,150,0.72)", bar: "rgba(100,180,120,0.32)" };
  }
  if (status === "critical" || status === "heavily detected") {
    return { color: "rgba(220,100,100,0.72)", bar: "rgba(180,55,55,0.38)" };
  }
  return { color: "rgba(196,168,130,0.78)", bar: "rgba(123,30,46,0.5)" };
}

export default function RedFlagScanner({ onComplete }: RedFlagScannerProps) {
  const [visibleItems, setVisibleItems] = useState(0);
  const [scanStarted, setScanStarted] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    const queue = (fn: () => void, delay: number) => {
      const timer = setTimeout(fn, delay);
      timers.push(timer);
    };

    // Boot then reveal rows one-by-one using chained timeouts.
    queue(() => {
      setScanStarted(true);

      let count = 0;
      const revealNext = () => {
        count += 1;
        setVisibleItems(count);

        if (count >= redFlagResults.length) {
          queue(() => setScanComplete(true), 420);
          queue(() => setShowContinue(true), 1120);
          return;
        }

        queue(revealNext, 320);
      };

      revealNext();
    }, 380);

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  const displayedResults = redFlagResults.slice(0, visibleItems);

  return (
    <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-28">
      <div className="max-w-3xl w-full">

        {/* Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-16"
        >
          <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
            System diagnostic
          </span>
          <div className="divider" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease }}
          className="font-serif text-[clamp(1.9rem,5vw,3.8rem)] text-ivory leading-[1.1] mb-2 tracking-tight"
        >
          Red Flag Scanner™
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-sans text-[13px] text-ivory/25 mb-12 font-light italic tracking-wide"
        >
          Proprietary AI. Probably accurate.
        </motion.p>

        {/* Terminal shell */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease }}
          className="border border-white/[0.07] overflow-hidden"
          style={{ background: "rgba(8,5,6,0.96)" }}
        >
          {/* Terminal header */}
          <div
            className="border-b border-white/[0.06] px-6 py-3.5 flex items-center gap-3"
            style={{ background: "rgba(11,7,9,0.85)" }}
          >
            <div className="flex gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,95,87,0.35)" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(255,189,46,0.22)" }} />
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: "rgba(40,200,64,0.18)" }} />
            </div>
            <span className="font-sans text-[10px] text-ivory/18 tracking-[0.25em] ml-3 uppercase">
              personality_scan.exe
            </span>
            <div className="ml-auto">
              {!scanComplete && (
                <motion.div className="flex items-center gap-1.5">
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 0.9, repeat: Infinity }}
                    className="font-sans text-[10px] tracking-[0.2em] text-burgundy/65"
                  >
                    {scanStarted ? "SCANNING" : "BOOTING"}
                  </motion.span>
                  <motion.div
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.65, repeat: Infinity }}
                    className="w-1.5 h-1.5 rounded-full bg-burgundy/55"
                  />
                </motion.div>
              )}
              {scanComplete && (
                <span className="font-sans text-[10px] tracking-[0.2em]" style={{ color: "rgba(134,200,150,0.58)" }}>
                  COMPLETE
                </span>
              )}
            </div>
          </div>

          {/* Results */}
          <div className="relative isolate p-6 md:p-8 min-h-[300px]">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.02), rgba(255,255,255,0))" }}
            />

            {scanStarted && !scanComplete && (
              <motion.div
                className="pointer-events-none absolute inset-x-0 top-0 h-14"
                style={{
                  background: "linear-gradient(to bottom, rgba(123,30,46,0), rgba(123,30,46,0.26), rgba(123,30,46,0))",
                }}
                animate={{ y: ["-120%", "calc(100% - 2.5rem)"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />
            )}

            <div className="relative z-10 space-y-4 pr-1 max-h-[44vh] overflow-y-auto md:max-h-none md:overflow-visible">
              {displayedResults.length === 0 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0.25, 0.65, 0.25] }}
                  transition={{ duration: 1.6, repeat: Infinity }}
                  className="font-sans text-[12px] tracking-[0.12em] uppercase text-ivory/28 pt-1"
                >
                  {scanStarted ? "Calibrating sarcasm and pattern recognition..." : "Initializing diagnostic matrix..."}
                </motion.p>
              )}

              {displayedResults.map((item, i) => {
                const { color, bar } = getStatusStyle(item.status, item.inverted);
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.38, ease: "easeOut" }}
                    className="flex items-center gap-5"
                  >
                    <span
                      className="font-sans text-[10px] tracking-widest flex-shrink-0 w-5"
                      style={{ color: "rgba(240,235,225,0.2)", fontVariantNumeric: "tabular-nums" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3 mb-1.5">
                        <span className="font-sans text-[13px] text-ivory/70 font-light truncate">{item.label}</span>
                        <span
                          className="font-sans text-[10px] tracking-[0.18em] uppercase flex-shrink-0 font-medium"
                          style={{ color }}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="h-[3px] bg-white/[0.05] overflow-hidden">
                        <motion.div
                          className="h-full"
                          style={{ background: bar }}
                          initial={{ width: 0 }}
                          animate={{ width: `${item.level}%` }}
                          transition={{ duration: 0.85, delay: 0.12, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <AnimatePresence>
              {scanComplete && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="relative z-10 pt-5 mt-3 border-t border-white/[0.06]"
                >
                  <p className="font-sans text-[13px] text-ivory/36 font-light italic">
                    <span style={{ color: "rgba(196,168,130,0.65)" }}>Verdict: </span>
                    chaotic good with enterprise-grade overthinking. Proceed with stylish caution.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Continue */}
        <AnimatePresence>
          {showContinue && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="mt-10"
            >
              <motion.button
                onClick={onComplete}
                whileHover={{ boxShadow: "0 0 45px rgba(123,30,46,0.55)" }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-10 py-[14px] bg-burgundy text-ivory font-sans font-medium text-[11px] tracking-[0.22em] uppercase"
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
