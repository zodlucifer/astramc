import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Ban, Shield, BookOpen, ChevronDown } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/rules")({
  head: () => ({ meta: [{ title: "Rules — AstraMC" }, { name: "description", content: "AstraMC server rules, community guidelines, and punishment information." }] }),
  component: RulesPage,
});

const defaultRules = [
  { id: "d1", category: "General Conduct", title: "Respect All Players", content: "Treat every player with respect. Harassment, hate speech, discrimination, or targeted toxicity of any kind will result in immediate punishment. This includes in-game chat, signs, books, and any other communication medium.", severity: "warning", display_order: 1 },
  { id: "d2", category: "General Conduct", title: "No Cheating or Hacking", content: "The use of any client modifications, hacks, cheats, autoclickers, or exploits that give an unfair advantage is strictly prohibited. This includes X-ray resource packs, speed hacks, kill auras, and similar tools.", severity: "ban", display_order: 2 },
  { id: "d3", category: "General Conduct", title: "No Bug Exploitation", content: "Exploiting bugs or glitches for personal gain is not allowed. If you discover a bug, report it to staff immediately via Discord. Players who exploit bugs will be punished and any gained items or advantages will be reverted.", severity: "ban", display_order: 3 },
  { id: "d4", category: "PvP Rules", title: "No Combat Logging", content: "Disconnecting from the server to avoid PvP combat is prohibited. This is considered combat logging and will result in punishment equivalent to a death in-game, plus additional penalties for repeat offenders.", severity: "warning", display_order: 4 },
  { id: "d5", category: "PvP Rules", title: "No Spawn Killing", content: "Repeatedly killing new or weaker players at spawn or in safe zones is prohibited. AstraMC is meant to be challenging but fair. Griefing new players will result in a ban.", severity: "warning", display_order: 5 },
  { id: "d6", category: "Chat Rules", title: "No Spam or Advertising", content: "Do not spam the chat with repeated messages, excessive use of caps, or advertising other servers. This disrupts the community experience and will result in a mute or ban.", severity: "warning", display_order: 6 },
  { id: "d7", category: "Chat Rules", title: "English in Main Chat", content: "Please use English in the main chat channels for moderation purposes. Language-specific channels or private messages are available for other languages.", severity: "warning", display_order: 7 },
  { id: "d8", category: "Economy Rules", title: "No Duplication Glitches", content: "Exploiting any item duplication glitches is a permanent ban offense. All duplicated items will be removed from the economy and your account will be permanently banned without appeal.", severity: "permanent", display_order: 8 },
  { id: "d9", category: "Discord Rules", title: "Follow Discord Guidelines", content: "All members must follow Discord's Terms of Service and Community Guidelines in addition to AstraMC rules. The same conduct standards apply in the Discord server as in-game.", severity: "warning", display_order: 9 },
  { id: "d10", category: "Staff Rules", title: "Respect Staff Decisions", content: "Staff decisions are final in-game. If you disagree with a punishment, appeal through proper channels on Discord. Arguing with, disrespecting, or attempting to bypass staff is a punishable offense.", severity: "ban", display_order: 10 },
];

const severityConfig: Record<string, { label: string; color: string; icon: any; bg: string }> = {
  warning: { label: "Warning / Temp Ban", color: "text-yellow-300", icon: AlertTriangle, bg: "bg-yellow-500/10 ring-yellow-400/20" },
  ban: { label: "Temporary Ban", color: "text-red-300", icon: Ban, bg: "bg-red-500/10 ring-red-400/20" },
  permanent: { label: "Permanent Ban", color: "text-red-400", icon: Shield, bg: "bg-red-600/15 ring-red-500/30" },
};

function RulesPage() {
  const [rules, setRules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    supabase.from("rules").select("*").eq("published", true).order("display_order").then(({ data }) => {
      setRules(data?.length ? data : defaultRules);
      setLoading(false);
    });
  }, []);

  const categories = [...new Set(rules.map((r) => r.category))];

  return (
    <PageLayout>
      <PageHero badge="Server Rules" title="Rules & Guidelines" subtitle="Know the rules before you play. AstraMC is built on fair competition — these rules protect every player on the network." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-3xl">
          {/* Punishment Legend */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="glass-strong border-gradient rounded-2xl p-5 mb-10">
            <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4 flex items-center gap-2"><BookOpen className="h-3.5 w-3.5" /> Punishment Scale</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {Object.entries(severityConfig).map(([key, cfg]) => {
                const Icon = cfg.icon;
                return (
                  <div key={key} className={`rounded-xl p-3 ring-1 ${cfg.bg} flex items-center gap-2.5`}>
                    <Icon className={`h-4 w-4 ${cfg.color} shrink-0`} />
                    <span className={`text-xs ${cfg.color}`}>{cfg.label}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl p-5 animate-pulse h-16" />
              ))}
            </div>
          ) : (
            <div className="space-y-8">
              {categories.map((cat) => {
                const catRules = rules.filter((r) => r.category === cat).sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
                return (
                  <div key={cat}>
                    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-3 pl-1">{cat}</div>
                    <div className="space-y-2">
                      {catRules.map((rule, i) => {
                        const sev = severityConfig[rule.severity ?? "warning"] ?? severityConfig.warning;
                        const SevIcon = sev.icon;
                        const isOpen = expanded === rule.id;
                        return (
                          <motion.div key={rule.id} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                            className="glass border-gradient rounded-2xl overflow-hidden">
                            <button className="w-full px-5 py-4 flex items-center gap-4 text-left hover:bg-white/[0.03] transition-colors"
                              onClick={() => setExpanded(isOpen ? null : rule.id)}>
                              <div className={`shrink-0 h-8 w-8 rounded-lg ring-1 flex items-center justify-center ${sev.bg}`}>
                                <SevIcon className={`h-4 w-4 ${sev.color}`} />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-display text-sm text-foreground">{rule.title}</div>
                                <div className={`text-[10px] mt-0.5 ${sev.color}`}>{sev.label}</div>
                              </div>
                              <ChevronDown className={`h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                            </button>
                            {isOpen && (
                              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                                className="px-5 pb-4 border-t border-white/5 pt-3">
                                <p className="text-sm text-muted-foreground leading-relaxed">{rule.content}</p>
                              </motion.div>
                            )}
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Appeal Note */}
          <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-12 glass-strong border-gradient rounded-2xl p-6 text-center">
            <Shield className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-display text-base text-foreground mb-2">Need to Appeal?</h3>
            <p className="text-sm text-muted-foreground mb-4">If you believe you were incorrectly punished, you can appeal your ban on our Discord server in the #appeals channel.</p>
            <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground hover:scale-[1.03] transition-transform">
              Appeal on Discord
            </a>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
