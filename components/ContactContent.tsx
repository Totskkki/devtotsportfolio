"use client";

import { BackgroundBoxes } from "@/components/ui/background-boxes";
import { Reveal } from "@/components/motion";
import { motion } from "motion/react";
import React, { useState } from "react";

const contactMethods = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-5 h-5 text-indigo-400">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    label: "Email",
    value: "floresjovenrey26@gmail.com",
    href: "mailto:floresjovenrey26@gmail.com",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-blue-400">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
    label: "LinkedIn",
    value: "joven-rey-flores",
    href: "https://www.linkedin.com/in/joven-rey-flores-17219a10a/",
  },
];

export default function ContactContent() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [opened, setOpened] = useState(false);

  // There is no mail backend, so hand the message to the visitor's own email app.
  // To send directly, replace the mailto with a request to a form service.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(`${form.message}\r\n\r\n${form.name}\r\n${form.email}`);
    window.location.href = `mailto:floresjovenrey26@gmail.com?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <div className="min-h-screen bg-background pt-16">
      <BackgroundBoxes containerClassName="min-h-[45vh] flex items-center justify-center">
        <div className="text-center px-6 py-16">
          <span className="section-badge mb-6 inline-flex">Let&apos;s Talk</span>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight gradient-text mt-4">
            Contact Me
          </h1>
          <p className="mt-4 text-zinc-500 text-lg max-w-md mx-auto">
            Have a project in mind or just want to say hi? I&apos;d love to hear from you.
          </p>
        </div>
      </BackgroundBoxes>

      <section className="px-6 md:px-12 pb-24 max-w-5xl mx-auto ">
        {/* Contact method cards */}
        <Reveal className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {contactMethods.map((method) => {
            const Tag = method.href ? "a" : "div";
            return (
              <Tag
                key={method.label}
                href={method.href ?? undefined}
                target={method.href && !method.href.startsWith("mailto:") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex items-center gap-4 p-4 rounded-2xl border border-contrast/6 bg-zinc-900/50 hover:border-indigo-500/30 hover:bg-zinc-900/80 transition-all cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-zinc-800/80 flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
                  {method.icon}
                </div>
                <div>
                  <p className="text-xs text-zinc-500 font-medium">{method.label}</p>
                  <p className="text-sm text-zinc-200 font-semibold group-hover:text-contrast transition-colors">
                    {method.value}
                  </p>
                </div>
              </Tag>
            );
          })}
        </Reveal>

        {/* Contact Form */}
        <Reveal delay={0.1} className="relative z-10 rounded-2xl border border-contrast/6 bg-zinc-900/40 p-6 md:p-8 backdrop-blur-sm">
          <h2 className="text-xl font-bold text-zinc-100 mb-6">Send a Message</h2>

          {opened ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="text-center py-12"
            >
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="text-xl font-bold text-zinc-100">Almost done</h3>
              <p className="text-zinc-500 mt-2">Press send in your email app to finish. If nothing opened, write to floresjovenrey26@gmail.com.</p>
              <button
                onClick={() => setOpened(false)}
                className="mt-6 px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 transition-all"
              >
                Back to message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder=" "
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="peer w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 pt-5 pb-2 text-zinc-100 text-sm outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-transparent"
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-1.5 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider pointer-events-none transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-zinc-600 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-wider peer-focus:text-indigo-400"
                  >
                    Name
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder=" "
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="peer w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 pt-5 pb-2 text-zinc-100 text-sm outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-transparent"
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-1.5 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider pointer-events-none transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-zinc-600 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-wider peer-focus:text-indigo-400"
                  >
                    Email
                  </label>
                </div>
              </div>

              <div className="relative">
                <input
                  id="subject"
                  type="text"
                  required
                  placeholder=" "
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="peer w-full rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 pt-5 pb-2 text-zinc-100 text-sm outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-transparent"
                />
                <label
                  htmlFor="subject"
                  className="absolute left-4 top-1.5 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider pointer-events-none transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-zinc-600 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-wider peer-focus:text-indigo-400"
                >
                  Subject
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  rows={5}
                  required
                  placeholder=" "
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="peer w-full resize-none rounded-xl border border-zinc-800 bg-zinc-900/50 px-4 pt-5 pb-2 text-zinc-100 text-sm outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40 transition-all placeholder-transparent"
                />
                <label
                  htmlFor="message"
                  className="absolute left-4 top-1.5 text-[10px] font-semibold text-zinc-500 uppercase tracking-wider pointer-events-none transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-zinc-600 peer-focus:top-1.5 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:tracking-wider peer-focus:text-indigo-400"
                >
                  Message
                </label>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-500 active:scale-95 transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
              >
                    Send Message
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </div>
  );
}
