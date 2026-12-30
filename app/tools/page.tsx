import { CometCard } from "@/components/ui/comet-card";
import { Reveal } from "@/components/motion";
import type { Metadata } from "next";
import React from "react";

interface ShovelTool {
  name: string;
  category: string;
  icon: React.ReactNode;
}

export const metadata: Metadata = {
  title: "Tools – DevJoven",
  description: "Tools that Joven Rey Flores uses — Software and Mobile Developer.",
};

const shovels: ShovelTool[] = [
  {
    name: "Cursor",
    category: "IDE",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-contrast" fill="none" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L3 7v10l9 5 9-5V7l-9-5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12L3 7m9 5v10m0-10l9-5" />
      </svg>
    ),
  },
  {
    name: "ChatGPT",
    category: "Productivity",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-400" fill="currentColor">
        <path d="M22.28 9.38a5.95 5.95 0 00-.52-4.91 6.04 6.04 0 00-6.51-2.82A6.06 6.06 0 0010.5 0a6.05 6.05 0 00-5.77 4.2 6.04 6.04 0 00-3.99 2.9 6.02 6.02 0 00.74 7.08 5.98 5.98 0 00.52 4.9 6.05 6.05 0 006.51 2.83A6.06 6.06 0 0013.5 24a6.05 6.05 0 005.77-4.2 6.04 6.04 0 003.99-2.9 6.02 6.02 0 00-.98-7.52zM13.5 22.4a4.47 4.47 0 01-2.88-1.04l.15-.08 4.79-2.77a.8.8 0 00.4-.69v-6.75l2.03 1.17a.07.07 0 01.04.06v5.52a4.52 4.52 0 01-4.53 4.58zm-8.87-4.1a4.48 4.48 0 01-.54-3.02l.15.09 4.79 2.76a.79.79 0 00.8 0l5.85-3.38v2.34a.08.08 0 01-.03.07l-4.78 2.76a4.52 4.52 0 01-6.24-1.62zm-1.57-8.84a4.48 4.48 0 012.34-1.99v5.69a.8.8 0 00.4.69l5.85 3.38-2.03 1.17a.08.08 0 01-.07 0l-4.78-2.76a4.52 4.52 0 01-1.71-6.18zm14.88 2.45l-5.85-3.38 2.03-1.17a.08.08 0 01.07 0l4.78 2.76a4.52 4.52 0 01-.98 8.16v-5.68a.8.8 0 00-.4-.69zm1.94-3.41l-.15-.09-4.79-2.76a.79.79 0 00-.8 0L7.5 7.01V4.67a.08.08 0 01.03-.07l4.78-2.76a4.52 4.52 0 016.78 4.64v.01zm-10.84 4.5l2.34-1.35 2.34 1.35v2.7l-2.34 1.35-2.34-1.35v-2.7z" />
      </svg>
    ),
  },
  {
    name: "Notion",
    category: "Productivity",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-contrast" fill="currentColor">
        <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.98-.7-2.054-.607L3.106 2.34c-.466.046-.56.28-.373.466zm.84 4.01v13.564c0 .7.373 1.027 1.166.98l14.38-.84c.793-.046.98-.56.98-1.166V6.96c0-.653-.233-.933-.886-.886l-14.753.84c-.653.047-.887.327-.887.98zm13.433.84c.047.466 0 .933-.42.98l-.793.14v9.84c-1.026.56-2.007.886-2.94.886-1.54 0-1.96-.467-3.08-1.867l-4.153-6.25v6.577l1.493.327c.42.093.467.42.42.886l-3.36.187c-.046-.466.094-.933.42-.98l.98-.233V10.18l-1.353-.14c-.373-.047-.466-.42-.42-.887l3.313-.186 4.713 6.997V9.76l-1.306-.14c-.42-.047-.467-.42-.42-.887l3.313-.186c-.046.467.094.933.42.98l1.167.14v.047z" />
      </svg>
    ),
  },
  {
    name: "PyCharm",
    category: "IDE",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <rect width="24" height="24" rx="4" fill="#21D789" />
        <rect x="2" y="2" width="20" height="20" rx="3" fill="#000000" />
        <path d="M5 5h7v7H5z" fill="#21D789" />
        <path d="M12 12h7v7h-7z" fill="#FCEE0A" />
        <text x="6" y="16.5" fill="#FFFFFF" fontSize="6.5" fontWeight="bold" fontFamily="sans-serif">PC</text>
      </svg>
    ),
  },
  {
    name: "VS Code",
    category: "IDE",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400" fill="currentColor">
        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 00-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 00-1.276.057L.327 7.261A1 1 0 00.32 8.71l3.52 3.29-3.52 3.29a1 1 0 00.007 1.45l1.322 1.201a1 1 0 001.276.057l4.12-3.128 9.46 8.63a1.49 1.49 0 001.704.29l4.942-2.377A1.5 1.5 0 0024 20.06V3.939a1.5 1.5 0 00-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" />
      </svg>
    ),
  },
  // {
  //   name: "Slack",
  //   category: "Communication",
  //   icon: (
  //     <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
  //       <path d="M5.042 15.165a2.528 2.528 0 01-2.52 2.523A2.528 2.528 0 010 15.165a2.527 2.527 0 012.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 012.521-2.52 2.527 2.527 0 012.521 2.52v6.313A2.528 2.528 0 018.834 24a2.528 2.528 0 01-2.521-2.522v-6.313z" fill="#E01E5A" />
  //       <path d="M8.834 5.042a2.528 2.528 0 01-2.521-2.52A2.528 2.528 0 018.834 0a2.528 2.528 0 012.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 012.521 2.521 2.528 2.528 0 01-2.521 2.521H2.522A2.528 2.528 0 010 8.834a2.528 2.528 0 012.522-2.521h6.312z" fill="#36C5F0" />
  //       <path d="M18.956 8.834a2.528 2.528 0 012.522-2.521A2.528 2.528 0 0124 8.834a2.528 2.528 0 01-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 01-2.523 2.521 2.527 2.527 0 01-2.52-2.521V2.522A2.527 2.527 0 0115.165 0a2.528 2.528 0 012.523 2.522v6.312z" fill="#2EB67D" />
  //       <path d="M15.165 18.956a2.528 2.528 0 012.523 2.522A2.528 2.528 0 0115.165 24a2.527 2.527 0 01-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 01-2.52-2.523 2.526 2.526 0 012.52-2.52h6.313A2.527 2.527 0 0124 15.165a2.528 2.528 0 01-2.522 2.523h-6.313z" fill="#ECB22E" />
  //     </svg>
  //   ),
  // },
  // {
  //   name: "Medium",
  //   category: "Writing",
  //   icon: (
  //     <svg viewBox="0 0 24 24" className="w-5 h-5 text-contrast" fill="currentColor">
  //       <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
  //     </svg>
  //   ),
  // },
  {
    name: "Android Studio",
    category: "IDE",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-400" fill="currentColor">
        <path d="M17.523 15.3414c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.551 0 .9993.4482.9993.9993.0001.5511-.4483.9997-.9993.9997m-11.046 0c-.5511 0-.9993-.4486-.9993-.9997s.4482-.9993.9993-.9993c.5511 0 .9993.4482.9993.9993 0 .5511-.4482.9997-.9993.9997m11.4045-6.02l1.9973-3.4592a.416.416 0 00-.1521-.5676.416.416 0 00-.5676.1521l-2.0223 3.503C15.5896 8.3585 13.849 8.0001 12 8.0001s-3.5896.3584-5.1368.9496L4.8409 5.4467a.4161.4161 0 00-.5677-.1521.4157.4157 0 00-.1521.5676l1.9973 3.4592C2.6889 11.1867.3432 14.6589 0 18.761h24c-.3432-4.1021-2.6889-7.5743-6.1185-9.4396" />
      </svg>
    ),
  },
  {
    name: "Claude AI",
    category: "Productivity",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-amber-500" fill="currentColor">
        <path d="M12 2a1 1 0 011 1v4.06a6.002 6.002 0 014.94 4.94H22a1 1 0 110 2h-4.06a6.002 6.002 0 01-4.94 4.94V22a1 1 0 11-2 0v-4.06a6.002 6.002 0 01-4.94-4.94H2a1 1 0 110-2h4.06a6.002 6.002 0 014.94-4.94V3a1 1 0 011-1zm0 7a3 3 0 100 6 3 3 0 000-6z" />
      </svg>
    ),
  },
  {
    name: "Hugging Face",
    category: "AI Platform",
    icon: (
      <span className="text-xl leading-none select-none">🤗</span>
    ),
  },
  {
    name: "Gemini",
    category: "Productivity",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-sky-400" fill="currentColor">
        <path d="M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12z" />
      </svg>
    ),
  },
  // {
  //   name: "Lovable",
  //   category: "Productivity",
  //   icon: (
  //     <svg viewBox="0 0 24 24" className="w-5 h-5 text-rose-500" fill="currentColor">
  //       <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  //     </svg>
  //   ),
  // },
  {
    name: "Windsurf",
    category: "IDE",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15c3-6 6-9 9-9s6 3 9 9m-18 4c3-6 6-9 9-9s6 3 9 9" />
      </svg>
    ),
  },
  {
    name: "Perplexity",
    category: "Research",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-indigo-400" fill="currentColor">
        <path d="M12 2a2 2 0 00-2 2v2.1a7.96 7.96 0 00-4.08 2.37L4.1 6.65a2 2 0 10-1.42 1.42l1.82 1.82A7.96 7.96 0 002.1 14H0v2h2.1a7.96 7.96 0 002.37 4.08l-1.82 1.82a2 2 0 101.42 1.42l1.82-1.82A7.96 7.96 0 0010 21.9V24h2v-2.1a7.96 7.96 0 004.08-2.37l1.82 1.82a2 2 0 101.42-1.42l-1.82-1.82A7.96 7.96 0 0019.9 16H22v-2h-2.1a7.96 7.96 0 00-2.37-4.08l1.82-1.82a2 2 0 10-1.42-1.42l-1.82 1.82A7.96 7.96 0 0014 6.1V4a2 2 0 00-2-2zm0 6a4 4 0 110 8 4 4 0 010-8z" />
      </svg>
    ),
  },
  {
    name: "Antigravity",
    category: "AI IDE",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    name: "Figma",
    category: "Design",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
        <path d="M8 24c2.2 0 4-1.8 4-4v-4H8c-2.2 0-4 1.8-4 4s1.8 4 4 4z" fill="#0ACF83" />
        <path d="M4 12c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#A259FF" />
        <path d="M4 4c0-2.2 1.8-4 4-4h4v8H8c-2.2 0-4-1.8-4-4z" fill="#F24E1E" />
        <path d="M12 0h4c2.2 0 4 1.8 4 4s-1.8 4-4 4h-4V0z" fill="#FF7262" />
        <path d="M20 12c0 2.2-1.8 4-4 4s-4-1.8-4-4 1.8-4 4-4 4 1.8 4 4z" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    name: "Postman",
    category: "API Testing",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 text-orange-500" fill="currentColor">
        <path d="M13.5 0C6.044 0 0 6.044 0 13.5S6.044 27 13.5 27 27 20.956 27 13.5 20.956 0 13.5 0zm0 3.375a10.125 10.125 0 110 20.25 10.125 10.125 0 010-20.25zM12 7.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm-3 4.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm6 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" />
      </svg>
    ),
  },
];

