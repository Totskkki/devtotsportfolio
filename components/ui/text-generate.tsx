"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface TextGenerateProps {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
}

export function TextGenerateEffect({
  words,
  className,
  filter = true,
  duration = 0.5,
}: TextGenerateProps) {
  const [scope, setScope] = useState<"hidden" | "visible">("hidden");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setScope("visible");
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const wordsArr = words.split(" ");

  return (
    <div ref={ref} className={cn("font-bold", className)}>
      <div className="mt-4">
        <div className="text-zinc-400 text-base leading-relaxed font-normal">
          {wordsArr.map((word, idx) => (
            <span
              key={word + idx}
              className="inline-block transition-all"
              style={{
                opacity: scope === "visible" ? 1 : 0,
                filter: filter && scope !== "visible" ? "blur(8px)" : "blur(0px)",
                transitionDuration: `${duration}s`,
                transitionDelay: `${idx * 0.04}s`,
                transitionProperty: "opacity, filter",
              }}
            >
              {word}&nbsp;
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
