import { motion } from "framer-motion";
import {
  Heart, Coins, PackageOpen, Users, Hammer, Sparkles,
  Trophy, Vote, MoonStar, Bot,
} from "lucide-react";

const features = [
  { icon: Heart, title: "Lifesteal", desc: "Slay enemies, steal hearts, climb the food chain." },
  { icon: Coins, title: "Economy", desc: "Player-driven markets with real depth and stakes." },
  { icon: PackageOpen, title: "Crates", desc: "Premium loot tiers with cinematic reveals." },
  { icon: Users, title: "Teams", desc: "Form alliances, raid bases, conquer territory." },
  { icon: Hammer, title: "Jobs", desc: "Earn through your craft — mining, farming, combat." },
  { icon: Sparkles, title: "Events", desc: "Live tournaments, drop parties and boss raids." },
  { icon: Trophy, title: "Leaderboards", desc: "Compete for global rank across every stat." },
  { icon: Vote, title: "Voting Rewards", desc: "Daily perks for supporting AstraMC." },
  { icon: MoonStar, title: "AFK Rewards", desc: "Earn passive rewards while you rest." },
  { icon: Bot, title: "Smart Spawners", desc: "Upgradeable, stackable, fully customizable." },
];

export function Features() {
  return (
    <section id="info" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-[oklch(0.5_0.22_300/0.18)] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground"
          >
            What Awaits
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold sm:text-5xl"
          >
            <span className="text-gradient">A universe of features.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-muted-foreground"
          >
            Every system on AstraMC is engineered for depth, fairness and long-term play.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                className="group relative"
              >
                <div className="glass border-gradient relative h-full rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_oklch(0.5_0.22_300/0.55)]">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.0)] to-[oklch(0.55_0.24_22/0.0)] opacity-0 transition-opacity duration-500 group-hover:from-[oklch(0.5_0.22_300/0.12)] group-hover:to-[oklch(0.55_0.24_22/0.1)] group-hover:opacity-100" />
                  <div className="relative">
                    <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] ring-1 ring-white/10">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <h3 className="font-display text-lg text-foreground">{f.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
