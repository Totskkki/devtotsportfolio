"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import ThemeToggle from "@/components/ThemeToggle";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface FloatingNavProps {
  navItems: NavItem[];
  className?: string;
}

export function FloatingNav({ navItems, className }: FloatingNavProps) {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [lastY, setLastY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 60) {
        setVisible(true);
      } else {
        setVisible(currentY < lastY);
      }
      setLastY(currentY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastY]);

  return (
    <div
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300",
        visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-12 pointer-events-none",
        className
      )}
    >
      <motion.nav layoutRoot className="flex items-center gap-1 px-3 py-2 rounded-full glass-strong shadow-2xl shadow-black/40 light:shadow-indigo-950/10">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href + "/"));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200",
                isActive
                  ? "text-zinc-100"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-contrast/5"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-full bg-zinc-700/80 shadow-sm"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative w-4 h-4">{item.icon}</span>
              <span className="relative hidden sm:inline">{item.label}</span>
            </Link>
          );
        })}
      <ThemeToggle />
      </motion.nav>
    </div>
  );
}
