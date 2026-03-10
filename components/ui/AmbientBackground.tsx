"use client";

import { motion } from "framer-motion";

export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">

      {/* Deep background gradient — not flat black */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 120% 80% at 60% 10%, rgba(50,10,18,0.45) 0%, transparent 60%), radial-gradient(ellipse 80% 60% at 20% 90%, rgba(30,6,12,0.35) 0%, transparent 55%), #080607",
        }}
      />

      {/* Burgundy pulse — top right */}
      <motion.div
        className="absolute -top-32 -right-32 w-[700px] h-[700px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(123,30,46,0.18) 0%, rgba(90,20,32,0.06) 50%, transparent 72%)",
        }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Deep crimson fog — bottom left */}
      <motion.div
        className="absolute -bottom-48 -left-24 w-[600px] h-[600px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(80,14,24,0.14) 0%, rgba(50,8,16,0.05) 50%, transparent 70%)",
        }}
        animate={{ scale: [1, 1.09, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />

      {/* Warm center mist */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px]"
        style={{
          background: "radial-gradient(ellipse, rgba(60,14,22,0.06) 0%, transparent 65%)",
        }}
        animate={{ opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Vertical hairline — compositional axis */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full opacity-[0.04]"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, #7B1E2E 30%, #7B1E2E 70%, transparent 100%)",
        }}
      />
    </div>
  );
}
