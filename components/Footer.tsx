import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import Link from "next/link";

const socials = [
  {
    label: "GitHub",
    href: "https://github.com/Totskkki",
    path: "M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/joven-rey-flores-17219a10a/",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Tools", href: "/tools" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-20 mb-16 sm:mb-0 bg-zinc-950 overflow-hidden">

      {/* Subtle top gradient border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-700 to-transparent" />

      {/* ── BIG BRAND TEXT — sits behind everything ── */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-full" style={{ height: 220 }}>
          <TextHoverEffect text="DEVJOVEN" />
        </div>
      </div>

      {/* ── Foreground content — sits on top ── */}
      <div className="relative z-10 max-w-6xl mx-auto px-8 pt-16 pb-16">
        <div className="flex flex-col md:flex-row items-start justify-between gap-12">

          {/* Left — brand + tagline + socials */}
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-4">


            </div>
            {/* <h2 className="text-2xl font-bold text-zinc-100 tracking-tight mb-3">
              Joven Rey Flores
            </h2> */}
            <p className="text-sm text-zinc-500 leading-relaxed mb-6">
              Software &amp; Mobile Developer based in the Philippines.
              Crafting digital experiences that make a difference.
            </p>
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="group flex items-center justify-center w-9 h-9 rounded-xl border border-zinc-800 bg-zinc-900/80 text-zinc-500 hover:border-indigo-500/60 hover:text-indigo-400 hover:bg-indigo-500/10 transition-all duration-300"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden>
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right — nav */}
          <div className="grid grid-cols-2 gap-x-16 gap-y-1 pt-1">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600 mb-4">
                Pages
              </p>
              <ul className="space-y-2.5">
                {navLinks.slice(0, 3).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-zinc-100 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-600 mb-4">
                More
              </p>
              <ul className="space-y-2.5">
                {navLinks.slice(3).map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-500 hover:text-zinc-100 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative z-10 h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      <div className="relative z-10 max-w-6xl mx-auto px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-zinc-600">
          © {year} Joven Rey Flores. All rights reserved.
        </p>
        <p className="text-xs text-zinc-700">
          Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
