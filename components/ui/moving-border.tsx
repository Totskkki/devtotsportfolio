"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface MovingBorderProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  borderClassName?: string;
  duration?: number;
  rx?: string;
  ry?: string;
}

export function MovingBorder({
  children,
  className,
  containerClassName,
  borderClassName,
  duration = 2000,
  rx = "30%",
  ry = "30%",
}: MovingBorderProps) {
  const pathRef = useRef<SVGRectElement>(null);
  const progressRef = useRef(0);
  const animRef = useRef<number>(0);
  const [transform, setTransform] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let start: number | null = null;

    const animate = (ts: number) => {
      if (!pathRef.current) { animRef.current = requestAnimationFrame(animate); return; }
      if (!start) start = ts;
      const elapsed = ts - start;
      const progress = (elapsed % duration) / duration;

      const path = pathRef.current;
      const length = path.getTotalLength?.() ?? 0;
      if (length) {
        const point = path.getPointAtLength(progress * length);
        setTransform({ x: point.x, y: point.y });
      }

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [duration]);

  return (
    <div className={cn("relative overflow-hidden rounded-2xl p-[1px]", containerClassName)}>
      {/* SVG for path tracking */}
      <div className="absolute inset-0 rounded-2xl" style={{ mask: "none" }}>
        <svg
          className="absolute inset-0 h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            ref={pathRef}
            fill="none"
            width="100%"
            height="100%"
            rx={rx}
            ry={ry}
          />
        </svg>
        {/* Moving gradient dot */}
        <div
          className={cn(
            "absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-xl",
            "bg-[radial-gradient(circle,rgba(99,102,241,1)_0%,rgba(168,85,247,0.8)_50%,transparent_100%)]",
            borderClassName
          )}
          style={{ left: transform.x, top: transform.y }}
        />
        {/* Static border */}
        <div className="absolute inset-0 rounded-2xl border border-white/[0.08]" />
      </div>
      <div className={cn("relative h-full w-full rounded-[15px] bg-zinc-950/90 backdrop-blur-sm z-10 flex items-center justify-center", className)}>
        {children}
      </div>
    </div>
  );
}
