import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Zap, Crown, Flame, Sparkles, Diamond } from "lucide-react";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/crates")({
  head: () => ({ meta: [{ title: "Crates — AstraMC" }, { name: "description", content: "Explore all AstraMC crate tiers from Vote to Insane." }] }),
  component: CratesPage,
});

const crates = [
  {
    name: "Vote Crate",
    rarity: "common",
    icon: Star,
    color: "from-[oklch(0.6_0.15_220/0.4)] to-[oklch(0.55_0.12_210/0.3)]",
    glow: "oklch(0.6_0.15_220/0.5)",
    ringColor: "ring-[oklch(0.6_0.15_220/0.4)]",
    badgeColor: "bg-[oklch(0.6_0.15_220/0.15)] text-[oklch(0.8_0.15_220)] ring-[oklch(0.6_0.15_220/0.3)]",
    description: "Earned by voting daily on server listing sites. Free for all players — the gateway to AstraMC's reward system.",
    items: ["In-game Currency", "Common Materials", "XP Bottles", "Food & Supplies", "Minor Enchantments"],
    howToGet: "Vote on Minecraft Servers or Minecraft Buzz daily.",
    order: 1,
  },
  {
    name: "Party Crate",
    rarity: "uncommon",
    icon: Sparkles,
    color: "from-[oklch(0.65_0.18_140/0.4)] to-[oklch(0.6_0.16_130/0.3)]",
    glow: "oklch(0.65_0.18_140/0.5)",
    ringColor: "ring-[oklch(0.65_0.18_140/0.4)]",
    badgeColor: "bg-[oklch(0.65_0.18_140/0.15)] text-[oklch(0.8_0.18_140)] ring-[oklch(0.65_0.18_140/0.3)]",
    description: "Rewarded during server events and vote parties. Celebrating the community hitting vote milestones together.",
    items: ["Enhanced Currency", "Quality Gear", "Uncommon Enchantments", "Event Exclusive Items", "Bonus Vote Keys"],
    howToGet: "Participate in vote parties and special events.",
    order: 2,
  },
  {
    name: "Hero Crate",
    rarity: "rare",
    icon: Crown,
    color: "from-[oklch(0.62_0.22_260/0.5)] to-[oklch(0.58_0.2_250/0.35)]",
    glow: "oklch(0.62_0.22_260/0.6)",
    ringColor: "ring-[oklch(0.62_0.22_260/0.5)]",
    badgeColor: "bg-[oklch(0.62_0.22_260/0.2)] text-[oklch(0.8_0.22_260)] ring-[oklch(0.62_0.22_260/0.4)]",
    description: "A step above the rest. Hero Crates contain premium loot and rare cosmetics unavailable anywhere else.",
    items: ["Premium Currency", "Rare Gear Sets", "Powerful Enchantments", "Exclusive Cosmetics", "Hero Title"],
    howToGet: "Available through events and limited promotions.",
    order: 3,
  },
  {
    name: "Elite Crate",
    rarity: "epic",
    icon: Zap,
    color: "from-[oklch(0.62_0.22_300/0.5)] to-[oklch(0.58_0.2_290/0.35)]",
    glow: "oklch(0.62_0.22_300/0.65)",
    ringColor: "ring-[oklch(0.62_0.22_300/0.5)]",
    badgeColor: "bg-[oklch(0.62_0.22_300/0.2)] text-[oklch(0.8_0.22_300)] ring-[oklch(0.62_0.22_300/0.4)]",
    description: "Elite tier loot for those who've proven themselves. Contains powerful gear and exclusive purple-tier cosmetics.",
    items: ["Large Currency Rewards", "Elite Armor Sets", "God Enchantments", "Purple Cosmetics", "Elite Title & Effects"],
    howToGet: "Earned through top leaderboard performance and special milestones.",
    order: 4,
  },
  {
    name: "Legendary Crate",
    rarity: "legendary",
    icon: Flame,
    color: "from-[oklch(0.65_0.24_50/0.5)] to-[oklch(0.6_0.24_35/0.4)]",
    glow: "oklch(0.65_0.24_50/0.7)",
    ringColor: "ring-[oklch(0.65_0.24_50/0.5)]",
    badgeColor: "bg-[oklch(0.65_0.24_50/0.2)] text-[oklch(0.85_0.24_50)] ring-[oklch(0.65_0.24_50/0.4)]",
    description: "Legendary status. Only the most dedicated players encounter this crate. Rewards that reshape your endgame.",
    items: ["Massive Currency", "Legendary Weapon Skins", "Max-Level Enchants", "Legendary Pet", "Season Pass Rewards", "Legendary Aura Effects"],
    howToGet: "Extremely rare drop from seasonal events and top achievements.",
    order: 5,
  },
  {
    name: "Insane Crate",
    rarity: "insane",
    icon: Diamond,
    color: "from-[oklch(0.58_0.24_22/0.6)] to-[oklch(0.62_0.22_300/0.5)]",
    glow: "oklch(0.58_0.24_22/0.8)",
    ringColor: "ring-[oklch(0.58_0.24_22/0.6)]",
    badgeColor: "bg-gradient-to-r from-[oklch(0.58_0.24_22/0.3)] to-[oklch(0.62_0.22_300/0.3)] text-foreground ring-white/20",
    description: "The pinnacle of AstraMC's reward system. The rarest crate in existence. Opening one is an event in itself — rewards that define server legends.",
    items: ["Life-changing Currency Amounts", "God-Tier Custom Weapons", "Exclusive Insane-Only Cosmetics", "Permanent Server Rank Upgrade", "Custom Death Effects", "Insane Aura & Wings", "Hall of Fame Inclusion"],
    howToGet: "The rarest achievement reward. Appears only once per season for the highest-performing player.",
    order: 6,
    featured: true,
  },
];

