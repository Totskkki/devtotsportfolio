import GlowCard from "@/components/GlowCard";
import { Icon } from "@/components/icons";
import type { Project } from "@/lib/projectData";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

/** Fills its (relative) parent. Device mockups float on a soft glow; screenshots crop from the top left. */
export function ProjectImage({ project, sizes, eager }: { project: Project; sizes: string; eager?: boolean }) {
  const mockup = project.imageFit === "contain";
  return (
    <span
      className={cn(
        "absolute inset-0 overflow-hidden bg-raised",
        mockup && "bg-[radial-gradient(circle_at_50%_60%,var(--glow),transparent_70%)]",
      )}
    >
      <Image
        src={project.image}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        className={cn(
          "transition-transform duration-500 ease-out group-hover:scale-[1.03]",
          mockup ? "object-contain p-[5%]" : "object-cover object-left-top",
        )}
      />
    </span>
  );
}

export default function ProjectCard({ project, wide, eager }: { project: Project; wide?: boolean; eager?: boolean }) {
  return (
    <GlowCard className={cn("flex h-full flex-col", wide && "md:grid md:grid-cols-[1.45fr_1fr]")}>
      <div
        className={cn(
          "relative aspect-[16/10] overflow-hidden rounded-t-[15px]",
          wide && "md:aspect-auto md:min-h-96 md:rounded-l-[15px] md:rounded-tr-none",
        )}
      >
        <ProjectImage
          project={project}
          eager={eager}
          sizes={wide ? "(min-width: 768px) 41rem, 100vw" : "(min-width: 768px) 34rem, 100vw"}
        />
      </div>

      <div className={cn("flex flex-1 flex-col p-6", wide && "md:justify-center md:p-9")}>
        <h3 className={cn("text-xl", wide && "md:text-2xl")}>
          <Link href={`/projects/${project.id}`} className="after:absolute after:inset-0 after:rounded-2xl">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 leading-relaxed text-muted">{project.description}</p>
        <div className={cn("flex items-center justify-between gap-4 pt-6", !wide && "mt-auto")}>
          <p className="text-sm text-muted">{project.tags.slice(0, 3).join(", ")}</p>
          <Icon
            name="arrowRight"
            className="size-5 text-accent transition-transform duration-300 group-hover:translate-x-1"
          />
        </div>
      </div>
    </GlowCard>
  );
}
