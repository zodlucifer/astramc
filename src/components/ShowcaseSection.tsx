import { motion } from "framer-motion";
import pvp from "@/assets/showcase-pvp.jpg";
import crates from "@/assets/showcase-crates.jpg";
import teams from "@/assets/showcase-teams.jpg";
import nether from "@/assets/showcase-nether.jpg";
import economy from "@/assets/showcase-economy.jpg";
import spawn from "@/assets/showcase-spawn.jpg";
import leaderboards from "@/assets/showcase-leaderboards.jpg";
import events from "@/assets/showcase-events.jpg";

const cards = [
  { img: pvp, tag: "Lifesteal PvP", title: "Every fight has weight.", desc: "Slay rivals to steal their hearts. Lose them all and the world resets you. The risk is what makes the victory matter." },
  { img: crates, tag: "Crates", title: "Cinematic loot reveals.", desc: "Tiered crates with premium drops, animated openings and rotating seasonal rewards." },
  { img: teams, tag: "Teams & Factions", title: "Build your alliance.", desc: "Form crews, claim territory, share vaults and coordinate raids across the realm." },
  { img: nether, tag: "Nether", title: "Survive the inferno.", desc: "A reworked Nether with custom mobs, rare ores and contested portal arenas." },
  { img: economy, tag: "Economy", title: "A market that breathes.", desc: "Player shops, auction houses and a balanced currency designed for the long season." },
  { img: spawn, tag: "Spawn", title: "A hub built for scale.", desc: "Hand-crafted spawn city with portals, shops, leaderboards and event arenas." },
  { img: leaderboards, tag: "Leaderboards", title: "Climb the ranks.", desc: "Global stats for kills, hearts, balance, playtime and seasonal events." },
  { img: events, tag: "Events", title: "Live, cinematic chaos.", desc: "Weekly boss raids, drop parties, KOTH and seasonal world events with real rewards." },
];

export function ShowcaseSection() {
  return (
    <section id="showcase" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-20 h-96 w-[40rem] rounded-full bg-[oklch(0.55_0.24_22/0.18)] blur-[140px]" />
        <div className="absolute left-0 bottom-0 h-96 w-[40rem] rounded-full bg-[oklch(0.5_0.22_300/0.18)] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Inside The World
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">A network forged in detail.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every system, biome and arena on AstraMC is hand-tuned for tension, fairness and replayability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <motion.article
              key={c.tag}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}
              className={`group relative overflow-hidden rounded-3xl glass-strong border-gradient transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-20px_oklch(0.5_0.22_300/0.45)] ${
                i === 0 ? "lg:col-span-2" : ""
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  width={1280}
                  height={768}
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute left-5 top-5 rounded-full bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-foreground backdrop-blur-md ring-1 ring-white/10">
                  {c.tag}
                </div>
              </div>
              <div className="relative -mt-12 p-7">
                <h3 className="font-display text-2xl text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
