import { motion } from "framer-motion";
import { Crown, Heart, Skull, Coins } from "lucide-react";
import leaderImg from "@/assets/showcase-leaderboards.jpg";

const players = [
  { rank: 1, name: "VoidReaper", kills: 1284, hearts: 47, balance: "184k" },
  { rank: 2, name: "AshenWolf", kills: 1102, hearts: 39, balance: "162k" },
  { rank: 3, name: "NyxBlade", kills: 987, hearts: 33, balance: "151k" },
  { rank: 4, name: "EmberKnight", kills: 902, hearts: 28, balance: "140k" },
  { rank: 5, name: "StarforgeX", kills: 871, hearts: 25, balance: "128k" },
];

export function LeaderboardSection() {
  return (
    <section id="leaderboards" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            className="relative overflow-hidden rounded-3xl glass-strong border-gradient"
          >
            <img src={leaderImg} alt="Champions hall" loading="lazy" width={1280} height={768} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
              <div className="rounded-full bg-black/50 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-foreground backdrop-blur-md ring-1 ring-white/10">
                Hall of Champions
              </div>
              <div className="rounded-full bg-astral px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
                Updated Live
              </div>
            </div>
          </motion.div>

          <div>
            <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Leaderboards
            </div>
            <h2 className="text-4xl font-bold sm:text-5xl">
              <span className="text-gradient">Only the ruthless rise.</span>
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Real-time global rankings track every kill, heart and coin. Claim your spot before the season locks.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl glass border-gradient">
              <div className="grid grid-cols-12 border-b border-white/5 px-5 py-3 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <div className="col-span-1">#</div>
                <div className="col-span-5">Player</div>
                <div className="col-span-2 flex items-center gap-1"><Skull className="h-3 w-3" /> Kills</div>
                <div className="col-span-2 flex items-center gap-1"><Heart className="h-3 w-3" /> ♥</div>
                <div className="col-span-2 flex items-center gap-1"><Coins className="h-3 w-3" /> Bal</div>
              </div>
              {players.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="grid grid-cols-12 items-center px-5 py-4 text-sm transition-colors hover:bg-white/[0.03]"
                >
                  <div className="col-span-1 flex items-center">
                    {p.rank === 1 ? (
                      <Crown className="h-4 w-4 text-[oklch(0.85_0.18_85)]" />
                    ) : (
                      <span className="text-muted-foreground">{p.rank}</span>
                    )}
                  </div>
                  <div className="col-span-5 font-display tracking-wide text-foreground">{p.name}</div>
                  <div className="col-span-2 text-foreground/80">{p.kills}</div>
                  <div className="col-span-2 text-[oklch(0.7_0.22_22)]">{p.hearts}</div>
                  <div className="col-span-2 text-foreground/80">{p.balance}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
