"use client";

import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const roles = [
  "Software Developer",
  "Mobile Engineer",
  "UI/UX Enthusiast",
  "Open Source",
  "DevOps",
];

const techStack = [
  "React",
  "Laravel",
  "React Native",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "Mysql",
  "PostgreSQL",
  "Firebase",
  "Expo",
  "Tailwind",
  "Docker",
  "Figma",
];

const sections = [
  {
    title: "Who I Am",
    icon: "👤",
    content:
      "Hello! I'm Joven Rey Flores, a Full Stack and Mobile Developer based in the Philippines. I've been coding since 2021, building web and mobile applications that solve real-world problems — from business management systems to community radio portals.",
  },
  {
    title: "What I Do",
    icon: "⚡",
    content:
      "I specialize in React, Next.js, and React Native — building end-to-end products with clean architecture and great user experiences. I focus on building practical, user-facing products that people actually use daily.",
  },
  {
    title: "My Journey",
    icon: "🚀",
    content:
      "I've built systems like a Payroll & HR Management System, a Radio Station Management Portal, and a Church Event Management App. Each project pushed me to grow as an engineer and design thinker — shipping real products for real users.",
  },
  {
    title: "Vision",
    icon: "🌟",
    content:
      "Technology should empower communities, not just enterprises. I strive to build tools that are accessible, reliable, and genuinely helpful — especially for underserved sectors in Southeast Asia.",
  },
  {
    title: "Beyond Code",
    icon: "🎯",
    content:
      "When I'm not coding, I'm exploring local culture, watching tech content, and leveling up my skills. I believe the best engineers are also curious humans first.",
  },
];

const stats = [
  { value: "3+", label: "Years Exp" },
  // { value: "10+", label: "Projects" },
  //{ value: "5+", label: "Clients" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#020817]">

      {/* ─── Hero Section with Background Beams with Collision ─────────── */}
      <BackgroundBeamsWithCollision className="pt-28 pb-12 min-h-[560px] md:min-h-[620px] flex items-end">
        <div className="w-full max-w-5xl mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-end gap-10">

            {/* Left — text */}
            <div className="flex-1">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-widest uppercase mb-6"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse inline-block" />
                About Me
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4 leading-[1.05]"
              >
                Joven Rey
                <br />
                <span className="gradient-text">Flores</span>
              </motion.h1>

              {/* Roles */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-8"
              >
                {roles.map((role, i) => (
                  <span key={role} className="flex items-center gap-3">
                    {i !== 0 && (
                      <span className="w-1 h-1 rounded-full bg-zinc-600 inline-block" />
                    )}
                    <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                      {role}
                    </span>
                  </span>
                ))}
              </motion.div>

              {/* Tech pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="flex flex-wrap gap-2"
              >
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium rounded-full border border-zinc-700/80 text-zinc-300 bg-zinc-900/50 hover:border-indigo-500/50 hover:text-indigo-300 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right — Profile card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex-shrink-0 w-full lg:w-72"
            >
              <div className="relative rounded-2xl border border-white/[0.08] bg-zinc-900/60 backdrop-blur-xl p-6 shadow-2xl">
                {/* Glow behind card */}
                <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/20 via-transparent to-purple-500/10 pointer-events-none" />

                {/* Profile image */}
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden border border-white/10 mb-4 mx-auto">
                  <Image
                    src="/images/TOTS.png"
                    alt="Joven Rey Flores"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center mb-5">
                  <p className="text-sm font-bold text-zinc-100">Joven Rey Flores</p>
                  <p className="text-xs text-zinc-500 mt-0.5">Software & Mobile Developer</p>
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] text-emerald-400 font-medium">Open to work</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-xl bg-zinc-800/60 border border-white/[0.04] py-2.5 text-center"
                    >
                      <p className="text-base font-bold gradient-text">{s.value}</p>
                      <p className="text-[10px] text-zinc-500 mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>

                {/* Social links */}
                <div className="flex gap-2">
                  <a
                    href="https://github.com/Totskkki"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-zinc-800/70 text-zinc-400 text-xs font-medium hover:bg-zinc-700 hover:text-zinc-100 transition-all border border-white/[0.04]"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/joven-rey-flores-17219a10a/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-blue-900/30 text-blue-400 text-xs font-medium hover:bg-blue-900/50 transition-all border border-blue-500/20"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </BackgroundBeamsWithCollision>

      {/* ─── Content Sections ─────────────────────────────────────────── */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 pt-14 pb-32">
        {/* Divider */}
        <div className="border-t border-white/[0.06] mb-14" />

        {/* Sections grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              className={`relative rounded-2xl border border-white/[0.06] bg-zinc-900/30 p-6 hover:border-white/[0.12] hover:bg-zinc-900/50 transition-all backdrop-blur-sm ${i === sections.length - 1 && sections.length % 2 !== 0
                ? "md:col-span-2"
                : ""
                }`}
            >
              {/* Accent glow top-left */}
              <div className="absolute top-0 left-6 w-16 h-px bg-gradient-to-r from-indigo-500/60 to-transparent" />

              <div className="flex items-center gap-3 mb-3">
                <span className="text-xl">{section.icon}</span>
                <h2 className="text-sm font-bold text-zinc-100 uppercase tracking-widest">
                  {section.title}
                </h2>
              </div>
              <p className="text-zinc-400 leading-relaxed text-[14.5px]">
                {section.content}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/[0.06] mb-10" />

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20"
          >
            Get in Touch →
          </Link>
          <Link
            href="/projects"
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/[0.1] bg-zinc-900 text-zinc-300 text-sm font-semibold hover:bg-zinc-800 hover:text-white transition-all"
          >
            View My Work
          </Link>
        </motion.div>

        {/* Watermark */}

      </section>
    </div>
  );
}