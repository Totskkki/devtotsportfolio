"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, type MotionValue } from "motion/react";
import { cn } from "@/lib/utils";

export const FollowerPointerCard = ({
  children,
  className,
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string | React.ReactNode;
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);
  const [isInside, setIsInside] = useState<boolean>(false);

  const updateCoordinates = (clientX: number, clientY: number) => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      x.set(clientX - rect.left);
      y.set(clientY - rect.top);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    updateCoordinates(e.clientX, e.clientY);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    updateCoordinates(e.clientX, e.clientY);
    setIsInside(true);
  };

  const handleMouseLeave = () => {
    setIsInside(false);
  };

  return (
    <div
      ref={ref}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      className={cn("relative group cursor-none", className)}
    >
      <AnimatePresence>
        {isInside && <FollowPointer x={x} y={y} title={title} />}
      </AnimatePresence>
      {children}
    </div>
  );
};

export const FollowPointer = ({
  x,
  y,
  title,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  title?: string | React.ReactNode;
}) => {
  // Ultra-responsive, smooth GPU-accelerated spring physics
  const springConfig = { damping: 28, stiffness: 350, mass: 0.3 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  return (
    <motion.div
      className="pointer-events-none absolute top-0 left-0 z-50 will-change-transform"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.6, opacity: 0 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      {/* Custom Neon Arrow Pointer */}
      <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="1"
        viewBox="0 0 16 16"
        className="h-5 w-5 -translate-x-1.5 -translate-y-1.5 rotate-[-70deg] transform stroke-cyan-400 text-cyan-400 drop-shadow-[0_2px_10px_rgba(6,182,212,0.9)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
      </svg>

      {/* Floating Pill with Project Title */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85, x: 12, y: -8 }}
        animate={{ opacity: 1, scale: 1, x: 14, y: -8 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ duration: 0.15 }}
        className="whitespace-nowrap rounded-full bg-zinc-950/95 border border-cyan-500/50 px-3 py-1 text-xs font-semibold text-contrast shadow-[0_4px_24px_rgba(6,182,212,0.4)] backdrop-blur-md flex items-center gap-1.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        {title || "View Project"}
      </motion.div>
    </motion.div>
  );
};
