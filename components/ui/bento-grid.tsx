"use client";

import { cn } from "@/lib/utils";

interface BentoGridProps {
  className?: string;
  children?: React.ReactNode;
}

export function BentoGrid({ className, children }: BentoGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[200px]",
        className
      )}
    >
      {children}
    </div>
  );
}

interface BentoGridItemProps {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
}

export function BentoGridItem({
  className,
  title,
  description,
  header,
  icon,
  href,
}: BentoGridItemProps) {
  const Tag = href ? "a" : "div";
  return (
    <Tag
      href={href}
      className={cn(
        "group relative row-span-1 rounded-2xl border border-white/[0.06] bg-zinc-900/50 p-5 overflow-hidden",
        "hover:border-white/[0.12] hover:shadow-2xl hover:shadow-black/30 transition-all duration-300",
        "flex flex-col justify-between cursor-pointer",
        className
      )}
    >
      {/* Hover gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all duration-500" />

      {header && <div className="relative z-10 mb-3">{header}</div>}

      <div className="relative z-10">
        {icon && (
          <div className="mb-2 text-indigo-400 group-hover:text-indigo-300 transition-colors">
            {icon}
          </div>
        )}
        {title && (
          <h3 className="font-bold text-zinc-100 group-hover:text-white transition-colors mb-1">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-sm text-zinc-500 group-hover:text-zinc-400 transition-colors">
            {description}
          </p>
        )}
      </div>
    </Tag>
  );
}
