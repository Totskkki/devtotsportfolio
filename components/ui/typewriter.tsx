"use client";

import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface TypewriterProps {
  words: string[];
  className?: string;
  cursorClassName?: string;
  loop?: boolean;
  typeSpeed?: number;
  deleteSpeed?: number;
  delayBetween?: number;
}

export function Typewriter({
  words,
  className,
  cursorClassName,
  loop = true,
  typeSpeed = 60,
  deleteSpeed = 35,
  delayBetween = 1800,
}: TypewriterProps) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    if (isPaused) {
      const timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, delayBetween);
      return () => clearTimeout(timeout);
    }

    if (!isDeleting && displayed === currentWord) {
      setIsPaused(true);
      return;
    }

    if (isDeleting && displayed === "") {
      setIsDeleting(false);
      if (loop || wordIndex < words.length - 1) {
        setWordIndex((i) => (i + 1) % words.length);
      }
      return;
    }

    const speed = isDeleting ? deleteSpeed : typeSpeed;
    const timeout = setTimeout(() => {
      setDisplayed(
        isDeleting
          ? currentWord.slice(0, displayed.length - 1)
          : currentWord.slice(0, displayed.length + 1)
      );
    }, speed);

    return () => clearTimeout(timeout);
  }, [displayed, wordIndex, isDeleting, isPaused, words, loop, typeSpeed, deleteSpeed, delayBetween]);

  return (
    <span className={cn("inline-flex items-center", className)}>
      <span>{displayed}</span>
      <span
        className={cn(
          "ml-0.5 inline-block h-[1em] w-[3px] rounded-full bg-indigo-400 animate-blink",
          cursorClassName
        )}
      />
    </span>
  );
}
