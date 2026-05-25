import { motion } from "framer-motion";
import { MessageSquare, Bell, ShieldCheck, Users } from "lucide-react";

const perks = [
  { icon: Bell, title: "Announcements", desc: "Be first to know about events, updates and drops." },
  { icon: Users, title: "Community", desc: "Find teammates, trade and share builds with thousands of players." },
  { icon: MessageSquare, title: "Support", desc: "24/7 ticket system with a responsive moderation team." },
  { icon: ShieldCheck, title: "Verified Players", desc: "Link your Minecraft account for exclusive Discord roles." },
];

export function DiscordSection() {
  return (
    <section id="discord" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-20 h-80 w-80 rounded-full bg-[oklch(0.5_0.22_270/0.25)] blur-[120px]" />
        <div className="absolute right-10 bottom-10 h-80 w-80 rounded-full bg-[oklch(0.5_0.22_300/0.25)] blur-[120px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass-strong border-gradient relative overflow-hidden rounded-[2rem] p-8 sm:p-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[oklch(0.5_0.22_270/0.4)] blur-3xl" />
          <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                Discord Community
              </div>
              <h2 className="text-4xl font-bold sm:text-5xl">
                <span className="text-gradient">Join the Astra Discord.</span>
              </h2>
              <p className="mt-4 max-w-md text-muted-foreground">
                Thousands of active players. Real-time announcements, giveaways, support tickets and a friendly competitive community.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="https://discord.gg/Z95yKT7AXD"
                  target="_blank"
                  rel="noreferrer"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-astral px-8 py-4 text-base font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.04]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  Join Discord
                </a>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                  </span>
                  4,800+ online now
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {perks.map((p, i) => {
                const Icon = p.icon;
                return (
                  <motion.div
                    key={p.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="glass border-gradient rounded-2xl p-5"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_270/0.4)] to-[oklch(0.5_0.22_300/0.3)] ring-1 ring-white/10">
                      <Icon className="h-5 w-5 text-foreground" />
                    </div>
                    <div className="font-display text-base text-foreground">{p.title}</div>
                    <div className="mt-1 text-xs leading-relaxed text-muted-foreground">{p.desc}</div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
