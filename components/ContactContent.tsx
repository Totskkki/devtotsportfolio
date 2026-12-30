"use client";

import { BrandIcon, Icon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { BackgroundBoxes } from "@/components/ui/background-boxes";
import { site } from "@/lib/site";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const field =
  "mt-2 block w-full rounded-xl border border-field bg-background px-4 py-3 text-base transition-colors hover:border-accent focus:border-accent focus:outline-1 focus:outline-offset-0 focus:outline-accent";

const methods = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: <Icon name="mail" /> },
  { label: "LinkedIn", value: "joven-rey-flores", href: site.linkedin, icon: <BrandIcon name="LinkedIn" /> },
  { label: "GitHub", value: "Totskkki", href: site.github, icon: <BrandIcon name="GitHub" /> },
];

export default function ContactContent() {
  const [opened, setOpened] = useState(false);

  // There is no mail backend, so hand the message to the visitor's own email app.
  // To send directly, replace the mailto with a request to a form service.
  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(String(data.get("subject")));
    const body = encodeURIComponent(`${data.get("message")}\r\n\r\n${data.get("name")}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  return (
    <>
      <BackgroundBoxes containerClassName="pb-14 pt-28 md:pb-20 md:pt-40">
        <Reveal className="shell text-center" y={20}>
          <h1 className="gradient-text pb-1 text-4xl sm:text-5xl md:text-6xl">Contact me</h1>
          <p className="mx-auto mt-4 max-w-[44ch] text-lg text-muted">
            Have a project in mind or just want to say hi? I&apos;d love to hear from you.
          </p>
        </Reveal>
      </BackgroundBoxes>

      <div className="shell">
        <Reveal delay={0.1} y={36} className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[21.5rem_1fr]">
          <ul className="flex flex-col gap-1 border-b border-line p-4 md:border-b-0 md:border-r md:p-6">
            {methods.map((m) => (
              <li key={m.label}>
                <a
                  href={m.href}
                  target={m.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-raised"
                >
                  <span className="grid size-10 shrink-0 place-items-center text-xl text-accent">{m.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm text-muted">{m.label}</span>
                    <span className="block break-words text-[0.9375rem] font-medium">{m.value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <form onSubmit={handleSubmit} className="space-y-5 p-6 md:p-9">
            <h2 className="text-xl md:text-2xl">Send a message</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium">
                Name
                <input name="name" type="text" required autoComplete="name" className={field} />
              </label>
              <label className="block text-sm font-medium">
                Subject
                <input name="subject" type="text" required className={field} />
              </label>
            </div>
            <label className="block text-sm font-medium">
              Message
              <textarea name="message" rows={6} required className={`${field} resize-y`} />
            </label>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <button type="submit" className="btn btn-primary group">
                Open in email app
                <Icon name="arrowRight" className="transition-transform group-hover:translate-x-0.5" />
              </button>
              <p className="text-sm text-muted">Opens as a draft for you to send.</p>
            </div>
            <div role="status">
              <AnimatePresence>
                {opened && (
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-raised p-4 text-[0.9375rem]"
                  >
                    Press send in your email app to finish. If nothing opened, write to{" "}
                    <span className="break-words font-medium">{site.email}</span>.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </div>
    </>
  );
}
