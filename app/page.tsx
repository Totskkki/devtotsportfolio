import CareerPath from "@/components/CareerPath";
import Hero from "@/components/Hero";
import { Icon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import ProjectCard from "@/components/ProjectCard";
import { experiences, projects } from "@/lib/projectData";
import Link from "next/link";

function SectionHeading({ title, href, link }: { title: string; href: string; link: string }) {
  return (
    <Reveal className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 md:mb-10">
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      <Link href={href} className="group inline-flex items-center gap-1.5 py-2 font-medium text-accent underline-offset-4 hover:underline">
        {link}
        <Icon name="arrowRight" className="transition-transform group-hover:translate-x-0.5" />
      </Link>
    </Reveal>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <Hero />

      <section className="shell mt-16 md:mt-24">
        <SectionHeading title="Featured projects" href="/projects" link="All projects" />
        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {featured.map((project, i) => (
            <Reveal key={project.id} y={36} className={i === 0 ? "md:col-span-2" : undefined} delay={i === 2 ? 0.1 : 0}>
              <ProjectCard project={project} wide={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell mt-24 md:mt-32">
        <SectionHeading title="Career so far" href="/experience" link="Full experience" />
        <CareerPath items={[...experiences].reverse()} />
      </section>

      <section className="shell mt-24 md:mt-32">
        <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 text-center md:py-20">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_60%_90%_at_50%_0%,var(--glow),transparent)]" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl">Have a project in mind?</h2>
            <p className="mx-auto mt-3 max-w-[44ch] text-lg text-muted">Tell me what you need and I&apos;ll get back to you.</p>
            <Link href="/contact" className="btn btn-primary mt-7">
              Contact me
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
