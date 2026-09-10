"use client";

import React from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface LampContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function LampContainer({ children, className }: LampContainerProps) {
  return (
    <div className={cn("relative w-full text-center max-w-3xl mx-auto pt-6 pb-2", className)}>
      {/* Ambient Top Light Beam & Glow */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-full max-w-2xl h-48 pointer-events-none -z-10 overflow-visible">
        {/* Top subtle glow line */}
        <motion.div
          initial={{ width: "8rem", opacity: 0 }}
          animate={{ width: "24rem", opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute top-0 left-1/2 -translate-x-1/2 h-[1px] bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
        />
        {/* Soft light cone rays */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.7, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-[340px] sm:w-[520px] h-[160px] rounded-full bg-gradient-to-b from-indigo-500/25 via-purple-500/15 to-transparent blur-2xl"
        />
        {/* Deep ambient background bloom */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[240px] sm:w-[380px] h-[120px] rounded-full bg-purple-600/20 blur-3xl" />
      </div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        {children}
      </motion.div>
    </div>
  );
}

