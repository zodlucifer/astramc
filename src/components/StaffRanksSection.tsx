import { motion } from "framer-motion";
import { Crown, Video, Sparkles, LifeBuoy, ArrowUpRight } from "lucide-react";
import staffBg from "@/assets/showcase-staff.jpg";

const roles = [
  {
    name: "Media+",
    icon: Crown,
    tier: "Elite Creator",
    desc: "Large YouTubers creating AstraMC content with premium perks and access to the exclusive Content SMP.",
    glow: "oklch(0.78_0.16_70/0.5)",
    accent: "from-[oklch(0.78_0.16_70/0.4)] to-[oklch(0.55_0.24_22/0.3)]",
  },
  {
    name: "Media",
    icon: Video,
    tier: "Content Creator",
    desc: "Content creators and YouTubers making AstraMC videos with cosmetic perks and creator channels.",
    glow: "oklch(0.62_0.22_300/0.5)",
    accent: "from-[oklch(0.62_0.22_300/0.4)] to-[oklch(0.5_0.22_300/0.25)]",
  },
  {
    name: "Booster",
    icon: Sparkles,
    tier: "Discord VIP",
    desc: "Discord server boosters with special rewards, exclusive cosmetics, and perks across the network.",
    glow: "oklch(0.7_0.22_330/0.5)",
    accent: "from-[oklch(0.7_0.22_330/0.4)] to-[oklch(0.5_0.22_300/0.25)]",
  },
  {
    name: "Helper",
    icon: LifeBuoy,
    tier: "Support Staff",
    desc: "Community support and entry moderation role — the first responders for player questions in-game.",
    glow: "oklch(0.7_0.15_180/0.45)",
    accent: "from-[oklch(0.7_0.15_180/0.4)] to-[oklch(0.5_0.22_300/0.25)]",
  },
];

export function StaffRanksSection() {
  return (
    <section id="staff" className="relative py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={staffBg}
          alt=""
          loading="lazy"
          width={1280}
          height={720}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/70 to-background" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Network Roles
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">Staff &amp; Special Ranks</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Earn your place. Applications open through our Discord — each role is awarded for impact, not paywalled.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {roles.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.08 }}
                className="group glass-strong border-gradient relative overflow-hidden rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1.5"
                style={{ boxShadow: `0 30px 80px -30px ${r.glow}` }}
              >
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${r.accent} ring-1 ring-white/10`}
                >
                  <Icon className="h-5 w-5 text-foreground" />
                </div>
                <div className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
                  {r.tier}
                </div>
                <div className="mt-1 font-display text-2xl text-foreground">{r.name}</div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/80">{r.desc}</p>
                <div className="my-5 h-px w-full" style={{ background: `linear-gradient(90deg, transparent, ${r.glow}, transparent)` }} />
                <a
                  href="https://discord.gg/Z95yKT7AXD"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/90 transition hover:text-foreground"
                >
                  Join Discord To Apply
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
