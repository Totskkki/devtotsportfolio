"use client";

import { FloatingNav } from "@/components/ui/floating-nav";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ThemeToggle from "@/components/ThemeToggle";

// Nav icons
const HomeIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12L12 4l9 8v8a1 1 0 0 1-1 1h-5v-4H9v4H4a1 1 0 0 1-1-1z" />
  </svg>
);
const FolderIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h7l2 2h9v11H3z" />
  </svg>
);
const BriefcaseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <rect x="2" y="8" width="20" height="14" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);
const WrenchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
  </svg>
);
const UserIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <circle cx="12" cy="8" r="4" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 20a8 8 0 0 1 16 0" />
  </svg>
);
const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);
const MenuIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 6L6 18M6 6l12 12" />
  </svg>
);

const navItems = [
  { label: "Home", href: "/", icon: <HomeIcon /> },
  { label: "Projects", href: "/projects", icon: <FolderIcon /> },
  { label: "Experience", href: "/experience", icon: <BriefcaseIcon /> },
  { label: "Tools", href: "/tools", icon: <WrenchIcon /> },
  { label: "About", href: "/about", icon: <UserIcon /> },
  { label: "Contact", href: "/contact", icon: <MailIcon /> },
];

export default function Topbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Floating Nav */}
      <div className="hidden sm:block">
        <FloatingNav navItems={navItems} />
      </div>

      {/* Mobile theme switch */}
      <ThemeToggle className="sm:hidden absolute right-4 top-4 z-50 size-11 glass-strong" />

      {/* Mobile Bottom Tab Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 px-3 pb-4">
        <nav className="glass-strong rounded-2xl shadow-2xl shadow-black/50 light:shadow-indigo-950/15 grid grid-cols-6 items-center px-1.5 py-1.5">
          {navItems.slice(0, 5).map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl transition-all duration-200 ${isActive
                  ? "text-zinc-200 bg-zinc-700/60"
                  : "text-zinc-500 hover:text-zinc-300"
                  }`}
              >
                <span className="w-5 h-5 flex items-center justify-center">{item.icon}</span>
                <span className="text-[9px] font-medium leading-none">{item.label}</span>
              </Link>
            );
          })}
          {/* More button for Contact & all pages */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className={`flex flex-col items-center justify-center gap-1 py-1.5 px-1 rounded-xl transition-all duration-200 ${mobileOpen || pathname === "/contact"
              ? "text-zinc-200 bg-zinc-700/60"
              : "text-zinc-500 hover:text-zinc-300"
              }`}
          >
            <span className="w-5 h-5 flex items-center justify-center">
              <MenuIcon />
            </span>
            <span className="text-[9px] font-medium leading-none">More</span>
          </button>
        </nav>
      </div>

      {/* Mobile Overlay Menu */}
      <AnimatePresence>
      {mobileOpen && (
        <div key="menu" className="sm:hidden fixed inset-0 z-200 flex items-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="relative w-full glass-strong rounded-t-3xl p-6 pb-10"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="text-lg font-bold text-zinc-100">Navigation</span>
              <button
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-xl bg-zinc-800 text-zinc-400"
              >
                <XIcon />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isActive
                      ? "bg-zinc-700 text-zinc-100"
                      : "bg-zinc-800/60 text-zinc-300 hover:bg-zinc-700/60"
                      }`}
                  >
                    <span>{item.icon}</span>
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
      </AnimatePresence>
    </>
  );
}