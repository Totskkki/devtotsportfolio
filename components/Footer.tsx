import { BrandIcon, Icon } from "@/components/icons";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { site } from "@/lib/site";

const link = "inline-flex items-center gap-2 py-2 text-muted transition-colors hover:text-ink";

export default function Footer() {
  return (
    <footer className="mt-28 overflow-hidden border-t border-line pb-24 sm:pb-0 md:mt-36">
      <div className="shell flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted">© {new Date().getFullYear()} Joven Rey Flores</p>
        <div className="flex flex-wrap gap-x-7">
          <a href={`mailto:${site.email}`} className={link}>
            <Icon name="mail" /> Email
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className={link}>
            <BrandIcon name="GitHub" /> GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className={link}>
            <BrandIcon name="LinkedIn" /> LinkedIn
          </a>
        </div>
      </div>
      <div aria-hidden className="shell -mb-[2%]">
        <TextHoverEffect text="DEVJOVEN" />
      </div>
    </footer>
  );
}
