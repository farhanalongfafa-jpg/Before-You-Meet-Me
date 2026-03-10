"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function CongratulationsPage() {
  return (
    <main className="fixed inset-0 overflow-y-auto overscroll-contain">
      <div className="min-h-[100svh] flex flex-col justify-center px-6 sm:px-8 md:px-16 lg:px-28 py-16 sm:py-20 md:py-24 lg:py-28 relative">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 18%, rgba(123,30,46,0.18) 0%, transparent 65%)",
          }}
        />

        <div className="relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="flex items-center gap-4 mb-16"
          >
            <span className="font-sans text-[10px] tracking-[0.4em] text-burgundy/60 uppercase">
              Confirmation
            </span>
            <div className="divider" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="font-serif text-[clamp(2rem,6.6vw,5.2rem)] text-ivory leading-[1.05] tracking-tight mb-5"
          >
            Congratulations.
            <br />
            <span className="text-ivory/35">You passed the vibe check.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease }}
            className="font-sans text-[15px] text-ivory/42 font-light leading-relaxed mb-12 max-w-2xl"
          >
            Response received quietly. If this feels right, we can take the conversation offline.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/"
              className="px-10 py-[14px] bg-burgundy text-ivory font-sans font-medium text-[11px] tracking-[0.22em] uppercase"
              style={{ boxShadow: "0 0 30px rgba(123,30,46,0.38)" }}
            >
              Restart briefing
            </Link>
            <a
              href="mailto:hello@example.com"
              className="px-8 py-[14px] border border-white/10 text-ivory/30 font-sans font-light text-[11px] tracking-[0.22em] uppercase"
            >
              Email directly
            </a>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
