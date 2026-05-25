import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { StatsSection } from "@/components/StatsSection";
import { ShowcaseSection } from "@/components/ShowcaseSection";
import { AdvancedFeatures } from "@/components/AdvancedFeatures";
import { Features } from "@/components/Features";
import { PanoramaBand } from "@/components/PanoramaBand";
import { LeaderboardSection } from "@/components/LeaderboardSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { ForumSection } from "@/components/ForumSection";
import { StaffRanksSection } from "@/components/StaffRanksSection";
import { PrivateSMPSection } from "@/components/PrivateSMPSection";
import { RanksSection } from "@/components/RanksSection";
import { ReportSection } from "@/components/ReportSection";
import { VoteSection } from "@/components/VoteSection";
import { ConnectSection } from "@/components/ConnectSection";
import { DiscordSection } from "@/components/DiscordSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AstraMC — Rule. Survive. Conquer. | Lifesteal SMP" },
      {
        name: "description",
        content:
          "AstraMC is a cinematic Lifesteal SMP for Java & Bedrock. Join now: astramc.playwithbao.com. Crates, economy, teams, events, content SMP and more.",
      },
      { property: "og:title", content: "AstraMC — Lifesteal SMP" },
      {
        property: "og:description",
        content: "Rule. Survive. Conquer. A premium Minecraft Lifesteal SMP.",
      },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <StatsSection />
        <ShowcaseSection />
        <AdvancedFeatures />
        <Features />
        <PanoramaBand />
        <LeaderboardSection />
        <ReviewsSection />
        <ForumSection />
        <StaffRanksSection />
        <PrivateSMPSection />
        <RanksSection />
        <VoteSection />
        <ReportSection />
        <ConnectSection />
        <DiscordSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
}
