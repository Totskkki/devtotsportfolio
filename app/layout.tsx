import Footer from "@/components/Footer";
import Topbar from "@/components/Topbar";
import { SparklesCore } from "@/components/ui/sparkles";
import { MotionProvider } from "@/components/motion";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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

// Runs before first paint so a saved light theme never flashes dark.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased"
      >
        <MotionProvider>
          <SparklesCore className="pointer-events-none fixed inset-0 -z-10" />
          <Topbar />

          <main className="min-h-screen">
            {children}
          </main>

          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
