import { motion } from "framer-motion";
import { Megaphone, Sparkles, Flame, MessageSquare, ArrowUpRight } from "lucide-react";
import forumBg from "@/assets/showcase-forum.jpg";

const announcements = [
  {
    tag: "Season",
    title: "Season III: Veil of Astra — drops June 14",
    desc: "New end-game zone, redesigned crates, and a story-driven invasion event for all players.",
    icon: Megaphone,
  },
  {
    tag: "Update",
    title: "Lifesteal balance pass v2.4",
    desc: "Bow nerfs, totem cooldown buffs, and a brand-new dueling arena at /warp colosseum.",
    icon: Sparkles,
  },
];

const trending = [
  { user: "VoidRunner_77", title: "Strategy: stacking hearts past 25", replies: 184, hot: true },
  { user: "EmberlyneVT", title: "Spawn build tour — 4K cinematic", replies: 96, hot: true },
  { user: "ObsidianWarden", title: "Team Obsidian recruiting — late-game PvP", replies: 71, hot: false },
  { user: "PixelMage", title: "Best AFK farms after patch 2.4", replies: 58, hot: false },
];

const creators = [
  { name: "EmberlyneVT", role: "Media+", subs: "420K" },
  { name: "AstraKnight", role: "Media", subs: "180K" },
  { name: "PixelMage", role: "Media", subs: "92K" },
];

export function ForumSection() {
  return (
    <section id="community" className="relative py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={forumBg}
          alt=""
          loading="lazy"
          width={1280}
          height={720}
          className="absolute inset-0 h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            The Hub
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">Community &amp; Announcements</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Stay current on the realm — updates, trending discussions, and the creators shaping AstraMC.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-5 lg:col-span-2">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {announcements.map((a, i) => {
                const Icon = a.icon;
                return (
                  <motion.article
                    key={a.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ delay: i * 0.05 }}
                    className="group glass-strong border-gradient relative overflow-hidden rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] ring-1 ring-white/10">
                        <Icon className="h-4 w-4 text-foreground" />
                      </div>
                      <span className="rounded-full bg-white/5 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                        {a.tag}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg text-foreground">{a.title}</h3>
                    <p className="mt-2 text-sm text-foreground/80">{a.desc}</p>
                    <div className="mt-5 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition group-hover:text-foreground">
                      Read more <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                  </motion.article>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              className="glass border-gradient rounded-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/5 px-6 py-4">
                <div className="flex items-center gap-2 text-sm font-display text-foreground">
                  <Flame className="h-4 w-4 text-[oklch(0.65_0.22_22)]" /> Trending Discussions
                </div>
                <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Last 24h</span>
              </div>
              <ul className="divide-y divide-white/5">
                {trending.map((t) => (
                  <li
                    key={t.title}
                    className="group flex items-center justify-between px-6 py-4 transition hover:bg-white/[0.03]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
                        {t.user}
                        {t.hot && (
                          <span className="rounded bg-[oklch(0.55_0.24_22/0.2)] px-1.5 py-0.5 text-[9px] text-[oklch(0.78_0.16_22)]">
                            HOT
                          </span>
                        )}
                      </div>
                      <div className="truncate font-display text-sm text-foreground">{t.title}</div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <MessageSquare className="h-3.5 w-3.5" /> {t.replies}
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            className="glass-strong border-gradient rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <div className="font-display text-sm text-foreground">Featured Creators</div>
              <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">This Week</span>
            </div>
            <ul className="mt-5 space-y-3">
              {creators.map((c) => (
                <li
                  key={c.name}
                  className="flex items-center justify-between rounded-xl bg-white/[0.03] p-3 ring-1 ring-white/5"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.5)] to-[oklch(0.55_0.24_22/0.4)] font-display text-sm text-foreground ring-1 ring-white/10">
                      {c.name[0]}
                    </div>
                    <div>
                      <div className="font-display text-sm text-foreground">{c.name}</div>
                      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{c.role}</div>
                    </div>
                  </div>
                  <div className="text-xs text-foreground/70">{c.subs}</div>
                </li>
              ))}
            </ul>
            <a
              href="https://discord.gg/Z95yKT7AXD"
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white/5 px-4 py-2.5 text-xs font-medium text-foreground ring-1 ring-white/10 transition hover:bg-white/10"
            >
              See All Creators
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
