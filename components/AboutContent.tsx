"use client";

import GlowCard from "@/components/GlowCard";
import { BrandIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { CometCard } from "@/components/ui/comet-card";
import { site } from "@/lib/site";
import { motion, stagger } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const techStack = [
  "React", "Next.js", "React Native", "TypeScript", "Laravel", "Node.js", "PostgreSQL",
  "MySQL", "MongoDB", "Firebase", "Expo", "Tailwind CSS", "Docker", "Figma",
];

const sections = [
  {
    title: "What I do",
    content:
      "I specialize in React, Next.js and React Native, building end-to-end products with clean architecture and great user experiences. I focus on practical, user-facing products that people actually use daily.",
  },
  {
    title: "My journey",
    content:
      "I've built systems like a payroll and HR management system, a radio station management portal, and a church event management app. Each project pushed me to grow as an engineer and design thinker.",
  },
  {
    title: "Vision",
    content:
      "Technology should empower communities, not just enterprises. I strive to build tools that are accessible, reliable and genuinely helpful, especially for underserved sectors in Southeast Asia.",
  },
  {
    title: "Beyond code",
    content:
      "When I'm not coding, I'm exploring local culture, watching tech content and leveling up my skills. I believe the best engineers are also curious humans first.",
  },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function AboutContent() {
  return (
    <>
      <BackgroundBeamsWithCollision className="pb-16 pt-28 md:pb-24 md:pt-40">
        <div className="shell grid items-center gap-12 md:grid-cols-[1fr_18rem] md:gap-16">
          <div>
            <motion.h1 {...rise(0)} className="text-5xl leading-[1.05] sm:text-6xl md:text-7xl">
              Joven Rey
              <br />
              <span className="gradient-text">Flores</span>
            </motion.h1>
            <motion.p {...rise(0.1)} className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted">
              I&apos;m a full stack and mobile developer based in the Philippines. I&apos;ve been coding since 2021,
              building web and mobile applications that solve real-world problems, from business management systems to
              community radio portals.
            </motion.p>
            <motion.div {...rise(0.2)} className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">
                Get in touch
              </Link>
              <Link href="/projects" className="btn btn-quiet">
                View my work
              </Link>
            </motion.div>
          </div>

          <motion.div {...rise(0.25)} className="w-full max-w-72">
            <CometCard rotateDepth={10} translateDepth={6}>
              <div className="rounded-2xl border border-line bg-surface p-3">
                <Image
                  src="/images/TOTS.png"
                  alt="Portrait of Joven Rey Flores"
                  width={600}
                  height={600}
                  loading="eager"
                  sizes="288px"
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <div className="flex items-center justify-between px-2 pb-1 pt-3">
                  <p className="font-medium">Open to work</p>
                  <span className="flex text-lg">
                    <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-10 place-items-center text-muted transition-colors hover:text-ink">
                      <BrandIcon name="GitHub" />
                    </a>
                    <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-10 place-items-center text-muted transition-colors hover:text-ink">
                      <BrandIcon name="LinkedIn" />
                    </a>
                  </span>
                </div>
              </div>
            </CometCard>
          </motion.div>
        </div>
      </BackgroundBeamsWithCollision>

      <section className="shell mt-16 grid gap-5 md:mt-24 md:grid-cols-2 md:gap-6">
        {sections.map((section, i) => (
          <Reveal key={section.title} delay={(i % 2) * 0.1}>
            <GlowCard className="h-full p-6 md:p-8">
              <h2 className="text-xl md:text-2xl">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-muted">{section.content}</p>
            </GlowCard>
          </Reveal>
        ))}
      </section>

      <section className="shell mt-20 md:mt-28">
        <Reveal>
          <h2 className="text-2xl md:text-3xl">Tech stack</h2>
        </Reveal>
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delayChildren: stagger(0.03) }}
          className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {techStack.map((name) => (
            <motion.li
              key={name}
              variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
              className="flex items-center gap-3"
            >
              <BrandIcon name={name} className="size-6 text-accent" />
              {name}
            </motion.li>
          ))}
        </motion.ul>
      </section>
    </>
  );
}
