import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { VoteSection } from "@/components/VoteSection";
import { ConnectSection } from "@/components/ConnectSection";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AstraMC — Rule. Survive. Conquer. | Lifesteal SMP" },
      {
        name: "description",
        content:
          "AstraMC is a cinematic Lifesteal SMP for Java & Bedrock. Join now: astramc.playwithbao.com. Crates, economy, teams, events and more.",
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
        <Features />
        <VoteSection />
        <ConnectSection />
      </main>
      <Footer />
    </div>
  );
}
