"use client";

import type { Experience } from "@/lib/projectData";
import { motion, stagger } from "motion/react";

const ease = [0.22, 1, 0.36, 1] as const;

/** Horizontal career line that draws itself in, oldest role first. */
export default function CareerPath({ items }: { items: Experience[] }) {
  return (
    <motion.ol
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delayChildren: stagger(0.12) }}
      className="grid gap-y-10 md:grid-cols-3"
    >
      {items.map((exp) => (
        <motion.li key={exp.id} className="relative pl-8 md:pl-0 md:pr-8 md:pt-9">
          <motion.span
            aria-hidden
            className="absolute bottom-[-2.5rem] left-[7px] top-2 w-0.5 origin-top bg-line md:hidden"
            variants={{ hidden: { scaleY: 0 }, show: { scaleY: 1, transition: { duration: 0.6, ease } } }}
          />
          <motion.span
            aria-hidden
            className="absolute inset-x-0 top-[7px] hidden h-0.5 origin-left bg-gradient-to-r from-(--g1) to-(--g2) opacity-60 md:block"
            variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.6, ease } } }}
          />
          <motion.span
            aria-hidden
            className="absolute left-0 top-1.5 size-4 rounded-full border-[3px] border-(--g1) bg-background md:top-0"
            variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { type: "spring", stiffness: 320, damping: 16 } } }}
          />
          <motion.div variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } }}>
            <p className="text-sm text-muted">
              {exp.startDate} – {exp.endDate}
            </p>
            <h3 className="mt-1.5 text-lg">{exp.company}</h3>
            <p className="text-muted">{exp.role}</p>
          </motion.div>
        </motion.li>
      ))}
    </motion.ol>
  );
}
