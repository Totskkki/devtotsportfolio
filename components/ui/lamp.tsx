"use client";

import { cn } from "@/lib/utils";
import { motion } from "motion/react";

/** Centred heading lit from above by a line of light. */
export function LampContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative mx-auto max-w-3xl text-center", className)}>
      <div aria-hidden className="pointer-events-none absolute -top-10 left-1/2 h-48 w-full max-w-2xl -translate-x-1/2">
        <motion.div
          initial={{ scaleX: 0.2, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mx-auto h-px w-80 max-w-full bg-gradient-to-r from-transparent via-(--g1) to-transparent"
        />
        <motion.div
          initial={{ opacity: 0, scaleX: 0.6 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="mx-auto h-40 w-full max-w-lg bg-[radial-gradient(ellipse_50%_100%_at_50%_0%,var(--glow),transparent)]"
        />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative"
      >
        {children}
      </motion.div>
    </div>
  );
}
