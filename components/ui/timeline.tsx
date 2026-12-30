"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/** Vertical line that fills with the brand gradient as you scroll past each entry. */
export function Timeline({ items }: { items: { id: string; content: React.ReactNode }[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 26, restDelta: 0.001 });

  return (
    <ol ref={ref} className="relative space-y-6 md:space-y-8">
      <div aria-hidden className="absolute bottom-0 left-[7px] top-8 w-0.5 rounded-full bg-raised">
        <motion.div
          className="size-full origin-top rounded-full bg-gradient-to-b from-(--g1) via-(--g2) to-(--g3)"
          style={{ scaleY: fill }}
        />
      </div>
      {items.map((item) => (
        <li key={item.id} className="relative pl-9 md:pl-14">
          <motion.span
            aria-hidden
            className="absolute left-0 top-8 size-4 rounded-full border-[3px] border-(--g1) bg-background"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ type: "spring", stiffness: 300, damping: 16 }}
          />
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {item.content}
          </motion.div>
        </li>
      ))}
    </ol>
  );
}
