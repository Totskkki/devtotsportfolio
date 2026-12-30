"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface SparklesProps {
  className?: string;
  minSize?: number;
  maxSize?: number;
  particleColor?: string;
  particleCount?: number;
}

/** Drifting, twinkling dots. Positions are stored as 0–1 so they survive a resize. */
export function SparklesCore({
  className,
  minSize = 0.4,
  maxSize = 1.4,
  particleColor = "#818cf8",
  particleCount = 80,
}: SparklesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;

    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: Math.random() * (maxSize - minSize) + minSize,
      opacity: Math.random(),
      fade: Math.random() > 0.5 ? 0.005 : -0.005,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));

    const paint = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = particleColor;
      for (const p of particles) {
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      for (const p of particles) {
        p.x = (p.x + p.vx / width + 1) % 1;
        p.y = (p.y + p.vy / height + 1) % 1;
        p.opacity += p.fade;
        if (p.opacity >= 1 || p.opacity <= 0) {
          p.opacity = Math.min(1, Math.max(0, p.opacity));
          p.fade = -p.fade;
        }
      }
      paint();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.offsetWidth || 1;
      height = canvas.offsetHeight || 1;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    };

    // Still dots when the visitor asks for less motion.
    const start = () => {
      cancelAnimationFrame(frame);
      if (!reduceMotion.matches) frame = requestAnimationFrame(tick);
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    reduceMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      reduceMotion.removeEventListener("change", start);
    };
  }, [particleColor, particleCount, minSize, maxSize]);

  return <canvas ref={canvasRef} aria-hidden className={cn("size-full", className)} />;
}
