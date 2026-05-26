import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: "FAQ — AstraMC" }, { name: "description", content: "Frequently asked questions about AstraMC Lifesteal SMP." }] }),
  component: FaqPage,
});

const defaultFaqs = [
  { id: "1", category: "Getting Started", question: "How do I join AstraMC?", answer: "Connect to astramc.playwithbao.com on Java Edition. For Bedrock Edition, use the same IP with port 59701. We support Minecraft versions 1.19+.", display_order: 1 },
  { id: "2", category: "Getting Started", question: "Is AstraMC free to play?", answer: "Yes! AstraMC is completely free to play. Optional ranks and cosmetics are available in our store but are never required to fully enjoy the server.", display_order: 2 },
  { id: "3", category: "Getting Started", question: "What game mode is AstraMC?", answer: "AstraMC is a Lifesteal SMP — when you kill a player, you gain one of their hearts. When you die, you lose a heart. Players with zero hearts are eliminated. It's high-stakes competitive survival.", display_order: 3 },
  { id: "4", category: "Technical", question: "What versions are supported?", answer: "We officially support Java Edition 1.19 and above, as well as Bedrock Edition via our Geyser proxy. Make sure your client is up to date for the best experience.", display_order: 4 },
  { id: "5", category: "Technical", question: "Why am I lagging on the server?", answer: "Check your internet connection and client-side settings first. For server-side lag, join our Discord and report in #support with your approximate location. We monitor server performance 24/7.", display_order: 5 },
  { id: "6", category: "Economy", question: "How does the economy work?", answer: "AstraMC has a player-driven economy. You earn currency through gameplay, trading with other players, and winning events. The economy is managed to prevent inflation and ensure fairness.", display_order: 6 },
  { id: "7", category: "Economy", question: "What are crates and how do I get keys?", answer: "Crates contain random rewards of varying rarity. You can earn crate keys by voting, participating in events, or purchasing them in our store. Vote daily for free Vote Crate keys!", display_order: 7 },
  { id: "8", category: "Community", question: "How do I become staff?", answer: "Staff applications open periodically. When open, you can apply on our Discord server. We look for mature, helpful, and experienced players who are dedicated to the community.", display_order: 8 },
  { id: "9", category: "Community", question: "How do I apply for Media rank?", answer: "Content creators with an established YouTube or Twitch audience can apply for Media rank. Visit the Media page on this website or apply directly in our Discord server.", display_order: 9 },
  { id: "10", category: "Punishments", question: "How do I appeal a ban?", answer: "Unjust bans can be appealed in the #ban-appeals channel on our Discord. Provide your in-game name, the reason for the ban if known, and why you believe it was incorrect.", display_order: 10 },
  { id: "11", category: "Punishments", question: "What happens if I report a player?", answer: "Reports submitted via the website or Discord are reviewed by staff within 48 hours. Ensure you include evidence such as screenshots or video. You'll receive a status update on your report.", display_order: 11 },
  { id: "12", category: "Technical", question: "Can I use OptiFine or Fabric mods?", answer: "Visual-only mods like OptiFine, shaders, and performance mods (Sodium, Lithium) are allowed. Any mod that provides an unfair gameplay advantage is prohibited. When in doubt, ask in Discord.", display_order: 12 },
];

function FaqPage() {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    supabase.from("faq").select("*").eq("published", true).order("display_order").then(({ data }) => {
      setFaqs(data?.length ? data : defaultFaqs);
      setLoading(false);
    });
  }, []);

  const categories = ["All", ...new Set(faqs.map((f) => f.category).filter(Boolean))];
  const filtered = activeCategory === "All" ? faqs : faqs.filter((f) => f.category === activeCategory);

  return (
    <PageLayout>
      <PageHero badge="Help Center" title="Frequently Asked Questions" subtitle="Everything you need to know about AstraMC. Can't find the answer? Ask in our Discord." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-3xl">
          {/* Category Filter */}
          {!loading && categories.length > 2 && (
            <div className="flex flex-wrap gap-2 mb-8 justify-center">
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-sm transition-all ${activeCategory === cat ? "bg-astral text-primary-foreground shadow-[0_0_20px_-8px_oklch(0.62_0.22_300/0.8)]" : "glass text-muted-foreground hover:text-foreground"}`}>
                  {cat}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => <div key={i} className="glass rounded-2xl p-5 animate-pulse h-14" />)}
            </div>
          ) : (
            <div className="space-y-2">
              {filtered.sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)).map((faq, i) => {
                const isOpen = expanded === faq.id;
                return (
                  <motion.div key={faq.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                    className="glass border-gradient rounded-2xl overflow-hidden">
                    <button className="w-full px-5 py-4 flex items-start gap-3 text-left hover:bg-white/[0.03] transition-colors"
                      onClick={() => setExpanded(isOpen ? null : faq.id)}>
                      <HelpCircle className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                      <span className="flex-1 text-sm text-foreground font-medium">{faq.question}</span>
                      <ChevronDown className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                          <div className="px-5 pb-5 border-t border-white/5 pt-3">
                            <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Discord CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-12 glass-strong border-gradient rounded-2xl p-6 text-center">
            <MessageSquare className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-display text-base text-foreground mb-2">Still have questions?</h3>
            <p className="text-sm text-muted-foreground mb-4">Our support team and community are active 24/7 in Discord.</p>
            <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground hover:scale-[1.03] transition-transform shadow-[0_0_25px_-10px_oklch(0.62_0.22_300/0.8)]">
              Get Help on Discord
            </a>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