const technicalCategories = [
  {
    title: "Languages",
    accent: "from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400",
    skills: ["TypeScript", "JavaScript", "PHP", "Python", "Java", "SQL"],
  },
  {
    title: "Frontend & UI",
    accent: "from-purple-500/20 to-indigo-500/20 border-purple-500/30 text-purple-400",
    skills: ["React", "Next.js", "Tailwind CSS", "Bootstrap", "Livewire", "Motion / Animations"],
  },
  {
    title: "Mobile Development",
    accent: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30 text-emerald-400",
    skills: ["React Native", "Expo", "Android Studio", "Offline SQLite Sync", "Cross-Platform UI"],
  },
  {
    title: "Backend & Architecture",
    accent: "from-amber-500/20 to-orange-500/20 border-amber-500/30 text-amber-400",
    skills: ["Node.js", "Laravel", "REST APIs", "Prisma", "Express", "JWT & Auth"],
  },
  {
    title: "Databases & Cloud",
    accent: "from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400",
    skills: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "AWS", "Docker", "Git & CI/CD"],
  },
];

export default function ToolsPage() {
  return (
    <section className="min-h-screen bg-background pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <Reveal className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-badge mb-4 inline-flex">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse inline-block" />
            Stack & Equipment
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text">
            Shovels & Technologies
          </h1>
          <p className="mt-3 text-zinc-400 text-base">
            The software, daily drivers, and development tech I use to build scalable production apps.
          </p>
        </Reveal>

        {/* Shovels Section (Balanced 4x4 Grid of Comet Cards) */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100">
                Daily Drivers & Productivity
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                Tools I frequently use to make life and engineering easier
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-contrast/4 border border-contrast/8 text-zinc-400">
              {shovels.length} Tools
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {shovels.map((tool, i) => (
              <Reveal key={tool.name} delay={(i % 4) * 0.06}>
              <CometCard rotateDepth={15} translateDepth={12}>
                <div className="relative flex items-center gap-3.5 p-4 rounded-2xl border border-contrast/8 bg-zinc-950/70 hover:border-contrast/25 transition-all backdrop-blur-md">
                  {/* Subtle inner ambient glow */}
                  <div className="absolute right-6 top-1/2 -translate-y-1/2 w-24 h-8 rounded-full bg-contrast/4 blur-xl pointer-events-none" />

                  {/* App Icon Container */}
                  <div className="w-11 h-11 rounded-xl bg-zinc-900/90 border border-contrast/10 flex items-center justify-center shrink-0 shadow-inner">
                    {tool.icon}
                  </div>

                  {/* Tool info */}
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-zinc-100 truncate">
                      {tool.name}
                    </p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {tool.category}
                    </p>
                  </div>
                </div>
              </CometCard>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Technical Stack by Domain (Clean, high-contrast categorized cards) */}
        {/* <div className="pt-10 border-t border-contrast/[0.06]">
          <div className="mb-8">
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100">
              Core Engineering Stack
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Languages, libraries, frameworks, and architecture patterns
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technicalCategories.map((cat) => (
              <div
                key={cat.title}
                className="relative flex flex-col justify-between p-6 rounded-2xl border border-contrast/8 bg-zinc-950/60 backdrop-blur-md hover:border-contrast/20 transition-all shadow-xl group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors">
                      {cat.title}
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-cyan-400/60" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-xs font-medium rounded-xl bg-contrast/[0.03] text-zinc-300 border border-contrast/[0.06] hover:border-cyan-500/30 hover:text-contrast transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}