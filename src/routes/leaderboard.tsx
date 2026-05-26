import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Trophy, Sword, Star, Clock, Users, Crown, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({ meta: [{ title: "Leaderboard — AstraMC" }, { name: "description", content: "Real-time AstraMC player rankings — richest, top killers, voters, playtime, and teams." }] }),
  component: LeaderboardPage,
});

const categories = [
  { id: "richest", label: "Richest Players", icon: Crown, unit: "coins", description: "Top earners across the server economy." },
  { id: "killers", label: "Top Killers", icon: Sword, unit: "kills", description: "The most fearsome PvP hunters." },
  { id: "voters", label: "Top Voters", icon: Star, unit: "votes", description: "Dedicated players supporting the server daily." },
  { id: "playtime", label: "Top Playtime", icon: Clock, unit: "hours", description: "The most committed players on AstraMC." },
  { id: "teams", label: "Top Teams", icon: Users, unit: "points", description: "The strongest factions on the network." },
] as const;

const medalColors = ["text-yellow-400", "text-slate-300", "text-amber-600"];
const medalBg = ["bg-yellow-400/10 ring-yellow-400/20", "bg-slate-300/10 ring-slate-300/20", "bg-amber-600/10 ring-amber-600/20"];

function formatScore(score: number, unit: string) {
  if (unit === "coins" && score >= 1_000_000) return `${(score / 1_000_000).toFixed(1)}M`;
  if (unit === "coins" && score >= 1_000) return `${(score / 1_000).toFixed(1)}K`;
  if (unit === "hours") return `${score.toLocaleString()}h`;
  return score.toLocaleString();
}

function LeaderboardPage() {
  const [activeCategory, setActiveCategory] = useState<string>("richest");
  const [entries, setEntries] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  async function loadCategory(cat: string) {
    setLoading(true);
    const { data } = await supabase
      .from("leaderboard")
      .select("*")
      .eq("category", cat)
      .order("score", { ascending: false })
      .limit(20);
    setEntries((prev) => ({ ...prev, [cat]: data ?? [] }));
    setLastUpdated(new Date());
    setLoading(false);
  }

  useEffect(() => {
    loadCategory(activeCategory);
  }, [activeCategory]);

  const currentEntries = entries[activeCategory] ?? [];
  const activeCat = categories.find((c) => c.id === activeCategory)!;

  return (
    <PageLayout>
      <PageHero badge="Rankings" title="Live Leaderboards" subtitle="Real players, real stats. Rankings update whenever administrators post new scores." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mb-8 justify-center">
            {categories.map(({ id, label, icon: Icon }) => (
              <button key={id} onClick={() => setActiveCategory(id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-all ${activeCategory === id ? "bg-astral text-primary-foreground shadow-[0_0_25px_-8px_oklch(0.62_0.22_300/0.8)]" : "glass text-muted-foreground hover:text-foreground"}`}>
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </div>

          {/* Category Description */}
          <div className="text-center mb-8">
            <p className="text-sm text-muted-foreground">{activeCat.description}</p>
            {lastUpdated && (
              <div className="flex items-center justify-center gap-1.5 mt-2 text-xs text-muted-foreground">
                <RefreshCw className="h-3 w-3" />
                Last loaded: {lastUpdated.toLocaleTimeString()}
                <button onClick={() => loadCategory(activeCategory)} className="ml-1 underline hover:text-foreground transition-colors">Refresh</button>
              </div>
            )}
          </div>

          {/* Leaderboard */}
          {loading ? (
            <div className="space-y-2">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="glass rounded-2xl p-4 animate-pulse h-16" />
              ))}
            </div>
          ) : currentEntries.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass-strong border-gradient rounded-3xl p-16 text-center">
              <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-40" />
              <h3 className="font-display text-xl text-foreground mb-2">No Rankings Yet</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                Rankings for this category haven't been posted yet. Check back soon, or join the server and start climbing!
              </p>
            </motion.div>
          ) : (
            <div className="space-y-2">
              {/* Top 3 Podium */}
              {currentEntries.length >= 3 && (
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {[currentEntries[1], currentEntries[0], currentEntries[2]].map((entry, i) => {
                    const realRank = i === 0 ? 2 : i === 1 ? 1 : 3;
                    if (!entry) return <div key={i} />;
                    return (
                      <motion.div key={entry.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                        className={`glass-strong border-gradient rounded-2xl p-4 text-center ${realRank === 1 ? "md:scale-105 ring-1 ring-yellow-400/20" : ""}`}>
                        <div className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ${medalBg[realRank - 1]}`}>
                          <Trophy className={`h-4 w-4 ${medalColors[realRank - 1]}`} />
                        </div>
                        <div className="font-display text-sm text-foreground truncate">{entry.player_name}</div>
                        <div className={`mt-1 text-sm font-bold ${realRank === 1 ? "text-yellow-400" : "text-muted-foreground"}`}>
                          {formatScore(entry.score, activeCat.unit)}
                        </div>
                        <div className="text-[10px] text-muted-foreground">{activeCat.unit}</div>
                      </motion.div>
                    );
                  })}
                </div>
              )}

              {/* Full List */}
              {currentEntries.map((entry, i) => {
                const rank = i + 1;
                const isTop3 = rank <= 3;
                return (
                  <motion.div key={entry.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                    className={`glass rounded-2xl px-5 py-4 flex items-center gap-4 ${isTop3 ? "ring-1 ring-white/8" : ""}`}>
                    <div className={`w-8 text-center font-display text-sm shrink-0 ${isTop3 ? medalColors[rank - 1] : "text-muted-foreground"}`}>
                      {isTop3 ? <Trophy className="h-4 w-4 mx-auto" /> : rank}
                    </div>
                    <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.3)] to-[oklch(0.55_0.24_22/0.2)] flex items-center justify-center ring-1 ring-white/10 shrink-0 overflow-hidden">
                      {entry.avatar_url ? (
                        <img src={entry.avatar_url} alt={entry.player_name} className="h-full w-full object-cover" />
                      ) : (
                        <span className="font-display text-xs text-foreground">{entry.player_name[0]?.toUpperCase()}</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-sm text-foreground truncate">{entry.player_name}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className={`font-display text-base ${isTop3 ? medalColors[rank - 1] : "text-foreground"}`}>
                        {formatScore(entry.score, activeCat.unit)}
                      </div>
                      <div className="text-[10px] text-muted-foreground">{activeCat.unit}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