function CrateBadge({ rarity, className = "" }: { rarity: string; className?: string }) {
  const labels: Record<string, string> = { common: "Common", uncommon: "Uncommon", rare: "Rare", epic: "Epic", legendary: "Legendary", insane: "⚡ INSANE" };
  return <span className={className}>{labels[rarity] ?? rarity}</span>;
}

function CratesPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const selectedCrate = crates.find((c) => c.name === selected);

  return (
    <PageLayout>
      <PageHero badge="Loot System" title="Crates & Rewards" subtitle="Six tiers of loot. From daily vote rewards to the server's rarest prize — every key is an adventure." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-6xl">
          {/* Featured: Insane Crate */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="relative glass-strong border-gradient rounded-3xl p-8 mb-10 overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[oklch(0.58_0.24_22/0.12)] to-[oklch(0.62_0.22_300/0.1)]" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[oklch(0.58_0.24_22/0.15)] blur-[80px]" />
            <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="shrink-0">
                <div className="h-24 w-24 md:h-32 md:w-32 rounded-2xl bg-gradient-to-br from-[oklch(0.58_0.24_22/0.6)] to-[oklch(0.62_0.22_300/0.5)] flex items-center justify-center ring-2 ring-white/15 shadow-[0_0_60px_-10px_oklch(0.58_0.24_22/0.8)] animate-pulse-glow">
                  <Diamond className="h-12 w-12 md:h-16 md:w-16 text-foreground" />
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.58_0.24_22/0.3)] to-[oklch(0.62_0.22_300/0.3)] px-4 py-1.5 text-xs font-medium text-foreground ring-1 ring-white/20 mb-3">
                  ⚡ RAREST CRATE ON THE SERVER
                </div>
                <h2 className="font-display text-3xl md:text-4xl text-gradient mb-3">Insane Crate</h2>
                <p className="text-muted-foreground leading-relaxed mb-5 max-w-lg">
                  The pinnacle of AstraMC's reward system. Opening an Insane Crate is a server-wide event. Rewards that define legends — only one key is awarded per season to the highest-performing player.
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {["God-Tier Weapons", "Permanent Rank Upgrade", "Custom Aura & Wings", "Hall of Fame", "Insane-Only Cosmetics"].map((item) => (
                    <span key={item} className="rounded-lg bg-white/[0.05] px-3 py-1.5 text-xs text-foreground/80 ring-1 ring-white/10">{item}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* All Crates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {crates.sort((a, b) => a.order - b.order).map((crate, i) => {
              const Icon = crate.icon;
              return (
                <motion.button key={crate.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  onClick={() => setSelected(selected === crate.name ? null : crate.name)}
                  className={`glass border-gradient rounded-2xl p-6 text-left hover:bg-white/[0.04] transition-all hover:scale-[1.02] ${selected === crate.name ? "ring-2 ring-white/20" : ""} ${crate.featured ? "ring-1 ring-white/15" : ""}`}>
                  <div className={`mb-4 h-14 w-14 rounded-xl bg-gradient-to-br ${crate.color} flex items-center justify-center ring-1 ${crate.ringColor}`}
                    style={{ boxShadow: `0 0 30px -8px ${crate.glow}` }}>
                    <Icon className="h-7 w-7 text-foreground" />
                  </div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display text-lg text-foreground">{crate.name}</h3>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ring-1 ${crate.badgeColor}`}>
                      <CrateBadge rarity={crate.rarity} />
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{crate.description}</p>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">How to Get</div>
                  <p className="text-xs text-foreground/70">{crate.howToGet}</p>

                  {selected === crate.name && (
                    <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-5 border-t border-white/5 pt-4">
                      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">Possible Rewards</div>
                      <ul className="space-y-1.5">
                        {crate.items.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-xs text-foreground/80">
                            <span className="h-1 w-1 rounded-full bg-muted-foreground shrink-0" /> {item}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8">Click any crate to view its possible rewards. Crate contents may change seasonally.</p>
        </div>
      </section>
    </PageLayout>
  );
}
