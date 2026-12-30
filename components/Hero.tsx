"use client";

import { BrandIcon, Icon } from "@/components/icons";
import { Spotlight } from "@/components/ui/spotlight";
import { Typewriter } from "@/components/ui/typewriter";
import { site } from "@/lib/site";
import { motion, stagger } from "motion/react";
import Image from "next/image";
import Link from "next/link";

const words = ["Software Developer", "Mobile App Developer", "UI/UX Enthusiast"];
const stack = ["React", "Next.js", "React Native", "TypeScript", "Laravel", "PostgreSQL"];

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="absolute inset-0 -z-[1]">
        <div className="grid-backdrop absolute inset-0" />
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="rgba(99,102,241,0.6)" />
      </div>

      <motion.div
        className="shell relative grid items-center gap-14 pb-16 pt-28 md:min-h-[min(46rem,88svh)] md:grid-cols-[1.35fr_1fr] md:pt-32"
        initial="hidden"
        animate="show"
        transition={{ delayChildren: stagger(0.09) }}
      >
        <div>
          <motion.h1 variants={item} className="text-[clamp(3rem,7vw,5.5rem)] leading-none">
            Hi, I&apos;m <span className="gradient-text">Joven</span>
          </motion.h1>
          <motion.p variants={item} className="mt-4 font-mono text-lg text-muted sm:text-2xl">
            <span className="sr-only">{words.join(", ")}</span>
            <span aria-hidden>
              I&apos;m a <Typewriter words={words} className="font-semibold text-accent" />
            </span>
          </motion.p>
          <motion.p variants={item} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted">
            Based in the Philippines, I build fast, scalable web and mobile applications that solve
            real-world problems, with clean code and careful UX.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-primary group">
              View projects
              <Icon name="arrowRight" className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link href="/contact" className="btn btn-quiet">
              Contact me
            </Link>
            <span className="flex text-xl">
              <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="grid size-11 place-items-center text-muted transition-colors hover:text-ink">
                <BrandIcon name="GitHub" />
              </a>
              <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center text-muted transition-colors hover:text-ink">
                <BrandIcon name="LinkedIn" />
              </a>
            </span>
          </motion.div>
        </div>

        <motion.div variants={item} className="mx-auto w-64 sm:w-72 md:w-full md:max-w-80">
          <motion.div
            className="relative aspect-square"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div aria-hidden className="absolute -inset-10 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)]" />
            <div className="relative size-full rounded-full bg-gradient-to-br from-(--g1) via-(--g2) to-(--g3) p-[3px]">
              <Image
                src="/images/TOTS.png"
                alt="Portrait of Joven Rey Flores"
                width={600}
                height={600}
                preload
                sizes="320px"
                className="size-full rounded-full border-4 border-background object-cover"
              />
            </div>
          </motion.div>
        </motion.div>

        <motion.ul
          variants={item}
          aria-label="Main technologies"
          className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-7 md:col-span-2 md:justify-between"
        >
          {stack.map((name) => (
            <li key={name} className="flex items-center gap-2.5 text-muted">
              <BrandIcon name={name} className="size-5" />
              {name}
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
