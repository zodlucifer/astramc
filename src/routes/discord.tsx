import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MessageSquare, Users, Shield, Star, ChevronRight, Mic, Bell, Hash } from "lucide-react";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/discord")({
  head: () => ({ meta: [{ title: "Discord — AstraMC" }, { name: "description", content: "Join the AstraMC Discord community." }] }),
  component: DiscordPage,
});

const channels = [
  { icon: Hash, name: "#announcements", desc: "Server updates, patch notes, and news." },
  { icon: Hash, name: "#general", desc: "The main community hub." },
  { icon: Hash, name: "#report-a-player", desc: "Report rule-breakers in-game." },
  { icon: Hash, name: "#media", desc: "Share your content and screenshots." },
  { icon: Mic, name: "Voice Channels", desc: "Live voice for squads and events." },
  { icon: Bell, name: "#events", desc: "Be notified of server events." },
];

const benefits = [
  { icon: Shield, title: "Staff Communication", desc: "Direct access to the support team and moderators." },
  { icon: Star, title: "Exclusive Roles", desc: "Earn Discord roles that unlock in-game perks." },
  { icon: Users, title: "Creator Community", desc: "Connect with AstraMC content creators and apply for Media rank." },
  { icon: Bell, title: "Event Alerts", desc: "Get pinged for in-game events, vote parties, and giveaways." },
];

function DiscordPage() {
  return (
    <PageLayout>
      <PageHero badge="Community" title="Join Our Discord" subtitle="The AstraMC Discord is the heart of the community — announcements, support, events, and thousands of active players." />

      {/* Main CTA */}
      <section className="py-8 px-6">
        <div className="mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="glass-strong border-gradient rounded-3xl p-8 text-center relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[oklch(0.5_0.22_300/0.08)] to-[oklch(0.45_0.2_270/0.06)]" />
            <div className="relative">
              <div className="mb-6 flex justify-center">
                <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-[oklch(0.5_0.22_280/0.5)] to-[oklch(0.55_0.24_300/0.3)] flex items-center justify-center ring-1 ring-white/10">
                  <MessageSquare className="h-10 w-10 text-foreground" />
                </div>
              </div>
              <h2 className="font-display text-2xl text-foreground mb-3">AstraMC Official Discord</h2>
              <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto leading-relaxed">
                Join our community of players, creators, and staff. Get support, stay updated, and connect with thousands of Minecraft enthusiasts.
              </p>
              <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-2xl bg-[oklch(0.5_0.22_280)] px-8 py-4 text-base font-medium text-white shadow-[0_0_60px_-15px_oklch(0.5_0.22_280/0.8)] hover:scale-[1.03] hover:shadow-[0_0_80px_-10px_oklch(0.5_0.22_280/0.9)] transition-all">
                <MessageSquare className="h-5 w-5" />
                discord.gg/Z95yKT7AXD
                <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-2xl text-gradient text-center mb-10">Why Join?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="glass border-gradient rounded-2xl p-5 flex gap-4 hover:bg-white/[0.04] transition-colors">
                <div className="shrink-0 h-10 w-10 rounded-xl bg-[oklch(0.5_0.22_280/0.15)] flex items-center justify-center ring-1 ring-white/10">
                  <Icon className="h-5 w-5 text-foreground/70" />
                </div>
                <div>
                  <h3 className="font-display text-sm text-foreground mb-1">{title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Channels */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-2xl text-gradient text-center mb-10">Key Channels</h2>
          <div className="space-y-2">
            {channels.map(({ icon: Icon, name, desc }, i) => (
              <motion.div key={name} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                className="glass rounded-xl px-5 py-3.5 flex items-center gap-4 hover:bg-white/[0.04] transition-colors">
                <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="font-mono text-sm text-foreground w-44 shrink-0">{name}</span>
                <span className="text-xs text-muted-foreground">{desc}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Creator Section */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass-strong border-gradient rounded-3xl p-8 text-center">
            <Star className="h-10 w-10 text-yellow-400/70 mx-auto mb-4" />
            <h2 className="font-display text-xl text-foreground mb-3">Creator Community</h2>
            <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto leading-relaxed">
              Are you a content creator? Our Discord has a dedicated creator section. Apply for Media rank and get exclusive access to AstraMC's Content SMP.
            </p>
            <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-astral px-6 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.03] transition-transform shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.8)]">
              Join & Apply in Discord
            </a>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
