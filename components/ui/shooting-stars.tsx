"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  len: number;
  speed: number;
  size: number;
  opacity: number;
  trail: number;
  angle: number;
  active: boolean;
  ttl: number;
  age: number;
}

interface ShootingStarsProps {
  className?: string;
  starCount?: number;
  minSpeed?: number;
  maxSpeed?: number;
  minLen?: number;
  maxLen?: number;
  starColor?: string;
  trailColor?: string;
}

function randomBetween(a: number, b: number) {
  return a + Math.random() * (b - a);
}

function spawnStar(canvas: HTMLCanvasElement, angle: number): Star {
  // Spawn anywhere along the top/left edges
  const edge = Math.random() > 0.5 ? "top" : "left";
  let x: number, y: number;
  if (edge === "top") {
    x = randomBetween(0, canvas.width);
    y = randomBetween(-20, 0);
  } else {
    x = randomBetween(-20, 0);
    y = randomBetween(0, canvas.height * 0.4);
  }
  return {
    x,
    y,
    len: randomBetween(60, 160),
    speed: randomBetween(6, 14),
    size: randomBetween(1, 2.5),
    opacity: randomBetween(0.6, 1),
    trail: randomBetween(0.3, 0.7),
    angle,
    active: true,
    ttl: randomBetween(60, 120),
    age: 0,
  };
}

export function ShootingStars({
  className,
  starCount = 6,
  minSpeed = 6,
  maxSpeed = 14,
  minLen = 60,
  maxLen = 160,
  starColor = "#ffffff",
  trailColor = "#818cf8",
}: ShootingStarsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const starsRef = useRef<Star[]>([]);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const angle = (Math.PI / 180) * 35; // diagonal angle

    // Init stars staggered
    starsRef.current = Array.from({ length: starCount }, (_, i) => {
      const s = spawnStar(canvas, angle);
      s.age = -i * 25; // stagger
      return s;
    });

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      starsRef.current.forEach((star, i) => {
        star.age++;
        if (star.age < 0) return; // stagger delay

        const dx = Math.cos(star.angle) * star.speed;
        const dy = Math.sin(star.angle) * star.speed;

        star.x += dx;
        star.y += dy;

        // Fade in / fade out
        const progress = star.age / star.ttl;
        const fadeIn = Math.min(progress * 8, 1);
        const fadeOut = progress > 0.7 ? 1 - (progress - 0.7) / 0.3 : 1;
        const alpha = star.opacity * fadeIn * fadeOut;

        // Draw trail (gradient line)
        const tailX = star.x - Math.cos(star.angle) * star.len;
        const tailY = star.y - Math.sin(star.angle) * star.len;

        const grad = ctx.createLinearGradient(tailX, tailY, star.x, star.y);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(star.trail, `${trailColor}${Math.floor(alpha * 80).toString(16).padStart(2, "0")}`);
        grad.addColorStop(1, `${starColor}${Math.floor(alpha * 255).toString(16).padStart(2, "0")}`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(star.x, star.y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = star.size;
        ctx.lineCap = "round";
        ctx.stroke();

        // Bright tip dot
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.9})`;
        ctx.fill();

        // Respawn when off-screen or ttl exceeded
        if (
          star.age > star.ttl ||
          star.x > canvas.width + 50 ||
          star.y > canvas.height + 50
        ) {
          starsRef.current[i] = spawnStar(canvas, angle);
        }
      });

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animRef.current);
    };
  }, [starCount, starColor, trailColor]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 w-full h-full pointer-events-none", className)}
    />
  );
}
