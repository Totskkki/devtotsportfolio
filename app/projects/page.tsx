import { CardHoverEffect } from "@/components/ui/card-hover-effect";
import { LampContainer } from "@/components/ui/lamp";
import { projects } from "@/lib/projectData";
import Link from "next/link";

export const metadata = {
  title: "Projects – DevJoven",
  description: "Explore the projects built by Joven Rey Flores — web apps, mobile apps, and more.",
};

export default function ProjectsPage() {
  const items = projects.map((p) => ({
    title: p.title,
    description: p.description,
    link: `/projects/${p.id}`,
    image: p.image,
    tags: p.tags,
    status: p.status,
    liveUrl: p.liveUrl,
    portalUrl: p.portalUrl,
    githubUrl: p.githubUrl,
  }));

  return (
    <section className="min-h-screen bg-[#020817] pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Uniform Lamp Heading */}
        <LampContainer className="mb-14">
          <span className="section-badge mb-4 inline-flex">
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse inline-block" />
            Portfolio
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text">
            Projects
          </h1>
          <p className="mt-3 text-zinc-400 text-base max-w-xl mx-auto">
            A collection of things I&apos;ve built — from full-stack web apps to cross-platform mobile applications.
          </p>
        </LampContainer>

        {/* Hover effect cards */}
        <CardHoverEffect items={items} />

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-zinc-500 text-sm mb-4">Want to see more? Check out my GitHub.</p>
          <a
            href="https://github.com/Totskkki"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-800 text-zinc-200 text-sm font-semibold hover:bg-zinc-700 transition-all"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View GitHub Profile
          </a>
        </div>
      </div>
    </section>
  );
}
