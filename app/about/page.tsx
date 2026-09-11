
import AboutContent from "@/components/AboutContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About – DevJoven",
  description: "About Joven Rey Flores — Software and Mobile Developer.",
};

export default function AboutPage() {
  return <AboutContent />;
}