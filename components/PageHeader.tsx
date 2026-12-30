import { LampContainer } from "@/components/ui/lamp";

export default function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="relative pb-14 pt-28 md:pb-20 md:pt-40">
      <div aria-hidden className="grid-backdrop absolute inset-x-0 top-0 h-96" />
      <div className="shell relative">
        <LampContainer>
          <h1 className="gradient-text pb-1 text-4xl sm:text-5xl md:text-6xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-[48ch] text-lg text-muted">{children}</p>
        </LampContainer>
      </div>
    </div>
  );
}
