"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

interface BackgroundBoxesProps {
  className?: string;
  containerClassName?: string;
  children?: React.ReactNode;
}

const colors = [
  "#6366f1", "#8b5cf6", "#a855f7", "#ec4899", "#06b6d4",
  "#3b82f6", "#22d3ee", "#818cf8", "#c084fc",
];

export function BackgroundBoxes({
  className,
  containerClassName,
  children,
}: BackgroundBoxesProps) {
  const rows = 12;
  const cols = 16;

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden",
        containerClassName
      )}
    >
      {/* Grid */}
      <div
        className="absolute inset-0 z-0"
        style={{
          transform: "skewY(-12deg) skewX(-12deg) scale(1.2)",
          transformOrigin: "top left",
        }}
      >
        <div
          className="grid"
          style={{
            gridTemplateColumns: `repeat(${cols}, 1fr)`,
            gridTemplateRows: `repeat(${rows}, 1fr)`,
            width: "120%",
            height: "120%",
            margin: "-10%",
          }}
        >
          {Array.from({ length: rows * cols }).map((_, idx) => (
            <BoxCell key={idx} color={colors[(idx * 7) % colors.length]} />
          ))}
        </div>
      </div>

      {/* Gradient mask */}
      <div className="absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--background)_80%)]" />

      {/* Content */}
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}

function BoxCell({ color }: { color: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="border border-contrast/[0.04] transition-all duration-300 cursor-pointer"
      style={{
        backgroundColor: hovered ? color + "22" : "transparent",
        boxShadow: hovered ? `0 0 20px 2px ${color}44` : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    />
  );
}
