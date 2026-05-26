import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, Crown, Star, Users, MessageSquare } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/staff")({
  head: () => ({ meta: [{ title: "Staff — AstraMC" }, { name: "description", content: "Meet the AstraMC staff team." }] }),
  component: StaffPage,
});

const rankConfig: Record<string, { color: string; bg: string; icon: any; order: number }> = {
  Owner: { color: "text-yellow-300", bg: "bg-yellow-400/10 ring-yellow-400/20", icon: Crown, order: 0 },
  "Co-Owner": { color: "text-yellow-200", bg: "bg-yellow-400/8 ring-yellow-400/15", icon: Crown, order: 1 },
  Admin: { color: "text-red-300", bg: "bg-red-500/10 ring-red-400/20", icon: Shield, order: 2 },
  "Sr. Moderator": { color: "text-purple-300", bg: "bg-purple-500/10 ring-purple-400/20", icon: Shield, order: 3 },
  Moderator: { color: "text-blue-300", bg: "bg-blue-500/10 ring-blue-400/20", icon: Shield, order: 4 },
  Helper: { color: "text-green-300", bg: "bg-green-500/10 ring-green-400/20", icon: Star, order: 5 },
  Builder: { color: "text-orange-300", bg: "bg-orange-500/10 ring-orange-400/20", icon: Star, order: 6 },
  Developer: { color: "text-cyan-300", bg: "bg-cyan-500/10 ring-cyan-400/20", icon: Star, order: 7 },
};

const defaultStaff = [
  { id: "1", username: "AstraMC Team", rank: "Owner", role_description: "Server founder and primary operator.", published: true, display_order: 0 },
];

function StaffPage() {
  const [staff, setStaff] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.from("staff").select("*").eq("published", true).order("display_order").then(({ data }) => {
      setStaff(data?.length ? data : defaultStaff);
      setLoading(false);
    });
  }, []);

  const ranks = [...new Set(staff.map((s) => s.rank))].sort((a, b) => {
    const oa = rankConfig[a]?.order ?? 99;
    const ob = rankConfig[b]?.order ?? 99;
    return oa - ob;
  });

  return (
    <PageLayout>
      <PageHero badge="The Team" title="AstraMC Staff" subtitle="Meet the dedicated team of staff members who keep AstraMC safe, fair, and thriving." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }).map((_, i) => <div key={i} className="glass rounded-2xl p-5 animate-pulse h-40" />)}
            </div>
          ) : (
            <div className="space-y-10">
              {ranks.map((rank) => {
                const rankStaff = staff.filter((s) => s.rank === rank).sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
                const cfg = rankConfig[rank] ?? { color: "text-foreground", bg: "bg-white/5 ring-white/10", icon: Users, order: 99 };
                const RankIcon = cfg.icon;
                return (
                  <div key={rank}>
                    <div className="flex items-center gap-3 mb-5">
                      <div className={`h-7 w-7 rounded-lg ring-1 flex items-center justify-center ${cfg.bg}`}>
                        <RankIcon className={`h-3.5 w-3.5 ${cfg.color}`} />
                      </div>
                      <h2 className={`font-display text-lg ${cfg.color}`}>{rank}</h2>
                      <div className="flex-1 h-px bg-white/5" />
                      <span className="text-xs text-muted-foreground">{rankStaff.length} member{rankStaff.length !== 1 ? "s" : ""}</span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {rankStaff.map((member, i) => (
                        <motion.div key={member.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                          className="glass border-gradient rounded-2xl p-5 text-center hover:bg-white/[0.04] transition-colors">
                          <div className="h-14 w-14 rounded-xl mx-auto mb-3 overflow-hidden bg-gradient-to-br from-[oklch(0.5_0.22_300/0.3)] to-[oklch(0.55_0.24_22/0.2)] ring-1 ring-white/10">
                            {member.avatar_url ? (
                              <img src={member.avatar_url} alt={member.username} className="h-full w-full object-cover" />
                            ) : (
                              <div className="h-full w-full flex items-center justify-center font-display text-lg text-foreground">
                                {member.username[0]?.toUpperCase()}
                              </div>
                            )}
                          </div>
                          <div className="font-display text-sm text-foreground mb-1 truncate">{member.username}</div>
                          <div className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.15em] ring-1 ${cfg.bg} ${cfg.color}`}>
                            {rank}
                          </div>
                          {member.role_description && (
                            <p className="mt-2 text-[11px] text-muted-foreground leading-snug line-clamp-2">{member.role_description}</p>
                          )}
                          {member.discord_tag && (
                            <div className="mt-2 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
                              <MessageSquare className="h-3 w-3" /> {member.discord_tag}
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Join Staff CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-14 glass-strong border-gradient rounded-3xl p-8 text-center">
            <Shield className="h-10 w-10 text-muted-foreground mx-auto mb-4 opacity-60" />
            <h2 className="font-display text-xl text-foreground mb-3">Want to Join the Team?</h2>
            <p className="text-sm text-muted-foreground mb-5 max-w-sm mx-auto leading-relaxed">
              Staff applications open periodically. Follow our Discord to be notified when applications are open and requirements are posted.
            </p>
            <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground hover:scale-[1.03] transition-transform shadow-[0_0_25px_-10px_oklch(0.62_0.22_300/0.8)]">
              Join Discord to Apply
            </a>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
