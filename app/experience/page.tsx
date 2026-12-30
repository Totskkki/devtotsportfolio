import { Timeline } from "@/components/ui/timeline";
import { LampContainer } from "@/components/ui/lamp";
import { Reveal } from "@/components/motion";
import { experiences } from "@/lib/projectData";

export const metadata = {
  title: "Experience – DevJoven",
  description: "Professional experience of Joven Rey Flores — Full Stack and Mobile Developer.",
};

const colorMap: Record<string, string> = {
  blue: "text-blue-400 bg-blue-900/20",
  purple: "text-purple-400 bg-purple-900/20",
  green: "text-green-400 bg-green-900/20",
  amber: "text-amber-400 bg-amber-900/20",
  rose: "text-rose-400 bg-rose-900/20",
  emerald: "text-emerald-400 bg-emerald-900/20",
};

const dotMap: Record<string, string> = {
  blue: "bg-blue-500",
  purple: "bg-purple-500",
  green: "bg-green-500",
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  emerald: "bg-emerald-500",
};

function ExperienceCard({ exp }: { exp: typeof experiences[0] }) {
  const colorCls = colorMap[exp.color] ?? "text-zinc-400 bg-zinc-800";
  const dotCls = dotMap[exp.color] ?? "bg-zinc-500";

  return (
    <div className="rounded-2xl border border-contrast/6 bg-zinc-900/40 p-6 hover:border-contrast/12 transition-colors">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h3 className="text-xl font-bold text-zinc-100">{exp.role}</h3>
          <p className={`mt-1 text-sm font-semibold px-2 py-0.5 rounded-md inline-block ${colorCls}`}>
            {exp.company}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-500">{exp.location}</p>
          <p className="text-xs text-zinc-400 mt-1">{exp.startDate} – {exp.endDate}</p>
        </div>
      </div>

      <p className="text-sm text-zinc-400 leading-relaxed mb-4">{exp.description}</p>

      <ul className="space-y-2 mb-5">
        {exp.bullets.map((b, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-zinc-400">
            <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${dotCls}`} />
            {b}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2">
        {exp.tech.map((t) => (
          <span
            key={t}
            className="px-3 py-1 text-xs rounded-full bg-zinc-800 text-zinc-300 font-medium"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  const timelineData = experiences.map((exp) => ({
    title: exp.role,
    date: `${exp.startDate} – ${exp.endDate}`,
    content: <ExperienceCard exp={exp} />,
  }));

  return (
    <section className="min-h-screen bg-background pt-24 pb-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Uniform Lamp Heading */}
        <LampContainer className="mb-14">
          <span className="section-badge mb-4 inline-flex">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse inline-block" />
            Career
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight gradient-text">
            Experience
          </h1>
          <p className="mt-3 text-zinc-400 text-base max-w-xl mx-auto">
            My professional journey — the roles, challenges, and wins that shaped who I am as a developer.
          </p>
        </LampContainer>

        {/* Timeline */}
        <Timeline data={timelineData} />

        {/* Education callout */}
        <Reveal className="mt-8 rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center shrink-0 text-indigo-400">
              🎓
            </div>
            <div>
              <h3 className="text-lg font-bold text-zinc-100">Education</h3>
              <p className="text-zinc-400 text-sm mt-1">
                Bachelor of Science in Information Technology
              </p>
              <p className="text-zinc-500 text-xs mt-1">
                Cotabato Foundation College of Science and Technology · 2021 – 2025
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}