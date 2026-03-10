"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
}

export default function GlowCard({
  children,
  className,
  onClick,
  selected,
  disabled,
}: GlowCardProps) {
  const isClickable = !!onClick && !disabled;

  return (
    <motion.div
      whileHover={isClickable ? { backgroundColor: "rgba(123,30,46,0.06)" } : {}}
      whileTap={isClickable ? { scale: 0.99 } : {}}
      onClick={onClick}
      className={cn(
        "option-row select-none",
        selected && "selected",
        isClickable ? "cursor-pointer" : "",
        // when another answer is selected, dim unselected gracefully
        disabled && !selected ? "opacity-30" : "",
        className
      )}
    >
      {children}
    </motion.div>
  );
}
