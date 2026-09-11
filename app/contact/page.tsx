import ContactContent from "@/components/ContactContent";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact – DevJoven",
  description: "Contact Joven Rey Flores — Software and Mobile Developer.",
};

export default function ContactPage() {
  return <ContactContent />;
}