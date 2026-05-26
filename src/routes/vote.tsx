import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ExternalLink, Star, Gift, Zap, Clock } from "lucide-react";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/vote")({
  head: () => ({ meta: [{ title: "Vote — AstraMC" }, { name: "description", content: "Vote for AstraMC daily and earn exclusive crate keys and rewards." }] }),
  component: VotePage,
});

const voteLinks = [
  {
    name: "Minecraft Servers",
    url: "https://minecraftservers.org/vote/687859",
    desc: "Vote on Minecraft Servers to earn a Vote Crate key.",
    reward: "Vote Crate Key",
    cooldown: "24 hours",
    color: "from-[oklch(0.5_0.22_300/0.3)] to-[oklch(0.45_0.2_280/0.2)]",
  },
  {
    name: "Minecraft Buzz",
    url: "https://minecraft.buzz/vote/21169",
    desc: "Vote on Minecraft Buzz for a bonus Vote Crate key.",
    reward: "Vote Crate Key",
    cooldown: "24 hours",
    color: "from-[oklch(0.55_0.24_22/0.3)] to-[oklch(0.5_0.22_300/0.2)]",
  },
];

const rewards = [
  { icon: Gift, title: "Vote Crate Key", desc: "Each vote earns a Vote Crate key with exclusive loot.", tier: "Every Vote" },
  { icon: Star, title: "Bonus Rewards", desc: "Earn bonus items when you vote on both sites in a day.", tier: "Daily Double" },
  { icon: Zap, title: "Vote Party", desc: "When the server hits a vote milestone, everyone gets rewarded.", tier: "Community" },
  { icon: Clock, title: "Streak Bonus", desc: "Vote every day to build a streak and unlock extra perks.", tier: "Streak" },
];

function VotePage() {
  return (
    <PageLayout>
      <PageHero badge="Daily Voting" title="Vote & Get Rewarded" subtitle="Support AstraMC by voting daily on server lists. Every vote earns you exclusive crate keys and helps grow the community." />

      {/* Vote Links */}
      <section className="py-8 px-6">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-xl text-foreground mb-6 text-center">Vote Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {voteLinks.map((link, i) => (
              <motion.a key={link.name} href={link.url} target="_blank" rel="noreferrer"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                className="group glass-strong border-gradient rounded-2xl p-6 hover:bg-white/[0.04] transition-all hover:scale-[1.02] block">
                <div className={`mb-4 h-12 w-12 rounded-xl bg-gradient-to-br ${link.color} flex items-center justify-center ring-1 ring-white/10`}>
                  <ExternalLink className="h-5 w-5 text-foreground/80" />
                </div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-display text-lg text-foreground group-hover:text-gradient transition-all">{link.name}</h3>
                  <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{link.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-full bg-astral/10 px-3 py-1 text-xs text-foreground/80 ring-1 ring-white/10">
                    <Gift className="h-3 w-3" /> {link.reward}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {link.cooldown}
                  </div>
                </div>
                <div className="mt-4 w-full rounded-xl bg-astral py-2.5 text-center text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.7)] group-hover:shadow-[0_0_40px_-8px_oklch(0.62_0.22_300/0.9)] transition-shadow">
                  Vote Now →
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Rewards */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl md:text-3xl text-gradient">Vote Rewards</h2>
            <p className="mt-3 text-muted-foreground">Every vote is instantly rewarded in-game.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map(({ icon: Icon, title, desc, tier }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="glass border-gradient rounded-2xl p-5 flex gap-4">
                <div className="shrink-0 h-10 w-10 rounded-xl bg-astral/10 flex items-center justify-center ring-1 ring-white/10">
                  <Icon className="h-5 w-5 text-foreground/70" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-display text-sm text-foreground">{title}</h3>
                    <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-muted-foreground ring-1 ring-white/5">{tier}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vote Crate Info */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass-strong border-gradient rounded-3xl p-8 text-center">
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Vote Crate</div>
            <h2 className="font-display text-2xl text-foreground mb-3">What's Inside?</h2>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              The Vote Crate contains a curated selection of in-game items, currency, and rare surprises. Every key is earned — never bought.
            </p>
            <div className="grid grid-cols-2 gap-3 text-sm mb-6">
              {["In-game Currency", "Rare Materials", "Enchanted Items", "XP Bottles", "Special Titles", "Bonus Keys"].map((item) => (
                <div key={item} className="rounded-xl bg-white/[0.03] px-4 py-3 text-foreground/80 ring-1 ring-white/5 text-left flex items-center gap-2">
                  <Star className="h-3.5 w-3.5 text-yellow-400/70 shrink-0" /> {item}
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">Crate contents are updated seasonally. Check in-game for the latest loot table.</p>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
