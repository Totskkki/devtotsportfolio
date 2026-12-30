"use client";

import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";
import React, { useRef, useState, useEffect } from "react";

export const BackgroundBeamsWithCollision = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  const beams = [
    {
      initialX: 40,
      translateX: 40,
      duration: 6,
      repeatDelay: 2,
      delay: 1,
    },
    {
      initialX: 160,
      translateX: 160,
      duration: 5,
      repeatDelay: 2.5,
      delay: 0.5,
      className: "h-14",
    },
    {
      initialX: 280,
      translateX: 280,
      duration: 4,
      repeatDelay: 3,
      delay: 2,
      className: "h-16",
    },
    {
      initialX: 420,
      translateX: 420,
      duration: 7,
      repeatDelay: 4,
      className: "h-8",
    },
    {
      initialX: 560,
      translateX: 560,
      duration: 5.5,
      repeatDelay: 3,
      delay: 1.5,
      className: "h-12",
    },
    {
      initialX: 700,
      translateX: 700,
      duration: 5,
      repeatDelay: 3,
      delay: 3,
    },
    {
      initialX: 860,
      translateX: 860,
      duration: 8,
      repeatDelay: 2,
      className: "h-20",
    },
    {
      initialX: 1020,
      translateX: 1020,
      duration: 4.5,
      repeatDelay: 2.5,
      className: "h-12",
    },
    {
      initialX: 1180,
      translateX: 1180,
      duration: 6.5,
      repeatDelay: 3.5,
      delay: 1.5,
      className: "h-10",
    },
    {
      initialX: 1340,
      translateX: 1340,
      duration: 6,
      repeatDelay: 3,
      delay: 2.2,
      className: "h-16",
    },
  ];

  return (
    <div
      ref={parentRef}
      className={cn(
        "relative flex min-h-[420px] md:min-h-[480px] w-full items-center justify-center overflow-hidden bg-background z-0",
        className
      )}
    >
      {/* Background ambient radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-64 rounded-full bg-indigo-600/15 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24rem] h-48 rounded-full bg-purple-600/15 blur-[100px] pointer-events-none" />

      {/* Grid line pattern */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--grid) 1px, transparent 1px), linear-gradient(to bottom, var(--grid) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {beams.map((beam, idx) => (
        <CollisionMechanism
          key={beam.initialX + "-" + idx}
          beamOptions={beam}
          containerRef={containerRef}
          parentRef={parentRef}
        />
      ))}

      <div className="relative z-10 w-full">{children}</div>

      {/* Target collision barrier bar with subtle neon horizon */}
      <div
        ref={containerRef}
        className="absolute bottom-0 w-full inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent pointer-events-none"
      />
    </div>
  );
};

interface CollisionMechanismProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  parentRef: React.RefObject<HTMLDivElement | null>;
  beamOptions?: {
    initialX?: number;
    translateX?: number;
    initialY?: number;
    translateY?: number;
    rotate?: number;
    className?: string;
    duration?: number;
    delay?: number;
    repeatDelay?: number;
  };
}

const CollisionMechanism = ({
  parentRef,
  containerRef,
  beamOptions = {},
}: CollisionMechanismProps) => {
  const beamRef = useRef<HTMLDivElement>(null);
  const [collision, setCollision] = useState<{
    detected: boolean;
    coordinates: { x: number; y: number } | null;
  }>({
    detected: false,
    coordinates: null,
  });
  const [beamKey, setBeamKey] = useState(0);
  const [cycleCollisionDetected, setCycleCollisionDetected] = useState(false);

  useEffect(() => {
    const checkCollision = () => {
      if (
        beamRef.current &&
        containerRef.current &&
        parentRef.current &&
        !cycleCollisionDetected
      ) {
        const beamRect = beamRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        const parentRect = parentRef.current.getBoundingClientRect();

        if (beamRect.bottom >= containerRect.top) {
          const relativeX =
            beamRect.left - parentRect.left + beamRect.width / 2;
          const relativeY = beamRect.bottom - parentRect.top;

          setCollision({
            detected: true,
            coordinates: {
              x: relativeX,
              y: relativeY,
            },
          });
          setCycleCollisionDetected(true);
        }
      }
    };

    const animationInterval = setInterval(checkCollision, 50);

    return () => clearInterval(animationInterval);
  }, [cycleCollisionDetected, containerRef, parentRef]);

  useEffect(() => {
    if (collision.detected && collision.coordinates) {
      const timer1 = setTimeout(() => {
        setCollision({ detected: false, coordinates: null });
        setCycleCollisionDetected(false);
      }, 1800);

      const timer2 = setTimeout(() => {
        setBeamKey((prevKey) => prevKey + 1);
      }, 1800);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
      };
    }
  }, [collision]);

  return (
    <>
      <motion.div
        key={beamKey}
        ref={beamRef}
        animate="animate"
        initial={{
          translateY: beamOptions.initialY || "-200px",
          translateX: beamOptions.initialX || "0px",
          rotate: beamOptions.rotate || 0,
        }}
        variants={{
          animate: {
            translateY: beamOptions.translateY || "1200px",
            translateX: beamOptions.translateX || "0px",
            rotate: beamOptions.rotate || 0,
          },
        }}
        transition={{
          duration: beamOptions.duration || 6,
          repeat: Infinity,
          repeatType: "loop",
          ease: "linear",
          delay: beamOptions.delay || 0,
          repeatDelay: beamOptions.repeatDelay || 0,
        }}
        className={cn(
          "absolute left-0 top-0 m-auto h-20 w-[2px] rounded-full bg-gradient-to-t from-cyan-400 via-indigo-500 to-transparent shadow-[0_0_8px_rgba(99,102,241,0.8)]",
          beamOptions.className
        )}
      />
      <AnimatePresence>
        {collision.detected && collision.coordinates && (
          <Explosion
            key={`${collision.coordinates.x}-${collision.coordinates.y}`}
            style={{
              left: `${collision.coordinates.x}px`,
              top: `${collision.coordinates.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
};

const Explosion = ({ ...props }: React.HTMLProps<HTMLDivElement>) => {
  const [spans] = useState(() => Array.from({ length: 16 }, (_, index) => ({
    id: index,
    initialX: 0,
    initialY: 0,
    directionX: Math.floor(Math.random() * 80 - 40),
    directionY: Math.floor(Math.random() * -45 - 5),
    duration: Math.random() * 1.2 + 0.4,
  })));

  return (
    <div {...props} className={cn("absolute z-50 h-2 w-2 pointer-events-none", props.className)}>
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1.2 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute -inset-x-8 top-0 m-auto h-1 w-16 rounded-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-[2px]"
      />
      {spans.map((span) => (
        <motion.span
          key={span.id}
          initial={{ x: span.initialX, y: span.initialY, opacity: 1, scale: 1 }}
          animate={{
            x: span.directionX,
            y: span.directionY,
            opacity: 0,
            scale: 0.2,
          }}
          transition={{ duration: span.duration, ease: "easeOut" }}
          className="absolute h-1.5 w-1.5 rounded-full bg-gradient-to-b from-cyan-300 via-indigo-400 to-purple-500 shadow-[0_0_6px_rgba(99,102,241,0.8)]"
        />
      ))}
    </div>
  );
};