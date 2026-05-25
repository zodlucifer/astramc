import { motion } from "framer-motion";
import { Check } from "lucide-react";

const ranks = [
  {
    name: "Astral",
    tier: "Tier I",
    perks: ["Colored chat", "2 home slots", "Daily crate key", "Discord role"],
    glow: "oklch(0.5_0.22_300/0.4)",
  },
  {
    name: "Nebula",
    tier: "Tier II",
    perks: ["All Astral perks", "5 home slots", "Weekly key bundle", "Custom join message", "Priority queue"],
    glow: "oklch(0.62_0.22_300/0.55)",
    featured: true,
  },
  {
    name: "Ember",
    tier: "Tier III",
    perks: ["All Nebula perks", "10 home slots", "Cosmetic particles", "Custom prefix", "Early event access"],
    glow: "oklch(0.58_0.24_22/0.5)",
  },
];

export function RanksSection() {
  return (
    <section id="ranks" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-96 w-[55rem] -translate-x-1/2 rounded-full bg-[oklch(0.5_0.22_300/0.18)] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Support The Network
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">Ranks &amp; Perks</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Optional ranks help fund the server. Every player has access to the full gameplay loop.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ranks.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl border-gradient p-8 transition-all duration-500 hover:-translate-y-1.5 ${
                r.featured ? "glass-strong" : "glass"
              }`}
              style={r.featured ? { boxShadow: `0 30px 80px -20px ${r.glow}` } : undefined}
            >
              {r.featured && (
                <div className="absolute right-5 top-5 rounded-full bg-astral px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-primary-foreground">
                  Popular
                </div>
              )}
              <div className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">{r.tier}</div>
              <div className="mt-2 font-display text-3xl text-foreground">{r.name}</div>
              <div
                className="my-6 h-px w-full"
                style={{ background: `linear-gradient(90deg, transparent, ${r.glow}, transparent)` }}
              />
              <ul className="space-y-3">
                {r.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[oklch(0.75_0.18_160)]" />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
