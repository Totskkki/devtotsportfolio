import { brandIcons } from "@/lib/brandIcons";
import { cn } from "@/lib/utils";

const strokes = {
  arrowRight: "M5 12h14m-6-6 6 6-6 6",
  arrowLeft: "M19 12H5m6 6-6-6 6-6",
  external: "M7 17 17 7M8 7h9v9",
  mail: "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm-1 2 9 6 9-6",
};

export function Icon({ name, className }: { name: keyof typeof strokes; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-[1.1em] shrink-0", className)}
    >
      <path d={strokes[name]} />
    </svg>
  );
}

export function BrandIcon({ name, className }: { name: string; className?: string }) {
  const path = brandIcons[name];
  if (!path) {
    return (
      <span aria-hidden className={cn("grid size-[1.1em] place-items-center font-mono font-bold leading-none", className)}>
        {name[0]}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={cn("size-[1.1em] shrink-0", className)}>
      <path d={path} />
    </svg>
  );
}
