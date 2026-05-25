import { motion } from "framer-motion";
import {
  Heart,
  Coins,
  Users,
  Package,
  CalendarRange,
  Hammer,
  Vote,
  Sparkles,
  Trophy,
  Moon,
  Award,
} from "lucide-react";

import castle from "@/assets/showcase-castle.jpg";
import community from "@/assets/showcase-community.jpg";

const features = [
  { icon: Heart, name: "Lifesteal", desc: "Win fights, steal hearts. Lose them all and your account locks for 24h." },
  { icon: Coins, name: "Economy", desc: "Player-driven shops, auctions, and a stabilizing market index." },
  { icon: Users, name: "Teams", desc: "Found alliances, raid rivals, hold territory with shared vaults." },
  { icon: Package, name: "Crates", desc: "Earnable + premium crates with cinematic openings and rare cosmetics." },
  { icon: CalendarRange, name: "Events", desc: "Weekly invasions, KOTH, drop parties, and season finales." },
  { icon: Hammer, name: "Jobs", desc: "Pick a profession — miner, hunter, builder — and progress passively." },
  { icon: Vote, name: "Voting Rewards", desc: "Vote daily for crate keys, coins, and seasonal cosmetics." },
  { icon: Sparkles, name: "Smart Spawners", desc: "Optimized stacking spawners that don't tank server TPS." },
  { icon: Trophy, name: "Leaderboards", desc: "Live rankings across kills, hearts, balance, and playtime." },
  { icon: Moon, name: "AFK Rewards", desc: "Earn a small passive stream while idle in designated AFK zones." },
  { icon: Award, name: "Milestones", desc: "Long-term goals and seasonal achievements with permanent perks." },
];

export function AdvancedFeatures() {
  return (
    <section id="features-pro" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-[oklch(0.5_0.22_300/0.15)] blur-[140px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              The Full Loop
            </div>
            <h2 className="text-4xl font-bold sm:text-5xl">
              <span className="text-gradient">Every System, Engineered</span>
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              AstraMC isn't a single gimmick — it's a connected network of systems built to keep every play session
              meaningful, from your first heart to your final raid.
            </p>
          </div>
          <div className="relative hidden h-40 overflow-hidden rounded-2xl ring-1 ring-white/10 lg:block">
            <img
              src={castle}
              alt="AstraMC castle"
              loading="lazy"
              width={1280}
              height={720}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (i % 4) * 0.05 }}
                className="group glass border-gradient relative overflow-hidden rounded-2xl p-6 transition-all hover:-translate-y-1 hover:bg-white/[0.04]"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[oklch(0.5_0.22_300/0.15)] blur-3xl opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] ring-1 ring-white/10">
                    <Icon className="h-4 w-4 text-foreground" />
                  </div>
                  <div className="mt-4 font-display text-base text-foreground">{f.name}</div>
                  <div className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{f.desc}</div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-16 overflow-hidden rounded-3xl"
        >
          <img
            src={community}
            alt="AstraMC community"
            loading="lazy"
            width={1280}
            height={720}
            className="h-72 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-xl px-8 sm:px-12">
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Built For Endgame</div>
              <div className="mt-2 font-display text-2xl text-foreground sm:text-3xl">
                Systems that reward thousands of hours, not just the first night.
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
