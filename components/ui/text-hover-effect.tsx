"use client";

import React, { useRef, useState, useEffect } from "react";

export const TextHoverEffect = ({ text }: { text: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [maskPos, setMaskPos] = useState({ cx: "50%", cy: "50%" });
  const [hovered, setHovered] = useState(false);

  // Track mouse globally so it works even when pointer-events are disabled
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      // Only activate when mouse is inside the SVG bounds
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const cx = ((e.clientX - rect.left) / rect.width) * 100;
        const cy = ((e.clientY - rect.top) / rect.height) * 100;
        setMaskPos({ cx: `${cx}%`, cy: `${cy}%` });
        setHovered(true);
      } else {
        setHovered(false);
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 900 220"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      className="select-none"
    >
      <defs>
        <linearGradient id="hoverGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="900" y2="0">
          <stop offset="0%"   stopColor="#f59e0b" />
          <stop offset="25%"  stopColor="#ec4899" />
          <stop offset="55%"  stopColor="#818cf8" />
          <stop offset="80%"  stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#a78bfa" />
        </linearGradient>

        <radialGradient
          id="spotlight"
          gradientUnits="userSpaceOnUse"
          r="30%"
          cx={maskPos.cx}
          cy={maskPos.cy}
        >
          <stop offset="0%"   stopColor="white" stopOpacity="1" />
          <stop offset="55%"  stopColor="white" stopOpacity="0.7" />
          <stop offset="100%" stopColor="black" stopOpacity="1" />
        </radialGradient>

        <mask id="cursorMask">
          <rect x="0" y="0" width="100%" height="100%" fill="url(#spotlight)" />
        </mask>
      </defs>

      {/* Base — barely-visible dark outline */}
      <text
        x="450"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="none"
        stroke="var(--wordmark)"
        strokeOpacity={hovered ? 0.55 : 1}
        strokeWidth="0.6"
        fontSize="160"
        fontFamily="'Arial Black', 'Helvetica Neue', sans-serif"
        fontWeight="900"
        letterSpacing="4"
        style={{ transition: "stroke-opacity 0.5s ease" }}
      >
        {text}
      </text>

      {/* Colour gradient revealed under cursor */}
      <text
        x="450"
        y="50%"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="none"
        stroke="url(#hoverGrad)"
        strokeWidth="0.6"
        fontSize="160"
        fontFamily="'Arial Black', 'Helvetica Neue', sans-serif"
        fontWeight="900"
        letterSpacing="4"
        mask="url(#cursorMask)"
        style={{ opacity: hovered ? 1 : 0, transition: "opacity 0.35s ease" }}
      >
        {text}
      </text>
    </svg>
  );
};
