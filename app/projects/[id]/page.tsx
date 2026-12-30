import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import ProjectCard, { ProjectImage } from "@/components/ProjectCard";
import { projects } from "@/lib/projectData";
import Link from "next/link";
import { notFound } from "next/navigation";

const statusLabel = { active: "Active", archived: "Archived", "in-progress": "In progress" };

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: "Project not found – DevJoven" };
  return { title: `${project.title} – DevJoven`, description: project.description };
}

export default async function ProjectDetailPage({ params }: PageProps<"/projects/[id]">) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const more = [1, 2].map((n) => projects[(index + n) % projects.length]);

  return (
    <div className="relative pt-24 md:pt-32">
      <div aria-hidden className="grid-backdrop absolute inset-x-0 top-0 h-[32rem]" />
      <div className="shell relative">
        <Reveal y={18}>
          <Link href="/projects" className="group inline-flex items-center gap-2 py-2 text-muted transition-colors hover:text-ink">
            <Icon name="arrowLeft" className="transition-transform group-hover:-translate-x-0.5" />
            All projects
          </Link>
          <h1 className="gradient-text mt-4 w-fit max-w-[22ch] pb-1 text-4xl leading-tight md:text-5xl">{project.title}</h1>
          <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-muted">{project.description}</p>
          {(project.liveUrl || project.portalUrl) && (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Visit website <Icon name="external" />
                </a>
              )}
              {project.portalUrl && (
                <a href={project.portalUrl} target="_blank" rel="noreferrer" className="btn btn-quiet">
                  Operations portal <Icon name="external" />
                </a>
              )}
            </div>
          )}
        </Reveal>

        <Reveal y={40} delay={0.1} className="relative mt-10 aspect-[16/10] overflow-hidden rounded-2xl border border-line shadow-float md:mt-12 md:aspect-[2/1]">
          <ProjectImage project={project} eager sizes="(min-width: 1120px) 66rem, 100vw" />
        </Reveal>

        <Reveal className="mt-8 grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_2fr] md:gap-12 md:px-8">
          <dl className="contents">
            <div>
              <dt className="text-sm text-muted">Client</dt>
              <dd className="mt-1 font-medium">{project.client}</dd>
            </div>
            <div>
              <dt className="text-sm text-muted">Status</dt>
              <dd className="mt-1 font-medium">{statusLabel[project.status]}</dd>
            </div>
            <div className="sm:col-span-2 md:col-span-1">
              <dt className="text-sm text-muted">Built with</dt>
              <dd className="mt-1 font-medium">{project.tags.join(", ")}</dd>
            </div>
          </dl>
        </Reveal>

        <section className="mt-16 grid gap-x-14 gap-y-10 md:mt-20 md:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl md:text-3xl">Overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">{project.longDescription}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-2xl md:text-3xl">Key features</h2>
            <dl className="mt-4 space-y-5">
              {project.highlights.map((h) => (
                <div key={h.title}>
                  <dt className="text-lg font-medium">{h.title}</dt>
                  <dd className="mt-0.5 text-muted">{h.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        <section className="mt-20 md:mt-28">
          <Reveal>
            <h2 className="mb-8 text-2xl md:text-3xl">More projects</h2>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 md:gap-6">
            {more.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
