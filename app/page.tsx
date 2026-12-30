import { Spotlight } from "@/components/ui/spotlight";
import { SparklesCore } from "@/components/ui/sparkles";
import { Typewriter } from "@/components/ui/typewriter";
import { MovingBorder } from "@/components/ui/moving-border";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full overflow-hidden bg-background antialiased flex-col items-center justify-center">
      {/* Background sparkles */}
      <div className="absolute inset-0 z-0">
        <SparklesCore
          particleColor="#818cf8"
          particleCount={90}
          minSize={0.4}
          maxSize={1.5}
        />
      </div>

      {/* Spotlight */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="rgba(99,102,241,0.6)"
      />

      {/* Grid bg */}
      <div
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right,var(--grid) 1px,transparent 1px),linear-gradient(to bottom,var(--grid) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-5xl mx-auto px-6 pt-24 pb-16">
        {/* Left: Text */}
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Badge */}
          {/* <span className="section-badge mb-6 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
            Available for work
          </span> */}

          {/* Name */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-4 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="text-zinc-100">Hi, I&apos;m </span>
            <span className="gradient-text">Joven</span>
            <br />
            {/* <span className="text-zinc-100">Rey Flores</span> */}
          </h1>

          {/* Typewriter */}
          <div
            className="text-xl sm:text-2xl text-zinc-400 font-medium mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="text-zinc-500">I&apos;m a </span>
            <Typewriter
              words={[
                "Software Developer",
                "Mobile App Developer",
                "UI/UX Enthusiast",
              ]}
              className="text-indigo-400 font-semibold"
            />
          </div>

          {/* Bio */}
          <p
            className="max-w-lg text-base sm:text-lg text-zinc-500 leading-relaxed mb-8 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Based in the Philippines 🇵🇭 — I build fast, beautiful, and scalable
            web and mobile applications that solve real-world problems. Passionate
            about clean code, great UX, and impactful products.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-wrap gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <MovingBorder containerClassName="h-12 w-44" duration={3000}>
              <Link
                href="/projects"
                className="w-full h-full flex items-center justify-center text-sm font-medium text-zinc-100 hover:text-contrast transition-colors"
              >
                View Projects ✦
              </Link>
            </MovingBorder>

            <Link
              href="/contact"
              className="flex items-center justify-center gap-2 h-12 px-6 rounded-2xl border border-contrast/15 bg-contrast/5 text-sm font-medium text-zinc-300 hover:bg-contrast/10 hover:text-contrast transition-all backdrop-blur-sm"
            >
              Contact Me
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Socials */}
          <div
            className="mt-8 flex items-center gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.5s" }}
          >
            <a
              href="https://github.com/Totskkki"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-zinc-800/60 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-100 transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/joven-rey-flores-17219a10a/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-zinc-800/60 text-zinc-400 hover:bg-zinc-700 hover:text-zinc-100 transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <span className="h-4 w-px bg-zinc-700" />
            <a
              href="mailto:floresjovenrey26@gmail.com"
              className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              floresjovenrey26@gmail.com
            </a>
          </div>
        </div>

        {/* Right: Avatar */}
        <div className="relative shrink-0 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 animate-float">
            {/* Glow ring */}
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-indigo-500 via-purple-500 to-cyan-500 blur-2xl opacity-30 scale-110" />
            {/* Border ring */}
            <div className="absolute inset-0 rounded-full bg-linear-to-br from-indigo-500 to-purple-500 p-0.5">
              <div className="w-full h-full rounded-full bg-zinc-900 overflow-hidden">
                <Image
                  src="/images/TOTS.png"
                  alt="Joven Rey Flores"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                  preload
                />
              </div>
            </div>
          </div>

          {/* Floating stat badges */}
          <div className="absolute -top-2 -right-4 glass rounded-xl px-3 py-2 text-center shadow-xl">
            <p className="text-xl font-bold text-indigo-400">3+</p>
            <p className="text-[10px] text-zinc-500">Years exp</p>
          </div>
          {/* <div className="absolute -bottom-2 -left-4 glass rounded-xl px-3 py-2 text-center shadow-xl">
            <p className="text-xl font-bold text-purple-400">5+</p>
            <p className="text-[10px] text-zinc-500">Projects</p>
          </div> */}
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-linear-to-t from-background to-transparent z-10 pointer-events-none" />
    </div>
  );
}
