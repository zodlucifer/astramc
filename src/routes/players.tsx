import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Users, Sword, Trophy, Clock, Star, X, ExternalLink, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout, PageHero } from "@/components/PageLayout";
import { SkeletonPlayerCard } from "@/components/Skeleton";

export const Route = createFileRoute("/players")({
  head: () => ({
    meta: [
      { title: "Players — AstraMC" },
      { name: "description", content: "Search and view AstraMC player profiles, stats, and rankings." },
    ],
  }),
  component: PlayersPage,
});

// Minecraft head via crafatar
const mcHead = (name: string) =>
  `https://crafatar.com/avatars/${encodeURIComponent(name)}?size=64&overlay=true`;

function StatChip({ icon: Icon, label, value, color = "text-muted-foreground" }: {
  icon: any; label: string; value: string | number; color?: string;
}) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <Icon className={`h-3.5 w-3.5 shrink-0 ${color}`} />
      <span className="text-muted-foreground">{label}:</span>
      <span className="text-foreground font-medium">{value}</span>
    </div>
  );
}

type Player = {
  name: string;
  kills?: number;
  deaths?: number;
  playtime?: number;
  votes?: number;
  balance?: number;
  rank?: string;
};

function derivePlayer(entries: any[]): Player {
  const name = entries[0]?.player_name ?? "Unknown";
  const get = (cat: string) => entries.find((e) => e.category === cat)?.score;
  return {
    name,
    kills: get("killers"),
    balance: get("richest"),
    votes: get("voters"),
    playtime: get("playtime"),
  };
}

function kdr(kills = 0, deaths = 0) {
  if (!deaths) return kills > 0 ? "∞" : "0.00";
  return (kills / deaths).toFixed(2);
}

