import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About NESTPATH | Dubai Mortgage Brokers",
  description:
    "Learn about NESTPATH Mortgage Brokers in Dubai—our mission, vision, Founder & CEO Adnan Khan, and our transparent approach to UAE property financing.",
};

export default function AboutPage() {
  return <AboutContent />;
}

