import Footer from "@/components/Footer";
import Topbar from "@/components/Topbar";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevJoven – Software & Mobile Developer",
  description:
    "Portfolio of Joven Rey Flores (Joven) — Software and Mobile Developer based in the Philippines, specializing in React, Next.js, and React Native.",
  keywords: ["Joven", "Joven Rey Flores", "Software Developer", "Mobile Developer", "React", "Next.js", "React Native", "Philippines"],
  authors: [{ name: "Joven Rey Flores", url: "https://github.com/Totskkki" }],
  creator: "Joven Rey Flores",
  openGraph: {
    title: "Joven – Software & Mobile Developer",
    description: "Portfolio of Joven Rey Flores — building beautiful digital experiences.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark">
      <body
        suppressHydrationWarning
        className={`${geistSans.className} ${geistMono.className} font-sans bg-[#020817] text-zinc-100 antialiased`}
      >
        <Topbar />

        <main className="min-h-screen">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
