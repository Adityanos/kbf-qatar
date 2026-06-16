import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeatureCards } from "@/components/home/FeatureCards";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { MembershipCTA } from "@/components/home/MembershipCTA";
import { SponsorCTA } from "@/components/home/SponsorCTA";
import { ContactPreview } from "@/components/home/ContactPreview";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  title: "Kerala Business Forum Qatar | KBF Qatar",
  description:
    "KBF Qatar — a professional forum connecting Kerala entrepreneurs and business leaders in Qatar through networking, training, and community programs.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <FeatureCards />
      <ProgramsSection />
      <MembershipCTA />
      <SponsorCTA />
      <ContactPreview />
      <NewsletterSection />
    </>
  );
}
