"use client";

import ThemeToggle from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface FloatingNavProps {
  navItems: { label: string; href: string }[];
  className?: string;
}

export function FloatingNav({ navItems, className }: FloatingNavProps) {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y < 60 || delta < -4) setVisible(true);
    else if (delta > 4) setVisible(false);
  });

  return (
    <div
      className={cn(
        "fixed left-1/2 top-4 z-[100] -translate-x-1/2 transition-all duration-300 focus-within:translate-y-0 focus-within:opacity-100",
        !visible && "-translate-y-20 opacity-0",
        className,
      )}
    >
      <motion.nav
        layoutRoot
        aria-label="Main"
        className="flex items-center gap-0.5 rounded-2xl border border-line bg-surface/85 p-1.5 shadow-float backdrop-blur-xl"
      >
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors",
                active ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              {active && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-xl bg-raised"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{item.label}</span>
            </Link>
          );
        })}
        <span aria-hidden className="mx-1.5 h-5 w-px bg-line" />
        <ThemeToggle />
      </motion.nav>
    </div>
  );
}
