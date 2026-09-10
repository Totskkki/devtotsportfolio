"use client";

import { cn } from "@/lib/utils";
import { useRef } from "react";

interface MovingCard {
  text: string;
  icon?: string;
  category?: string;
}

interface InfiniteMovingCardsProps {
  items: MovingCard[];
  direction?: "left" | "right";
  speed?: "fast" | "normal" | "slow";
  pauseOnHover?: boolean;
  className?: string;
}

export function InfiniteMovingCards({
  items,
  direction = "left",
  speed = "normal",
  pauseOnHover = true,
  className,
}: InfiniteMovingCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const speedMap = {
    fast: "20s",
    normal: "35s",
    slow: "55s",
  };

  const animDuration = speedMap[speed];

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden w-full", className)}
      style={
        {
          "--animation-duration": animDuration,
          "--animation-direction": direction === "left" ? "normal" : "reverse",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        } as React.CSSProperties
      }
    >
      <ul
        className={cn(
          "flex min-w-full shrink-0 gap-4 py-4 w-max flex-nowrap",
          pauseOnHover && "[&:hover]:animation-play-state-paused"
        )}
        style={{
          animation: `ticker var(--animation-duration) linear infinite var(--animation-direction)`,
        }}
      >
        {/* Duplicate for seamless loop */}
        {[...items, ...items].map((item, idx) => (
          <li
            key={idx}
            className="relative flex-shrink-0 flex items-center gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/60 px-4 py-2.5 backdrop-blur-sm hover:border-indigo-500/30 transition-colors"
          >
            {item.icon && <span className="text-lg">{item.icon}</span>}
            <span className="text-sm font-medium text-zinc-300">{item.text}</span>
            {item.category && (
              <span className="text-xs text-zinc-500">{item.category}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
