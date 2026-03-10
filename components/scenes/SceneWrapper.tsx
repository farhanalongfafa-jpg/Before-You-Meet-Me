"use client";

import { motion } from "framer-motion";

interface SceneWrapperProps {
  children: React.ReactNode;
}

// Single motion wrapper that is the direct child of AnimatePresence.
// absolute inset-0 + overflow-y-auto = scene fills viewport, can scroll internally,
// but since only one scene lives in DOM at a time, there is nothing to scroll ahead to.
export default function SceneWrapper({ children }: SceneWrapperProps) {
  return (
    <motion.div
      className="absolute inset-0 overflow-y-auto overscroll-contain"
      style={{
        WebkitOverflowScrolling: "touch",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
