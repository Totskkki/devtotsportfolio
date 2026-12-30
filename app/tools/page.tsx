import GlowCard from "@/components/GlowCard";
import { BrandIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import PageHeader from "@/components/PageHeader";
import { toolGroups } from "@/lib/projectData";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tools – DevJoven",
  description: "Tools that Joven Rey Flores uses — Software and Mobile Developer.",
};

export default function ToolsPage() {
  return (
    <>
      <PageHeader title="Tools & Technologies">The software I use every day to design, build and test production apps.</PageHeader>
      <div className="shell space-y-14">
        {toolGroups.map((group) => (
          <section key={group.title}>
            <Reveal y={16}>
              <h2 className="mb-5 text-xl md:text-2xl">{group.title}</h2>
            </Reveal>
            <ul className="grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-3">
              {group.tools.map((tool, i) => (
                <li key={tool.name}>
                  <Reveal delay={(i % 3) * 0.06} y={20}>
                    <GlowCard className="flex items-center gap-4 p-4">
                      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-raised text-2xl transition-colors duration-300 group-hover:bg-[#4f46e5] group-hover:text-white">
                        <BrandIcon name={tool.name} className="transition-transform duration-300 group-hover:scale-110" />
                      </span>
                      <span>
                        <span className="block font-medium">{tool.name}</span>
                        <span className="block text-sm text-muted">{tool.use}</span>
                      </span>
                    </GlowCard>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
