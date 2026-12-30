import { BrandIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projectData";
import { site } from "@/lib/site";

export const metadata = {
  title: "Projects – DevJoven",
  description: "Explore the projects built by Joven Rey Flores — web apps, mobile apps, and more.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects">
        Things I&apos;ve built, from full-stack web apps to cross-platform mobile applications.
      </PageHeader>
      <div className="shell">
        <ul className="grid gap-5 md:grid-cols-2 md:gap-6">
          {projects.map((project, i) => (
            <li key={project.id}>
              <Reveal y={36} delay={(i % 2) * 0.1} className="h-full">
                <ProjectCard project={project} eager={i < 2} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-12 text-center">
          <a href={site.github} target="_blank" rel="noreferrer" className="btn btn-quiet">
            <BrandIcon name="GitHub" /> More on GitHub
          </a>
        </Reveal>
      </div>
    </>
  );
}
