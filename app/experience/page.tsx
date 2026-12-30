import GlowCard from "@/components/GlowCard";
import { Reveal } from "@/components/motion";
import PageHeader from "@/components/PageHeader";
import { Timeline } from "@/components/ui/timeline";
import { experiences, type Experience } from "@/lib/projectData";

export const metadata = {
  title: "Experience – DevJoven",
  description: "Professional experience of Joven Rey Flores — Full Stack and Mobile Developer.",
};

function ExperienceCard({ exp }: { exp: Experience }) {
  return (
    <GlowCard className="p-6 md:p-8">
      <div className="flex flex-col justify-between gap-x-8 gap-y-2 sm:flex-row">
        <div>
          <h2 className="text-xl md:text-2xl">{exp.company}</h2>
          <p className="mt-1 font-medium text-accent">{exp.role}</p>
        </div>
        <div className="shrink-0 text-sm sm:text-right">
          <p className="font-medium">
            {exp.startDate} – {exp.endDate}
          </p>
          <p className="mt-1 text-muted">{exp.location}</p>
        </div>
      </div>
      <p className="mt-5 max-w-[68ch] leading-relaxed">{exp.description}</p>
      <ul className="mt-4 max-w-[68ch] list-disc space-y-1.5 pl-5 text-muted marker:text-(--g1)">
        {exp.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <p className="mt-6 border-t border-line pt-4 text-sm text-muted">{exp.tech.join(", ")}</p>
    </GlowCard>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience">The roles, challenges and wins that shaped who I am as a developer.</PageHeader>
      <div className="shell">
        <div className="mx-auto max-w-4xl">
          <Timeline items={experiences.map((exp) => ({ id: exp.id, content: <ExperienceCard exp={exp} /> }))} />
          <Reveal className="mt-16 ml-9 md:ml-14">
            <h2 className="text-2xl">Education</h2>
            <p className="mt-3 text-lg">Bachelor of Science in Information Technology</p>
            <p className="mt-1 text-muted">Cotabato Foundation College of Science and Technology, 2021 – 2025</p>
          </Reveal>
        </div>
      </div>
    </>
  );
}
