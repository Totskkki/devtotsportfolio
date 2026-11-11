import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projectData";
import { Spotlight } from "@/components/ui/spotlight";
import { MovingBorder } from "@/components/ui/moving-border";

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} – DevTots Portfolio`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const otherProjects = projects.filter((p) => p.id !== id);

  return (
    <main className="min-h-screen bg-[#020817] text-zinc-100 relative overflow-hidden pt-24 pb-24 px-6 md:px-12">
      {/* Background Spotlight */}
      <Spotlight
        className="-top-36 left-1/2 -translate-x-1/2 md:-top-20"
        fill="rgba(129,140,248,0.35)"
      />

      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right,#1e293b 1px,transparent 1px),linear-gradient(to bottom,#1e293b 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-indigo-400 transition-colors mb-8 group"
        >
          <svg
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Projects
        </Link>

        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.08]">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="section-badge capitalize">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse inline-block" />
                {project.status}
              </span>
              {project.featured && (
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  Featured Project
                </span>
              )}
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text">
              {project.title}
            </h1>
            <p className="mt-3 text-lg text-zinc-400 max-w-2xl">
              {project.description}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {project.liveUrl && (
              <MovingBorder containerClassName="h-11" duration={3200}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2 text-sm font-semibold text-zinc-100 hover:text-white flex items-center gap-2"
                >
                  Live Website
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </MovingBorder>
            )}

            {project.portalUrl && (
              <a
                href={project.portalUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-sm font-semibold text-indigo-300 hover:bg-indigo-500/20 hover:text-white transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Operations Portal
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl border border-white/[0.1] bg-white/[0.03] text-sm font-semibold text-zinc-300 hover:bg-white/[0.08] hover:text-white transition-all flex items-center gap-2"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
            )}
          </div>
        </div>

        {/* Project Preview Image */}
        <div className="mt-10 rounded-2xl overflow-hidden border border-white/[0.1] bg-zinc-900/60 shadow-2xl relative group">
          <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-transparent to-transparent opacity-40 z-10 pointer-events-none" />
          <Image
            src={project.image}
            alt={project.title}
            width={1200}
            height={680}
            className="w-full h-auto max-h-[560px] object-cover transition-transform duration-500 group-hover:scale-[1.01]"
            priority
          />
        </div>

        {/* Details Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Main Story / Long Description */}
          <div className="lg:col-span-2 space-y-8">
            <section className="glass rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
              <h2 className="text-xl font-bold text-zinc-100 mb-4 flex items-center gap-2">
                <span className="text-indigo-400">✦</span> Project Overview
              </h2>
              <p className="text-zinc-300 leading-relaxed text-base">
                {project.longDescription}
              </p>
              <p className="text-zinc-400 leading-relaxed text-base mt-4">
                Designed and built with modern engineering practices, focusing on performance, modular architecture, responsive cross-device experiences, and intuitive UI interactions.
              </p>
            </section>

            {/* Key Capabilities */}
            <section className="glass rounded-2xl p-6 sm:p-8 border border-white/[0.08]">
              <h2 className="text-xl font-bold text-zinc-100 mb-6 flex items-center gap-2">
                <span className="text-purple-400">✦</span> Key Highlights & Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <h3 className="font-semibold text-zinc-200 text-sm">Cross-Platform UI</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Fluid, mobile-friendly layouts tailored for high usability across all screen sizes.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <h3 className="font-semibold text-zinc-200 text-sm">Robust Architecture</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Clean modular code structure with scalable state handling and clean separation of concerns.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <h3 className="font-semibold text-zinc-200 text-sm">Security & Auth</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Secure sessions, token management, and role-based permissions where applicable.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                  <h3 className="font-semibold text-zinc-200 text-sm">Performance First</h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    Optimized asset delivery, fast render cycles, and smooth transitions.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar Info */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6 border border-white/[0.08]">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
                Technologies Used
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/[0.08]">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-400 mb-4">
                Project Information
              </h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Status</span>
                  <span className="text-zinc-200 capitalize">{project.status}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-white/[0.04]">
                  <span className="text-zinc-500">Category</span>
                  <span className="text-zinc-200">Full Stack / Web / Mobile</span>
                </div>
                {project.portalUrl && (
                  <div className="flex justify-between items-center py-1 border-b border-white/[0.04]">
                    <span className="text-zinc-500">Portal</span>
                    <a
                      href={project.portalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-indigo-400 hover:text-indigo-300 hover:underline inline-flex items-center gap-1 text-xs font-medium"
                    >
                      portal.lifecaresupreme.com
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-zinc-500">Developer</span>
                  <span className="text-zinc-200">Joven Rey Flores</span>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6 border border-white/[0.08] text-center">
              <p className="text-xs text-zinc-400 mb-4">
                Interested in building something similar? Let&apos;s talk!
              </p>
              <Link
                href="/contact"
                className="block w-full py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Get In Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Other Projects Section */}
        {otherProjects.length > 0 && (
          <div className="mt-20 pt-12 border-t border-white/[0.08]">
            <h2 className="text-2xl font-bold text-zinc-100 mb-6">
              More Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {otherProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.id}`}
                  className="group block rounded-2xl border border-white/[0.08] bg-zinc-900/50 p-4 hover:border-indigo-500/40 hover:bg-zinc-900/80 transition-all"
                >
                  <div className="relative aspect-video rounded-xl overflow-hidden mb-3 bg-zinc-800">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-zinc-100 text-sm group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                    {item.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
