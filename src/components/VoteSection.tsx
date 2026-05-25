import { motion } from "framer-motion";
import { ExternalLink, Vote, Gift, Calendar, Trophy } from "lucide-react";

const sites = [
  { name: "MinecraftServers.org", url: "https://minecraftservers.org/vote/687859", tag: "Top List" },
  { name: "Minecraft.buzz", url: "https://minecraft.buzz/vote/21169", tag: "Daily Vote" },
];

const rewards = [
  { icon: Gift, title: "Vote Crate Key", desc: "Premium loot on every successful vote." },
  { icon: Calendar, title: "Streak Bonuses", desc: "Vote 7 days in a row for rare cosmetics." },
  { icon: Trophy, title: "Monthly Top Voter", desc: "Top 3 voters earn exclusive ranks & rewards." },
];

export function VoteSection() {
  return (
    <section id="vote" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-[oklch(0.55_0.24_22/0.18)] blur-[120px]" />
        <div className="absolute left-10 bottom-10 h-80 w-80 rounded-full bg-[oklch(0.5_0.22_300/0.18)] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Support The Server
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">Vote &amp; Earn Rewards</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Cast your vote daily to receive in-game crates, currency and exclusive cosmetics.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {sites.map((s, i) => (
            <motion.a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1 }}
              className="group glass-strong border-gradient relative overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-20px_oklch(0.55_0.24_22/0.55)]"
            >
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-to-br from-[oklch(0.62_0.22_300/0.3)] to-[oklch(0.55_0.24_22/0.25)] blur-3xl" />
              <div className="relative flex items-start justify-between">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{s.tag}</div>
                  <div className="mt-2 font-display text-2xl text-foreground">{s.name}</div>
                  <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_0_40px_-10px_oklch(0.62_0.22_300/0.9)] transition-transform group-hover:scale-105">
                    <Vote className="h-4 w-4" />
                    Vote Now
                  </div>
                </div>
                <ExternalLink className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-foreground" />
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {rewards.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass border-gradient rounded-2xl p-6"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] ring-1 ring-white/10">
                  <Icon className="h-5 w-5 text-foreground" />
                </div>
                <div className="font-display text-base text-foreground">{r.title}</div>
                <div className="mt-1 text-sm text-muted-foreground">{r.desc}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
