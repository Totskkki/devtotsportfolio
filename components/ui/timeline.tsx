"use client";

import { cn } from "@/lib/utils";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
  date?: string;
}

interface TimelineProps {
  data: TimelineEntry[];
  className?: string;
}

export function Timeline({ data, className }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [lineHeight, setLineHeight] = useState(0);

  // Measure the inner line height after render
  useEffect(() => {
    if (lineRef.current) {
      setLineHeight(lineRef.current.getBoundingClientRect().height);
    }
  }, [data]);

  // Scroll progress relative to the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 20%"],
  });

  // Smooth spring for the fill
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  // Map 0→1 scroll to 0→lineHeight px
  const fillHeight = useTransform(smoothProgress, [0, 1], [0, lineHeight]);

  return (
    <div ref={containerRef} className={cn("w-full", className)}>
      <div ref={lineRef} className="relative max-w-4xl mx-auto pb-20">
        {/* ── Track line (always visible, dimmed) ─────────────────────── */}
        <div className="absolute left-[18px] md:left-[22px] top-0 bottom-0 w-[2px] bg-zinc-800" />

        {/* ── Animated fill line ──────────────────────────────────────── */}
        <motion.div
          className="absolute left-[18px] md:left-[22px] top-0 w-[2px] origin-top"
          style={{
            height: fillHeight,
            background:
              "linear-gradient(to bottom, #6366f1, #a855f7, #06b6d4)",
          }}
        />

        {/* ── Timeline items ──────────────────────────────────────────── */}
        {data.map((item, index) => (
          <TimelineItem
            key={index}
            item={item}
            index={index}
            scrollProgress={smoothProgress}
            totalItems={data.length}
          />
        ))}
      </div>
    </div>
  );
}

function TimelineItem({
  item,
  index,
  scrollProgress,
  totalItems,
}: {
  item: TimelineEntry;
  index: number;
  scrollProgress: ReturnType<typeof useSpring>;
  totalItems: number;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const [activated, setActivated] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  // The progress threshold at which this dot activates
  const threshold = index / totalItems;

  useEffect(() => {
    return scrollProgress.on("change", (v) => {
      if (v >= threshold) setActivated(true);
    });
  }, [scrollProgress, threshold]);

  // Content fades in via IntersectionObserver (separate from dot activation)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setContentVisible(true);
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );
    if (itemRef.current) observer.observe(itemRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={itemRef} className="flex gap-6 md:gap-10 mb-16 relative">
      {/* ── Dot ──────────────────────────────────────────────────────── */}
      <div className="relative flex-shrink-0 z-10">
        <motion.div
          animate={
            activated
              ? {
                  scale: 1,
                  borderColor: "rgba(99,102,241,0.9)",
                  boxShadow: "0 0 0 4px rgba(99,102,241,0.15)",
                }
              : {
                  scale: 0.8,
                  borderColor: "rgba(255,255,255,0.1)",
                  boxShadow: "0 0 0 0px rgba(99,102,241,0)",
                }
          }
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-10 h-10 rounded-full bg-zinc-950 border-2 flex items-center justify-center"
        >
          <motion.div
            animate={
              activated
                ? { scale: 1, opacity: 1 }
                : { scale: 0, opacity: 0 }
            }
            transition={{ duration: 0.3, delay: 0.1 }}
            className="w-3 h-3 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500"
          />
        </motion.div>
      </div>

      {/* ── Content ──────────────────────────────────────────────────── */}
      <motion.div
        animate={
          contentVisible
            ? { opacity: 1, y: 0 }
            : { opacity: 0, y: 20 }
        }
        transition={{
          duration: 0.5,
          delay: index * 0.05,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="flex-1 min-w-0 pt-1"
      >
        {/* Header row */}
        <div className="flex flex-wrap items-start gap-2 mb-4">
          <h3 className="text-base md:text-lg font-bold text-zinc-100 leading-snug flex-1 min-w-0">
            {item.title}
          </h3>
          {item.date && (
            <span className="text-xs font-medium text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full shrink-0 ring-1 ring-indigo-500/20 whitespace-nowrap">
              {item.date}
            </span>
          )}
        </div>

        {/* Card content */}
        <div className="text-zinc-400">{item.content}</div>
      </motion.div>
    </div>
  );
}
