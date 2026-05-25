import { motion } from "framer-motion";
import { Lock, Stars, Users, Camera } from "lucide-react";
import bg from "@/assets/showcase-private-smp.jpg";

const perks = [
  { icon: Stars, label: "Custom world seeds & events" },
  { icon: Users, label: "Invite-only creator roster" },
  { icon: Camera, label: "Cinematic build zones for B-roll" },
  { icon: Lock, label: "NDA-protected storyline arcs" },
];

export function PrivateSMPSection() {
  return (
    <section id="content-smp" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass-strong border-gradient relative overflow-hidden rounded-[2rem]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative min-h-[360px]">
              <img
                src={bg}
                alt="AstraMC Content SMP"
                loading="lazy"
                width={1280}
                height={720}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-background/70" />
              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full glass-strong border-gradient px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                <Lock className="h-3 w-3" /> Invite Only
              </div>
            </div>

            <div className="relative p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-[oklch(0.55_0.24_22/0.3)] blur-3xl" />
              <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[oklch(0.5_0.22_300/0.3)] blur-3xl" />

              <div className="relative">
                <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Media+ Exclusive
                </div>
                <h2 className="text-4xl font-bold sm:text-5xl">
                  <span className="text-gradient">The Content SMP</span>
                </h2>
                <p className="mt-4 max-w-md text-muted-foreground">
                  A private cinematic realm reserved for Media+ creators — built for storylines, collaborations, and
                  high-production content that elevates the AstraMC universe.
                </p>

                <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {perks.map((p) => {
                    const Icon = p.icon;
                    return (
                      <li
                        key={p.label}
                        className="glass border-gradient flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-foreground/85"
                      >
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] ring-1 ring-white/10">
                          <Icon className="h-3.5 w-3.5" />
                        </span>
                        {p.label}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <a
                    href="https://discord.gg/Z95yKT7AXD"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-astral px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.04]"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    Apply via Discord
                  </a>
                  <div className="text-xs text-muted-foreground">
                    10k+ subs required · Manual review
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