function PlayerCard({ player, onClick }: { player: Player; onClick: () => void }) {
  const [imgError, setImgError] = useState(false);
  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      onClick={onClick}
      className="glass border-gradient rounded-2xl p-4 text-left w-full hover:bg-white/[0.04] transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="shrink-0 h-12 w-12 rounded-xl overflow-hidden bg-gradient-to-br from-[oklch(0.5_0.22_300/0.3)] to-[oklch(0.55_0.24_22/0.2)] ring-1 ring-white/10">
          {!imgError ? (
            <img
              src={mcHead(player.name)}
              alt={player.name}
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center font-display text-lg text-foreground">
              {player.name[0]?.toUpperCase()}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display text-base text-foreground truncate mb-1">{player.name}</div>
          <div className="flex flex-wrap gap-x-3 gap-y-1">
            {player.kills != null && <StatChip icon={Sword} label="Kills" value={player.kills.toLocaleString()} color="text-red-400" />}
            {player.votes != null && <StatChip icon={Star} label="Votes" value={player.votes.toLocaleString()} color="text-yellow-400" />}
            {player.playtime != null && <StatChip icon={Clock} label="Hours" value={player.playtime.toLocaleString()} color="text-blue-400" />}
          </div>
        </div>
        {player.balance != null && (
          <div className="shrink-0 text-right hidden sm:block">
            <div className="font-display text-sm text-foreground">
              {player.balance >= 1_000_000 ? `${(player.balance / 1_000_000).toFixed(1)}M` : player.balance >= 1000 ? `${(player.balance / 1000).toFixed(1)}K` : player.balance.toLocaleString()}
            </div>
            <div className="text-[10px] text-muted-foreground">coins</div>
          </div>
        )}
      </div>
    </motion.button>
  );
}

function PlayerModal({ player, onClose }: { player: Player; onClose: () => void }) {
  const [imgError, setImgError] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong border-gradient rounded-3xl p-6 w-full max-w-sm relative"
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors">
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="h-20 w-20 rounded-2xl overflow-hidden bg-gradient-to-br from-[oklch(0.5_0.22_300/0.3)] to-[oklch(0.55_0.24_22/0.2)] ring-1 ring-white/15 shrink-0">
            {!imgError ? (
              <img src={mcHead(player.name)} alt={player.name} className="h-full w-full object-cover"
                onError={() => setImgError(true)} />
            ) : (
              <div className="h-full w-full flex items-center justify-center font-display text-2xl text-foreground">
                {player.name[0]?.toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <div className="font-display text-xl text-foreground">{player.name}</div>
            <div className="text-xs text-muted-foreground mt-0.5">AstraMC Player</div>
            <a
              href={`https://namemc.com/profile/${player.name}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 mt-1 text-[11px] text-[oklch(0.7_0.22_300)] hover:underline"
            >
              <ExternalLink className="h-3 w-3" /> View on NameMC
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Kills", value: player.kills?.toLocaleString() ?? "—", icon: Sword, color: "text-red-400" },
            { label: "Votes", value: player.votes?.toLocaleString() ?? "—", icon: Star, color: "text-yellow-400" },
            { label: "Playtime", value: player.playtime ? `${player.playtime.toLocaleString()}h` : "—", icon: Clock, color: "text-blue-400" },
            { label: "Balance", value: player.balance ? `${(player.balance / 1000).toFixed(1)}K` : "—", icon: Trophy, color: "text-green-400" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/5">
              <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                <Icon className={`h-3 w-3 ${color}`} /> {label}
              </div>
              <div className="font-display text-lg text-foreground">{value}</div>
            </div>
          ))}
        </div>

        <p className="mt-4 text-[11px] text-muted-foreground text-center">
          Stats sourced from server leaderboards. Join the server for full profile access.
        </p>
      </motion.div>
    </motion.div>
  );
}

function PlayersPage() {
  const [query, setQuery] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState<Player | null>(null);
  const [total, setTotal] = useState(0);

  async function loadPlayers(search = "") {
    setSearching(true);
    // Get all leaderboard entries, group by player
    let query_builder = supabase
      .from("leaderboard")
      .select("player_name,category,score")
      .order("score", { ascending: false });

    if (search.trim()) {
      query_builder = query_builder.ilike("player_name", `%${search.trim()}%`);
    }

    const { data } = await query_builder.limit(200);

    if (data) {
      // Group by player name
      const map = new Map<string, any[]>();
      data.forEach((row) => {
        const key = row.player_name.toLowerCase();
        if (!map.has(key)) map.set(key, []);
        map.get(key)!.push(row);
      });
      const result = Array.from(map.values()).map(derivePlayer).slice(0, 50);
      setPlayers(result);
      setTotal(map.size);
    } else {
      setPlayers([]);
      setTotal(0);
    }
    setLoading(false);
    setSearching(false);
  }

  useEffect(() => { loadPlayers(); }, []);

  // Debounced search
  useEffect(() => {
    const t = setTimeout(() => {
      if (query !== "") loadPlayers(query);
      else loadPlayers("");
    }, 350);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <PageLayout>
      <PageHero
        badge="Community"
        title="Player Directory"
        subtitle="Search AstraMC players, view rankings and stats from the server leaderboards."
      />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-3xl">
          {/* Search */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by player name…"
                className="w-full glass-strong border-gradient rounded-2xl pl-11 pr-11 py-4 text-sm text-foreground outline-none transition focus:ring-2 focus:ring-[oklch(0.62_0.22_300/0.5)] placeholder:text-muted-foreground"
              />
              <AnimatePresence>
                {(searching) && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2">
                    <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />
                  </motion.div>
                )}
                {query && !searching && (
                  <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                    <X className="h-4 w-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Stats row */}
          {!loading && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {query ? `${players.length} result${players.length !== 1 ? "s" : ""} for "${query}"` : `${total} ranked players`}
              </div>
            </div>
          )}

          {/* Results */}
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonPlayerCard key={i} />)}
            </div>
          ) : players.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass-strong border-gradient rounded-3xl p-16 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-30" />
              <h3 className="font-display text-xl text-foreground mb-2">
                {query ? "No players found" : "No players yet"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                {query
                  ? `No player matching "${query}" in the leaderboards. Try a different name.`
                  : "Leaderboard rankings haven't been posted yet. Join the server and start competing!"}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-2">
              {players.map((player, i) => (
                <PlayerCard key={player.name} player={player} onClick={() => setSelected(player)} />
              ))}
              {players.length === 50 && (
                <p className="text-center text-xs text-muted-foreground pt-4">
                  Showing top 50 results. Search by name to find specific players.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Player modal */}
      <AnimatePresence>
        {selected && <PlayerModal player={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </PageLayout>
  );
}
