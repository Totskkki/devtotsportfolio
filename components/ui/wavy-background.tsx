"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface WavyBackgroundProps {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  colors?: string[];
  waveWidth?: number;
  backgroundFill?: string;
  blur?: number;
  speed?: "slow" | "fast";
  waveOpacity?: number;
}

export function WavyBackground({
  children,
  className,
  containerClassName,
  colors = ["#6366f1", "#a855f7", "#06b6d4", "#8b5cf6", "#3b82f6"],
  waveWidth = 50,
  backgroundFill = "#020817",
  blur = 10,
  speed = "slow",
  waveOpacity = 0.5,
}: WavyBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const waves = colors.map((color, i) => ({
      color,
      amplitude: 60 + i * 15,
      frequency: 0.008 - i * 0.001,
      phase: i * 0.8,
      speed: speed === "slow" ? 0.005 + i * 0.001 : 0.015 + i * 0.002,
    }));

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = backgroundFill;
      ctx.fillRect(0, 0, w, h);

      ctx.filter = `blur(${blur}px)`;

      waves.forEach((wave) => {
        ctx.beginPath();
        ctx.moveTo(0, h / 2);

        for (let x = 0; x < w; x++) {
          const y =
            h / 2 +
            Math.sin(x * wave.frequency + t * wave.speed + wave.phase) *
              wave.amplitude;
          ctx.lineTo(x, y);
        }

        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fillStyle = wave.color;
        ctx.globalAlpha = waveOpacity;
        ctx.fill();
      });

      ctx.filter = "none";
      ctx.globalAlpha = 1;
      t += 1;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", handleResize);
    };
  }, [colors, waveWidth, backgroundFill, blur, speed, waveOpacity]);

  return (
    <div className={cn("relative flex flex-col items-center justify-center overflow-hidden", containerClassName)}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
        style={{ pointerEvents: "none" }}
      />
      <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
}
